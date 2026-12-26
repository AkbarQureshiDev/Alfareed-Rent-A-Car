# Google & AI Crawler Accessibility Audit — Al Fareed Rental Car

**Website:** `https://alfareedrentalcar.com/`  
**Audit Date:** December 25, 2026  
**Scope:** Local production static export (`out/`), codebase (`src/` & `public/.htaccess`), and live HTTP checks against `https://alfareedrentalcar.com/` (Hostinger CDN / `hcdn`).

> **Important disclaimer:** Making pages crawlable and publishing accurate machine-readable files (`sitemap.xml`, `robots.txt`, `llms.txt`) removes technical barriers, but **does not guarantee** Google rankings, rich results, AI citations, or visibility in any search engine or AI assistant.

---

## 1. Crawler Taxonomy: Search vs. Retrieval vs. Training

Different crawlers serve fundamentally different purposes. Blocking a search or retrieval crawler can remove your business from live search/assistant answers, whereas blocking a training crawler only signals an opt-out from foundation-model training datasets.

| Crawler (`User-agent`) | Operator | Type | Purpose | Recommended Default |
| --- | --- | --- | --- | --- |
| `Googlebot` | Google | **Search crawler** | Crawls & renders pages for Google Search indexing | **Allow** (essential) |
| `Bingbot` | Microsoft | **Search crawler** | Crawls pages for Bing Search (also feeds Copilot & ChatGPT web search index sources) | **Allow** (essential) |
| `Applebot` | Apple | **Search crawler** | Crawls pages for Siri, Spotlight & Safari search | **Allow** |
| `OAI-SearchBot` | OpenAI | **AI search / retrieval** | Discovers & indexes pages specifically for ChatGPT Search citations | **Allow** |
| `ChatGPT-User` | OpenAI | **AI retrieval (on-demand)** | Fetches live URLs when a user asks ChatGPT to browse or check a page | **Allow** |
| `PerplexityBot` | Perplexity | **AI search / retrieval** | Indexes pages for Perplexity search answers and citations | **Allow** |
| `Perplexity-User` | Perplexity | **AI retrieval (on-demand)** | Fetches live pages triggered directly by user queries | **Allow** |
| `Claude-SearchBot` | Anthropic | **AI search / retrieval** | Indexes pages for Claude search results & citations | **Allow** |
| `Claude-User` | Anthropic | **AI retrieval (on-demand)** | Fetches pages requested during a live Claude conversation | **Allow** |
| `Google-Extended` | Google | **AI training / grounding control** | Controls whether Google may use site content for Gemini training & grounding (does **not** affect Google Search rankings) | **Owner choice** (Allow recommended for a public business site wanting broad discoverability; Disallow if opting out of AI training) |
| `GPTBot` | OpenAI | **AI training** | Crawls content used to train OpenAI foundation models | **Owner choice** (Allow or Disallow — independent from `OAI-SearchBot`) |
| `ClaudeBot` | Anthropic | **AI training** | Crawls content used to train Anthropic models | **Owner choice** (Allow or Disallow — independent from `Claude-SearchBot`) |
| `Applebot-Extended` | Apple | **AI training** | Signals opt-in/out for Apple Intelligence model training (independent from `Applebot` Search) | **Owner choice** |
| `CCBot` | Common Crawl | **Open dataset / training** | Collects open web crawl data widely used in AI training corpora | **Owner choice** |
| `Bytespider` | ByteDance | **AI training / aggressive crawler** | Collects data for ByteDance AI products; known for higher crawl load on small hosts | **Optional Disallow** if server/bandwidth load occurs |
| `meta-externalagent` | Meta | **AI training / product indexing** | Collects web data for Meta AI products | **Owner choice** |

---

## 2. Live Production vs. Local Build (`out/`) Findings

A critical discovery of this audit is that **live production is running an older deployment** that does not match the current local `out/` build.

| Check | Local Build (`out/`) | Live (`https://alfareedrentalcar.com/`) | Status |
| --- | --- | --- | --- |
| `/robots.txt` | Clean RFC 9309 (`Allow: /`, `Disallow: /api/`, no `Host:`) | Older file with deprecated `Host: alfareedrentalcar.com` and no `Disallow: /api/` | **Deploy pending** |
| `/sitemap.xml` | Valid `<sitemapindex>` pointing to 5 child sitemaps (120 unique URLs) | Old monolithic `<urlset>` (with `<changefreq>` / `<priority>`) | **Deploy pending** |
| `/sitemaps/*.xml` (5 files) | All 5 present and validated (`0` errors) | **HTTP 404** for `pages.xml`, `services.xml`, `vehicles.xml`, `locations.xml`, `blogs.xml` | **Deploy pending** |
| `/llms.txt` | Present (12,497 bytes, 74 verified internal URLs) | **HTTP 404** | **Deploy pending** |
| `/llms-full.txt` | Present (44,052 bytes, 124 verified internal URLs) | **HTTP 404** | **Deploy pending** |
| `http://alfareedrentalcar.com/` | Redirect rule in `public/.htaccess` | **HTTP 301** → `https://alfareedrentalcar.com/` | **Pass** |
| `https://alfareedrentalcar.com/cars` | `trailingSlash: true` | **HTTP 301** → `https://alfareedrentalcar.com/cars/` | **Pass** |
| `https://www.alfareedrentalcar.com/` | 301 rule present in `public/.htaccess` | **HTTP 200 OK** (no redirect to non-www!) | **Issue — fix/deploy `.htaccess`** |
| `/terms/` & `/privacy/` | `noindex, nofollow` meta tag, crawlable | **HTTP 200** (`X-Robots-Tag` header empty; meta tag governs) | **Pass (after deploy)** |
| `/seo-dashboard/` | Exported with `noindex, nofollow` (no auth!) | **HTTP 404** (not deployed yet) | **Security warning before deploy** |

---

## 3. HTTP Response & CDN (`hcdn`) Bot-Access Test

Live requests to `https://alfareedrentalcar.com/` (served by Hostinger CDN, `Server: hcdn`) returned:

| Test User-Agent | HTTP Status | Body Size | Contains `<h1>` | Server Header | Notes |
| --- | --- | --- | --- | --- | --- |
| `Googlebot` *(spoofed IP)* | **403** | — | — | `hcdn` | Likely CDN spoof-protection / reverse-DNS check; **verify real Googlebot in GSC** |
| `Bingbot` *(spoofed IP)* | **403** | — | — | `hcdn` | Likely CDN spoof-protection / reverse-DNS check; **verify real Bingbot in Bing Webmaster Tools** |
| `Google-Extended` | **200** | 319,115 B | Yes | `hcdn` | Not blocked by `hcdn` |
| `OAI-SearchBot` | **200** | 319,115 B | Yes | `hcdn` | Not blocked by `hcdn` |
| `ChatGPT-User` | **200** | 319,115 B | Yes | `hcdn` | Not blocked by `hcdn` |
| `GPTBot` | **200** | 319,115 B | Yes | `hcdn` | Not blocked by `hcdn` |
| `ClaudeBot` | **200** | 319,115 B | Yes | `hcdn` | Not blocked by `hcdn` |
| `PerplexityBot` | **200** | 319,115 B | Yes | `hcdn` | Not blocked by `hcdn` |

**Important caveat on the `403` results:** Modern CDNs (including Hostinger's `hcdn`) routinely return `403 Forbidden` when a request claims to be `Googlebot` or `Bingbot` from a non-Google / non-Bing IP address. That does **not** prove genuine Googlebot or Bingbot are blocked — however, you **should confirm**:
1. **Google Search Console** → *Settings → Crawl stats* (confirm 200 OK share, no spike in `403` or `robots.txt` fetch failures) + *URL Inspection → Test Live URL*.
2. **Bing Webmaster Tools** → *URL Inspection* / *Crawl Information*.
3. **Hostinger hPanel → CDN / Security / WAF** → verify bot protection is not blocking verified AI retrieval crawlers (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Claude-SearchBot`) or real search crawler IPs.

No `X-Robots-Tag` headers or user-agent blocks were found in `public/.htaccess`, `next.config.ts`, or `vercel.json`.

---

## 4. Static HTML, JavaScript Rendering & Structured Data Audit

- **Architecture:** Next.js `output: "export"` (100% prerendered static HTML; **0** `'use client'` page routes in `src/app/`).
- **Raw HTML readability (crucial for non-JS AI crawlers):** Verified directly in `out/` that key business facts, headings, pricing, FAQs, and JSON-LD are embedded directly in the initial HTML payload — crawlers do **not** need to execute JavaScript to read them.

| Sample Page | Raw HTML Bytes | `<link rel="canonical">` | Meta Robots | JSON-LD Blocks | Internal `<a>` Links |
| --- | --- | --- | --- | --- | --- |
| `/` | 281,125 | `https://alfareedrentalcar.com/` | `index, follow` | 8 | 72 |
| `/about/` | 107,722 | `https://alfareedrentalcar.com/about/` | `index, follow` | 8 | 33 |
| `/services/` | 129,854 | `https://alfareedrentalcar.com/services/` | `index, follow` | 8 | 47 |
| `/services/airport-pick-drop/` | 114,620 | `https://alfareedrentalcar.com/services/airport-pick-drop/` | `index, follow` | 10 | 31 |
| `/cars/` | 238,016 | `https://alfareedrentalcar.com/cars/` | `index, follow` | 8 | 191 |
| `/cars/toyota-corolla/` | 83,878 | `https://alfareedrentalcar.com/cars/toyota-corolla/` | `index, follow` | 12 | 42 |
| `/categories/economy/` | 82,710 | `https://alfareedrentalcar.com/categories/economy/` | `index, follow` | 10 | 37 |
| `/rent-a-car/islamabad/` | 95,447 | `https://alfareedrentalcar.com/rent-a-car/islamabad/` | `index, follow` | 11 | 62 |
| `/blog/` | 80,701 | `https://alfareedrentalcar.com/blog/` | `index, follow` | 8 | 51 |
| `/blog/islamabad-weekend-drive/` | 71,677 | `https://alfareedrentalcar.com/blog/islamabad-weekend-drive/` | `index, follow` | 10 | 40 |
| `/faq/` | 227,750 | `https://alfareedrentalcar.com/faq/` | `index, follow` | 8 | 33 |
| `/booking-policy/` | 86,224 | `https://alfareedrentalcar.com/booking-policy/` | `index, follow` | 6 | 29 |
| `/contact/` | 112,566 | `https://alfareedrentalcar.com/contact/` | `index, follow` | 8 | 36 |

- **Verified raw-HTML facts (no JS required):**
  - Phone `0333-5786541`, `Rawalpindi`, `Islamabad`, and `PKR 4,000` appear directly in `out/index.html`.
  - M-Tag and International Driving Permit (IDP) answers + `FAQPage` JSON-LD appear directly in `out/faq/index.html`.
  - Vehicle rate (`6,000`) and seating (`5`) appear directly in `out/cars/toyota-corolla/index.html`.
- **Minor JS-rendering observation:** `out/index.html` uses `<Reveal>` / animation classes that start at `opacity: 0` before hydration / `IntersectionObserver` triggers. Raw HTML parsers still read all text, and visual renderers (Googlebot WRS) execute `/_next/static/` JS cleanly now that `/_next/` is no longer disallowed in local `src/app/robots.ts`. Still, avoid wrapping critical above-the-fold content in `opacity: 0` entrance animations where possible.

---

## 5. Canonicals, Internal Links & Sitemap Accessibility

- **Canonicals:**
  - All 120 URLs in `out/sitemap.xml` (5 child sitemaps) passed exact self-referencing canonical validation (`0` mismatches, `0` `noindex` leaks, `0` duplicates).
  - Minor source hygiene note: `src/app/layout.tsx` line 54 sets fallback `canonical: absoluteUrl("/")` (without trailing slash); `pageMeta()` overrides it on every page, so it does not affect exported HTML, but switching it to `pageUrl("/")` avoids any future fallback mismatch.
  - **Live `www.` canonicalization issue:** `https://www.alfareedrentalcar.com/` currently returns `HTTP 200 OK` instead of redirecting `301` to `https://alfareedrentalcar.com/`. Confirm `public/.htaccess` is uploaded to Hostinger's `public_html` root (and check if Hostinger's CDN bypasses `.htaccess` for `www.` — if so, configure the canonical non-www redirect in Hostinger hPanel).
- **Internal links audit (scanned all exported HTML pages in `out/`):**
  - **1 broken internal link found:** `/booking/` (linked from `src/components/home/WhyChooseUs.tsx` line 176, rendered on `out/index.html` — *"Reserve now →"*). Fix target to `/contact/` or `/cars/`.
  - All 40 unique internal page links inspected on `out/index.html` already use trailing slashes.
- **Sitemaps & `llms.txt`:**
  - Local `out/`: `sitemap.xml` + 5 child sitemaps (`pages.xml` 10, `services.xml` 8, `vehicles.xml` 58, `locations.xml` 31, `blogs.xml` 13 = 120 URLs), plus `llms.txt` (74 URLs) and `llms-full.txt` (124 URLs) — all pass `node scripts/validate-sitemaps.js` with `0` errors and `0` warnings.
  - Live site: still serving the old monolithic `sitemap.xml` and returning `404` for `/sitemaps/*.xml`, `/llms.txt`, and `/llms-full.txt` until the latest `out/` build is deployed.

---

## 6. Recommended `robots.txt` Allow/Block Rules (Proposed — Not Yet Applied)

Your current local `src/app/robots.ts` already allows all search and AI crawlers under `User-Agent: *` (`Allow: /`, `Disallow: /api/`). **Before editing `src/app/robots.ts`**, choose between **Option A (Recommended)** and **Option B**:

### Option A — Maximum Search & AI Discoverability (Recommended for local service businesses)

Keep the current minimal rule set (no changes to `src/app/robots.ts` needed):

```txt
User-Agent: *
Allow: /
Disallow: /api/

Sitemap: https://alfareedrentalcar.com/sitemap.xml
```

**Why this rule is recommended:**
- `User-Agent: *` + `Allow: /`: Allows `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `Claude-User`, **and** AI model crawlers (`Google-Extended`, `GPTBot`, `ClaudeBot`) to read all public pages, CSS/JS/images, `/llms.txt`, and `/llms-full.txt`.
- `Disallow: /api/`: Reserves `/api/` as non-crawlable for any future backend endpoints without exposing internal HTML paths or blocking rendering assets.
- Zero unnecessary fragmentation or maintenance drift, and 100% RFC 9309 compliant.
- `noindex` pages (`/terms/`, `/privacy/`, `/seo-dashboard/`) stay crawlable so bots obey `<meta name="robots" content="noindex, nofollow"/>` (remember: `robots.txt` is never a substitute for `noindex` or authentication).

### Option B — Allow Search & Retrieval, Opt Out of AI Foundation-Model Training

Use this **only if** you explicitly want to prevent model training while keeping Google Search, Bing Search, ChatGPT Search, Perplexity, and Claude live retrieval citations accessible:

```txt
User-Agent: *
Allow: /
Disallow: /api/

User-Agent: Google-Extended
Disallow: /

User-Agent: GPTBot
Disallow: /

User-Agent: ClaudeBot
Disallow: /

User-Agent: Applebot-Extended
Disallow: /

User-Agent: CCBot
Disallow: /

Sitemap: https://alfareedrentalcar.com/sitemap.xml
```

**Per-rule rationale for Option B:**
- `User-Agent: *` (`Allow: /`, `Disallow: /api/`): Keeps `Googlebot`, `Bingbot`, `Applebot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, and `Claude-User` fully allowed.
- `Google-Extended` → `Disallow: /`: Opts out of Gemini training/grounding while leaving `Googlebot` (Google Search) completely unaffected.
- `GPTBot` → `Disallow: /`: Opts out of OpenAI model training while leaving `OAI-SearchBot` and `ChatGPT-User` unaffected.
- `ClaudeBot` → `Disallow: /`: Opts out of Anthropic model training while leaving `Claude-SearchBot` and `Claude-User` unaffected.
- `Applebot-Extended` → `Disallow: /`: Opts out of Apple Intelligence training while leaving `Applebot` search unaffected.
- `CCBot` → `Disallow: /`: Opts out of Common Crawl open training datasets.
- **Note:** Only consider adding `Bytespider` → `Disallow: /` if hosting logs show excessive crawl load.

---

## 7. Prioritized Remediation Checklist

1. **Fix broken internal link (`/booking/`):** Update [WhyChooseUs.tsx](file:///c:/Users/Itcomplex/Desktop/alfareed/src/components/home/WhyChooseUs.tsx#L176) from `href="/booking"` to `href="/contact"` (or `/cars`).
2. **Secure or exclude `/seo-dashboard/` before deploying `out/`:** It currently returns `404` on live production; deploying `out/` as-is will make an unauthenticated internal dashboard publicly accessible. Add HTTP Basic Auth via Hostinger/`.htaccess` or exclude it from production exports.
3. **Fix live `www.` → non-www `301` redirect:** Confirm `public/.htaccess` is deployed to Hostinger `public_html` and verify `https://www.alfareedrentalcar.com/` returns `301` → `https://alfareedrentalcar.com/` (check hPanel redirects if `hcdn` serves `www.` before `.htaccess`).
4. **Deploy updated `out/` build to Hostinger**, then confirm HTTP `200` on:
   - `https://alfareedrentalcar.com/robots.txt`
   - `https://alfareedrentalcar.com/sitemap.xml` and all 5 `/sitemaps/*.xml`
   - `https://alfareedrentalcar.com/llms.txt` and `https://alfareedrentalcar.com/llms-full.txt`
5. **Confirm real crawler access in official tools:** Verify `Googlebot` in Google Search Console (*Crawl Stats* & *URL Inspection*) and `Bingbot` in Bing Webmaster Tools to rule out any `hcdn` false-positive `403` blocks on real crawler IPs.
6. **Choose Option A vs. Option B above** for AI training crawlers before changing `src/app/robots.ts`.
7. *(Optional polish)* Change `src/app/layout.tsx` line 54 fallback canonical from `absoluteUrl("/")` to `pageUrl("/")`, and reconcile the 24h / 48h / 72h cancellation window text across `faq/page.tsx`, `booking-policy/page.tsx`, and `terms/page.tsx`.
