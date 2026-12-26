/**
 * Generate crisp, genuine 1200x630 JPEG Open Graph / Twitter Card preview images
 * under public/og/ using real site photography and the Al Fareed brand logo.
 *
 * Run: node scripts/generate-og-images.js
 */
const fs = require("fs");
const path = require("path");
const Module = require("module");
const ts = require("typescript");
const sharp = require("sharp");

const ROOT = path.join(__dirname, "..");
const PUB = path.join(ROOT, "public");
const OUT_DIR = path.join(PUB, "og");
const LOGO_PATH = path.join(ROOT, "src", "lib", "logo-transparent.png");

const W = 1200;
const H = 630;

// Tiny TS loader for reading src/data/*.ts directly with 100% accuracy
function loadTs(relPath) {
  const full = path.join(ROOT, relPath);
  const src = fs.readFileSync(full, "utf8");
  const { outputText } = ts.transpileModule(src, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  const m = new Module(full);
  m.filename = full;
  m.paths = Module._nodeModulePaths(path.dirname(full));
  const origRequire = m.require.bind(m);
  m.require = (id) => {
    if (id.startsWith("@/types")) return {};
    if (id.startsWith("@/")) {
      const target = id.replace("@/", "src/");
      if (fs.existsSync(path.join(ROOT, target + ".ts"))) return loadTs(target + ".ts");
      if (fs.existsSync(path.join(ROOT, target, "index.ts"))) return loadTs(path.join(target, "index.ts"));
    }
    return origRequire(id);
  };
  m._compile(outputText, full);
  return m.exports;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapText(text, maxChars, maxLines = 3) {
  const words = String(text).trim().split(/\s+/);
  const lines = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > maxChars && cur) {
      lines.push(cur);
      cur = w;
      if (lines.length === maxLines - 1) break;
    } else {
      cur = next;
    }
  }
  const consumed = lines.join(" ").split(/\s+/).filter(Boolean).length;
  const rest = words.slice(consumed).join(" ");
  if (rest) {
    lines.push(rest.length > maxChars + 4 ? rest.slice(0, maxChars + 1).trimEnd() + "…" : rest);
  }
  return lines.slice(0, maxLines);
}

function localPath(webPath) {
  if (!webPath || !webPath.startsWith("/")) return null;
  const full = path.join(PUB, decodeURIComponent(webPath.replace(/^\/+/, "")));
  return fs.existsSync(full) ? full : null;
}

let cachedLogoBuf = null;
async function getLogoBuffer() {
  if (cachedLogoBuf) return cachedLogoBuf;
  cachedLogoBuf = await sharp(LOGO_PATH)
    .resize({ width: 170, height: 78, fit: "inside", withoutEnlargement: true })
    .png()
    .toBuffer();
  return cachedLogoBuf;
}

/**
 * Full-bleed photography card (homepage, core pages, services, locations, blog).
 */
async function renderPhotoCard({ outFile, bgPath, badge, title, subtitle, meta }) {
  const fullBg = localPath(bgPath) || localPath("/images/hero-home.webp");
  const bgBuf = await sharp(fullBg)
    .resize(W, H, { fit: "cover", position: "center" })
    .toBuffer();

  const lines = wrapText(title, title.length > 34 ? 26 : 24, 3);
  const fontSize = lines.length >= 3 ? 52 : lines.length === 2 ? 60 : 66;
  const lineHeight = Math.round(fontSize * 1.12);
  const titleStartY = lines.length === 3 ? 255 : lines.length === 2 ? 285 : 325;

  const titleSvg = lines
    .map(
      (line, i) =>
        `<text x="68" y="${titleStartY + i * lineHeight}" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="800" fill="#FFFFFF" letter-spacing="-0.8">${escapeXml(line)}</text>`,
    )
    .join("");

  const subLines = subtitle ? wrapText(subtitle, 56, 2) : [];
  const subStartY = titleStartY + lines.length * lineHeight + 18;
  const subSvg = subLines
    .map(
      (line, i) =>
        `<text x="68" y="${subStartY + i * 32}" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="23" font-weight="400" fill="rgba(255,255,255,0.86)">${escapeXml(line)}</text>`,
    )
    .join("");

  const badgeText = escapeXml(String(badge).toUpperCase());
  const badgeW = Math.max(150, badgeText.length * 10.2 + 44);
  const metaText = escapeXml(meta || "alfareedrentalcar.com  •  24/7 WhatsApp: 0333-5786541");

  const overlaySvg = `
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="leftGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#07101f" stop-opacity="0.93"/>
          <stop offset="58%" stop-color="#0b1628" stop-opacity="0.78"/>
          <stop offset="100%" stop-color="#0b1628" stop-opacity="0.32"/>
        </linearGradient>
        <linearGradient id="botGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#07101f" stop-opacity="0.18"/>
          <stop offset="100%" stop-color="#07101f" stop-opacity="0.72"/>
        </linearGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#leftGrad)"/>
      <rect width="${W}" height="${H}" fill="url(#botGrad)"/>
      <rect x="0" y="0" width="${W}" height="6" fill="#FFE500"/>
      <rect x="68" y="152" width="${badgeW}" height="38" rx="19" fill="#0073FF"/>
      <text x="${68 + badgeW / 2}" y="177" text-anchor="middle" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="14" font-weight="700" fill="#FFFFFF" letter-spacing="1.8">${badgeText}</text>
      ${titleSvg}
      ${subSvg}
      <line x1="68" y1="542" x2="1132" y2="542" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>
      <rect x="68" y="564" width="12" height="12" rx="6" fill="#FFE500"/>
      <text x="90" y="576" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="18" font-weight="600" fill="rgba(255,255,255,0.92)">Al Fareed Rental Car</text>
      <text x="1132" y="576" text-anchor="end" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="17" font-weight="500" fill="rgba(255,255,255,0.78)">${metaText}</text>
    </svg>`;

  const logoBuf = await getLogoBuffer();
  const outPath = path.join(OUT_DIR, outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  await sharp(bgBuf)
    .composite([
      { input: Buffer.from(overlaySvg), top: 0, left: 0 },
      { input: logoBuf, top: 44, left: 68 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outPath);
}

/**
 * Vehicle / Fleet Category studio card (keeps transparent/cutout car photos crisp & framed).
 */
async function renderVehicleCard({ outFile, carPath, badge, title, subtitle, priceLabel }) {
  const fullCar = localPath(carPath) || localPath("/images/fleet/corolla-white.webp");

  const lines = wrapText(title, 20, 2);
  const fontSize = lines.length > 1 ? 50 : 56;
  const lineHeight = Math.round(fontSize * 1.12);
  const titleStartY = lines.length > 1 ? 265 : 292;
  const titleSvg = lines
    .map(
      (line, i) =>
        `<text x="64" y="${titleStartY + i * lineHeight}" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="${fontSize}" font-weight="800" fill="#FFFFFF" letter-spacing="-0.8">${escapeXml(line)}</text>`,
    )
    .join("");

  const subStartY = titleStartY + lines.length * lineHeight + 16;
  const subLines = subtitle
    ? wrapText(subtitle, 34, 2).map((l) => l.replace(/\s*[•·|,-]+\s*$/, "").trim())
    : [];
  const subSvg = subLines
    .map(
      (line, i) =>
        `<text x="64" y="${subStartY + i * 30}" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="21" font-weight="400" fill="rgba(255,255,255,0.78)">${escapeXml(line)}</text>`,
    )
    .join("");

  const badgeText = escapeXml(String(badge).toUpperCase());
  const badgeW = Math.max(120, badgeText.length * 10.2 + 40);
  const priceY = subStartY + subLines.length * 30 + 26;
  const priceSvg = priceLabel
    ? `<rect x="64" y="${priceY - 36}" width="${Math.max(210, priceLabel.length * 13.5 + 48)}" height="52" rx="12" fill="#FFE500"/>
       <text x="${64 + Math.max(210, priceLabel.length * 13.5 + 48) / 2}" y="${priceY - 2}" text-anchor="middle" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="23" font-weight="800" fill="#0B1628">${escapeXml(priceLabel)}</text>`
    : "";

  const bgSvg = `
    <svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="studio" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#07101f"/>
          <stop offset="55%" stop-color="#0f203c"/>
          <stop offset="100%" stop-color="#07101f"/>
        </linearGradient>
        <radialGradient id="glow" cx="76%" cy="52%" r="42%">
          <stop offset="0%" stop-color="#0073FF" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#0073FF" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="${W}" height="${H}" fill="url(#studio)"/>
      <rect width="${W}" height="${H}" fill="url(#glow)"/>
      <rect x="0" y="0" width="${W}" height="6" fill="#FFE500"/>
      <rect x="610" y="102" width="528" height="390" rx="28" fill="#F2F5F9" stroke="rgba(255,255,255,0.22)" stroke-width="2"/>
      <rect x="64" y="164" width="${badgeW}" height="36" rx="18" fill="#0073FF"/>
      <text x="${64 + badgeW / 2}" y="187" text-anchor="middle" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF" letter-spacing="1.8">${badgeText}</text>
      ${titleSvg}
      ${subSvg}
      ${priceSvg}
      <line x1="64" y1="544" x2="1136" y2="544" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
      <text x="64" y="578" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="18" font-weight="600" fill="rgba(255,255,255,0.9)">Chauffeur-Driven • Islamabad &amp; Nationwide</text>
      <text x="1136" y="578" text-anchor="end" font-family="Segoe UI, Arial, Helvetica, sans-serif" font-size="17" font-weight="500" fill="rgba(255,255,255,0.75)">alfareedrentalcar.com</text>
    </svg>`;

  const carBuf = await sharp(fullCar)
    .resize(528, 390, { fit: "contain", background: { r: 242, g: 245, b: 249, alpha: 1 } })
    .flatten({ background: { r: 242, g: 245, b: 249 } })
    .composite([
      {
        input: Buffer.from(
          `<svg width="528" height="390" xmlns="http://www.w3.org/2000/svg"><rect width="528" height="390" rx="28" ry="28" fill="#fff"/></svg>`,
        ),
        blend: "dest-in",
      },
    ])
    .png()
    .toBuffer();

  const logoBuf = await getLogoBuffer();
  const outPath = path.join(OUT_DIR, outFile);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  await sharp(Buffer.from(bgSvg))
    .composite([
      { input: logoBuf, top: 44, left: 64 },
      { input: carBuf, top: 102, left: 610 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(outPath);
}

async function main() {
  const { carModels, carCategories, getCarsForCategory } = loadTs("src/data/cars.ts");
  const { cities } = loadTs("src/data/cities.ts");
  const { services } = loadTs("src/data/services.ts");
  const { blogPosts, blogCategories } = loadTs("src/data/blog.ts");

  fs.mkdirSync(OUT_DIR, { recursive: true });
  let count = 0;

  // 1. Core pages
  const coreCards = [
    {
      outFile: "home.jpg",
      bgPath: "/images/hero-home.webp",
      badge: "Since 2018",
      title: "Chauffeur Car Rental in Islamabad & Rawalpindi",
      subtitle: "48 economy, sedan, SUV, luxury & group vehicles with verified drivers.",
      meta: "From PKR 4,000/day  •  0333-5786541",
    },
    {
      outFile: "about.jpg",
      bgPath: "/images/about-hero-v2.webp",
      badge: "About Us",
      title: "Trusted Chauffeur Car Rental Since 2018",
      subtitle: "Rawalpindi head office serving Islamabad, Lahore, Karachi & northern Pakistan.",
    },
    {
      outFile: "services.jpg",
      bgPath: "/images/hero-islamabad.webp",
      badge: "Our Services",
      title: "With-Driver Car Rental Services Across Pakistan",
      subtitle: "Airport transfers, daily, weekly, monthly, corporate & wedding rentals.",
    },
    {
      outFile: "cars.jpg",
      bgPath: "/images/fleet/fortuner-white.webp",
      badge: "Our Fleet",
      title: "48 Rental Cars With Drivers & Clear Rates",
      subtitle: "Economy hatchbacks, sedans, 4x4 SUVs, luxury cars, Hiace & Coaster.",
      meta: "PKR 4,000 – 140,000/day  •  alfareedrentalcar.com",
    },
    {
      outFile: "city-services.jpg",
      bgPath: "/images/cities/islamabad.webp",
      badge: "Coverage",
      title: "Car Rental Across 31 Cities & Destinations",
      subtitle: "Islamabad, Rawalpindi, Lahore, Karachi, Murree, Hunza, Skardu & Swat.",
    },
    {
      outFile: "blog.jpg",
      bgPath: "/images/tours/hunza.webp",
      badge: "Travel Guides",
      title: "Pakistan Car Rental Guides & Road Trip Tips",
      subtitle: "Expert advice on routes, SUVs, airport transfers & twin-city travel.",
    },
    {
      outFile: "contact.jpg",
      bgPath: "/images/contact-hero-v2.webp",
      badge: "Book Now",
      title: "Contact Al Fareed Rental Car",
      subtitle: "24/7 dispatch from Rawalpindi serving Islamabad & all major cities.",
      meta: "Call / WhatsApp: 0333-5786541",
    },
    {
      outFile: "reviews.jpg",
      bgPath: "/images/about/professional-drivers.webp",
      badge: "Customer Reviews",
      title: "4.9★ Rated by 895+ Google Customers",
      subtitle: "Real feedback from airport transfer, wedding, corporate & tour bookings.",
    },
    {
      outFile: "faq.jpg",
      bgPath: "/images/about/customer-support.webp",
      badge: "Help Center",
      title: "Car Rental FAQ & Booking Guide",
      subtitle: "Pricing, fuel policy, chauffeur service, documents & airport pickups.",
    },
    {
      outFile: "booking-policy.jpg",
      bgPath: "/images/docs-pakistan-resident.webp",
      badge: "Booking Policy",
      title: "Transparent Booking & Cancellation Terms",
      subtitle: "Clear rules on deposits, modifications, payments & chauffeur hours.",
    },
    {
      outFile: "sitemap.jpg",
      bgPath: "/images/hero-islamabad.webp",
      badge: "Site Directory",
      title: "HTML Sitemap — All Pages, Fleet & Cities",
      subtitle: "Explore services, 48 vehicles, airport transfers, 31 locations & guides.",
    },
  ];

  for (const c of coreCards) {
    if (c.outFile === "cars.jpg") {
      await renderVehicleCard({
        outFile: c.outFile,
        carPath: c.bgPath,
        badge: c.badge,
        title: c.title,
        subtitle: c.subtitle,
        priceLabel: "From PKR 4,000/day",
      });
    } else {
      await renderPhotoCard(c);
    }
    count++;
  }

  // 2. Service pages (8)
  const serviceBgMap = {
    "airport-pick-drop": "/images/services/service-airport.webp",
    "corporate-car-rental": "/images/services/service-corporate.webp",
    "daily-car-rental": "/images/services/service-daily.webp",
    "weekly-car-rental": "/images/services/service-outstation.webp",
    "monthly-car-rental": "/images/services/service-monthly.webp",
    "executive-car-rental": "/images/about/professional-drivers.webp",
    "wedding-car-rental": "/images/services/service-wedding.webp",
    "hotel-transfer": "/images/about/trip-tracking.webp",
  };
  const serviceSubMap = {
    "airport-pick-drop": "24/7 ISB airport meet & greet with live flight tracking.",
    "corporate-car-rental": "Dedicated fleets, monthly invoicing & vetted chauffeurs.",
    "daily-car-rental": "Flexible daily chauffeur rentals starting from PKR 4,000/day.",
    "weekly-car-rental": "7-day packages for business, families & northern trips.",
    "monthly-car-rental": "Maintenance & replacement cover for offices and expats.",
    "executive-car-rental": "Mercedes, Audi, Land Cruiser & Lexus LX with VIP chauffeurs.",
    "wedding-car-rental": "Decorated Baraat, Walima & Nikkah cars with uniformed drivers.",
    "hotel-transfer": "Punctual door-to-door transfers to leading hotels across Pakistan.",
  };
  for (const s of services) {
    await renderPhotoCard({
      outFile: `service-${s.slug}.jpg`,
      bgPath: serviceBgMap[s.slug] || "/images/hero-islamabad.webp",
      badge: "Rental Service",
      title: `${s.name} in Islamabad`,
      subtitle: serviceSubMap[s.slug] || `${s.name} with professional chauffeurs across Pakistan.`,
    });
    count++;
  }

  // 3. Vehicle categories (10)
  for (const cat of carCategories) {
    const models = getCarsForCategory(cat.slug);
    const lead = models[0];
    const minPrice = models.length ? Math.min(...models.map((m) => m.priceDay)) : 4000;
    await renderVehicleCard({
      outFile: `category-${cat.slug}.jpg`,
      carPath: lead?.image || "/images/fleet/corolla-white.webp",
      badge: "Fleet Category",
      title: cat.name,
      subtitle: cat.description || `${models.length} maintained vehicles with chauffeur.`,
      priceLabel: `From PKR ${minPrice.toLocaleString("en-PK")}/day`,
    });
    count++;
  }

  // 4. All car models (48)
  for (const car of carModels) {
    await renderVehicleCard({
      outFile: `car-${car.slug}.jpg`,
      carPath: car.image || "/images/fleet/corolla-white.webp",
      badge: car.brand,
      title: car.name,
      subtitle: `${car.seats} Seats • ${car.transmission} • ${car.fuel} • With Driver`,
      priceLabel: `PKR ${car.priceDay.toLocaleString("en-PK")}/day`,
    });
    count++;
  }

  // 5. All city / location pages (31)
  const cityBgMap = {
    islamabad: "/images/cities/islamabad.webp",
    rawalpindi: "/images/cities/rawalpindi.webp",
    lahore: "/images/cities/lahore.webp",
    karachi: "/images/cities/karachi.webp",
    faisalabad: "/images/cities/faisalabad.webp",
    multan: "/images/cities/multan.webp",
    peshawar: "/images/cities/peshawar.webp",
    abbottabad: "/images/cities/abbottabad.webp",
    haripur: "/images/cities/abbottabad.webp",
    taxila: "/images/cities/rawalpindi.webp",
    murree: "/images/services/service-outstation.webp",
    naran: "/images/tours/naran.webp",
    kaghan: "/images/tours/naran.webp",
    "neelum-valley": "/images/tours/swat.webp",
    "azad-kashmir": "/images/tours/swat.webp",
    skardu: "/images/tours/skardu.webp",
    hunza: "/images/tours/hunza.webp",
    swat: "/images/tours/swat.webp",
    "islamabad-airport": "/images/services/service-airport.webp",
    "saddar-rawalpindi": "/images/cities/rawalpindi.webp",
  };
  for (const city of cities) {
    const bg = cityBgMap[city.slug] || "/services/islamabad.webp";
    const sub =
      city.type === "tourist"
        ? `SUVs, sedans & Hiace vans with mountain-experienced drivers for ${city.name}.`
        : `Chauffeur-driven economy, sedan, SUV & luxury cars serving ${city.name}.`;
    await renderPhotoCard({
      outFile: `city-${city.slug}.jpg`,
      bgPath: bg,
      badge: city.type === "tourist" ? "Tour Destination" : "City Coverage",
      title: `Rent a Car in ${city.name}`,
      subtitle: sub,
      meta: "From PKR 4,000/day  •  alfareedrentalcar.com",
    });
    count++;
  }

  // 6. Blog categories (5)
  const blogCatBgMap = {
    "car-rental-tips": "/images/services/service-daily.webp",
    "travel-guides": "/images/tours/hunza.webp",
    "islamabad-travel-guide": "/images/cities/islamabad.webp",
    "rawalpindi-travel-guide": "/images/cities/rawalpindi.webp",
    "company-news": "/images/about/professional-drivers.webp",
  };
  for (const cat of blogCategories) {
    await renderPhotoCard({
      outFile: `blog-cat-${cat.slug}.jpg`,
      bgPath: blogCatBgMap[cat.slug] || "/images/tours/hunza.webp",
      badge: "Blog Category",
      title: cat.name,
      subtitle: `Practical guides and car rental tips from Al Fareed Rental Car.`,
    });
    count++;
  }

  // 7. Blog posts (8)
  for (const post of blogPosts) {
    await renderPhotoCard({
      outFile: `blog-${post.slug}.jpg`,
      bgPath: post.image || "/images/tours/hunza.webp",
      badge: "Travel Guide",
      title: post.title,
      subtitle: post.excerpt,
      meta: `${post.readTime}  •  Al Fareed Rental Car`,
    });
    count++;
  }

  // Compute total size
  let totalBytes = 0;
  for (const f of fs.readdirSync(OUT_DIR)) {
    totalBytes += fs.statSync(path.join(OUT_DIR, f)).size;
  }
  console.log(`Generated ${count} Open Graph JPEG previews in public/og/ (${(totalBytes / 1024 / 1024).toFixed(2)} MB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
