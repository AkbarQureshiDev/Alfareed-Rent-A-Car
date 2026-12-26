# Production Deployment Verification Log

**Target Host:** `https://alfareedrentalcar.com`  
**Verification Date:** `2026-12-25` (UTC)  
**Detected Edge/Server:** Hostinger CDN (`server: hcdn`)  
**Status:** **NOT YET DEPLOYED** — local `out/` passes every check, while production still serves a previous build.

---

## 1. Local Build Readiness (Verified)

- `npm.cmd run build`: **PASS** (138 static routes exported, 0 TypeScript errors, 0 `$` filenames, 0 legacy domains).
- `node scripts/validate-sitemaps.js`: **PASS** (121 unique canonical URLs across 5 child sitemaps, 126 image sitemap entries, valid `robots.txt`, `llms.txt`, `llms-full.txt`, **0 errors / 0 warnings**).
- `node scripts/validate-structured-data.js`: **PASS** (124 pages, 650 JSON-LD blocks, **0 errors / 0 warnings**).
- Social / Open Graph validation: **PASS** (123 unique titles/descriptions, 120 unique `1200×630` JPEG cards in `out/og/`, `og:type="article"` on all 8 blog posts, **0 failures**).
- HTML Sitemap validation (`/sitemap/`): **PASS** (121/121 indexable URLs covered, 125 unique internal links verified, footer link present, **0 failures**).
- RSS 2.0 validation (`/feed.xml`): **PASS** (8/8 articles, valid XML/dates/authors/enclosures, 124/124 pages have `<link rel="alternate" type="application/rss+xml">`, **0 failures**).
- Active image payload: **129/129** local images converted to WebP (`107.86 MB → 8.39 MB`, **92.2% reduction**).

## 2. Live Production Probe Results (Actual HTTP Responses)

| URL | Status | Content-Type | Bytes | Notes |
|---|---:|---|---:|---|
| `https://alfareedrentalcar.com/` | 200 | `text/html` | 319,115 | Old title/OG (`hero-home.jpg`), only 1 JSON-LD block (`AutoRental`), no HSTS/XFO/XCTO, links to broken `/booking` |
| `https://alfareedrentalcar.com/robots.txt` | 200 | `text/plain` | 103 | Contains deprecated `Host: alfareedrentalcar.com` |
| `https://alfareedrentalcar.com/sitemap.xml` | 200 | `application/xml` | 16,308 | Old flat `<urlset>` (122 URLs); leaks `/terms/` and `/privacy/` |
| `https://alfareedrentalcar.com/sitemaps/pages.xml` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/sitemaps/services.xml` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/sitemaps/vehicles.xml` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/sitemaps/locations.xml` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/sitemaps/blogs.xml` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/llms.txt` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/llms-full.txt` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/feed.xml` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/sitemap/` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/og/home.jpg` | **404** | `text/html` | 2,970 | Hostinger default 404 |
| `https://alfareedrentalcar.com/images/hero-home.webp` | 200 | `image/webp` | 58,068 | Existing WebP asset live |
| `https://alfareedrentalcar.com/favicon.png` | 200 | `image/png` | 2,281 | Live OK |
| `https://alfareedrentalcar.com/favicon-32.png` | 200 | `image/png` | 1,256 | Live OK |
| `https://alfareedrentalcar.com/apple-icon.png` | 200 | `image/png` | 18,024 | Live OK |
| `https://alfareedrentalcar.com/icon.png` | 200 | `image/png` | 77,808 | Live OK |
| `https://alfareedrentalcar.com/services/airport-pick-drop/` | 200 | `text/html` | 179,980 | Old OG (`hero-home.jpg`), 1 JSON-LD block |
| `https://alfareedrentalcar.com/cars/toyota-fortuner/` | 200 | `text/html` | 134,948 | Old OG (`fortuner-white.png`), 1 JSON-LD block |
| `https://alfareedrentalcar.com/rent-a-car/islamabad/` | 200 | `text/html` | 140,745 | Old OG (`hero-home.jpg`), 1 JSON-LD block |
| `https://alfareedrentalcar.com/blog/murree-car-rental-tips/` | 200 | `text/html` | 139,446 | Old OG (`hero-home.jpg`), `og:type=website` |
| `https://alfareedrentalcar.com/this-page-should-definitely-not-exist-xyz-999/` | 404 | `text/html` | 2,970 | Hostinger generic 404 template |
| `https://www.alfareedrentalcar.com/` | **200** | `text/html` | 319,115 | **No 301 redirect to non-www** |
| `http://www.alfareedrentalcar.com/` | 301 → 200 | `text/html` | 319,115 | Ends on `https://www.alfareedrentalcar.com/` |
| `http://www.alfareedrentalcar.com/cars` | 301 → 301 → 200 | `text/html` | — | **2-hop chain** |
| `http://alfareedrentalcar.com/cars` | 301 → 301 → 200 | `text/html` | — | **2-hop chain** |
| `https://alfareedrentalcar.com/index.html` | **200** | `text/html` | — | Duplicate homepage |
| `https://alfareedrentalcar.com/cars/index.html` | **200** | `text/html` | — | Duplicate page |
| `https://alfareedrentalcar.com/booking` | **404** | `text/html` | — | No 301 to `/contact/` |
| `https://alfareedrentalcar.com/booking/` | **404** | `text/html` | — | No 301 to `/contact/` |

## 3. Exact Deployment Steps (Hostinger)

1. Upload the **entire contents of `c:\Users\Itcomplex\Desktop\alfareed\out\`** to Hostinger `public_html/` (overwrite existing files; remove stale old `/_next/` chunks if desired so only fresh files remain).
2. **Verify hidden `.htaccess` uploaded** to `public_html/.htaccess` (must match `out/.htaccess`).
3. Confirm key folders exist inside `public_html/`:
   - `sitemaps/` (5 XML files)
   - `sitemap/index.html`
   - `og/` (121 JPEG social preview cards)
   - `feed.xml`, `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`, `404.html`
4. In Hostinger hPanel → **Cache / CDN**, purge the **`hcdn`** cache completely.
5. In Hostinger hPanel → **Domains / Redirects**, verify there is no conflicting redirect overriding `out/.htaccess` (no redirect loops!).
6. Resubmit `https://alfareedrentalcar.com/sitemap.xml` in **Google Search Console** and request re-indexing for `/`, `/sitemap/`, and key service/city/vehicle pages.

## 4. Post-Deployment Smoke-Check Checklist

After uploading to Hostinger and purging `hcdn`, verify every item below flips to PASS:

- [ ] `https://alfareedrentalcar.com/robots.txt` → `200`, no `Host:` line
- [ ] `https://alfareedrentalcar.com/sitemap.xml` → `200`, `<sitemapindex>` with 5 child sitemaps
- [ ] All 5 `https://alfareedrentalcar.com/sitemaps/*.xml` → `200`, valid XML
- [ ] `https://alfareedrentalcar.com/llms.txt` & `/llms-full.txt` → `200`, `text/plain`
- [ ] `https://alfareedrentalcar.com/feed.xml` → `200`, valid RSS 2.0 XML with 8 items
- [ ] `https://alfareedrentalcar.com/sitemap/` → `200`, `text/html`
- [ ] `https://www.alfareedrentalcar.com/` → **1-hop `301`** to `https://alfareedrentalcar.com/`
- [ ] `http://www.alfareedrentalcar.com/cars` → **1-hop `301`** to `https://alfareedrentalcar.com/cars/`
- [ ] `https://alfareedrentalcar.com/index.html` → **1-hop `301`** to `https://alfareedrentalcar.com/`
- [ ] `https://alfareedrentalcar.com/booking` & `/booking/` → **1-hop `301`** to `https://alfareedrentalcar.com/contact/`
- [ ] `https://alfareedrentalcar.com/og/home.jpg` → `200`, `image/jpeg`
- [ ] `https://alfareedrentalcar.com/nonexistent-xyz/` → `404` with branded Next.js 404 page
- [ ] Response headers include `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`
- [ ] Live HTML `<head>` includes `<link rel="alternate" type="application/rss+xml" href="https://alfareedrentalcar.com/feed.xml">` and full JSON-LD graph
