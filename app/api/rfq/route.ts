import { NextResponse } from "next/server";
import { productLabel, rfq } from "@/data/contact";
import { site } from "@/data/site";

/**
 * RFQ form endpoint (brief §8.2). Emails the requirement to info@riddhifabrics.com
 * via Resend's free tier (https://resend.com – 3,000 emails/month, 100/day).
 *
 * Env (see .env.example):
 *   RESEND_API_KEY   – required in production
 *   RFQ_TO_EMAIL     – default info@riddhifabrics.com
 *   RFQ_FROM_EMAIL   – a sender on the domain verified in Resend, e.g. "Riddhi Fabrics Website <website@riddhifabrics.com>"
 *
 * Without RESEND_API_KEY in development, the submission is logged to the terminal instead.
 */

const MAX_FILE_BYTES = rfq.upload.maxSendBytes;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "application/pdf"]);
const LIMITS: Record<string, number> = {
  name: 100,
  company: 150,
  phone: 30,
  email: 150,
  city: 120,
  industry: 60,
  product: 80,
  equipment: 2000,
  process: 2000,
  quantity: 120,
};

const str = (fd: FormData, key: string) => {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim().slice(0, LIMITS[key] ?? 200) : "";
};

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function bad(message: string, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

export async function POST(request: Request) {
  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return bad("Invalid form data.");
  }

  // Honeypot: real visitors never fill this hidden field.
  if (str(fd, "website")) return NextResponse.json({ ok: true });

  const data = {
    name: str(fd, "name"),
    company: str(fd, "company"),
    phone: str(fd, "phone"),
    email: str(fd, "email"),
    city: str(fd, "city"),
    industry: str(fd, "industry"),
    product: str(fd, "product"),
    equipment: str(fd, "equipment"),
    process: str(fd, "process"),
    quantity: str(fd, "quantity"),
    urgent: str(fd, "urgent") === "yes",
  };

  // Required fields (brief §8.2)
  if (!data.name || !data.company || !data.phone || !data.industry || !data.product) {
    return bad("Please fill in all required fields.");
  }
  if (data.phone.replace(/\D/g, "").length < 10) return bad("Please enter a valid phone / WhatsApp number.");
  if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return bad("Please enter a valid email address.");
  if (!rfq.industries.includes(data.industry)) return bad("Please choose an industry.");
  const product = productLabel(data.product);
  if (!product) return bad("Please choose a product.");

  // Optional attachment
  let attachment: { filename: string; content: string } | undefined;
  let attachmentInfo = "—";
  const file = fd.get("file");
  if (file && typeof file !== "string" && file.size > 0) {
    if (!ALLOWED_TYPES.has(file.type)) return bad("Please upload a JPG, PNG or PDF file.");
    if (file.size > MAX_FILE_BYTES) return bad("The file is too large. Please send it on WhatsApp instead.", 413);
    const safeName = file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 100) || "attachment";
    attachment = { filename: safeName, content: Buffer.from(await file.arrayBuffer()).toString("base64") };
    attachmentInfo = `${safeName} (${Math.round(file.size / 1024)} KB, attached)`;
  }

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company],
    ["Phone / WhatsApp", data.phone],
    ["Email", data.email || "—"],
    ["City / Industrial area", data.city || "—"],
    ["Industry", data.industry],
    ["Product", product],
    ["Equipment size / details", data.equipment || "—"],
    ["Process details", data.process || "—"],
    ["Quantity", data.quantity || "—"],
    ["Urgent requirement?", data.urgent ? "YES" : "No"],
    ["Attachment", attachmentInfo],
  ];

  const subject = `${data.urgent ? "[URGENT] " : ""}Quote request: ${product} – ${data.company}`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#1F2A24">
<h2 style="color:#0B4F2C;margin:0 0 12px">New quote request${data.urgent ? ' <span style="color:#C2593F">(URGENT)</span>' : ""}</h2>
<table cellpadding="8" style="border-collapse:collapse;max-width:640px">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="border-bottom:1px solid #D5DDD7;color:#5F6368;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="border-bottom:1px solid #D5DDD7;white-space:pre-wrap">${esc(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="color:#5F6368;font-size:12px;margin-top:16px">Sent from the Request a Quote form on ${site.url}</p>
</div>`;

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`\n[RFQ – dev mode, RESEND_API_KEY not set]\nSubject: ${subject}\n${text}\n`);
      return NextResponse.json({ ok: true, dev: true });
    }
    console.error("RFQ: RESEND_API_KEY is not set");
    return bad("Email service is not configured.", 503);
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.RFQ_FROM_EMAIL || "Riddhi Fabrics Website <onboarding@resend.dev>",
      to: [process.env.RFQ_TO_EMAIL || site.email],
      ...(data.email ? { reply_to: data.email } : {}),
      subject,
      text,
      html,
      ...(attachment ? { attachments: [attachment] } : {}),
    }),
  });

  if (!res.ok) {
    console.error("RFQ: Resend error", res.status, await res.text().catch(() => ""));
    return bad("Could not send your requirement.", 502);
  }

  return NextResponse.json({ ok: true });
}
