# SEO API Sync (GSC · GA4 · GBP)

Because this Next.js project deploys with `output: "export"` (static HTML/JS), API credentials **must never** be placed in frontend code or `NEXT_PUBLIC_*` environment variables.

## How to Use

1. Copy `.env.seo.example` to a local, git-ignored file (do not commit tokens).
2. Obtain an authorized Google OAuth 2.0 access token with the required scopes:
   - Search Console: `https://www.googleapis.com/auth/webmasters.readonly`
   - GA4 Data API: `https://www.googleapis.com/auth/analytics.readonly`
   - Google Business Profile Performance API: `https://www.googleapis.com/auth/business.manage`
3. Run locally or in a private CI schedule (Node 20+):
   ```powershell
   $env:GOOGLE_ACCESS_TOKEN="YOUR_TOKEN"
   $env:GSC_SITE_URL="https://alfareedrentalcar.com/"
   $env:GA4_PROPERTY_ID="YOUR_GA4_PROPERTY_ID"
   $env:GBP_LOCATION_ID="YOUR_GBP_LOCATION_ID"
   node scripts/seo-sync/sync-seo-data.mjs
   ```
4. Open `/seo-dashboard/` → **Data & APIs** → upload the generated `scripts/seo-sync/seo-snapshot.json`.

> **No API access yet?** Upload official CSV exports directly inside `/seo-dashboard/` → **Data & APIs**. Blank CSV templates are downloadable right inside the UI.
