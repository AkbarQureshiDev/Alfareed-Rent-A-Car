/**
 * Validates every <script type="application/ld+json"> block across all exported
 * HTML pages in out/ and prints a page-type coverage report.
 */
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "..", "out");
const errors = [];
const warnings = [];
const coverage = {};

function walkHtml(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (["404", "_not-found", "_next"].includes(entry.name)) continue;
      walkHtml(full, results);
    } else if (entry.name === "index.html") {
      results.push(full);
    }
  }
  return results;
}

function classifyPage(relPath) {
  const clean = relPath.replace(/\\/g, "/");
  if (clean === "index.html") return "home";
  if (clean.startsWith("services/") && clean !== "services/index.html") return "service-detail";
  if (clean.startsWith("cars/") && clean !== "cars/index.html") return "vehicle-detail";
  if (clean.startsWith("categories/")) return "vehicle-category";
  if (clean.startsWith("rent-a-car/")) return "location-detail";
  if (clean.startsWith("blog/") && clean !== "blog/index.html") return "blog-slug";
  return clean.replace("/index.html", "");
}

function collectIdRefs(node, refs = []) {
  if (!node || typeof node !== "object") return refs;
  if (Array.isArray(node)) {
    for (const item of node) collectIdRefs(item, refs);
    return refs;
  }
  const keys = Object.keys(node);
  if (keys.length === 1 && keys[0] === "@id" && typeof node["@id"] === "string") {
    refs.push(node["@id"]);
    return refs;
  }
  for (const [k, v] of Object.entries(node)) {
    if (k === "@id") continue;
    collectIdRefs(v, refs);
  }
  return refs;
}

function run() {
  if (!fs.existsSync(OUT)) {
    console.error("out/ directory not found — run npm.cmd run build first.");
    process.exit(1);
  }

  const files = walkHtml(OUT);
  let totalBlocks = 0;

  for (const file of files) {
    const rel = path.relative(OUT, file);
    const pageType = classifyPage(rel);
    const html = fs.readFileSync(file, "utf8");
    const blocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];

    const definedIds = new Map();
    const refs = [];
    const typesOnPage = new Set();

    // Flag duplicate Microdata BreadcrumbList alongside JSON-LD
    const hasMicrodataBreadcrumb = /itemType=["']https:\/\/schema\.org\/BreadcrumbList["']/i.test(html);
    if (hasMicrodataBreadcrumb) {
      errors.push(`[${rel}] Duplicate Microdata BreadcrumbList found alongside JSON-LD`);
    }

    for (let i = 0; i < blocks.length; i += 1) {
      totalBlocks += 1;
      let data;
      try {
        data = JSON.parse(blocks[i][1]);
      } catch (err) {
        errors.push(`[${rel}] Block #${i + 1} invalid JSON: ${err.message}`);
        continue;
      }

      if (data["@context"] !== "https://schema.org") {
        errors.push(`[${rel}] Block #${i + 1} unexpected @context: ${data["@context"]}`);
      }
      if (!data["@type"]) {
        errors.push(`[${rel}] Block #${i + 1} missing @type`);
      }

      const rawTypes = Array.isArray(data["@type"]) ? data["@type"] : [data["@type"]];
      for (const t of rawTypes) typesOnPage.add(t);

      // Disallow unnecessary Product schema and self-serving AggregateRating on LocalBusiness/Organization
      if (rawTypes.includes("Product")) {
        warnings.push(`[${rel}] Unexpected Product schema found`);
      }
      if (
        (rawTypes.includes("AutoRental") || rawTypes.includes("LocalBusiness") || rawTypes.includes("Organization")) &&
        data.aggregateRating
      ) {
        errors.push(`[${rel}] Self-serving aggregateRating on ${rawTypes.join("/")}`);
      }

      if (data["@id"]) {
        if (definedIds.has(data["@id"])) {
          errors.push(`[${rel}] Duplicate @id declaration: ${data["@id"]}`);
        } else {
          definedIds.set(data["@id"], rawTypes.join("/"));
        }
      }

      // Check BlogPosting fields
      if (rawTypes.includes("BlogPosting")) {
        if (!data.headline || !data.datePublished || !data.author || !data.publisher || !data.image) {
          errors.push(`[${rel}] BlogPosting missing recommended fields`);
        }
      }

      // Check Service fields
      if (rawTypes.includes("Service")) {
        if (!data.name || !data.url || !data.provider) {
          errors.push(`[${rel}] Service missing recommended fields`);
        }
      }

      // Check non-trailing-slash internal root URL
      if (data.url === "https://alfareedrentalcar.com") {
        warnings.push(`[${rel}] Entity url missing trailing slash: ${data.url}`);
      }

      collectIdRefs(data, refs);
    }

    // Verify internal anchor @id refs (e.g. #business, #organization, #website) resolve on-page
    for (const ref of refs) {
      if (ref.startsWith("https://alfareedrentalcar.com/#") && !definedIds.has(ref)) {
        errors.push(`[${rel}] Unresolved @id reference: ${ref}`);
      }
    }

    if (!coverage[pageType]) {
      coverage[pageType] = { count: 0, types: new Set() };
    }
    coverage[pageType].count += 1;
    for (const t of typesOnPage) coverage[pageType].types.add(t);
  }

  console.log("=== Schema.org Structured Data Validation Report ===");
  console.log(`Pages scanned: ${files.length} | JSON-LD blocks validated: ${totalBlocks}`);
  console.log("\nPage-type coverage:");
  for (const [pageType, info] of Object.entries(coverage).sort()) {
    console.log(`  ${pageType} (${info.count}): ${[...info.types].sort().join(", ")}`);
  }
  console.log(`\nWarnings: ${warnings.length}`);
  warnings.forEach((w) => console.warn("  WARN:", w));
  console.log(`Errors: ${errors.length}`);
  errors.forEach((e) => console.error("  FAIL:", e));

  if (errors.length > 0) process.exit(1);
}

run();
