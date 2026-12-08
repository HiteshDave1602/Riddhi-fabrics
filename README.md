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
| `RESEND_API_KEY` | Sends quote requests by email (Resend free tier: 3,000 emails/month) |
| `RFQ_TO_EMAIL` | Where quote requests go (default `info@riddhifabrics.com`) |
| `RFQ_FROM_EMAIL` | Sender address on the verified domain, e.g. `Riddhi Fabrics Website <website@riddhifabrics.com>` |

### Quote form email (Resend)
1. Create a free account at https://resend.com and add the domain `riddhifabrics.com`.
2. In GoDaddy DNS, add the records Resend shows (SPF, DKIM and the return-path MX). Also add a DMARC record, for example `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:info@riddhifabrics.com`. These are the same records the brief asks for (§11).
3. When Resend shows the domain as **Verified**, create an API key and set `RESEND_API_KEY`.

Without the key, local `npm run dev` prints submissions in the terminal. A production build answers with "could not be sent", so set the key before launch.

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
  - Spam honeypot, plus validation in both the browser and the server.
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
