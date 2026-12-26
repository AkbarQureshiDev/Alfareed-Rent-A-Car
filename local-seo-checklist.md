# Local SEO & Google Maps Checklist — Al Fareed Rental Car

**Prepared:** December 24, 2026  
**Business Type:** Service-Area & Office-Based Chauffeur Car Rental (Pakistan — Rawalpindi Head Office serving Twin Cities & Nationwide)  
**Companion Files:** [google-business-profile-plan.md](./google-business-profile-plan.md) · [local-citation-list.csv](./local-citation-list.csv)

> **Core Compliance Rules:**  
> - **One genuine physical office:** Never create fake GBP pins or virtual offices in Islamabad, Lahore, Karachi, Murree, or Hunza.  
> - **No keyword stuffing in the business name:** Keep the exact registered/signage name **`Al Fareed Rental Car`** everywhere.  
> - **Zero fake or incentivized reviews:** Only invite verified customers after completed trips.

---

## 1. Verified NAP & Website Consistency Audit (From Live Codebase)

### Canonical Target NAP Standard (Use Identically Everywhere)
- **Business Name (N):** `Al Fareed Rental Car` *(confirm exact spelling on physical signage & NTN/registration — never use `"Alfa Fareed Rental Car"` or add city keywords)*
- **Address (A):** `Flat No SN 428, Street No 15 E, Khan Plaza, British Homes, Rawalpindi, 46000, Pakistan`
- **Phone (P):** `+92 333 5786541` *(display `0333-5786541` for local UI readability; use `tel:+923335786541` and `+923335786541` in schema/directories)*
- **WhatsApp:** `https://wa.me/923335786541`
- **Email:** `info@alfareedrentalcar.com`
- **Website (W):** `https://alfareedrentalcar.com/` *(consistent HTTPS + non-www + trailing slash matching `next.config.ts`)*
- **Google Maps / GBP Link:** `https://share.google/Te0Ak31NfGzEQMg9N` *(also obtain permanent Google Maps Place URL)*
- **Verified Direct Review Link:** `https://g.page/r/CRdvJ4tjFcSLEBM/review`

### Audit Findings & Required Codebase Fixes

| # | Issue Found in `src/` | File / Line | Risk Level | Fix Action |
|---|---|---|---|---|
| 1 | `label: "Islamabad Head Office"` paired with a **Rawalpindi, 46000** address | `src/lib/brand.ts` (L10–11) | High | Relabel to `"Rawalpindi Head Office (Serving Islamabad & Twin Cities)"`. |
| 2 | `streetAddress` repeats `"Rawalpindi, 46000"` alongside `addressLocality: "Rawalpindi"` and `postalCode: "46000"` | `src/app/layout.tsx` (L116–120) | Medium | Split cleanly: `streetAddress: "Flat No SN 428, Street No 15 E, Khan Plaza, British Homes"`, `addressLocality: "Rawalpindi"`, `addressRegion: "Punjab"`, `postalCode: "46000"`, `addressCountry: "PK"`. |
| 3 | Geo coordinates `33.5651, 73.0169` look like generic Rawalpindi city center | `src/app/layout.tsx` (L124–125) | Medium | Verify exact latitude/longitude of **Khan Plaza, British Homes** from the live Google Maps pin and update schema to match. |
| 4 | City-page JSON-LD sets `addressLocality: city.name` on **all 31 city/sector/tourist pages** | `src/app/rent-a-car/[slug]/page.tsx` (L56–61) | High | Always set `address` to the verified **Rawalpindi** head office, and put the dynamic city name strictly inside `areaServed`. Do not imply fake branch offices. |
| 5 | `/contact/` JSON-LD omits `postalCode: "46000"` | `src/app/contact/page.tsx` (L60–65) | Low | Add `postalCode: "46000"` and split `streetAddress` cleanly. |
| 6 | **Footer has no visible NAP** (missing address, phone, email, GBP link) | `src/components/layout/Footer.tsx` | High | Add compact NAP block + clickable `tel:` + `"Find us on Google Maps"` link in the Footer brand column so every page reinforces local trust. |
| 7 | Facebook URL uses temporary `/share/...` link | `src/lib/brand.ts` (L15) | Low | Replace with clean canonical Facebook Page URL (`https://www.facebook.com/...`) in `brand.ts` and `sameAs` schema. |
| 8 | TikTok link empty | `src/lib/brand.ts` (L18) | Opportunity | Claim `@alfareedrentalcar` if available for twin-city video reach (fleet walkthroughs, wedding cars, northern drives). |
| 9 | Business hours set to `00:00–23:59` globally | `src/app/layout.tsx` (L132–137) | Medium | Confirm whether **walk-in office hours** differ from **24/7 phone/WhatsApp/airport dispatch** (avoid surprised walk-ins). |
| 10 | Website `AggregateRating` displays `4.9 / 895` across `layout.tsx` and `/reviews/` | `src/app/layout.tsx`, `src/app/reviews/page.tsx` | High | Cross-check live GBP review count & rating monthly so schema never drifts from actual GBP numbers (stale counts risk Google manual actions). |

---

## 2. Local Technical & On-Page Checklist

- [ ] Fix all 10 NAP / Schema items in Section 1.
- [ ] Embed a clean **Google Maps iframe** of the genuine Khan Plaza, British Homes pin on `/contact/` (lazy-loaded with descriptive `title="Al Fareed Rental Car Head Office Rawalpindi on Google Maps"`).
- [ ] Add clickable `tel:+923335786541` and WhatsApp links in Header, Footer, Contact, and City pages.
- [ ] Verify canonical `https://alfareedrentalcar.com/` consistency (redirect `http://` and `www.` → `https://alfareedrentalcar.com/` at Hostinger/Vercel level).
- [ ] Verify `sameAs` array points only to official, live profiles (GBP, Facebook, Instagram, X, Pinterest, and any claimed local directories).
- [ ] Ensure every high-value city page has **unique local content** (never boilerplate swaps):
  - **`/rent-a-car/rawalpindi/`:** Highlight physical British Homes head office, Saddar, Cantt, Chaklala, Askari, Satellite Town, Bahria Town, GT Road, wedding convoys.
  - **`/rent-a-car/islamabad/`:** Highlight planned sectors (F-6, F-7, F-8, G-11, G-13, B-17), Blue Area business hub, Diplomatic Enclave access, DHA, Gulberg Greens, Srinagar Highway to ISB Airport, Murree Expressway.
  - **`/rent-a-car/islamabad-airport/`:** Terminal exit/meet-and-greet guide, flight tracking, approximate drive times to twin-city sectors & Murree, luggage-to-car table.
  - **5 Top Local Pages (`dha-islamabad`, `bahria-town`, `blue-area`, `saddar-rawalpindi`, `f-6-islamabad`):** Add 3–4 genuinely distinct paragraphs per page (local pickup landmarks, common bookings, nearby routes, relevant fleet links) — avoid thin repetitive clones!
  - **4 Priority Tourist Pages (`murree`, `naran`, `hunza`, `skardu` + `swat`):** Approximate road times, seasonal windows, highway corridors (`E-75`, `M-15`, `M-16`, `N-35`), SUV/4x4 advice, and link to `/city-services/#trip-planner`.

---

## 3. Citation Building Rules (Pakistan-Specific)

1. Track all submissions in [local-citation-list.csv](./local-citation-list.csv).
2. Copy-paste the **exact canonical NAP** every time — zero abbreviation drift (`St` vs `Street`, `Rwp` vs `Rawalpindi`).
3. Upload the **same square logo** and 3–5 real fleet/office photos on every directory that supports media.
4. Claim **free, genuine listings only** (avoid mass Fiverr directory blasts or spammy link farms).
5. Prioritise **high-trust Pakistani platforms** + **major global map/social ecosystems** (Apple Business Connect, Bing Places, Facebook, Instagram, LinkedIn Company Page, Pakistani business directories, tourism/travel directories).

---

## 4. Google Maps Visibility Tracking Plan

Track visibility monthly — **no paid fake clicks or spoofed reviews**, just clean measurement:

1. **Keyword Basket (Local Map Pack Queries):**
   - `rent a car Rawalpindi`
   - `rent a car near me` *(tested from British Homes, Saddar, Cantt, Bahria Town, Blue Area, F-7)*
   - `rent a car Islamabad`
   - `car rental with driver Islamabad`
   - `Islamabad airport pick and drop`
   - `wedding car rental Rawalpindi` / `Islamabad`
   - `monthly car rental Islamabad`
   - `Prado for rent Islamabad` / `Hiace for rent Islamabad`
2. **Geo-Grid Check (Manual or Tool like BrightLocal / Local Falcon / Whitespark):**
   - Run a **5×5 or 7×7 grid** centered on **Khan Plaza, British Homes, Rawalpindi** covering Rawalpindi, Saddar, Chaklala, DHA, Bahria Town, Blue Area, and F-sectors.
   - Record **Average Rank Position (ARP)** and **Share of Local Voice (SoLV)** quarterly or monthly for top 3 keywords.
3. **GBP Insights KPIs (Monthly Export):**
   - Profile views (Google Search vs. Google Maps; mobile vs. desktop)
   - Calls clicked
   - Website clicks (tag GBP Website URL with UTM: `?utm_source=google&utm_medium=organic&utm_campaign=gbp` so GA4 isolates GBP traffic cleanly!)
   - Direction requests
   - Top search queries triggering the profile
   - Total reviews, new reviews this month, average star rating, and % replied

---

## 5. Monthly Local SEO Report Template

Copy this table each month into your tracking doc (Google Sheet / Notion / Markdown):

```markdown
# Monthly Local SEO Report — Al Fareed Rental Car
**Month:** [YYYY-MM] | **Owner:** [Name] | **GBP Rating / Count:** [X.X★ / XXX reviews]

## 1. GBP Performance (vs. Previous Month)
| Metric | Last Month | This Month | MoM Change | Notes |
|---|---|---|---|---|
| Profile Interactions | | | | |
| Calls from GBP | | | | |
| Website Clicks (UTM: `gbp`) | | | | |
| Direction Requests | | | | |
| New Genuine Reviews | | | | Target: 8–15/month |
| Review Response Rate | | | | Target: 100% within 48 hrs |
| New Original Photos Added | | | | Target: 6–10/month |
| GBP Posts Published | | | | Target: 4/month (1/week) |

## 2. Google Maps Visibility Snapshot (Top Queries)
| Query | From Rawalpindi Office | From Saddar | From Bahria/DHA | From Blue Area / F-7 | Map Pack? |
|---|---|---|---|---|---|
| rent a car Rawalpindi | | | | | Yes/No |
| rent a car Islamabad | | | | | Yes/No |
| airport pick and drop Islamabad | | | | | Yes/No |
| wedding car rental Rawalpindi | | | | | Yes/No |

## 3. Citations & NAP Health
- Live citations verified: [X / Total]
- Pending verification / updates: [List]
- Duplicate or old listings found & flagged: [List]

## 4. Website Local Conversions (GA4 / WhatsApp)
- Organic sessions to `/rent-a-car/rawalpindi/`, `/rent-a-car/islamabad/`, `/rent-a-car/islamabad-airport/`: [X]
- WhatsApp button clicks from local pages: [X]
- Top-performing local page: [URL]

## 5. Next Month Action Items (Top 3)
1. [Action]
2. [Action]
3. [Action]
```
