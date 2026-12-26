# Permanent SEO Rules — Al Fareed Rental Car

**Scope:** Applies to all future SEO, metadata, content, routing, analytics, and deployment work in this repository (`https://alfareedrentalcar.com/`).  
**Last Updated:** `2026-12-25`

---

## Pre-Change Protocol (Mandatory)

Before making any major SEO change:

1. **Inspect existing implementations first** — check `src/lib/`, `src/app/`, `scripts/`, `public/.htaccess`, and `vercel.json` before adding new files or utilities.
2. **Explain potential conflicts** — identify collisions with existing routes, canonicals, redirects, `trailingSlash: true`, static export (`output: "export"`), `noindex` policies, or existing schema `@id` anchors.
3. **Avoid duplicate SEO systems** — always extend the single source of truth instead of creating parallel sitemaps, metadata builders, robots files, analytics helpers, or dashboards.

---

## The 17 Permanent SEO Rules

1. **Always use verified canonical URLs.**
   - Single canonical domain: `https://alfareedrentalcar.com/` (HTTPS, non-`www`, trailing slash).
   - Always generate URLs with `pageUrl()` / `absoluteUrl()` from `src/lib/seo.ts`. Never hardcode `http://`, `www.`, or legacy domains (`signaturerentacar.com`, `example.com`).

2. **Never invent business information or reviews.**
   - Use only verified NAP, phone, WhatsApp, pricing, fleet, and social data from `src/lib/brand.ts`, `src/data/cars.ts`, and `src/data/cities.ts`.
   - Never fabricate ratings, review counts, testimonials, prices, discounts, fuel rates, or addresses.

3. **Use unique metadata for indexable pages.**
   - Every indexable page must emit a unique `<title>`, `<meta name="description">`, canonical URL, Open Graph (`1200×630` JPEG in `/og/`), and Twitter/X card metadata via `pageMeta()` in `src/lib/seo.ts`.
   - Do not duplicate the brand name inside `<title>` or set a global `alternates.canonical` in `src/app/layout.tsx`.

4. **Maintain one clear H1 per important page.**
   - Each page must render a single semantic `<h1>` that clearly states the page topic (vehicle, service, city, guide, or brand). Keep secondary hero slides or cards at `<h2>` or lower.

5. **Avoid keyword stuffing and duplicate pages.**
   - Write natural, visitor-first copy. One primary topic/URL per intent. Never generate thin doorway copies or empty category archives.

6. **Maintain valid canonicals and redirects.**
   - Self-referencing canonicals on all indexable pages; zero canonical or `og:url` tags on error pages (`404.html`, `_not-found`).
   - All permanent redirects live in `public/.htaccess` (Hostinger/Apache) and `vercel.json` (Vercel parity). Every redirect must resolve in **1 hop (`301`)** with zero loops and preserve query strings. Never redirect unrelated missing pages to `/`.

7. **Automatically synchronize XML sitemaps.**
   - `src/lib/sitemap-builder.ts` is the single source of truth for `/sitemap.xml` and `/sitemaps/{pages,services,vehicles,locations,blogs}.xml` (including `<image:image>` entries).
   - Exclude `noindex` pages (`/terms/`, `/privacy/`, `/seo-dashboard/`) and error pages. Keep `/sitemap/` (HTML sitemap) and `/feed.xml` (RSS 2.0) driven from `src/data/`.

8. **Keep `llms.txt` and `robots.txt` updated.**
   - `src/app/robots.ts` is the single source of truth for `/robots.txt` (RFC 9309, no deprecated `Host:` directive; keep `/_next/`, `/images/`, and `noindex` pages crawlable).
   - `src/lib/llms-builder.ts` generates `/llms.txt` and `/llms-full.txt` automatically from verified site data.

9. **Use relevant structured data only.**
   - Reuse global `@id` anchors (`SCHEMA_IDS.business`, `SCHEMA_IDS.organization`, `SCHEMA_IDS.website`).
   - Emit only schema that matches visible page content (`Service`, `BreadcrumbList`, `FAQPage`, `BlogPosting`, `ItemList`, `CollectionPage`). Never add self-serving `AggregateRating` or unsupported `SearchAction`.

10. **Ensure important content is crawlable.**
    - Render key headings, links, prices, specs, FAQs, and copy in initial static HTML (`output: "export"`). Use standard crawlable `<a href="...">` / `<Link>` elements with trailing slashes.

11. **Preserve existing functionality.**
    - Run `npm.cmd run build` (including `scripts/sanitize-hostinger-paths.js` and `scripts/fix-seo-urls.js`) after changes to confirm TypeScript compilation, static export, and Hostinger path compatibility (no `$` segments left in `out/`).

12. **Prioritize mobile performance and accessibility.**
    - Store active media as right-sized WebP under `public/` (PNG/JPEG kept only for favicons, logos, and `/og/` social previews).
    - Set `fetchPriority="high"` on LCP hero images, `loading="lazy"` below the fold, accurate `alt` text, explicit `width`/`height` on non-`fill` images, accessible `<label>` / `aria-label` attributes, and 44px+ mobile touch targets.

13. **Maintain natural internal linking.**
    - Connect homepage ↔ services ↔ vehicles ↔ locations ↔ airport transfers ↔ blog guides using descriptive anchor text and breadcrumbs. Avoid orphan pages, broken links, and excessive forced links.

14. **Never fabricate analytics or ranking improvements.**
    - Report real measurements only. Keep GA4 tracking centralized in `src/lib/analytics.ts` with cooldown deduplication and unique `event_id`s. Never hardcode fake `G-` Measurement IDs or invent GSC clicks, impressions, CTR, or positions (standard 2–3 day GSC lag applies).

15. **Verify production deployments.**
    - Local `out/` verification is never proof of live status. After deploying to Hostinger `public_html/` (including hidden `.htaccess`) and purging `hcdn`, verify live HTTP status codes, content types, redirects, canonicals, structured data, OG tags, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/feed.xml`, `/sitemap/`, and `/404.html`.

16. **Protect credentials and customer information.**
    - Never commit `.env.local`, OAuth tokens, API keys, or customer PII. Run `scripts/seo-sync/sync-seo-data.mjs` strictly locally or in secure CI — never expose credentials in client-side code or `public/`.

17. **Prioritize qualified rental enquiries and confirmed bookings.**
    - Optimize for real conversions (WhatsApp quotes, phone calls, vehicle enquiries, and booking form submissions), not vanity traffic. Avoid unnecessary form friction, deceptive checkboxes, or inflated conversion counting.

---

## Single Sources of Truth & Validation Commands

| System | Canonical File(s) | Validation Command / Check |
|---|---|---|
| Domain, URLs & metadata | `src/lib/seo.ts`, `src/lib/brand.ts` | `npm.cmd run build` |
| Redirects & HTTP 404 | `public/.htaccess`, `vercel.json`, `src/app/not-found.tsx` | Live HTTP redirect trace + `redirect-map.csv` |
| XML & Image Sitemaps | `src/lib/sitemap-builder.ts` | `node scripts/validate-sitemaps.js` |
| Structured Data | `src/app/layout.tsx`, `src/lib/seo.ts`, page routes | `node scripts/validate-structured-data.js` |
| Robots & AI Discovery | `src/app/robots.ts`, `src/lib/llms-builder.ts` | `node scripts/validate-sitemaps.js` |
| HTML Sitemap & RSS Feed | `src/app/sitemap/page.tsx`, `src/app/feed.xml/route.ts` | Verify `out/sitemap/index.html` & `out/feed.xml` |
| Social Previews (1200×630) | `scripts/generate-og-images.js`, `public/og/` | Run generator when adding pages/cars/posts |
| GA4 / Ads Events | `src/lib/analytics.ts`, `src/components/layout/AnalyticsListener.tsx` | Unit test dedup guards + GA4 DebugView live |
| GSC Monitoring | `scripts/seo-sync/sync-seo-data.mjs`, `src/app/seo-dashboard/page.tsx` | `node --check scripts/seo-sync/sync-seo-data.mjs` |
