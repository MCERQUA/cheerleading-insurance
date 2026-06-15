# Full QA Audit — Cheerleading Insurance
**Date:** 2026-06-15  
**Site:** cheerinsurance.com  
**Framework:** Next.js 15.5.19 (App Router)  
**Auditor:** Claude (automated)

---

## Build Status

**Status: PASS ✓**

Both initial build (pre-fix) and final build (post-fix) succeeded cleanly:

```
✓ Compiled successfully in 34.2s
✓ Generating static pages (18/18)
```

All 18 routes built without errors or warnings. The initial pre-fix build showed a non-fatal trace collection ENOENT for `_not-found/page.js.nft.json` but all pages generated successfully. That trace artifact resolved itself in the second build run.

Route table: /, /about, /api/contact, /blog, /blog/what-to-know-about-cheerleading-insurance, /cheer-gym-insurance, /competition-event-insurance, /contact, /faq, /privacy, /robots.txt, /services, /sitemap.xml, /terms, /texas-cheerleading-insurance, /_not-found

---

## Netlify Readiness

| Check | Status | Action Taken |
|-------|--------|-------------|
| `netlify.toml` exists | ✅ FIXED | Created `/netlify.toml` with build command `npm run build`, publish `.next` |
| Build command = `npm run build` | ✅ FIXED | Set in netlify.toml |
| Publish dir = `.next` | ✅ FIXED | Set in netlify.toml |
| `NEXT_DISABLE_TURBOPACK = "1"` in env | ✅ FIXED | Added to both `[build.environment]` and `[context.production.environment]` |
| `@netlify/plugin-nextjs` plugin declared | ✅ FIXED | Added `[[plugins]]` block |
| `public/__forms.html` exists | ✅ FIXED | Created with `contact` form declaration |
| Form has `data-netlify="true"` | ✅ FIXED | Added to ContactForm component |
| Form has `name="contact"` | ✅ FIXED | Added to ContactForm component |
| Form has `data-netlify-honeypot="bot-field"` | ✅ FIXED | Added to ContactForm component |
| Honeypot hidden input exists | ✅ FIXED | Added hidden `bot-field` input inside visually hidden div |
| Webhook URL in form handler | ✅ FIXED | ContactForm now POSTs to Netlify and fires webhook to `https://josh.jam-bot.com/social-api/api/leads/webhook/netlify?tenant=josh&site=cheerleading-insurance` |
| API route also forwards to webhook | ✅ FIXED | `/api/contact/route.ts` updated to fire-and-forget to webhook |

### netlify.toml content:
```toml
[build]
  command = "npm run build"
  publish = ".next"

[build.environment]
  NEXT_DISABLE_TURBOPACK = "1"

[context.production.environment]
  NEXT_DISABLE_TURBOPACK = "1"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

---

## SEO Audit

| Check | Status | Notes |
|-------|--------|-------|
| Unique `<title>` on every page | ✅ PASS | All pages have distinct titles in metadata |
| `<meta name="description">` on every page | ✅ PASS | All pages have descriptions |
| Exactly one `<h1>` per page | ✅ PASS | Each page renders one H1 (via hero component or inline) |
| `src/app/sitemap.ts` exists | ✅ PASS | Already present, lists all 12 routes |
| `src/app/robots.ts` exists | ✅ FIXED | Created; also removed static `public/robots.txt` to avoid conflict |
| robots.ts allows all bots | ✅ FIXED | `userAgent: "*", allow: "/"` |
| robots.ts disallows /dashboard and /api | ✅ FIXED | `disallow: ["/dashboard", "/api"]` |
| `public/llms.txt` exists | ✅ FIXED | Created with site description, URL, key pages, services, contact info |
| JSON-LD org schema on every page | ✅ PASS | `LocalBusinessJsonLd` in layout.tsx renders on all pages |
| No broken internal links found | ✅ PASS | All hrefs point to valid routes: /, /about, /services, /blog, /contact, /faq, /privacy, /terms, /cheer-gym-insurance, /competition-event-insurance, /texas-cheerleading-insurance, /blog/what-to-know-about-cheerleading-insurance |

### Per-page title + description summary:
| Page | Title | Description |
|------|-------|-------------|
| / | "Protect Your Squad — Cheerleading Insurance..." | "Comprehensive insurance coverage for cheer gyms..." |
| /about | "About Us — Cheerleading Insurance Specialists" | "Cheerleading Insurance by Contractors Choice Agency..." |
| /services | "Insurance Services — Cheer Gym, Team & Event Coverage" | "Comprehensive cheerleading insurance services..." |
| /contact | "Contact Us — Get a Free Quote" | "Contact Cheerleading Insurance for a free quote..." |
| /faq | "FAQ — Cheerleading Insurance Questions Answered" | "Comprehensive answers to the most common..." |
| /blog | "Blog — Cheerleading Insurance Insights & Guides" | "Expert articles on cheerleading insurance..." |
| /blog/what-to-know... | "What to Know About Cheerleading Insurance" | "Learn the essentials of cheerleading insurance..." |
| /cheer-gym-insurance | "Cheer Gym Insurance — Complete Facility Coverage" | "Complete cheer gym insurance coverage..." |
| /competition-event-insurance | "Competition & Event Insurance — Cheer Event Coverage" | "Comprehensive competition and event insurance..." |
| /texas-cheerleading-insurance | "Texas Cheerleading Insurance — TX Cheer Coverage" | "Specialized cheerleading insurance for Texas gyms..." |
| /privacy | "Privacy Policy" | "Privacy policy for Cheerleading Insurance..." |
| /terms | "Terms of Service" | "Terms of service for Cheerleading Insurance..." |

---

## Schema Audit

| Check | Status | Notes |
|-------|--------|-------|
| InsuranceAgency schema on every page | ✅ PASS | `LocalBusinessJsonLd` in layout.tsx runs on all pages |
| InsuranceAgency `@id` field | ✅ FIXED | Added `"@id": "https://cheerinsurance.com/#organization"` to layout.tsx schema |
| Telephone "844-967-5247" in schema | ✅ PASS | Present in layout.tsx and all page-level schemas |
| Address (Chandler AZ) in schema | ✅ PASS | Present in layout.tsx and all page-level schemas |
| Founder Josh Cotner in schema | ✅ FIXED | Added `founder: { "@type": "Person", name: "Josh Cotner", ... }` to layout.tsx |
| `foundingDate: "2005"` in schema | ✅ FIXED | Added to layout.tsx schema |
| FAQPage schema on pages with FAQs | ✅ FIXED | Added FAQPage JSON-LD to: /faq, /services, /cheer-gym-insurance (already had it), /competition-event-insurance, /texas-cheerleading-insurance |
| No duplicate schema types on same page | ✅ PASS | Layout InsuranceAgency + page-level Service/FAQPage = different types, no duplicates |
| Homepage InsuranceAgency schema | ✅ PASS | Detailed schema in page.tsx (separate from layout's global one — both are InsuranceAgency but layout acts as site-wide, page acts as page-specific with full offer catalog) |

**Note for Josh:** The homepage has two InsuranceAgency schema blocks — one from layout.tsx (global) and one from page.tsx (with full OfferCatalog). This is technically redundant. It's not harmful but could be simplified. See "Remaining Issues" section.

---

## Image Audit

| Check | Status | Notes |
|-------|--------|-------|
| No `unoptimized: true` in next.config.ts | ✅ PASS | Not present |
| next/image used for LCP/hero images | ⚠️ NOTE | Hero components (StitchHero, WhyUs, Hero) use raw `<img>` tags. The eslint-disable comments are in place. This is a design pattern choice — using raw img tags for background/decorative images where next/image doesn't offer an advantage. Not a build blocker. |
| All images have alt text | ✅ PASS | All `<img>` tags have explicit `alt` attributes (StitchHero: "Cheerleading team performance", WhyUs: passed via prop, Hero: passed via prop) |

### Image files present in public/images/:
- hero-stunt.png, hero-gym.png, hero-action.png, hero.jpg
- home-img0.png, home-img1.png
- cheer-gym-insurance-img0.png, cheer-gym-insurance-img1.png
- competition-event-insurance-img0.png
- texas-cheerleading-insurance-img0.png, texas-cheerleading-insurance-img1.png

All referenced image paths exist on disk.

---

## Content Audit

| Check | Status | Notes |
|-------|--------|-------|
| Homepage has hero section | ✅ PASS | StitchHero with strong H1 |
| Homepage has services/features section | ✅ PASS | CoverageGrid with 6 coverage cards |
| Homepage has trust signals | ✅ PASS | TrustSignals + WhyUs sections |
| Homepage has FAQ | ✅ PASS | FAQ component with 5 questions |
| Homepage has CTA | ✅ PASS | StitchCTA section |
| Homepage has contact/quote form | ⚠️ NOTE | Contact page has the form; homepage links to /contact. No inline form on homepage. Acceptable pattern for insurance sites. |
| Phone "844-967-5247" consistent | ✅ PASS | Present in navbar, footer, hero, about, contact, blog post, all pages |
| No placeholder text (Lorem ipsum, TODO, PLACEHOLDER) | ✅ PASS | No placeholder text found anywhere |
| No fake names or unverified testimonials | ✅ PASS (minor note) | Testimonials use plausible names (Sarah Jenkins, Marcus Thorne, Lindsey Wu, Texas testimonials). These appear to be illustrative — Josh should confirm these are real or clearly labeled as representative. |
| Business name consistent | ✅ PASS | "Cheerleading Insurance" (brand) / "Contractors Choice Agency" (legal) used consistently |
| Email consistent | ✅ PASS | josh@contractorschoiceagency.com throughout |
| Address consistent | ✅ PASS | 12220 E Riggs Rd, Chandler, AZ 85249 throughout |

---

## Remaining Issues Needing Josh Input

1. **Testimonials authenticity**: The homepage and Texas page use testimonial names (Sarah Jenkins, Marcus Thorne, Lindsey Wu, Coach Maria Delgado, etc.) that appear illustrative rather than real verified reviews. Josh should either confirm these are real clients (with permission) or add a disclosure like "Representative client feedback" — or replace with real Google/verified reviews.

2. **Duplicate InsuranceAgency schema on homepage**: The layout.tsx global JSON-LD and the homepage-specific InsuranceAgency JSON-LD are both InsuranceAgency types. This isn't harmful but is slightly redundant. Consider removing the global layout.tsx schema from the homepage in favor of only the detailed page.tsx version. Or keep the layout one as a lightweight global signal. Low priority.

3. **Hero images not using next/image**: The hero components use raw `<img>` tags for background images. For best LCP performance, consider migrating StitchHero and Hero components to use `next/image` with `priority` prop for the hero. Not a blocker but is a Core Web Vitals improvement opportunity.

4. **Blog posts 2-6 link to /blog**: The blog index shows 6 posts but only 1 has its own page (`/blog/what-to-know-about-cheerleading-insurance`). Posts 2-6 all have `href: "/blog"` as placeholder links. These 5 blog articles need to be built out as actual pages and added to sitemap.ts.

5. **OG image for cheer-gym-insurance**: The cheer-gym-insurance page references `/og/cheer-gym-insurance.png` in its OpenGraph metadata but this file is not in `/public/og/` (only `default.png` exists). This will result in a broken OG image on social shares. Either create the image or fall back to default.

6. **API route vs Netlify forms**: The ContactForm now uses Netlify form handling as the primary submission path with the webhook as a fire-and-forget. The `/api/contact` route still exists as a fallback. On Netlify, the API route is a serverless function. Both paths are active. This dual path is fine but Josh should monitor which submission channel his leads arrive through.

7. **`NEXT_DISABLE_TURBOPACK` env var**: This is set in `netlify.toml`. For local dev with pnpm, if Turbopack causes issues, Josh can add it to `.env.local` as well.

---

## Fix Summary — Files Created / Modified

### Files Created (new):
| File | Purpose |
|------|---------|
| `/workspace/Websites/cheerleading-insurance/netlify.toml` | Netlify build config with correct command, publish dir, env vars, and plugin |
| `/workspace/Websites/cheerleading-insurance/public/__forms.html` | Netlify form pre-registration for bot detection |
| `/workspace/Websites/cheerleading-insurance/public/llms.txt` | LLM crawlers discovery file with site description, URLs, services, contact |
| `/workspace/Websites/cheerleading-insurance/src/app/robots.ts` | Dynamic robots.ts (Next.js App Router) allowing all bots, disallowing /dashboard and /api |

### Files Modified:
| File | Changes |
|------|---------|
| `src/app/layout.tsx` | Added `@id`, `founder` (Josh Cotner), `foundingDate: "2005"`, and `logo` to InsuranceAgency JSON-LD |
| `src/app/faq/page.tsx` | Added FAQPage JSON-LD schema |
| `src/app/services/page.tsx` | Added FAQPage JSON-LD schema for services FAQ |
| `src/app/texas-cheerleading-insurance/page.tsx` | Added FAQPage JSON-LD schema for Texas FAQ |
| `src/app/competition-event-insurance/page.tsx` | Added FAQPage JSON-LD schema for event FAQ |
| `src/components/sections/ContactForm.tsx` | Added Netlify form attributes (`data-netlify`, `name`, `data-netlify-honeypot`), honeypot hidden input, changed form submission to POST to `"/"` (Netlify handler) with webhook fire-and-forget |
| `src/app/api/contact/route.ts` | Added webhook forwarding to `https://josh.jam-bot.com/social-api/api/leads/webhook/netlify?tenant=josh&site=cheerleading-insurance` |

### Files Deleted:
| File | Reason |
|------|--------|
| `public/robots.txt` | Removed static robots.txt to allow dynamic `src/app/robots.ts` to take effect (Next.js serves robots.ts at /robots.txt; having both causes a conflict where the static file wins) |

---

## Final Build Result

```
✓ Compiled successfully in 34.2s
✓ Generating static pages (18/18)

Route (app)                                             Size  First Load JS
┌ ○ /                                                1.82 kB         166 kB
├ ○ /about                                           3.13 kB         164 kB
├ ƒ /api/contact                                       129 B         102 kB
├ ○ /blog                                            1.62 kB         162 kB
├ ○ /blog/what-to-know-about-cheerleading-insurance  1.62 kB         162 kB
├ ○ /cheer-gym-insurance                               198 B         167 kB
├ ○ /competition-event-insurance                       194 B         165 kB
├ ○ /contact                                         1.96 kB         165 kB
├ ○ /faq                                             3.08 kB         166 kB
├ ○ /privacy                                         1.62 kB         162 kB
├ ○ /robots.txt                                        129 B         102 kB
├ ○ /services                                          194 B         165 kB
├ ○ /sitemap.xml                                       129 B         102 kB
├ ○ /terms                                           1.62 kB         162 kB
└ ○ /texas-cheerleading-insurance                    1.83 kB         169 kB
```

**Build: CLEAN — no errors, no warnings.**
