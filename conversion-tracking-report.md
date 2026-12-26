# Conversion Rate Optimization & GA4 Tracking Report

**Site:** `https://alfareedrentalcar.com/`  
**Date:** `2026-12-25`  
**Google Ads Tag Present:** `AW-18444721583` (`src/app/layout.tsx`)  
**GA4 Measurement ID Config:** Ready via `NEXT_PUBLIC_GA4_ID` environment variable (no placeholder `G-` ID hardcoded).

---

## 1. Customer Journey & CRO Improvements Implemented

| Funnel Stage | Issue Found | Improvement Implemented | File(s) |
|---|---|---|---|
| **Mobile landing → action** | Floating WhatsApp button alone on mobile; no one-tap Call CTA | Added persistent thumb-zone **Mobile Sticky Bar** (`< md`) with 44px+ **Call `0333-5786541`** & **WhatsApp Quote** buttons; hid duplicate floating icon on mobile & added `pb-[68px]` safe clearance | `MobileStickyBar.tsx`, `WhatsAppFloat.tsx`, `SiteShell.tsx` |
| **Vehicle browsing → enquiry** | `InquireModal` had a **fake `"I'm not a robot / reCAPTCHA"` checkbox** creating needless friction; email placeholder looked fake | Removed fake reCAPTCHA friction, added clear pricing & trust line (`PKR X/day base rate · Chauffeur included · Instant reply`), switched default times to `09:00 AM–09:00 PM`, and added double-submit lock | `InquireModal.tsx` |
| **Vehicle detail pages** | No quick jump to multi-day cost calculator or upfront fuel/toll trust note | Added `"Calculate Multi-Day Estimate"` button (`/cars/#price-estimator`) + trust note (`Verified chauffeur included · Fuel & tolls confirmed upfront`) and E.164 `tel:+923335786541` dialing | `CarDetailBody.tsx`, `CarCard.tsx` |
| **Contact & quote forms** | `you@alfareedrentalcar.com` placeholder confused users; missing `autoComplete` hints | Updated placeholder to `you@email.com`, added `autoComplete` (`name`, `tel`, `email`), clearer `"Request Quote on WhatsApp"` CTA, and 24/7 no-hidden-charges trust line | `ContactForm.tsx` |
| **Booking link integrity** | Homepage `"Reserve now"` pointed to broken `/booking` (`404`) | Fixed link directly to `/contact/` and added `301` redirects in `.htaccess` and `vercel.json` | `WhyChooseUs.tsx`, `public/.htaccess`, `vercel.json` |
| **Page speed & LCP** | 129 active images totaled `107.86 MB` (raw PNG/JPEG); hero images lacked `fetchPriority="high"` | Converted all 129 active images to WebP (**`8.39 MB`, 92.2% smaller**), added `fetchPriority="high"` on heroes & `loading="lazy"` below the fold | `public/images/`, `HomeHero.tsx`, `CarsHero.tsx`, etc. |

---

## 2. GA4 Event Schema (`src/lib/analytics.ts`)

All 6 requested event types fire via `window.gtag("event", eventName, params)` with automatic `window.dataLayer` fallback, `page_path`, and a unique `event_id` per fired event:

| Event Name | Trigger | Key Parameters | Deduplication Guard |
|---|---|---|---|
| `whatsapp_click` | Any `https://wa.me/...` link site-wide (delegated listener in `AnalyticsListener.tsx`) | `cta_location`, `link_text`, `vehicle_slug`, `city_slug`, `page_path`, `event_id` | 3,000 ms cooldown per `(event, page, cta_location, vehicle_slug)` |
| `phone_click` | Any `tel:...` link site-wide (`AnalyticsListener.tsx`) | `cta_location`, `phone_number`, `link_text`, `page_path`, `event_id` | 3,000 ms cooldown per `(event, page, cta_location)` |
| `vehicle_enquiry` | Opening `CarCard` Inquiry modal (`action: "open_modal"`) & submitting `InquireModal` (`action: "submit_modal"`) | `action`, `vehicle_slug`, `vehicle_name`, `vehicle_category`, `price_day`, `currency: "PKR"`, `cta_location` | 3,000 ms cooldown (`open_modal`), 5,000 ms + UI submit lock (`submit_modal`) |
| `form_submit` | Submitting `ContactForm` (`contact_form`) or `BookingBar` (`booking_bar`) | `form_name`, `inquiry_type` / `service_type`, `pickup_location`, `destination`, `vehicle_slug`, `rental_days`, `cta_location` | 5,000 ms cooldown + disabled button state during submit |
| `booking_cta_click` | Explicit `[data-track-cta]` booking buttons (`CtaBanner`, `CarCard`, `CarDetailBody`) | `cta_location`, `cta_label`, `page_path`, `event_id` | 3,000 ms cooldown per `(event, page, cta_location)` |
| `calculator_interaction` | `RentalPriceEstimator` controls (`select_vehicle`, `change_duration`, `select_preset`, `select_pickup`, `select_destination`) | `action`, `vehicle_slug`, `rental_days`, `city_slug`, `page_path`, `event_id` | 1,500 ms cooldown per control/value key |

---

## 3. Automated Event Test Results

Executed Node VM unit suite directly against transpiled `src/lib/analytics.ts`:

- `whatsapp_click`: **PASS** (fired once; rapid duplicate blocked; distinct `cta_location` allowed)
- `phone_click`: **PASS** (fired once; rapid duplicate blocked)
- `vehicle_enquiry`: **PASS** (`open_modal` and `submit_modal` tracked separately; duplicate `submit_modal` blocked)
- `form_submit`: **PASS** (`contact_form` and `booking_bar` both tracked; duplicate blocked)
- `booking_cta_click`: **PASS** (`event_id` unique; `oncePerSession` blocks repeats even with `cooldownMs: 0`)
- `calculator_interaction`: **PASS** (rapid repeat blocked)
- `dataLayer` fallback (when `gtag` undefined): **PASS**
- SSR safety (no `window` object): **PASS**

Total test assertions: **10/10 events fired with 10 unique `event_id`s, 0 failures.**

---

## 4. Production Activation Checklist (Required)

1. Set your real GA4 Measurement ID in your build environment (`.env.local` / Vercel / CI) as:
   ```env
   NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX
   ```
   *(The site intentionally does not invent a fake `G-` ID. Until set, events still push cleanly to `window.dataLayer` and `AW-18444721583`.)*
2. Rebuild (`npm.cmd run build`) and deploy `out/` to Hostinger `public_html/`.
3. In **GA4 → Admin → Events**, mark `form_submit`, `vehicle_enquiry` (filtered to `action = submit_modal`), `whatsapp_click`, and `phone_click` as **Key Events (Conversions)** — do **not** mark `calculator_interaction` or `open_modal` as primary conversions to avoid inflating conversion counts.
4. Verify live firing in **GA4 DebugView** / **Google Tag Assistant** on `https://alfareedrentalcar.com/` after deployment.
