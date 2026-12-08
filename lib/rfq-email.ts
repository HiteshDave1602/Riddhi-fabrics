import { site } from "@/data/site";

/**
 * Email content for the RFQ form (/api/rfq):
 *   - adminEmail():    the full enquiry, sent to MAIL_TO
 *   - customerEmail(): the branded auto-reply, sent to the customer
 *
 * Every user-supplied value goes through esc() before it is placed in HTML.
 */

export interface RfqEnquiry {
  name: string;
  company: string;
  phone: string;
  email: string;
  city: string;
  industry: string;
  /** Human-readable product label, e.g. "Pulse Jet Filter Bags (Dust Collector Filter Bags)" */
  product: string;
  equipment: string;
  process: string;
  quantity: string;
  urgent: boolean;
  /** Description of the uploaded file for the admin email, or "—" */
  attachmentInfo: string;
}

export interface EmailContent {
  subject: string;
  text: string;
  html: string;
}

/* ── Sanitising helpers ──────────────────────────────────────────────── */

/** HTML-escape a value for use in element content or a quoted attribute. */
export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Control characters (Cc: NUL–US incl. CR/LF and tab, DEL, C1) plus Unicode line (Zl) and paragraph (Zp) separators.
const CONTROL_CHARS = /[\p{Cc}\p{Zl}\p{Zp}]+/gu;
// The same, minus "\n" (kept in multi-line fields).
const CONTROL_CHARS_EXCEPT_LF = /(?:(?!\n)[\p{Cc}\p{Zl}\p{Zp}])+/gu;

/** Single-line value: every newline/control character becomes a space. Used for anything that can reach a header. */
export const oneLine = (s: string) => s.replace(CONTROL_CHARS, " ").replace(/ {2,}/g, " ").trim();

/** Multi-line value (textareas): normalise line endings, drop other control characters. */
export const multiLine = (s: string) =>
  s
    .replace(/\r\n?/g, "\n")
    .replace(CONTROL_CHARS_EXCEPT_LF, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

const truncate = (s: string, max: number) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s);

/* ── Shared bits ─────────────────────────────────────────────────────── */

const C = {
  brand: "#0B4F2C",
  forest: "#073F20",
  leaf: "#5BAA3C",
  leafLight: "#8BCB6E",
  ink: "#062A15",
  charcoal: "#1F2A24",
  grey: "#5F6368",
  offwhite: "#F6F9F5",
  tint: "#E6ECE8",
  line: "#D5DDD7",
};
const FONT = "Arial,Helvetica,sans-serif";

const phoneList = site.phones.map((p) => p.display).join(" or ");
const whatsappUrl = site.phones[0].whatsapp;
const siteHost = site.url.replace(/^https?:\/\//, "");

/* ── 1. Admin email ──────────────────────────────────────────────────── */

export function adminEmail(d: RfqEnquiry): EmailContent {
  const rows: [string, string][] = [
    ["Name", d.name],
    ["Company", d.company],
    ["Phone / WhatsApp", d.phone],
    ["Email", d.email],
    ["City / Industrial area", d.city || "—"],
    ["Industry", d.industry],
    ["Product", d.product],
    ["Equipment size / details", d.equipment || "—"],
    ["Process details", d.process || "—"],
    ["Quantity", d.quantity || "—"],
    ["Urgent requirement?", d.urgent ? "YES" : "No"],
    ["Attachment", d.attachmentInfo],
  ];

  // Built only from single-line values, then flattened again as a safeguard.
  const subject = truncate(oneLine(`${d.urgent ? "[URGENT] " : ""}New enquiry: ${d.product} - ${d.name}, ${d.company}`), 250);

  const text = [
    `New enquiry${d.urgent ? " (URGENT)" : ""} from the Request a Quote form on ${site.url}`,
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Reply to this email to answer the customer directly.",
  ].join("\n");

  const html = `<div style="font-family:${FONT};font-size:14px;color:${C.charcoal}">
<h2 style="color:${C.brand};margin:0 0 12px">New enquiry${d.urgent ? ` <span style="color:#C2593F">(URGENT)</span>` : ""}</h2>
<table cellpadding="8" cellspacing="0" style="border-collapse:collapse;max-width:640px">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="border-bottom:1px solid ${C.line};color:${C.grey};vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="border-bottom:1px solid ${C.line};white-space:pre-wrap">${esc(v)}</td></tr>`,
  )
  .join("\n")}
</table>
<p style="color:${C.grey};font-size:12px;margin-top:16px">Sent from the Request a Quote form on ${esc(site.url)}. Reply to this email to answer the customer directly.</p>
</div>`;

  return { subject, text, html };
}

/* ── 2. Customer auto-reply ──────────────────────────────────────────── */

export function customerEmail(d: RfqEnquiry): EmailContent {
  const subject = "We received your enquiry | Riddhi Fabrics";

  // Only a short echo of free text, so the auto-reply can't be used to deliver long arbitrary content.
  const summary: [string, string][] = [
    ["Product", d.product],
    ["Equipment size", d.equipment ? truncate(d.equipment, 300) : "Not provided"],
    ["Quantity", d.quantity || "Not provided"],
    ["Urgent", d.urgent ? "Yes" : "No"],
  ];

  const thanks = "Thank you for contacting Riddhi Fabrics. We have received your enquiry, and here is a summary of what you sent us:";
  const followUp = `We will get back to you shortly. For urgent orders, WhatsApp us on ${phoneList}.`;
  // Same sentence for HTML, with each number kept on one line.
  const followUpHtml = `We will get back to you shortly. For urgent orders, WhatsApp us on ${site.phones
    .map((p) => `<strong style="white-space:nowrap">${esc(p.display)}</strong>`)
    .join(" or ")}.`;

  /* Plain text */
  const text = [
    `Dear ${d.name},`,
    "",
    thanks,
    "",
    ...summary.map(([k, v]) => `${k}: ${v}`),
    "",
    followUp,
    `WhatsApp: ${whatsappUrl}`,
    "",
    "Regards,",
    "Team Riddhi Fabrics",
    "",
    "--",
    site.name,
    ...site.address.lines,
    `Phone / WhatsApp: ${site.phones.map((p) => p.display).join(", ")}`,
    `Email: ${site.email}`,
    `Hours: ${site.hours}`,
    site.url,
    "",
    `You are receiving this email because this address was entered in the enquiry form on ${siteHost}. If that wasn't you, you can ignore this email.`,
  ].join("\n");

  /* HTML: table layout + inline styles for email-client compatibility */
  const summaryRows = summary
    .map(
      ([k, v], i) =>
        `<tr>
<td style="padding:10px 14px;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${FONT};font-size:14px;color:${C.grey};vertical-align:top;width:38%">${esc(k)}</td>
<td style="padding:10px 14px;${i ? `border-top:1px solid ${C.line};` : ""}font-family:${FONT};font-size:14px;color:${C.charcoal};font-weight:bold;white-space:pre-wrap;word-break:break-word">${esc(v)}</td>
</tr>`,
    )
    .join("\n");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${C.tint};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all">Thank you for your enquiry. We will get back to you shortly.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.tint}">
<tr><td align="center" style="padding:24px 12px">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.offwhite};border-radius:12px;overflow:hidden">

<!-- Header -->
<tr><td style="background:${C.brand};padding:28px 32px">
<div style="font-family:${FONT};font-size:24px;line-height:1.2;font-weight:bold;letter-spacing:4px;color:#FFFFFF">RIDDHI FABRICS</div>
<div style="font-family:${FONT};font-size:13px;line-height:1.4;color:${C.leafLight};margin-top:6px;letter-spacing:0.5px">${esc(site.tagline)}</div>
</td></tr>
<tr><td style="background:${C.leaf};height:4px;line-height:4px;font-size:0">&nbsp;</td></tr>

<!-- Body -->
<tr><td style="padding:32px;font-family:${FONT};font-size:15px;line-height:1.6;color:${C.charcoal}">
<p style="margin:0 0 16px">Dear ${esc(d.name)},</p>
<p style="margin:0 0 20px">${esc(thanks)}</p>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#FFFFFF;border:1px solid ${C.line};border-radius:8px;border-collapse:separate">
${summaryRows}
</table>

<p style="margin:24px 0">${followUpHtml}</p>

<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr><td style="background:${C.leaf};border-radius:999px">
<a href="${esc(whatsappUrl)}" target="_blank" style="display:inline-block;padding:14px 28px;font-family:${FONT};font-size:15px;font-weight:bold;color:${C.ink};text-decoration:none;border-radius:999px">WhatsApp us</a>
</td></tr>
</table>

<p style="margin:28px 0 0">Regards,<br><strong style="color:${C.brand}">Team Riddhi Fabrics</strong></p>
</td></tr>

<!-- Footer -->
<tr><td style="padding:24px 32px;border-top:1px solid ${C.line};font-family:${FONT};font-size:13px;line-height:1.6;color:${C.grey}">
<div style="font-weight:bold;color:${C.brand};margin-bottom:4px">${esc(site.name)}</div>
<div>${site.address.lines.map(esc).join("<br>")}</div>
<div style="margin-top:8px">Phone / WhatsApp: ${site.phones
    .map((p) => `<a href="tel:${esc(p.tel)}" style="color:${C.brand};text-decoration:none;white-space:nowrap">${esc(p.display)}</a>`)
    .join(", ")}</div>
<div>Email: <a href="mailto:${esc(site.email)}" style="color:${C.brand};text-decoration:none">${esc(site.email)}</a></div>
<div>Hours: ${esc(site.hours)}</div>
<div><a href="${esc(site.url)}" style="color:${C.brand};text-decoration:none">${esc(siteHost)}</a></div>
</td></tr>

</table>

<p style="max-width:600px;margin:16px auto 0;font-family:${FONT};font-size:11px;line-height:1.5;color:${C.grey};text-align:center">You are receiving this email because this address was entered in the enquiry form on ${esc(siteHost)}. If that wasn't you, you can ignore this email.</p>

</td></tr>
</table>
</body>
</html>`;

  return { subject, text, html };
}
