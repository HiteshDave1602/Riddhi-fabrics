import { NextResponse } from "next/server";
import { Resend } from "resend";
import { productLabel, rfq } from "@/data/contact";
import { site } from "@/data/site";
import { EMAIL_MAX_LENGTH, isValidEmail } from "@/lib/email-validation";
import { rateLimit } from "@/lib/rate-limit";
import { adminEmail, customerEmail, multiLine, oneLine, type RfqEnquiry } from "@/lib/rfq-email";

/**
 * RFQ form endpoint (brief §8.2). It sends two emails per submission through
 * Resend (https://resend.com), both From = MAIL_FROM:
 *
 *   1. Admin email     → MAIL_TO, Reply-To = customer, full details and attachment
 *   2. Customer reply  → customer, Reply-To = info@riddhifabrics.com, summary only
 *
 * The admin email is sent first. If it fails, the visitor gets an error with
 * the phone/WhatsApp fallback. If only the auto-reply fails, the visitor still
 * gets success and the error is logged.
 *
 * Env (see .env.example and the README):
 *   RESEND_API_KEY, MAIL_FROM, MAIL_TO
 *
 * Without RESEND_API_KEY in development, both emails are printed to the terminal instead.
 */

const MAX_FILE_BYTES = rfq.upload.maxSendBytes;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "application/pdf"]);

/** Max 3 submissions per IP (and per customer email address) per 10 minutes. */
const RATE_LIMIT = 3;
const RATE_WINDOW_MS = 10 * 60 * 1000;

const LIMITS: Record<string, number> = {
  name: 100,
  company: 150,
  phone: 30,
  email: EMAIL_MAX_LENGTH,
  city: 120,
  industry: 60,
  product: 80,
  equipment: 2000,
  process: 2000,
  quantity: 120,
};

const PHONES = site.phones.map((p) => p.display).join(" or ");
const MSG = {
  required: "Please fill in all required fields.",
  phone: "Please enter a valid phone / WhatsApp number.",
  email: rfq.emailInvalid,
  industry: "Please choose an industry.",
  product: "Please choose a product.",
  fileType: "Please upload a JPG, PNG or PDF file.",
  fileSize: "The file is too large. Please send it on WhatsApp instead.",
  rateLimited: `You have sent several enquiries in a short time. Please try again in a few minutes, or call / WhatsApp us on ${PHONES}.`,
  sendFailed: `Sorry, your requirement could not be sent. Please call or WhatsApp us on ${PHONES}, or try again in a few minutes.`,
};

/** Raw string field, trimmed and length-capped (sanitised per field below). */
const str = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, LIMITS[key] ?? 200) : "";
};

function fail(message: string, status = 400, headers?: HeadersInit) {
  return NextResponse.json({ ok: false, error: message }, { status, headers });
}

/** Client IP. On Vercel, x-real-ip / x-forwarded-for are set by the platform. */
function clientIp(request: Request) {
  return (
    request.headers.get("x-real-ip")?.trim() ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

/* ── Resend ──────────────────────────────────────────────────────────── */

/** Give up on a Resend request after this long, so the visitor is never left waiting. */
const SEND_TIMEOUT_MS = 20_000;

let client: Resend | null = null;

function getResend(apiKey: string) {
  if (!client) {
    try {
      client = new Resend(apiKey);
    } catch {
      // The thrown error can contain the key itself (invalid header value), so it is never logged.
      console.error("RFQ: RESEND_API_KEY is not a valid key (check for stray spaces, quotes or line breaks)");
    }
  }
  return client;
}

/* ── Handler ─────────────────────────────────────────────────────────── */

export async function POST(request: Request) {
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return fail("Invalid form data.");
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success, send nothing.
  if (str(fd, "website")) return NextResponse.json({ ok: true });

  // Sanitise: single-line fields lose every newline/control character (header-injection safe);
  // textareas keep "\n" only. All values are HTML-escaped later, when the emails are built.
  const raw = {
    name: oneLine(str(fd, "name")),
    company: oneLine(str(fd, "company")),
    phone: oneLine(str(fd, "phone")),
    email: oneLine(str(fd, "email")),
    city: oneLine(str(fd, "city")),
    industry: oneLine(str(fd, "industry")),
    product: oneLine(str(fd, "product")),
    equipment: multiLine(str(fd, "equipment")),
    process: multiLine(str(fd, "process")),
    quantity: oneLine(str(fd, "quantity")),
    urgent: str(fd, "urgent") === "yes",
  };

  // Validation (brief §8.2 + required email)
  if (!raw.name || !raw.company || !raw.phone || !raw.email || !raw.industry || !raw.product) return fail(MSG.required);
  if (raw.phone.replace(/\D/g, "").length < 10) return fail(MSG.phone);
  if (!isValidEmail(raw.email)) return fail(MSG.email);
  if (!rfq.industries.includes(raw.industry)) return fail(MSG.industry);
  const product = productLabel(raw.product);
  if (!product) return fail(MSG.product);

  // Optional attachment (admin email only)
  let attachment: { filename: string; content: Buffer; contentType: string } | undefined;
  let attachmentInfo = "—";
  const file = fd.get("file");
  if (file && typeof file !== "string" && file.size > 0) {
    if (!ALLOWED_TYPES.has(file.type)) return fail(MSG.fileType);
    if (file.size > MAX_FILE_BYTES) return fail(MSG.fileSize, 413);
    const safeName = file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 100) || "attachment";
    attachment = { filename: safeName, content: Buffer.from(await file.arrayBuffer()), contentType: file.type };
    attachmentInfo = `${safeName} (${Math.round(file.size / 1024)} KB, attached)`;
  }

  // Rate limit: per IP, and per recipient address so the auto-reply can't be aimed at one inbox repeatedly.
  const retryAfter = rateLimit([`ip:${clientIp(request)}`, `email:${raw.email.toLowerCase()}`], RATE_LIMIT, RATE_WINDOW_MS);
  if (retryAfter) return fail(MSG.rateLimited, 429, { "Retry-After": String(retryAfter) });

  const enquiry: RfqEnquiry = { ...raw, product, attachmentInfo };
  const admin = adminEmail(enquiry);
  const reply = customerEmail(enquiry);
  const mailTo = (process.env.MAIL_TO || site.email)
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
  const mailFrom = process.env.MAIL_FROM?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!apiKey && process.env.NODE_ENV !== "production") {
    console.log(
      `\n[RFQ – dev mode, RESEND_API_KEY not set]\n` +
        `── Admin email → ${mailTo.join(", ")} (Reply-To: ${enquiry.email})\nSubject: ${admin.subject}\n${admin.text}\n\n` +
        `── Customer email → ${enquiry.email}\nSubject: ${reply.subject}\n${reply.text}\n`,
    );
    return NextResponse.json({ ok: true, dev: true });
  }
  if (!apiKey || !mailFrom) {
    const missing = [!apiKey && "RESEND_API_KEY", !mailFrom && "MAIL_FROM"].filter(Boolean).join(" and ");
    console.error(`RFQ: cannot send email, missing environment variable: ${missing}`);
    return fail(MSG.sendFailed, 503);
  }
  const resend = getResend(apiKey);
  if (!resend) return fail(MSG.sendFailed, 503);

  // Resend does not throw on a failed send (including timeouts); it returns { data, error }.

  // 1. Admin email: must succeed.
  const { error: adminError } = await resend.emails.send(
    {
      from: mailFrom,
      to: mailTo,
      replyTo: enquiry.email,
      subject: admin.subject,
      text: admin.text,
      html: admin.html,
      ...(attachment ? { attachments: [attachment] } : {}),
    },
    { signal: AbortSignal.timeout(SEND_TIMEOUT_MS) },
  );
  if (adminError) {
    console.error(`RFQ: admin email failed: ${adminError.message}`);
    return fail(MSG.sendFailed, 502);
  }

  // 2. Customer auto-reply: best effort. The enquiry has already reached us.
  const { error: replyError } = await resend.emails.send(
    {
      from: mailFrom,
      to: enquiry.email,
      replyTo: site.email,
      subject: reply.subject,
      text: reply.text,
      html: reply.html,
      headers: {
        // RFC 3834: tells other autoresponders not to reply to this one (prevents mail loops)
        "Auto-Submitted": "auto-replied",
        "X-Auto-Response-Suppress": "All",
      },
    },
    { signal: AbortSignal.timeout(SEND_TIMEOUT_MS) },
  );
  if (replyError) {
    console.error(`RFQ: customer auto-reply to ${enquiry.email} failed (admin email was sent): ${replyError.message}`);
  }

  return NextResponse.json({ ok: true });
}
