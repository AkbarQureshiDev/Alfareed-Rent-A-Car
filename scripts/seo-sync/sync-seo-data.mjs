/**
 * Credential-safe server-side SEO API sync script for Al Fareed Rental Car.
 *
 * Fetches authorized data from:
 *   - Google Search Console API (queries, pages, clicks, impressions, CTR, position)
 *   - GA4 Data API (sessions, whatsapp/phone clicks, booking conversions)
 *   - Google Business Profile Performance API (views, calls, website clicks, directions)
 *
 * IMPORTANT:
 *   - Run ONLY locally or in a secure CI runner — NEVER inside browser/frontend code.
 *   - Never fabricates fallback numbers. If an API credential is missing or rejected,
 *     that source is skipped with a clear warning and left empty.
 *
 * Usage (Node 20+):
 *   GOOGLE_ACCESS_TOKEN=... GSC_SITE_URL=https://alfareedrentalcar.com/ node scripts/seo-sync/sync-seo-data.mjs
 */

import fs from "node:fs";
import path from "node:path";

const accessToken = process.env.GOOGLE_ACCESS_TOKEN?.trim() || "";
const gscSiteUrl = process.env.GSC_SITE_URL?.trim() || "";
const ga4PropertyId = process.env.GA4_PROPERTY_ID?.trim() || "";
const gbpLocationId = process.env.GBP_LOCATION_ID?.trim() || "";
const outputPath = process.env.SEO_OUTPUT_PATH?.trim() || "scripts/seo-sync/seo-snapshot.json";

function isoDate(d) {
  return d.toISOString().slice(0, 10);
}

const today = new Date();
const defaultStart = new Date(today);
defaultStart.setDate(defaultStart.getDate() - 90);

const startDate = process.env.SEO_START_DATE?.trim() || isoDate(defaultStart);
const endDate = process.env.SEO_END_DATE?.trim() || isoDate(today);

function inferLocation(text) {
  const lower = String(text || "").toLowerCase();
  if (lower.includes("airport") || lower.includes("isb")) return "Islamabad Airport";
  if (lower.includes("rawalpindi") || lower.includes("pindi") || lower.includes("saddar")) return "Rawalpindi";
  if (lower.includes("islamabad") || lower.includes("dha") || lower.includes("blue-area")) return "Islamabad";
  if (lower.includes("lahore")) return "Lahore";
  if (lower.includes("karachi")) return "Karachi";
  if (["murree", "naran", "hunza", "skardu", "swat"].some((c) => lower.includes(c))) return "Northern Areas";
  return "Pakistan";
}

async function fetchJson(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${body.slice(0, 300)}`);
  }
  return res.json();
}

async function fetchGsc() {
  if (!accessToken || !gscSiteUrl) {
    console.warn("[GSC] Skipped — set GOOGLE_ACCESS_TOKEN and GSC_SITE_URL.");
    return [];
  }
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
    gscSiteUrl,
  )}/searchAnalytics/query`;

  const data = await fetchJson(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      startDate,
      endDate,
      dimensions: ["date", "query", "page", "country"],
      rowLimit: 2500,
    }),
  });

  const rows = Array.isArray(data.rows) ? data.rows : [];
  return rows.map((row) => {
    const [date = "", query = "", pageUrl = "", country = ""] = row.keys || [];
    let page = "/";
    try {
      page = new URL(pageUrl).pathname || "/";
    } catch {
      page = pageUrl || "/";
    }
    return {
      date,
      query,
      page,
      location: inferLocation(`${query} ${page}`),
      country: String(country || "").toUpperCase(),
      clicks: Number(row.clicks || 0),
      impressions: Number(row.impressions || 0),
      ctr: Number(((row.ctr || 0) * 100).toFixed(2)),
      position: Number((row.position || 0).toFixed(2)),
    };
  });
}

async function fetchGscSitemaps() {
  if (!accessToken || !gscSiteUrl) {
    console.warn("[GSC Sitemaps] Skipped — set GOOGLE_ACCESS_TOKEN and GSC_SITE_URL.");
    return [];
  }
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(
    gscSiteUrl,
  )}/sitemaps`;
  const data = await fetchJson(endpoint, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  const sitemaps = Array.isArray(data.sitemap) ? data.sitemap : [];
  return sitemaps.map((sm) => {
    const contents = Array.isArray(sm.contents) ? sm.contents : [];
    const submittedUrls = contents.reduce((sum, c) => sum + Number(c.submitted || 0), 0);
    const indexedUrls = contents.reduce((sum, c) => sum + Number(c.indexed || 0), 0);
    return {
      path: sm.path || "",
      lastSubmitted: sm.lastSubmitted || "",
      lastDownloaded: sm.lastDownloaded || "",
      warnings: Number(sm.warnings || 0),
      errors: Number(sm.errors || 0),
      isPending: Boolean(sm.isPending),
      submittedUrls,
      indexedUrls,
    };
  });
}

async function fetchGa4() {
  if (!accessToken || !ga4PropertyId) {
    console.warn("[GA4] Skipped — set GOOGLE_ACCESS_TOKEN and GA4_PROPERTY_ID.");
    return [];
  }
  const endpoint = `https://analyticsdata.googleapis.com/v1beta/properties/${encodeURIComponent(
    ga4PropertyId,
  )}:runReport`;

  const data = await fetchJson(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      dateRanges: [{ startDate, endDate }],
      dimensions: [{ name: "date" }, { name: "pagePath" }, { name: "eventName" }],
      metrics: [{ name: "sessions" }, { name: "eventCount" }],
      limit: 1000,
    }),
  });

  const merged = new Map();
  for (const row of data.rows || []) {
    const rawDate = row.dimensionValues?.[0]?.value || "";
    const date = rawDate.length === 8
      ? `${rawDate.slice(0, 4)}-${rawDate.slice(4, 6)}-${rawDate.slice(6, 8)}`
      : rawDate;
    const page = row.dimensionValues?.[1]?.value || "/";
    const eventName = (row.dimensionValues?.[2]?.value || "").toLowerCase();
    const sessions = Number(row.metricValues?.[0]?.value || 0);
    const eventCount = Number(row.metricValues?.[1]?.value || 0);

    const key = `${date}|${page}`;
    const entry = merged.get(key) || {
      date,
      page,
      location: inferLocation(page),
      sessions: 0,
      whatsappClicks: 0,
      phoneClicks: 0,
      bookingConversions: 0,
    };
    entry.sessions = Math.max(entry.sessions, sessions);
    if (eventName.includes("whatsapp")) entry.whatsappClicks += eventCount;
    if (eventName.includes("phone") || eventName.includes("call")) entry.phoneClicks += eventCount;
    if (eventName.includes("book") || eventName.includes("generate_lead") || eventName.includes("conversion")) {
      entry.bookingConversions += eventCount;
    }
    merged.set(key, entry);
  }
  return Array.from(merged.values());
}

async function fetchGbp() {
  if (!accessToken || !gbpLocationId) {
    console.warn("[GBP] Skipped — set GOOGLE_ACCESS_TOKEN and GBP_LOCATION_ID.");
    return [];
  }
  const [sy, sm, sd] = startDate.split("-").map(Number);
  const [ey, em, ed] = endDate.split("-").map(Number);

  const params = new URLSearchParams({
    "dailyRange.startDate.year": String(sy),
    "dailyRange.startDate.month": String(sm),
    "dailyRange.startDate.day": String(sd),
    "dailyRange.endDate.year": String(ey),
    "dailyRange.endDate.month": String(em),
    "dailyRange.endDate.day": String(ed),
  });
  for (const m of [
    "CALL_CLICKS",
    "WEBSITE_CLICKS",
    "BUSINESS_DIRECTION_REQUESTS",
    "BUSINESS_IMPRESSIONS_DESKTOP_MAPS",
    "BUSINESS_IMPRESSIONS_MOBILE_MAPS",
  ]) {
    params.append("dailyMetrics", m);
  }

  const endpoint = `https://businessprofileperformance.googleapis.com/v1/locations/${encodeURIComponent(
    gbpLocationId,
  )}:fetchMultiDailyMetricsTimeSeries?${params.toString()}`;

  const data = await fetchJson(endpoint, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  const byDate = new Map();
  for (const series of data.multiDailyMetricTimeSeries || []) {
    const metric = series.dailyMetric;
    for (const pt of series.timeSeries?.datedValues || []) {
      const d = pt.date;
      if (!d) continue;
      const dateStr = `${d.year}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
      const row = byDate.get(dateStr) || {
        date: dateStr,
        location: "Rawalpindi",
        views: 0,
        calls: 0,
        websiteClicks: 0,
        directionRequests: 0,
        reviewsCount: 0,
        averageRating: 0,
      };
      const val = Number(pt.value || 0);
      if (metric === "CALL_CLICKS") row.calls += val;
      if (metric === "WEBSITE_CLICKS") row.websiteClicks += val;
      if (metric === "BUSINESS_DIRECTION_REQUESTS") row.directionRequests += val;
      if (metric?.startsWith("BUSINESS_IMPRESSIONS_")) row.views += val;
      byDate.set(dateStr, row);
    }
  }
  return Array.from(byDate.values()).sort((a, b) => a.date.localeCompare(b.date));
}

async function main() {
  const snapshot = {
    generatedAt: new Date().toISOString(),
    source: "scripts/seo-sync/sync-seo-data.mjs",
    dateRange: { startDate, endDate },
    gscRows: [],
    gscSitemaps: [],
    ga4Rows: [],
    gbpRows: [],
  };

  try {
    snapshot.gscRows = await fetchGsc();
  } catch (err) {
    console.error("[GSC] Error:", err.message);
  }
  try {
    snapshot.gscSitemaps = await fetchGscSitemaps();
  } catch (err) {
    console.error("[GSC Sitemaps] Error:", err.message);
  }
  try {
    snapshot.ga4Rows = await fetchGa4();
  } catch (err) {
    console.error("[GA4] Error:", err.message);
  }
  try {
    snapshot.gbpRows = await fetchGbp();
  } catch (err) {
    console.error("[GBP] Error:", err.message);
  }

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, JSON.stringify(snapshot, null, 2), "utf8");
  console.log(
    `Saved snapshot to ${outputPath} — GSC: ${snapshot.gscRows.length}, Sitemaps: ${snapshot.gscSitemaps.length}, GA4: ${snapshot.ga4Rows.length}, GBP: ${snapshot.gbpRows.length}`,
  );
}

main();
