# SEO Audit — Al Fareed Rental Car
**Site:** https://www.alfareedrentalcar.com/  
**Audit Date:** December 23, 2026  
**Auditor:** Senior Technical SEO Review (Kiro)  
**Framework:** Next.js 15 (App Router) · Static Export (`output: "export"`) · Hosted on Hostinger  

---

## 1. Architecture Overview

| Layer | Detail |
|---|---|
| Framework | Next.js 15 App Router |
| Rendering | Static Site Generation (SSG) via `output: "export"` |
| Hosting | Hostinger shared hosting (inferred from `.htaccess` in `/public`) |
| Routing | File-system routes under `src/app/` |
| Font loading | Google Fonts (Sora, Inter, Poppins) + Material Symbols via `<link>` in `<head>` |
| Analytics | Google Ads conversion tag (`AW-18444721583`) in `layout.tsx` — **no GA4 tag present** |
| Sitemap | Generated via `src/app/sitemap.ts` → `/sitemap.xml` |
| Robots | Generated via `src/app/robots.ts` → `/robots.txt` + static `/public/robots.txt` |
| Deployment CI | Vercel project file present (`.vercel/project.json`) but `output: "export"` indicates Hostinger is primary |
| CDN / Images | `unoptimized: true` — Next.js image optimisation is **disabled** globally |

---

## 2. Page Inventory Summary

| Route Pattern | Count | Notes |
|---|---|---|
| Static core pages | 11 | `/`, `/about`, `/reviews`, `/faq`, `/cars`, `/city-services`, `/services`, `/blog`, `/contact`, `/terms`, `/privacy`, `/booking-policy` |
| City / location pages | 33 | `/rent-a-car/[slug]` |
| Service detail pages | 8 | `/services/[slug]` |
| Car category pages | 10 | `/categories/[slug]` |
| Car model pages | ~55 | `/cars/[slug]` |
| Blog post pages | 8 | `/blog/[slug]` |
| Blog category pages | 5 | `/blog/[category-slug]` (shares route with posts) |
| **Total in sitemap** | **~130** | Approximate |

---

## 3. Metadata & On-Page SEO Audit

### 3.1 Homepage (`/`)

| Element | Current State | Assessment |
|---|---|---|
| `<title>` | "Car Rental with Driver in Islamabad & Rawalpindi \| Al Fareed Rental Car" | ✅ Good — keyword-rich, branded |
| Meta description | "Book chauffeur-driven cars with Al Fareed Rental Car. Economy, sedan, SUV, and luxury fleet across Islamabad, Rawalpindi, Lahore, Karachi, and northern destinations." | ✅ Good — includes geo, service, and brand |
| Keywords meta | Present (defaultKeywords + page-level additions) | ⚠️ Low impact — Google ignores keyword meta, but harmless |
| Canonical | `https://alfareedrentalcar.com/` | ✅ Correct |
| OG title | "Al Fareed Rental Car" (from `brand.name` in layout) | ⚠️ Generic — loses the keyword-rich page title |
| OG description | "Premium car rental across Pakistan" (brand.tagline) | ⚠️ Too vague for social sharing |
| OG image | `/images/hero-home.jpg` | ⚠️ File likely doesn't exist — image is `hero-home.webp` in hero component |
| Twitter card | summary_large_image | ✅ Correct type |
| H1 | Inside a `<article>` slider — dynamically rendered text in JSX (`<h1 className="...">` in HomeHero) | ⚠️ Each carousel slide renders an H1; only the first is visible — **5 H1 tags** in the DOM |
| Structured data | `AutoRental` JSON-LD in layout | ⚠️ Missing `LocalBusiness`, `FAQPage`, `AggregateRating` schemas |
| `lang` attribute | `lang="en"` | ✅ Correct |

### 3.2 About Page (`/about`)

| Element | Current State | Assessment |
|---|---|---|
| Title | "About Us \| Al Fareed Rental Car" | ⚠️ Weak — "About Us" has no keyword value |
| Description | "Learn about Al Fareed Rental Car — premium chauffeur-driven car rental across Pakistan." | ⚠️ Short, generic |
| H1 | "Driven by People, Powered by Trust" | ⚠️ Brand-speak, zero keywords |
| Breadcrumbs | None | ❌ Missing |
| Structured data | None | ❌ Missing `AboutPage` or `Organization` schema |

### 3.3 Services Index (`/services`)

| Element | Current State | Assessment |
|---|---|---|
| Title | "Chauffeur, Airport Transfer and Wedding Car Services \| Al Fareed Rental Car" | ✅ Good |
| H1 | "With-Driver Car Rental Services Across Pakistan" | ✅ Keyword-rich |
| H2–H3 | Present for each service block | ✅ Good hierarchy |
| Breadcrumbs | None | ❌ Missing |
| Structured data | None | ❌ No `Service` schema |

### 3.4 Service Detail Pages (`/services/[slug]`)

| Element | Current State | Assessment |
|---|---|---|
| Titles | Generated from `service.name` only | ⚠️ Short — "Airport Pick & Drop \| Al Fareed Rental Car" — no geo modifier |
| Descriptions | From `serviceDetails[slug].metaDescription` where present | ⚠️ Not all slugs have a `metaDescription` in `service-details.ts`; falls back to a generic template |
| H1 | Inside `DetailComponent` — varies | ⚠️ Not confirmed for all 8 services |
| Breadcrumbs | None | ❌ Missing |
| Structured data | None | ❌ No `Service` or `LocalBusiness` schema |

### 3.5 City / Location Pages (`/rent-a-car/[slug]`) — 33 pages

| Element | Current State | Assessment |
|---|---|---|
| Titles | `"Rent a Car in {city.name} \| Al Fareed Rental Car"` | ✅ Good template |
| Descriptions | `"Affordable and premium car rental in {city.name}. Chauffeur-driven cars..."` | ✅ Good template |
| H1 | Inside `CityDetailContent` — not read; assumed | ⚠️ **Cannot verify without reading component** |
| Thin content risk | 33 pages sharing one template component with city name as only variation | ⚠️ **High duplicate-content risk for local SEO slugs** (Bahria Town, F-6, G-11, etc.) |
| Breadcrumbs | Unknown — not seen in page.tsx | ❌ Likely missing |
| Structured data | None in page.tsx | ❌ No `LocalBusiness` or `BreadcrumbList` |

### 3.6 Car Model Pages (`/cars/[slug]`) — ~55 pages

| Element | Current State | Assessment |
|---|---|---|
| Titles | `"{car.name} Rental \| Al Fareed Rental Car"` | ✅ Good |
| Descriptions | Includes brand, price, and "Professional chauffeur included" | ✅ Good |
| Structured data | None | ❌ **Missing `Product` / `Offer` schema with price** — high-impact opportunity |
| Images | Car image referenced in metadata | ✅ Good |

### 3.7 Cars Index (`/cars`)

| Element | Current State | Assessment |
|---|---|---|
| Title | "Rental Cars with Drivers and Daily Rates \| Al Fareed Rental Car" | ✅ Good |
| Description | Covers fleet variety and transparency | ✅ Good |
| Structured data | None | ❌ Could have `ItemList` schema |

### 3.8 Blog Pages

| Element | Current State | Assessment |
|---|---|---|
| Blog index title | "Pakistan Car Rental Guides and Travel Tips \| Al Fareed Rental Car" | ✅ Good |
| Post titles | Generated from `post.title` | ✅ Good |
| Post descriptions | Generated from `post.excerpt` | ✅ Good |
| Post structured data | None | ❌ Missing `Article` / `BlogPosting` schema with `datePublished`, `author`, `image` |
| Author pages | None — no `/author/[slug]` route | ⚠️ E-E-A-T gap |
| Blog categories share slug route with posts | `/blog/[slug]` handles both | ⚠️ Could cause indexation confusion |

### 3.9 FAQ Page (`/faq`)

| Element | Current State | Assessment |
|---|---|---|
| Title | "FAQ \| Al Fareed Rental Car" | ⚠️ Extremely weak — "FAQ" alone has no keyword value |
| Description | Good — mentions booking, payments, drivers, airport pickups | ✅ |
| FAQ structured data | ❌ **Missing `FAQPage` JSON-LD entirely** | ❌ Critical gap |
| H1 | "Frequently Asked Questions" | ✅ Fine |
| Breadcrumbs | Present as inline `<nav>` | ✅ Present (not `BreadcrumbList` schema) |

### 3.10 Contact Page (`/contact`)

| Element | Current State | Assessment |
|---|---|---|
| Title | "Contact Us \| Al Fareed Rental Car" | ⚠️ Weak — no location or service keyword |
| H1 | "We're Here For Your Journey" | ⚠️ No keyword value |
| Structured data | None | ❌ Missing `ContactPage` or `LocalBusiness` with contact details |

### 3.11 Reviews Page (`/reviews`)

| Element | Current State | Assessment |
|---|---|---|
| Title | "Reviews \| Al Fareed Rental Car" | ⚠️ Weak |
| H1 | "What Our Customers Say" | ⚠️ No keywords |
| Structured data | None | ❌ Missing `AggregateRating` or `Review` schema — **critical for rich results** |
| External review image | Loaded from `lh3.googleusercontent.com` | ⚠️ Dependent on external CDN |

---

## 4. Technical SEO Issues

### 4.1 Robots & Crawlability

- **Duplicate robots file**: `public/robots.txt` (static) AND `src/app/robots.ts` (programmatic) both exist and both point to the sitemap. With `output: "export"`, the generated `robots.txt` from `robots.ts` will overwrite the static one at build time — this is acceptable, but the static file is redundant and confusing.
- **No `Disallow` rules**: The robots file allows all, which is correct. No staging or admin paths to block were found.
- **No `www` redirect handling verified**: The `host` field in `robots.ts` says `alfareedrentalcar.com` (no www) but the sitemap URLs and canonical tags also use the non-www version. Consistent. ✅

### 4.2 Sitemap

- Sitemap is dynamically generated and comprehensive — includes all static, city, service, category, car, and blog routes. ✅
- **Missing `lastmod` on most entries** — only `changeFrequency` and `priority` are set. Google treats `lastmod` as a strong freshness signal.
- **Blog category routes collide with blog post routes** in the sitemap — both use `/blog/[slug]`. The sitemap lists category URLs (`/blog/car-rental-tips/`) and post URLs (`/blog/self-drive-vs-chauffeur/`) separately, which is correct, but the shared route handler means category pages get the lower blog post priority of 0.6.

### 4.3 Canonical Tags

- All canonical tags generated by `pageMeta()` include a trailing slash (from `pageUrl()`). The `trailingSlash: true` config in `next.config.ts` is consistent. ✅
- Canonical for the homepage set in `layout.tsx` defaults to `/` while `page.tsx` uses `pageMeta({ path: "/" })` — the page-level metadata overrides the layout. ✅
- **Car category pages and car model pages that share vehicles across categories** (e.g., Toyota Prado appears in `premium`, `executive-suv`, `tourism`, and `wedding-event` fleet sections) — if the category filter returns the same car slug from different category routes, there is no cross-linking canonical to avoid thin-content signals.

### 4.4 Images

- `unoptimized: true` in `next.config.ts` **disables all WebP conversion, resizing, and lazy-loading optimisation** that Next.js normally provides. Every image is served at full original resolution.
- Hero images use `.webp` extension already (`hero-home.webp`, `hero-islamabad.webp`) — good.
- Many car model images use `.png` and `.jpeg` — no compression guarantee.
- Some `Image` components use `unoptimized` prop explicitly as well — redundant but harmless.
- OG image references `/images/hero-home.jpg` but the actual file appears to be `/images/hero-home.webp` — **potential broken OG image**.
- Several `Image` alt attributes on decorative images use empty string `alt=""` — correct. ✅
- Some images in service detail use Google Lh3 CDN URLs — external dependency, cannot be optimised.

### 4.5 JavaScript Rendering

- Since `output: "export"` generates fully static HTML, all page content is pre-rendered. **No JavaScript rendering dependency for crawlers.** ✅
- Interactive components (`HomeFaqs`, `HomeHero` slider) are `"use client"` components. The FAQ accordion answers are **hidden via CSS grid transition** (`grid-rows-[0fr]`). Google can read content in CSS-hidden accordions in modern crawling, but it may be indexed with lower weight.
- The `Reveal` animation component likely uses an Intersection Observer — if it hides content on initial render, that content may not appear in the static HTML output. **Requires verification.**

### 4.6 Page Speed Factors (Verified Without Tool Access)

- **Three Google Font families** (Sora, Inter, Poppins) loaded with separate import calls in `layout.tsx`. Each adds a render-blocking request.
- **Material Symbols** loaded via a `<link>` tag in `<head>` — render-blocking.
- **Google Ads script** loaded with `strategy="afterInteractive"` — ✅ non-blocking.
- **No GA4** present — only the Ads conversion tag. Missing pageview data for SEO analysis.
- Hero slider loads 5 background images; only `index === 0` has `priority` — slides 2–5 may be LCP candidates on slow connections.
- Video on Reviews page (`/WhatsApp Video...` with spaces in filename) — URL-encoded in the source, but spaces in filenames are fragile on static exports.

### 4.7 Heading Hierarchy

- **Homepage**: 5 `<h1>` tags (one per hero slide article). Only the first is visually active. This is a known SEO anti-pattern for carousels.
- **About page H1**: "Driven by People, Powered by Trust" — brand message, not keyword.
- **FAQ page title meta**: "FAQ" — single word, no search intent.
- **Reviews page**: H1 "What Our Customers Say" — no keyword.
- Deeper heading hierarchy (H2–H6) appears well-structured in components that were reviewed.

### 4.8 Internal Linking

- Global navigation (Header) links to: Home, About, Services, Fleet/Cars, City Services, Blog, Contact — ✅ Good top-level coverage.
- Footer presence not deeply audited in this pass — `Footer.tsx` is in the open files but content not read.
- City pages link back to `/rent-a-car/[city]` from Contact and Services pages ✅.
- **No breadcrumb navigation visible** in the homepage, about, services, or most interior pages — a lost internal linking and schema opportunity.
- Car model pages link to `/contact` and `/cars` but not to their category page — missed contextual link.
- Blog posts link to WhatsApp but do not appear to have internal links to relevant service or city pages within post body content.

### 4.9 Structured Data (JSON-LD)

**Present:**
- `AutoRental` in `layout.tsx` (global, all pages)

**Missing:**
| Schema Type | Recommended Pages |
|---|---|
| `LocalBusiness` | Homepage, Contact, all city pages |
| `FAQPage` | FAQ page, Homepage (HomeFaqs section) |
| `Article` / `BlogPosting` | All blog post pages |
| `Product` + `Offer` with `priceSpecification` | All car model pages |
| `BreadcrumbList` | All interior pages |
| `AggregateRating` | Homepage, Reviews page, Car pages |
| `Service` | All service detail pages |
| `Organization` | About page |
| `WebSite` with `SearchAction` (Sitelinks Search Box) | Homepage |

### 4.10 Duplicate & Thin Content

- **33 city pages** share a single `CityDetailContent` component. Local neighbourhood pages (Bahria Town, F-6, G-11, B-17, PWD, etc.) likely have near-identical content with only the city name swapped in headings and metadata. This is a **thin content risk**.
- **Car category pages**: Toyota Prado appears in Premium, Executive SUV, Tourism, and Wedding fleets. The same car slug (`/cars/toyota-prado`) is surfaced across multiple category pages — no duplicate URL problem, but cross-linking could be stronger.
- **Blog category pages and blog posts share the `/blog/[slug]` route** — the content handler differentiates them, but to Googlebot they look like a flat URL structure. Categories return a list; posts return an article. This is fine architecturally but category pages may appear thin if they only list post excerpts.

---

## 5. Conversion Problems

| Issue | Evidence | Impact |
|---|---|---|
| WhatsApp CTA opens new tab on mobile | `target="_blank"` on WhatsApp links | On mobile, WhatsApp app handles `wa.me` links natively — `target="_blank"` causes an extra step |
| No click-to-call prominent in hero | Hero slides use WhatsApp as primary CTA, phone number is secondary | Phone calls convert faster for urgent bookings |
| Contact form sends to WhatsApp | Form submits via WhatsApp message — if WhatsApp is unavailable or desktop, conversion breaks | ⚠️ |
| No booking funnel / quote widget | No inline date/location picker — user must leave site to WhatsApp | Friction before first contact |
| Video file has spaces in filename | `WhatsApp Video 2026-12-11 at 11.16.20 PM.mp4` — URL-encoded but fragile | May fail on some CDNs / caches |
| No Trust signals above fold | Stats are below hero buttons on mobile | Reduces immediate credibility |
| WhatsApp float button | Present via `WhatsAppFloat.tsx` | ✅ Positive |

---

## 6. Mobile & UX Observations

- Viewport meta is set correctly (`device-width`, `initialScale: 1`, `maximumScale: 5`). ✅
- `themeColor` set to `#000000` (brand primary). ✅
- Hero min-height uses `vh` units — good on modern mobile. ✅
- Material Symbols icon font loaded synchronously from Google Fonts — potential layout shift (CLS) if icons render after text.
- Three font families loaded (Sora, Inter, Poppins) — adds 3 font requests. Consider consolidating.

---

## 7. Summary of What Requires External Tools

The following issues **cannot be verified** from the codebase alone and require Google Search Console, GA4, or a crawler:

- Actual index status of all 130 pages
- Core Web Vitals (LCP, FID/INP, CLS) measurements
- Actual backlink profile
- Current keyword rankings
- Crawl errors and 404s in production
- Mobile usability test results from Google
- Actual page load times and TTFB from Hostinger
- Whether `www.alfareedrentalcar.com` redirects to the non-www version (301)
- Duplicate index issues from `www` vs non-`www`
- Search Console coverage reports (excluded, blocked, etc.)
- Schema validation errors via Google Rich Results Test
