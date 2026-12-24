# Tayyab Ali — Portfolio Website

Portfolio for **Tayyab Ali, AI Engineer and Full Stack Developer** (Rawalpindi, Pakistan, remote worldwide), built to win direct international clients: detailed case studies, SEO service pages, moderated client reviews, and a functional contact system linked to WhatsApp and email.

Design: "Midnight Intelligence" — midnight navy `#070B14`, cyan-to-violet gradient, glass cards, fully responsive with a mobile sticky Hire Me / WhatsApp bar.

## Stack

- Next.js (App Router) + TypeScript, custom CSS in `app/globals.css`
- No UI libraries, minimal dependencies: `next`, `react`, `react-dom`
- API routes for contact enquiries and reviews

## Run locally

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Hero, case studies, services with prices, process, experience, reviews preview, FAQ |
| `/work` | Case study index |
| `/work/docextract-ai` | AI document extraction case study |
| `/work/hp-happen` | Swedish exam preparation platform case study |
| `/work/sky-trade-auction` | Auction platform case study |
| `/work/tcp-pricing-app` | K-Means clustering pipeline case study |
| `/services` | All services with starting prices |
| `/services/ai-chatbot-development` | Hire an AI chatbot developer |
| `/services/rag-development` | RAG development services, LangGraph agents |
| `/services/ai-automation` | AI automation consultant |
| `/services/web-app-development` | Next.js / full stack MVP developer |
| `/services/website-redesign` | Website redesign services |
| `/hire` | How working together works, pricing, availability |
| `/reviews` | Approved reviews + public review form (moderated) |
| `/contact` | Enquiry form + WhatsApp and email direct paths |

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes for launch | Canonical URLs, sitemap, Open Graph. Default placeholder is `https://tayyabali.dev` — replace with the real custom domain. |
| `ADMIN_TOKEN` | Yes for reviews | Secret for approving/rejecting reviews. Generate: `openssl rand -hex 32` |
| `RESEND_API_KEY` | Optional | If set, contact enquiries are emailed via [Resend](https://resend.com). Without it, enquiries are still stored. |
| `CONTACT_TO_EMAIL` | Optional | Where enquiries are emailed. Default `tayyab.dev61@gmail.com`. |
| `CONTACT_FROM_EMAIL` | Optional | Verified Resend sender. Default `onboarding@resend.dev` (testing only — verify your domain in Resend for production). |

## Contact enquiries

`POST /api/contact` validates input, blocks spam with a honeypot field and a simple per-IP rate limit, stores the enquiry, and emails it via Resend when `RESEND_API_KEY` is set. The contact page also has direct WhatsApp (`https://wa.me/923335576831`, prefilled message) and email buttons.

## Reviews and moderation

- Anyone can submit a review at `/reviews` (name, optional company, service, 1–5 stars, review text, optional email that is never displayed).
- Reviews are stored as **pending** and only appear after approval. Average rating/count show only from real approved reviews. There are no seeded or fake reviews.
- Spam guards: length limits, honeypot field, link limit, per-IP rate limit.

Approve or reject reviews with the admin token:

```bash
# List all reviews including pending
curl https://YOUR-DOMAIN/api/reviews/admin -H "x-admin-token: YOUR_ADMIN_TOKEN"

# Approve a review
curl -X POST https://YOUR-DOMAIN/api/reviews/admin \
  -H "x-admin-token: YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"id":"REVIEW_ID","action":"approve"}'

# Reject a review
curl -X POST https://YOUR-DOMAIN/api/reviews/admin \
  -H "x-admin-token: YOUR_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"id":"REVIEW_ID","action":"reject"}'
```

## ⚠️ Storage warning (important for production)

Enquiries and reviews are stored as JSON files under `data/` via `lib/storage.ts`. This works locally and on a normal server, but **Vercel's filesystem is ephemeral** — files written at runtime can be lost on redeploy or restart.

Before relying on this in production, move storage to **Supabase, Neon, or Postgres**. All storage access goes through `lib/storage.ts` only, so swapping means rewriting that one file with the same function signatures. The contact email via Resend still delivers enquiries even if file storage is lost, so set `RESEND_API_KEY` for launch.

`data/contact.json` and `data/reviews.json` are gitignored because they contain personal data.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repo at [vercel.com/new](https://vercel.com/new) — framework preset: Next.js, no build settings to change.
3. Add environment variables in Vercel project settings: `NEXT_PUBLIC_SITE_URL`, `ADMIN_TOKEN`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
4. Deploy, then check `/`, a case study, a service page, `/reviews`, `/contact`, and submit a test enquiry and review.

## Custom domain + Google Search Console

1. Buy a domain (for example `tayyabali.dev` or similar) and add it in Vercel → Project → Settings → Domains. Follow Vercel's DNS instructions at your registrar.
2. Set `NEXT_PUBLIC_SITE_URL=https://your-domain` in Vercel and redeploy, so canonical URLs, sitemap and Open Graph use the real domain.
3. Add the site to [Google Search Console](https://search.google.com/search-console) (Domain property, verify with the DNS TXT record).
4. Submit the sitemap: `https://your-domain/sitemap.xml`.
5. Use URL Inspection on the home page and main service pages and request indexing.
6. Add the portfolio URL to LinkedIn, GitHub and X profiles for backlinks and consistent identity.

## SEO built in

- Per-page metadata: title, description, keywords, canonical URL, Open Graph and Twitter cards
- `sitemap.xml` (all pages, case studies, services) and `robots.txt`
- JSON-LD: Person + ProfessionalService (home), Service + FAQPage (service pages), CreativeWork (case studies), BreadcrumbList (inner pages)
- No AggregateRating schema until real reviews exist (Google does not show stars for self-published reviews)
- Semantic HTML, one H1 per page, image alt text, internal linking
- `public/llms.txt` summarizing who Tayyab is for AI search tools

## Content notes

- Resume download: `public/tayyab-ali-resume.pdf` (AI resume). Replace the file to update it.
- Photo: `public/tayyab-ali.jpg`.
- HP Happen and Sky Trade Auction case studies describe team work honestly without claiming specific modules; update `lib/data.ts` once exact modules are confirmed.
- Pricing: AI Chatbot from $1,500; AI Automation / Web App from $2,500; Website Redesign from £950; retainer from $300/month; 50% to start, 50% on launch.
