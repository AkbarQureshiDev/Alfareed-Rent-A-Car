/**
 * Automated post-build XML sitemap, canonical tag, noindex & robots.txt validator.
 * Reads the static export in out/ after `next build`.
 */
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "out");
const SITE = "https://alfareedrentalcar.com";
const EXCLUDED = ["/api/", "/_next/", "/static/", "/terms/", "/privacy/", "/seo-dashboard/"];
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const errors = [];
const warnings = [];
const seenUrls = new Set();
const segmentCounts = {};

function fail(msg) {
  errors.push(msg);
}

function readXmlOrFail(relPath) {
  const full = path.join(OUT, relPath);
  if (!fs.existsSync(full)) {
    fail(`Missing XML file: out/${relPath}`);
    return null;
  }
  const xml = fs.readFileSync(full, "utf8");
  if (!xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
    fail(`Missing XML declaration in ${relPath}`);
  }
  return xml;
}

function extractTags(xml, tag) {
  const re = new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, "g");
  const out = [];
  let m;
  while ((m = re.exec(xml))) out.push(m[1].trim());
  return out;
}

function urlToHtmlPath(urlStr) {
  const pathname = new URL(urlStr).pathname;
  if (pathname === "/") return path.join(OUT, "index.html");
  const clean = pathname.replace(/^\/+|\/+$/g, "");
  return path.join(OUT, clean, "index.html");
}

function validateRobots() {
  const robotsPath = path.join(OUT, "robots.txt");
  if (!fs.existsSync(robotsPath)) {
    fail("Missing out/robots.txt");
    return;
  }
  const text = fs.readFileSync(robotsPath, "utf8");
  const lines = text.split(/\r?\n/);
  const allowedDirectives = new Set(["user-agent", "allow", "disallow", "sitemap"]);
  const disallows = [];
  const sitemaps = [];

  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i].replace(/#.*/, "").trim();
    if (!raw) continue;
    const colonIdx = raw.indexOf(":");
    if (colonIdx === -1) {
      fail(`robots.txt line ${i + 1} has invalid syntax: ${raw}`);
      continue;
    }
    const key = raw.slice(0, colonIdx).trim().toLowerCase();
    const val = raw.slice(colonIdx + 1).trim();
    if (!allowedDirectives.has(key)) {
      fail(`robots.txt line ${i + 1} uses invalid/deprecated directive: ${raw}`);
      continue;
    }
    if (key === "disallow" && val) disallows.push(val);
    if (key === "sitemap") sitemaps.push(val);
  }

  const expectedSitemap = `${SITE}/sitemap.xml`;
  if (!sitemaps.includes(expectedSitemap)) {
    fail(`robots.txt missing canonical Sitemap: ${expectedSitemap}`);
  }
  for (const sm of sitemaps) {
    if (sm !== expectedSitemap) {
      warnings.push(`robots.txt references additional/unexpected Sitemap: ${sm}`);
    }
  }

  // Ensure rendering assets (CSS, JS, fonts, images) and public sections are never blocked.
  const mustRemainCrawlable = [
    "/_next/",
    "/_next/static/",
    "/static/",
    "/images/",
    "/brands/",
    "/services/",
    "/cars/",
    "/categories/",
    "/blog/",
    "/rent-a-car/",
    "/city-services/",
    "/about/",
    "/contact/",
    "/faq/",
    "/reviews/",
    "/booking-policy/",
    // noindex pages must remain crawlable so search engines can read their meta robots directive.
    "/terms/",
    "/privacy/",
    "/seo-dashboard/",
  ];

  for (const dis of disallows) {
    for (const pathPrefix of mustRemainCrawlable) {
      if (dis === "/" || pathPrefix.startsWith(dis) || dis === pathPrefix) {
        fail(`robots.txt Disallow: ${dis} blocks crawlable path ${pathPrefix}`);
      }
    }
  }
}

function validateUrlEntry(loc, lastmod, segmentName) {
  if (!loc.startsWith(`${SITE}/`)) {
    fail(`[${segmentName}] Non-HTTPS or wrong-domain URL: ${loc}`);
    return;
  }
  let parsed;
  try {
    parsed = new URL(loc);
  } catch {
    fail(`[${segmentName}] Invalid URL syntax: ${loc}`);
    return;
  }
  if (!parsed.pathname.endsWith("/")) {
    fail(`[${segmentName}] Missing trailing slash: ${loc}`);
  }
  if (EXCLUDED.some((ex) => parsed.pathname.startsWith(ex))) {
    fail(`[${segmentName}] Excluded/private URL leaked into sitemap: ${loc}`);
  }
  if (seenUrls.has(loc)) {
    fail(`[${segmentName}] Duplicate URL across sitemaps: ${loc}`);
  }
  seenUrls.add(loc);

  if (!DATE_RE.test(lastmod)) {
    warnings.push(`[${segmentName}] Unexpected lastmod format (${lastmod}) on ${loc}`);
  }

  const htmlFile = urlToHtmlPath(loc);
  if (!fs.existsSync(htmlFile)) {
    fail(`[${segmentName}] Missing exported HTML for ${loc} (expected ${path.relative(OUT, htmlFile)})`);
    return;
  }

  const html = fs.readFileSync(htmlFile, "utf8");
  if (/name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
    fail(`[${segmentName}] NOINDEX page included in sitemap: ${loc}`);
  }

  const canonMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/i);
  if (!canonMatch) {
    fail(`[${segmentName}] Missing <link rel="canonical"> in ${loc}`);
  } else if (canonMatch[1] !== loc) {
    fail(`[${segmentName}] Canonical mismatch for ${loc} — HTML has ${canonMatch[1]}`);
  }
}

function validateLlmsFiles() {
  for (const rel of ["llms.txt", "llms-full.txt"]) {
    const full = path.join(OUT, rel);
    if (!fs.existsSync(full) || !fs.statSync(full).isFile()) {
      fail(`Missing exported file: out/${rel}`);
      continue;
    }
    const text = fs.readFileSync(full, "utf8");
    if (!text.startsWith("# Al Fareed Rental Car")) {
      fail(`${rel} does not start with expected H1 heading (# Al Fareed Rental Car)`);
    }
    if (/http:\/\/alfareedrentalcar\.com/i.test(text)) {
      fail(`${rel} contains non-HTTPS internal URL`);
    }
    if (/www\.alfareedrentalcar\.com/i.test(text)) {
      fail(`${rel} contains non-canonical www URL`);
    }
    if (/signaturerentacar|signaturesrentacar|example\.com|qureshi/i.test(text)) {
      fail(`${rel} contains legacy/placeholder domain or brand reference`);
    }
    if (/\/(terms|privacy|seo-dashboard)\//i.test(text)) {
      fail(`${rel} references noindex/internal path`);
    }
    const urlMatches = text.match(/https:\/\/alfareedrentalcar\.com\/[^\s)>\]]*/g) || [];
    const checked = new Set();
    for (const rawUrl of urlMatches) {
      const cleanUrl = rawUrl.replace(/[.,;:'"]+$/, "");
      if (checked.has(cleanUrl)) continue;
      checked.add(cleanUrl);
      const parsed = new URL(cleanUrl);
      if (/\.(txt|xml|png|jpg|jpeg|webp)$/i.test(parsed.pathname)) {
        const assetFile = path.join(OUT, parsed.pathname.replace(/^\/+/, ""));
        if (!fs.existsSync(assetFile)) {
          fail(`[${rel}] Broken asset/endpoint URL: ${cleanUrl}`);
        }
      } else {
        if (!parsed.pathname.endsWith("/")) {
          fail(`[${rel}] Internal page link missing trailing slash: ${cleanUrl}`);
        }
        const htmlFile = urlToHtmlPath(cleanUrl);
        if (!fs.existsSync(htmlFile)) {
          fail(`[${rel}] Broken internal page URL: ${cleanUrl}`);
        }
      }
    }
    console.log(`Validated out/${rel}: ${text.length} bytes, ${checked.size} unique internal URLs`);
  }
}

function run() {
  if (!fs.existsSync(OUT)) {
    fail("out/ directory not found — run `npm.cmd run build` first.");
  } else {
    validateRobots();
    validateLlmsFiles();

    const indexXml = readXmlOrFail("sitemap.xml");
    if (indexXml) {
      if (!indexXml.includes("<sitemapindex") || !indexXml.includes("</sitemapindex>")) {
        fail("sitemap.xml is not a valid <sitemapindex>");
      }
      const blocks = extractTags(indexXml, "sitemap");
      if (blocks.length === 0) fail("sitemap.xml contains zero child sitemaps");

      for (const block of blocks) {
        const loc = extractTags(block, "loc")[0] || "";
        const lastmod = extractTags(block, "lastmod")[0] || "";
        if (!loc.startsWith(`${SITE}/sitemaps/`)) {
          fail(`Unexpected child sitemap loc: ${loc}`);
          continue;
        }
        if (!DATE_RE.test(lastmod)) {
          warnings.push(`Index lastmod format (${lastmod}) for ${loc}`);
        }

        const rel = new URL(loc).pathname.replace(/^\/+/, "");
        const childXml = readXmlOrFail(rel);
        if (!childXml) continue;
        if (!childXml.includes("<urlset") || !childXml.includes("</urlset>")) {
          fail(`${rel} is not a valid <urlset>`);
          continue;
        }
        const urlBlocks = extractTags(childXml, "url");
        segmentCounts[rel] = urlBlocks.length;
        for (const uBlock of urlBlocks) {
          const uLoc = extractTags(uBlock, "loc")[0] || "";
          const uMod = extractTags(uBlock, "lastmod")[0] || "";
          validateUrlEntry(uLoc, uMod, rel);
        }
      }
    }
  }

  console.log("=== XML Sitemap & SEO Validation Report ===");
  console.log("Segments:", segmentCounts);
  console.log("Total unique canonical URLs validated:", seenUrls.size);
  console.log("Warnings:", warnings.length);
  warnings.forEach((w) => console.warn("  WARN:", w));
  console.log("Errors:", errors.length);
  errors.forEach((e) => console.error("  FAIL:", e));

  if (errors.length > 0) process.exit(1);
}

run();
