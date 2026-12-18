# Affection The DJ Academy – Website (Next.js 15)

Live domain: https://djacademy.djglory.in

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```
Deploy on Vercel (recommended): import the folder, keep the defaults, then point `djacademy.djglory.in` to Vercel in your DNS.

## Edit content
All business details live in **`lib/site.ts`** (phones, address, fees, modules, FAQ, founder credits).
City pages: **`lib/cities.ts`** · Guides: **`lib/articles.ts`**. Change once, the whole site updates.

## Pages
| URL | What it is |
|---|---|
| `/` | Home |
| `/dj-course` | Full course: 6 modules, level tests, weekly routine |
| `/dj-course/ahmedabad` … `/mehsana` | 8 city pages, each with its own travel, scene and tips |
| `/studio` | Pioneer DJ / Denon DJ gear + software |
| `/fees` | Fee plans, payment modes, earn-your-fee-back |
| `/certificate` | Denon DJ certificate |
| `/about` | DJ Glory |
| `/contact` | Address, map, WhatsApp demo form |
| `/dj-simulator` | Free 2-deck browser simulator (Web Audio, no files) |
| `/dj-tools` | BPM/pitch %, bar timer, Camelot matcher |
| `/dj-skill-test` | 10-question level test |
| `/learn` + 6 guides | Knowledge Hub |

Old URLs `/courses`, `/simulator`, `/skill-test`, `/tools`, `/knowledge-hub` redirect (301) to the new ones, so existing Google rankings carry over.

## SEO built in
- Unique title + meta description + canonical on every page
- Schema.org JSON-LD: EducationalOrganization + LocalBusiness, Course (with both fee offers), FAQPage, BreadcrumbList, Article, Person (DJ Glory), WebApplication (simulator)
- `sitemap.xml`, `robots.txt`, web manifest, Open Graph/Twitter image
- Fully static pages (fast Core Web Vitals), AVIF/WebP images, self-hosted fonts
- City pages written with real, different content per city (Google penalises copy-paste "doorway" pages, so these are deliberately useful, not keyword lists)
- No fake reviews or ratings in schema (that breaks Google's rules)

## After launch: SEO checklist
1. Google Search Console: add `djacademy.djglory.in`, submit `/sitemap.xml`, request indexing for `/`, `/dj-course`, `/dj-course/ahmedabad`.
2. Academy Google Business Profile: set the website to `https://djacademy.djglory.in`, category "DJ school" / "Music school", and add the course as a Product/Service with the price.
3. Ask every current and past student for a Google review (the biggest local-ranking factor). Never offer rewards for reviews.
4. Link to the academy from djglory.in (header/footer) and from Instagram bio.
5. Keep the name, address and phone exactly the same everywhere (website, GBP, Justdial, Instagram).
6. Add one new guide to `/learn` each month.
7. Replace the placeholder images (see below) with real photos: real photos of the studio and students rank and convert better than any AI image.

## Images
`public/images/` holds code-generated stage-light placeholders plus the real CDJ-3000X/DJM-A9 photo and logo from your catalogue.
Replace them with your own photos or AI images **using the same file names**. AI prompts: see `AI-IMAGE-PROMPTS.md`.
