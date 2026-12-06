# The Royal Event Empire — Website

Website for **The Royal Event Empire**, an event and wedding planning company in Najafgarh, New Delhi.

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS v4, Framer Motion,
React Hook Form + Zod, Lucide icons and `next/image`.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

```bash
npm run build && npm start   # production build
npm run lint
```

## Pages

| Route | Page |
| --- | --- |
| `/` | Home: hero, intro, services, signature, gallery, why us, process, reviews, location, CTA |
| `/about` | About Us (owner story and history are placeholders) |
| `/services` | All services |
| `/services/wedding-planning` | Wedding Planning |
| `/services/wedding-decoration` | Wedding Decoration |
| `/services/haldi-mehendi` | Haldi & Mehendi Events |
| `/services/engagement-reception` | Engagement & Reception |
| `/services/birthday-party-decoration` | Birthday Party Decoration |
| `/services/corporate-events` | Corporate Events |
| `/gallery` | Filterable gallery with lightbox |
| `/contact` | Enquiry form, contact options and map |
| `/privacy-policy`, `/terms` | Legal pages |
| `/sitemap.xml`, `/robots.txt` | Generated automatically |
| `/api/enquiry` | Enquiry form endpoint (POST) |

## Where to edit things

All business content is in `src/config/`. You don't need to touch components to update content.

| File | What it controls |
| --- | --- |
| `src/config/business.ts` | Name, phone, WhatsApp, address, hours, map, Google rating, review link, social links, owner story |
| `src/config/services.ts` | Service copy, FAQs, SEO titles and descriptions, related services, `published` flag |
| `src/config/images.ts` | Every photo on the site: file, alt text, illustrative flag, licence source |
| `src/config/gallery.ts` | Gallery items, categories, captions, layout spans, featured items on the home page |
| `src/config/navigation.ts` | Header, footer and legal navigation |
| `src/config/seo.ts` | Default title, description, keywords, site URL |
| `src/app/globals.css` | Design tokens: colours, fonts, radii, animation, spacing utilities |

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | **Yes, for production** | Live domain without a trailing slash. Used for canonical URLs, the sitemap, Open Graph tags and JSON-LD. The build warns when it is missing. |
| `NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS` | No | `true` (default) shows dashed "content to be added" boxes. Set it to `false` before launch. |
| `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` | One provider | Sends enquiries by email through [Resend](https://resend.com). |
| `ENQUIRY_WEBHOOK_URL` | One provider | Alternative: POSTs each enquiry as JSON to any HTTPS endpoint (Formspree, Make, Zapier, Google Apps Script, a CRM). |

### Setting up enquiry email (Resend)

1. Create a Resend account and verify your domain (Domains → Add domain, then add the DNS records it shows).
2. Create an API key and set `RESEND_API_KEY`.
3. Set `ENQUIRY_FROM_EMAIL` to an address on the verified domain, for example `The Royal Event Empire <enquiries@your-domain.com>`.
4. Set `ENQUIRY_TO_EMAIL` to the inbox that should receive enquiries. Separate several inboxes with commas.
5. Redeploy, then send a test enquiry from `/contact`.

**If no provider is configured, the form never pretends to succeed.** The API returns `503`, and the visitor sees a
message with a **WhatsApp button pre-filled with their details** and a call button. Delivery failures (`502`) and rate
limiting (`429`, 5 submissions per IP per 10 minutes) show the same fallback.

## Photography

The hero, bridal-entry and garden-birthday photos were supplied by the business (`source: "supplied"`). All other photos are **licensed demonstration images from Pexels** ([licence](https://www.pexels.com/license/): free for
commercial use). Each image's source page is recorded in `src/config/images.ts`. They are **not** events by The Royal
Event Empire, and the site says so wherever they appear as a portfolio (gallery, home collection, service pages,
lightbox captions).

To replace one with your own photo:

1. Add the file to `src/assets/images/`. Next.js creates AVIF/WebP and responsive sizes automatically.
2. Change the matching `import` in `src/config/images.ts` and update its `alt` text.
3. Set `illustrative: false` and `source: "own"`. The "illustrative" label then disappears for that photo.

Once every portfolio photo is your own, also remove or reword `IllustrativeNote` in
`src/components/sections/home/FeaturedCelebrations.tsx`.

## Pre-launch checklist for the business owner

- [ ] **Services:** confirm every service, description and FAQ in `src/config/services.ts`. Set `ownerVerified: true` on approved services and `published: false` on any you don't offer.
- [ ] **Photos:** replace the demonstration photos with real event photography (see above).
- [ ] **About page:** add the real owner story and history in `business.story`, or leave them blank and set placeholders to `false`.
- [ ] **Google rating:** check 5.0 / 15 reviews on the live Google Business Profile, then set `googleRating.verified: true`, `verifiedOn` and `profileUrl`. Until then the rating stays hidden. It is never added to structured data.
- [ ] **Review link:** add the Google "Ask for reviews" link as `googleReviewUrl`. Until then, "Share Your Experience" opens a Google Maps search for the business.
- [ ] **Testimonials:** show only genuine reviews, with the reviewer's permission.
- [ ] **Social links:** add real Instagram and Facebook URLs. Until then the footer shows "coming soon" labels, and nothing goes into JSON-LD `sameAs`.
- [ ] **Email:** add a public email address to `business.email` if you want one shown.
- [ ] **Map:** the embed uses the supplied coordinates. Optionally replace `maps.embedUrl` with the official "Share → Embed a map" URL from your Business Profile.
- [ ] **Legal pages:** have the Privacy Policy and Terms reviewed by a professional.
- [ ] **Environment:** set `NEXT_PUBLIC_SITE_URL`, configure an enquiry provider and set `NEXT_PUBLIC_SHOW_CONTENT_PLACEHOLDERS=false`.
- [ ] **After launch:** submit `/sitemap.xml` in Google Search Console and link the website from your Google Business Profile.

## SEO implementation

- Unique title, description and canonical URL for every page, built with `buildMetadata()` in `src/lib/metadata.ts`.
- Open Graph and Twitter `summary_large_image` tags on every page, using each page's own hero image.
- One `<h1>` per page and a semantic landmark structure.
- JSON-LD:
  - `LocalBusiness` on all pages. schema.org has no `EventPlanner` or `WeddingPlanner` type, so the generic type is used.
  - `WebSite` on all pages.
  - `Service` and `FAQPage` on service pages.
  - `BreadcrumbList` on inner pages.
- Structured data contains only verified facts: no ratings, reviews, prices or unverified profiles.
- `sitemap.xml` (13 URLs) and `robots.txt` (with `/api/` disallowed) are generated.
- Location keywords appear in natural contexts: headings, intros, FAQs and alt text.

## Accessibility and performance

- WCAG 2.2 AA is the target. axe-core reported zero violations on the audited pages at 1440px and 390px.
- Skip link, visible focus states and keyboard support throughout: modal, lightbox (arrow keys, Escape, swipe), drawer (focus trap, Escape) and FAQ.
- `prefers-reduced-motion` turns off smooth scrolling, decorative animation and Framer Motion transforms.
- Every page is prerendered statically. The hero image is preloaded; all other images lazy-load with blur placeholders and responsive `sizes`.
- Fonts are self-hosted through `next/font` (Cormorant Garamond and DM Sans).
- Colour contrast: coral and periwinkle buttons use charcoal text. `-deep` shades exist only for small text. The supplied muted grey `#6D6866` was darkened slightly to `#635E5C` so small text passes 4.5:1 on mint and periwinkle backgrounds.

## Project structure

```
src/
  app/                    routes, layout, sitemap, robots, icon, /api/enquiry
  assets/images/          optimised WebP photography
  components/
    animations/           Reveal and stagger helpers, MotionProvider, variants
    cards/                ServiceCard
    forms/                EnquiryForm, EnquiryModal (provider), EnquiryButton
    gallery/              Gallery (filters, grid, lightbox)
    icons/                brand SVG icons
    layout/               Header, Footer, Wordmark, FloatingContact
    sections/             page sections (home/ plus shared ones)
    seo/                  JsonLd, Breadcrumbs
    service/              ServicePageTemplate
    ui/                   Button, SectionHeading, PageHero, Faq, LegalPage, ContentPlaceholder
  config/                 business, services, images, gallery, navigation, seo
  lib/                    validation (Zod), whatsapp, metadata, enquiry delivery, cn
```
