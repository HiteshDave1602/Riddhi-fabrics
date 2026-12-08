# Riddhi Fabrics website

The website for **riddhifabrics.com**: industrial filter bags and filter cloth, GIDC Vapi.
It is built with Next.js (App Router), Tailwind CSS and TypeScript. Every page is static, and it is designed for Vercel's free plan.

All copy comes from `Riddhi Fabrics Website Content.md` (brief v2.0 FINAL).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also rebuilds the image manifest)
npm start          # serve the production build
npm run lint
```

Requires Node 20 or later.

## Editing content

All text lives in `/data`. Pages render from it, so you never need to touch the page code.

| File | What it holds |
|---|---|
| `data/site.ts` | Company details: address, phones and WhatsApp links, email, hours, opening days, GSTIN, footer text, CTA band, brochure switch, map/geo |
| `data/home.ts` | Home page sections, plus the USP strip and process strip reused on product pages |
| `data/categories.ts` | The 6 product categories: card text, H1, intro and SEO |
| `data/products.ts` | Every product: description, used in, options, fabrics, quote item and photos. Add `keyPage` to give a product its own page |
| `data/industries.ts` | Industries page and the Home grid |
| `data/about.ts`, `data/process.ts`, `data/fabrics.ts` | About, Our Process and Fabric Guide |
| `data/faq.ts` | FAQ, used on Home and Contact, with FAQPage schema |
| `data/contact.ts` | Contact page, form labels and messages, industry list |

Text wrapped in `**double asterisks**` in the data files renders bold.

Adding a product updates the category page, the overview, the related products, the quote form dropdown and the sitemap automatically.

## Photos

See **[docs/IMAGES.md](docs/IMAGES.md)**. To add or replace a photo:
1. Drop the file into `public/images/{products,factory,people}/` using the listed base name.
2. Rebuild.

Missing photos show a neutral placeholder. Files with `REPLACE` in the name are always ignored.

## Brochure

1. Put the PDF at `public/Riddhi-Fabrics-Brochure.pdf`.
2. Set `brochure.available: true` in `data/site.ts`.

Until then, every brochure button reads "Brochure coming soon".

## Environment variables

Copy `.env.example` to `.env.local` and add the same variables in Vercel under Project → Settings → Environment Variables.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID. Events: `generate_lead`, `click_whatsapp`, `click_call`, `download_brochure` |
| `SMTP_HOST` | SMTP server of the company mailbox, e.g. `smtpout.secureserver.net` (GoDaddy) or `smtp.office365.com` (Microsoft 365) |
| `SMTP_PORT` | `465` (TLS) or `587` (STARTTLS). Default `465` |
| `SMTP_SECURE` | Optional. `true` for 465, `false` for 587. Leave empty to decide from the port |
| `SMTP_USER` | The mailbox login. Must be `info@riddhifabrics.com`, because both emails are sent from that address |
| `SMTP_PASS` | The mailbox password (or app password) |
| `MAIL_TO` | Where enquiries are delivered (default `info@riddhifabrics.com`; separate several addresses with commas) |

## How to set up form email

The quote form sends email through the company's own mailbox over SMTP, using [Nodemailer](https://nodemailer.com). No third-party email service is involved. Each enquiry sends two emails, both through the same mailbox:

| | Admin email | Customer auto-reply |
|---|---|---|
| **From** | Riddhi Fabrics Website &lt;info@riddhifabrics.com&gt; | Riddhi Fabrics &lt;info@riddhifabrics.com&gt; |
| **To** | `MAIL_TO` | The email the customer entered (required field) |
| **Reply-To** | The customer, so you can just press Reply | info@riddhifabrics.com |
| **Subject** | `New enquiry: {product} - {name}, {company}`, with `[URGENT] ` in front if marked urgent | `We received your enquiry \| Riddhi Fabrics` |
| **Content** | Every field, plus the uploaded file as an attachment | A branded thank-you with a short summary (product, equipment size, quantity, urgent), the WhatsApp numbers and the address footer. The uploaded file is **not** sent back |

The admin email goes first. If it fails, the visitor sees an error asking them to call or WhatsApp. If only the auto-reply fails, the visitor still sees success, and the error appears in the Vercel function logs. The templates live in `lib/rfq-email.ts`.

### 1. Find the mailbox's SMTP settings

| Mailbox type (check GoDaddy → My Products) | `SMTP_HOST` | `SMTP_PORT` |
|---|---|---|
| GoDaddy Professional Email / Workspace Email | `smtpout.secureserver.net` | `465` |
| Microsoft 365 from GoDaddy | `smtp.office365.com` | `587` |

Use `info@riddhifabrics.com` and its password for `SMTP_USER` and `SMTP_PASS`.

For **Microsoft 365**, "Authenticated SMTP" must be turned on for the mailbox: Microsoft 365 admin center → Users → Active users → the mailbox → Mail → Manage email apps. If the account uses multi-factor sign-in, you need an app password. Microsoft is phasing out password-based SMTP, so if sign-in is refused, check Microsoft's current guidance for SMTP AUTH.

### 2. Set the DNS records in GoDaddy (required)

Without these three records, the customer auto-reply will often land in spam, or be rejected by Gmail and Outlook. Add them in GoDaddy → Domain → **DNS** → Manage DNS:

| Record | Type / name | Value |
|---|---|---|
| **SPF** | TXT `@` | GoDaddy Professional Email: `v=spf1 include:secureserver.net -all`<br>Microsoft 365: `v=spf1 include:spf.protection.outlook.com -all` |
| **DKIM** | CNAME/TXT `<selector>._domainkey` | GoDaddy Professional Email: turn on DKIM for the domain in the GoDaddy Email & Office dashboard. If the DNS is hosted at GoDaddy, the record is usually added for you.<br>Microsoft 365: Microsoft Defender portal → Email authentication settings → DKIM → enable it, then add the two CNAMEs it shows (`selector1._domainkey`, `selector2._domainkey`) |
| **DMARC** | TXT `_dmarc` | Start with `v=DMARC1; p=none; rua=mailto:info@riddhifabrics.com`. After 2–4 weeks of clean reports, change it to `p=quarantine` |

- A domain can have **only one** SPF record. If a `v=spf1` TXT record already exists, merge the `include:` values into it instead of adding a second record.
- These are the records the brief asks for (§11). DNS changes can take up to a few hours to apply.
- **Check:** submit the form with a Gmail address, open the auto-reply, and choose ⋮ → **Show original**. SPF, DKIM and DMARC should all say **PASS**.

### 3. Add the variables and deploy

Add the variables in Vercel → Project → Settings → Environment Variables (and in `.env.local` for local testing), then redeploy. Vercel allows outgoing SMTP on ports 465 and 587.

Without the SMTP variables, local `npm run dev` prints both emails in the terminal instead of sending them. A production build shows the visitor the "could not be sent, please call / WhatsApp" message, so set the variables before launch.

### Spam protection

Because the auto-reply goes to whatever address is typed in, the form is protected so that nobody can use it to send mail through the company mailbox:
- **Honeypot:** a hidden field that bots fill in. Those submissions get a fake "success" and no email is sent.
- **Rate limit:** at most 3 submissions per IP address, and 3 per customer email address, every 10 minutes. Further attempts get "try again in a few minutes, or call / WhatsApp". The counter is kept in memory on each server instance (no external service), so it stops bursts but is not a hard global limit.
- **Header injection:** newlines and control characters are stripped from every single-line field (name, email, company and the rest), so nothing can add email headers. Every user value is HTML-escaped in both emails.
- **Limited echo:** the auto-reply repeats only a short summary (equipment text is cut to 300 characters), and it carries `Auto-Submitted: auto-replied` so other autoresponders don't reply to it.

**Uploads:** JPG, PNG or PDF. Photos are compressed in the browser. PDFs must be under 4 MB, because Vercel's free functions accept about 4.5 MB per request. The form tells visitors to send larger files on WhatsApp.

## Deploy (Vercel, free)

1. Push this folder to a GitHub repository.
2. On vercel.com, use **Add New → Project** and import the repository. The framework is detected automatically.
3. Add the environment variables above, then deploy.
4. Add the domain in Vercel under **Settings → Domains**: `riddhifabrics.com` and `www.riddhifabrics.com`.
5. In GoDaddy DNS, add the A and CNAME records that Vercel shows. SSL is automatic.
6. In Google Search Console, add the property and submit `https://riddhifabrics.com/sitemap.xml`.

## Built in

- **Pages:** every route in the brief's sitemap (§0.3). Unknown URLs return a real 404.
- **Global elements:**
  - Floating WhatsApp button with a two-number chooser.
  - Sticky WhatsApp + Call bar on mobile.
  - Pre-footer CTA band on every page except Contact.
- **Quote form:**
  - Pre-selects the product from `?product=<slug>`. The consultation CTAs use `?product=process-consultation`.
  - Required email address, checked with the same rules in the browser and the server (`lib/email-validation.ts`).
  - Sends the enquiry to the company and a branded auto-reply to the customer through the company's own SMTP mailbox (see [How to set up form email](#how-to-set-up-form-email)).
  - Spam honeypot, a rate limit of 3 submissions per IP every 10 minutes, and header-injection protection.
- **SEO:**
  - Per-page titles and descriptions from the brief, canonical URLs, and one H1 per page.
  - `sitemap.xml` and `robots.txt`.
  - JSON-LD: LocalBusiness on every page, FAQPage on Home and Contact, Product and BreadcrumbList on product pages.
- **Images:** `next/image` serves AVIF/WebP and lazy-loads below the fold.

## Project structure

```
app/            routes (app/(site)/… get the CTA band; app/contact does not), api/rfq, sitemap, robots, icons
components/     layout (header, footer, WhatsApp), ui, sections, products, forms, media, seo
data/           all editable content
lib/            analytics, metadata, schema, images, helpers
public/images/  brand (logo files), products, factory, people
scripts/        make-logo.mjs (logo files and favicons), build-image-manifest.mjs
_source/        original logo PNG and factory photos (not served)
```
