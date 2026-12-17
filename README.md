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
| `RESEND_API_KEY` | API key from [Resend](https://resend.com), which sends the quote form emails. Secret: never commit it. Leave empty locally to print the emails in the terminal |
| `MAIL_FROM` | Sender of both emails: `Riddhi Fabrics <info@riddhifabrics.com>`. Until the domain is verified in Resend: `Riddhi Fabrics <onboarding@resend.dev>` |
| `MAIL_TO` | Where enquiries are delivered (default `info@riddhifabrics.com`; separate several addresses with commas) |

## How to set up form email

The quote form sends email through [Resend](https://resend.com). Each enquiry sends two emails:

| | Admin email | Customer auto-reply |
|---|---|---|
| **From** | `MAIL_FROM` | `MAIL_FROM` |
| **To** | `MAIL_TO` | The email the customer entered (required field) |
| **Reply-To** | The customer, so you can just press Reply | info@riddhifabrics.com |
| **Subject** | `New enquiry: {product} - {name}, {company}`, with `[URGENT] ` in front if marked urgent | `We received your enquiry \| Riddhi Fabrics` |
| **Content** | Every field, plus the uploaded file as an attachment | A branded thank-you with a short summary (product, equipment size, quantity, urgent), the WhatsApp numbers and the address footer. The uploaded file is **not** sent back |

The admin email goes first. If it fails, the visitor sees an error asking them to call or WhatsApp. If only the auto-reply fails, the visitor still sees success, and the error appears in the Vercel function logs. The templates live in `lib/rfq-email.ts`.

### 1. Create a Resend account

Sign up at [resend.com](https://resend.com). Use an email address the company controls and can read: until the domain is verified, it is the only address Resend will deliver to.

### 2. Verify riddhifabrics.com

1. In Resend, open **Domains → Add Domain** and enter `riddhifabrics.com`.
2. Add the DNS records Resend shows. The domain's DNS is on Cloudflare, so there are two ways:
   - **Automatic:** click **Sign in to Cloudflare** in Resend and approve. The records are added for you.
   - **Manual:** in Cloudflare, open `riddhifabrics.com` → **DNS → Records → Add record**, and add these three:

     | Record | Type | Name and value |
     |---|---|---|
     | **DKIM** | TXT | Copy from Resend |
     | **Sending records** | 2 × CNAME | Copy both from Resend. Set **Proxy status** to **DNS only** (grey cloud); with the orange cloud on, verification fails |

3. Back in Resend, wait until the domain shows **Verified**. It usually takes a few minutes, but DNS changes can take a few hours.

- Copy the names and values exactly as Resend shows them. If Resend lists different record types for the domain (for example MX and TXT instead of the CNAMEs), follow Resend.
- Don't change or delete the existing MX and SPF records of the domain. They belong to the `info@riddhifabrics.com` mailbox, which still receives the enquiries and the customers' replies.
- **DMARC (recommended):** if there is no `_dmarc` record yet, add a TXT record named `_dmarc` with `v=DMARC1; p=none; rua=mailto:info@riddhifabrics.com`. After 2–4 weeks of clean reports, change it to `p=quarantine`.

**Until the domain is verified**, Resend can only deliver to the Resend account owner's own email address, and `MAIL_FROM` must be `Riddhi Fabrics <onboarding@resend.dev>`. For testing in that period, set `MAIL_TO` to the account owner's email and enter the same address in the form. Real customers will not get the auto-reply, so verify the domain before launch.

### 3. Create the API key

In Resend, open **API Keys → Create API Key**, choose **Sending access**, and copy the key (it starts with `re_`). Resend shows it only once. Treat it like a password: never commit it or send it in chat.

### 4. Set the three variables

| Variable | Value |
|---|---|
| `RESEND_API_KEY` | The key from step 3 |
| `MAIL_FROM` | `Riddhi Fabrics <info@riddhifabrics.com>` (no quotes), or `Riddhi Fabrics <onboarding@resend.dev>` until the domain is verified |
| `MAIL_TO` | `info@riddhifabrics.com` (separate several addresses with commas) |

- **Local:** put them in `.env.local`, then restart `npm run dev`.
- **Vercel:** open the project → **Settings → Environments → Production → Environment Variables**, add all three, then **redeploy**. Variables only apply to new deployments.

If `RESEND_API_KEY` is empty, local `npm run dev` prints both emails in the terminal instead of sending them. In production, a missing `RESEND_API_KEY` or `MAIL_FROM` shows the visitor the "could not be sent, please call / WhatsApp" message and logs which variable is missing, so set them before launch.

### 5. Test

1. **Without sending:** leave `RESEND_API_KEY` empty, run `npm run dev`, and submit the form on `/contact`. Both emails appear in the terminal.
2. **With sending:** set the three variables and submit the form with a small photo, using an email address you can open. Check that:
   - the enquiry reaches `MAIL_TO` with the photo attached, and pressing Reply addresses the customer;
   - the auto-reply reaches the address you entered, and pressing Reply addresses `info@riddhifabrics.com`.
3. **On the live site:** repeat step 2 after deploying. In Gmail, open the auto-reply and choose ⋮ → **Show original**: SPF and DKIM should say **PASS**, and DMARC too if the record exists.

If something doesn't arrive, look at **Emails** in Resend for the delivery status, and at the Vercel function logs for lines starting with `RFQ:`. The form accepts 3 submissions per 10 minutes, so wait if you see "several enquiries in a short time".

### Spam protection

Because the auto-reply goes to whatever address is typed in, the form is protected so that nobody can use it to send mail in the company's name:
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
  - Sends the enquiry to the company and a branded auto-reply to the customer through Resend (see [How to set up form email](#how-to-set-up-form-email)).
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
