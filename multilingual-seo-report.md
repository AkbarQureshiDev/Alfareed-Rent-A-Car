# International & Multilingual SEO Readiness Report

**Site:** `https://alfareedrentalcar.com/`  
**Audit Date:** `2026-12-25`  
**Decision:** **Single-Language / Single-Market (English, Pakistan) — Do NOT add `hreflang` tags.**

---

## 1. Verified Current State

Audited the entire `src/` codebase and all **126 exported HTML files** in `out/`:

| Signal | Current Value | Findings |
|---|---|---|
| HTML language attribute | `<html lang="en">` | Consistent on 100% of exported pages |
| Open Graph locale | `og:locale="en_PK"` | Correctly signals English content for Pakistan |
| Currencies & pricing | `PKR` (`currenciesAccepted: "PKR"`) | Single-currency local catalog |
| Phone / Address | `+923335786541` · Rawalpindi, `PK` | Single-country operation (Pakistan) |
| Top-level routes | No `/en/`, `/ur/`, or regional subdirectories | Single unified URL tree |
| Urdu / Arabic script files | **0** files in `src/` | No translated content exists |
| i18n packages | None installed | No translation framework configured |
| `hreflang` tags in HTML/XML | **0** tags in `out/` | **Correct** — avoids redundant/invalid `hreflang` |
| `ContactPoint.availableLanguage` | `["English", "Urdu"]` (`src/app/layout.tsx`) | Accurately describes phone/WhatsApp support staff (not web pages) |
| `feed.xml` language | `<language>en-pk</language>` | Consistent with `og:locale="en_PK"` |

## 2. Why `hreflang` Should NOT Be Added Today

1. Google recommends `hreflang` **only** when a site serves genuinely alternate localized/translated URLs for different languages or regions.
2. Adding self-only `hreflang="en-PK"` or pointing multiple `hreflang` values at the same English URL adds markup complexity with **zero ranking benefit** and risks Search Console annotation errors.
3. Overseas Pakistanis, diplomats, expats, and inbound tourists searching for `"rent a car Islamabad"` or `"Islamabad airport car rental"` already search primarily in **English**, and `og:locale="en_PK"`, `PKR` pricing, `addressCountry: "PK"`, and `areaServed: "Pakistan"` cleanly communicate market relevance.

## 3. When Urdu (`/ur/`) Actually Makes Sense (Trigger Criteria)

Do **not** invest in a full Urdu version purely for SEO. Consider a selective Urdu rollout **only if real customer data confirms demand**, such as:

- Significant **Urdu search queries** appearing in Google Search Console (e.g., Urdu-script queries or WhatsApp inquiries requesting Urdu pages/policies).
- High bounce rates from local Rawalpindi/Islamabad/Lahore mobile users seeking Urdu rate cards, booking policies, or wedding/group rental terms.
- Staff capacity to maintain **genuine, human-reviewed Urdu copy** (never auto-translated thin pages).

**Recommended phased scope (if approved later):**
1. **Phase 1 (high value, low risk):** Translate only high-intent conversion pages first — `/ur/`, `/ur/cars/`, `/ur/services/airport-pick-drop/`, `/ur/services/wedding-car-rental/`, `/ur/contact/`, and `/ur/booking-policy/`.
2. **Phase 2 (data-driven):** Expand to top cities (`/ur/rent-a-car/islamabad/`, `/ur/rent-a-car/rawalpindi/`, `/ur/rent-a-car/lahore/`) and popular vehicles only after Phase 1 demonstrates real engagement/bookings.

## 4. Technical Architecture Blueprint (Only If `/ur/` Is Approved Later)

Because `next.config.ts` uses `output: "export"` (static export for Hostinger), Next.js built-in `i18n` config is **not supported**. If Urdu is later approved:

1. **URL structure:** Keep all existing English URLs unchanged at `/` (preserves equity & rankings). Place localized pages under `/ur/.../` (trailing slash).
2. **RTL & Typography:** Set `<html lang="ur" dir="rtl">` on `/ur/` routes and load a clean, lightweight Urdu webfont (e.g., `Noto Sans Arabic` or `Noto Nastaliq Urdu` with `display: "swap"`).
3. **Self-referencing canonicals:**
   - English page: `<link rel="canonical" href="https://alfareedrentalcar.com/services/airport-pick-drop/" />`
   - Urdu page: `<link rel="canonical" href="https://alfareedrentalcar.com/ur/services/airport-pick-drop/" />`
4. **Reciprocal `hreflang` cluster (both pages must list all equivalents + `x-default`):**
   ```html
   <link rel="alternate" hreflang="en-PK" href="https://alfareedrentalcar.com/services/airport-pick-drop/" />
   <link rel="alternate" hreflang="ur-PK" href="https://alfareedrentalcar.com/ur/services/airport-pick-drop/" />
   <link rel="alternate" hreflang="x-default" href="https://alfareedrentalcar.com/services/airport-pick-drop/" />
   ```
5. **Localized metadata & schema:**
   - Urdu `og:locale="ur_PK"` with `og:locale:alternate="en_PK"`.
   - Translated `<title>`, meta description, `alt` text, and `inLanguage: "ur-PK"` in JSON-LD.
   - Do **not** translate URL slugs if team prefers maintainable slug parity (keeping `/ur/services/airport-pick-drop/` simplifies 1:1 reciprocal mapping).
6. **Language switcher:** Provide a visible crawlable HTML `<a href="...">` switcher between English and Urdu equivalents (no automatic IP/GeoIP forced redirects that block Googlebot).
7. **Sitemaps:** List localized URLs in XML sitemaps with matching `xhtml:link rel="alternate" hreflang="..."` annotations (only for pages that genuinely exist in both languages).

## 5. Summary Recommendation

- **Immediate code changes required:** **None** (keep `hreflang` omitted to avoid unnecessary/invalid tags).
- **Keep as-is:** `<html lang="en">`, `og:locale="en_PK"`, `PKR` pricing, `areaServed: "Pakistan"`, `availableLanguage: ["English", "Urdu"]` for phone/WhatsApp support.
- **Revisit trigger:** Check Google Search Console **Queries** (filtered for Urdu script) and WhatsApp customer feedback quarterly before approving Phase 1 Urdu pages.
