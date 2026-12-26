# Monthly SEO Improvement Report — December 2026

**Site:** `https://alfareedrentalcar.com/`  
**Reporting Period:** December 2026  
**GSC Data Status:** **Awaiting Authorized API Credentials / CSV Import** — *no rankings, clicks, impressions, or positions are fabricated in this report.*

---

## 1. Search Performance Baseline (Google Search Console)

| Metric | Current Period | Prior Period | Notes |
|---|---:|---:|---|
| Total Clicks | *Import via GSC API/CSV* | — | Connect `GOOGLE_ACCESS_TOKEN` + `GSC_SITE_URL` or upload CSV in `/seo-dashboard/` |
| Total Impressions | *Import via GSC API/CSV* | — | Standard Google Search Console 2–3 day reporting lag applies |
| Average CTR | *Import via GSC API/CSV* | — | Low-CTR panel flags pages with ≥100 impressions & <3% CTR |
| Average Position | *Import via GSC API/CSV* | — | Never promised as real-time; tracks striking-distance positions 5–20 |
| Sitemaps Submitted / Indexed | *Pending live deploy + GSC resubmit* | — | Live site still serves stale flat `<urlset>` until `out/` is deployed |

---

## 2. Monitoring Workflow Upgraded This Month

| Component | Upgrade Implemented | File |
|---|---|---|
| **GSC API Sync (`searchAnalytics/query`)** | Added `country` dimension (`["date", "query", "page", "country"]`, `rowLimit: 2500`) alongside `clicks`, `impressions`, `ctr`, and `position` | `scripts/seo-sync/sync-seo-data.mjs` |
| **GSC Sitemaps API** | Added authorized `GET /webmasters/v3/sites/{siteUrl}/sitemaps` sync capturing `submittedUrls`, `indexedUrls`, `warnings`, `errors`, and `lastDownloaded` | `scripts/seo-sync/sync-seo-data.mjs` |
| **CSV Import Fallback** | Added explicit `country` / `countrycode` column parsing in RFC-4180 CSV parser when API credentials are unavailable | `src/lib/seo-csv.ts` |
| **Interactive Filters** | Added dynamic **Country Filter** alongside existing **Date Range** (`7d`, `28d`, `90d`, `Custom`), **Keyword**, **URL/Path**, and **Location** filters | `SeoDashboardClient.tsx` |
| **Opportunity Analysis Panels** | Added automated views computed strictly from real imported GSC rows: **High-Impression Low-CTR Pages**, **Positions 5–20**, **Growing & Declining Pages**, **Commercial Keyword Opportunities**, and **GSC Sitemap & Indexing Status** | `SeoDashboardClient.tsx` |
| **Data Integrity** | Explicitly notes 2–3 day GSC reporting lag; skips missing API sources with clear warnings and never injects mock numbers | `sync-seo-data.mjs`, `SeoDashboardClient.tsx` |

---

## 3. Technical, Content & CRO Improvements Completed This Month

1. **Canonicals & Redirects:** Enforced single-hop `301` redirects in `public/.htaccess` & `vercel.json` (HTTPS, non-`www`, trailing slash, `/index.html`, `/booking` → `/contact/`), removed root layout canonical pollution from `404.html`, and fixed broken `/booking` link (`redirect-map.csv`).
2. **Image SEO:** Converted all **129 active images** to optimized WebP (**`107.86 MB → 8.39 MB`, 92.2% reduction**), fixed typo filenames, added LCP `fetchPriority="high"`, lazy loading, accurate alt text, and `<image:image>` sitemap annotations (126 entries).
3. **Social & Open Graph:** Generated **120 unique `1200×630` JPEG** preview cards (`public/og/`), fixed `og:type="article"` + `article:*` timestamps on all 8 blog posts, deduplicated titles (`123/123` unique).
4. **HTML Sitemap (`/sitemap/`):** Created responsive, accessible 8-section HTML sitemap covering **121/121** indexable URLs and linked it from the footer and `sitemaps/pages.xml`.
5. **RSS 2.0 Feed (`/feed.xml`):** Created auto-updating RSS 2.0 feed with all 8 articles, verified authors, dates, enclosures, and auto-discovery `<link>` on `124/124` pages.
6. **Custom 404 Page:** Built branded, responsive, searchable 404 page with true HTTP `404` status (`ErrorDocument 404 /404.html`), WhatsApp CTA, and links to fleet/services/locations.
7. **Internal Linking:** Upgraded homepage (`8/8` services), all `8` blog posts, all `8` service pages, and all `31` location pages (`31/31` now link to airport transfers); exported `internal-link-audit.csv`.
8. **International SEO Audit:** Confirmed English-only Pakistan site — intentionally omitted unnecessary `hreflang` tags; documented Urdu expansion blueprint in `multilingual-seo-report.md`.
9. **CRO & GA4 Events:** Added mobile sticky Call/WhatsApp bar, removed fake reCAPTCHA friction from `InquireModal`, and implemented deduplicated GA4 events (`whatsapp_click`, `phone_click`, `vehicle_enquiry`, `form_submit`, `booking_cta_click`, `calculator_interaction`).

---

## 4. How to Run This Workflow Each Month

### Option A — Authorized Google Search Console API
```bash
GOOGLE_ACCESS_TOKEN="<oauth_bearer_token>" \
GSC_SITE_URL="https://alfareedrentalcar.com/" \
GA4_PROPERTY_ID="<optional_ga4_property_id>" \
node scripts/seo-sync/sync-seo-data.mjs
```
Then open `/seo-dashboard/` → **Data & APIs** → upload the generated `scripts/seo-sync/seo-snapshot.json`.

### Option B — CSV Export Fallback (No API Setup Required)
1. In **Google Search Console → Performance → Search results**, set date range (last 28 or 90 days) and click **Export → Download CSV**.
2. Open `/seo-dashboard/` → **Data & APIs** → upload the CSV under **Search Console CSV**.
3. Review the auto-populated **High-Impression Low-CTR**, **Positions 5–20**, **Growing & Declining Pages**, and **Commercial Keyword Opportunities** panels.

---

## 5. Priority Next Actions (Next 30 Days)

1. **Deploy `out/` to Hostinger `public_html/`** (including hidden `.htaccess`, `sitemaps/`, `sitemap/`, `feed.xml`, `og/`, `llms.txt`, `llms-full.txt`, `404.html`) and purge `hcdn` cache.
2. **Resubmit `https://alfareedrentalcar.com/sitemap.xml`** in Google Search Console and verify all 5 child sitemaps show `Success` with zero leaked `noindex` URLs.
3. **Set `NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX`** in the build environment so live GA4 conversion tracking activates alongside `AW-18444721583`.
4. **Pull first live 28-day GSC baseline** (API or CSV) and update Section 1 of next month's report with real metrics, then optimize titles/descriptions on any page flagged with high impressions and `<3%` CTR.
