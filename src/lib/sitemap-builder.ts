import fs from "node:fs";
import path from "node:path";
import {
  blogCategories,
  blogPosts,
  carCategories,
  carModels,
  cities,
  getCarsForCategory,
  getPostsByCategory,
  serviceDetails,
  services,
} from "@/data";
import { absoluteUrl, pageUrl, siteUrl } from "@/lib/seo";

export type SitemapImageEntry = {
  loc: string;
  title: string;
};

export type SitemapUrlEntry = {
  loc: string;
  lastmod: string; // YYYY-MM-DD (accurate file mtime or published date)
  images?: SitemapImageEntry[];
};

export type SitemapSegment =
  | "pages"
  | "services"
  | "vehicles"
  | "locations"
  | "blogs";

const EXCLUDED_PREFIXES = [
  "/api/",
  "/_next/",
  "/static/",
  "/terms/",
  "/privacy/",
  "/seo-dashboard/",
];

const ROOT = process.cwd();

/**
 * Returns the real YYYY-MM-DD modification date of a source file relative to repo root.
 * Never fabricates today's date when source files have not changed.
 */
function fileLastMod(relPath: string): string {
  const full = path.join(ROOT, relPath);
  if (fs.existsSync(full)) {
    return fs.statSync(full).mtime.toISOString().slice(0, 10);
  }
  return "2026-12-24";
}

function safeDate(dateStr: string, fallback: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return fallback;
  return parsed.toISOString().slice(0, 10);
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function isAllowedCanonical(loc: string): boolean {
  if (!loc.startsWith("https://")) return false;
  try {
    const pathname = new URL(loc).pathname;
    if (EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
      return false;
    }
    return pathname.endsWith("/");
  } catch {
    return false;
  }
}

function dedupeAndFilter(entries: SitemapUrlEntry[]): SitemapUrlEntry[] {
  const seen = new Set<string>();
  const out: SitemapUrlEntry[] = [];
  for (const entry of entries) {
    if (!isAllowedCanonical(entry.loc)) continue;
    if (seen.has(entry.loc)) continue;
    seen.add(entry.loc);
    out.push(entry);
  }
  return out;
}

function localImageEntry(
  imgPath: string | null | undefined,
  title: string,
): SitemapImageEntry[] {
  if (!imgPath || !imgPath.startsWith("/")) return [];
  const disk = path.join(ROOT, "public", decodeURIComponent(imgPath.replace(/^\/+/, "")));
  if (!fs.existsSync(disk)) return [];
  return [{ loc: absoluteUrl(imgPath), title }];
}

export function getSegmentEntries(segment: SitemapSegment): SitemapUrlEntry[] {
  if (segment === "pages") {
    const corePages: Array<{ route: string; file: string; images?: SitemapImageEntry[] }> = [
      {
        route: "",
        file: "src/app/page.tsx",
        images: localImageEntry("/images/hero-home.webp", "Al Fareed Rental Car Fleet in Islamabad and Rawalpindi"),
      },
      { route: "/about", file: "src/app/about/page.tsx" },
      {
        route: "/services",
        file: "src/app/services/page.tsx",
        images: localImageEntry("/images/hero-islamabad.webp", "Chauffeur Car Rental Services in Islamabad"),
      },
      {
        route: "/cars",
        file: "src/app/cars/page.tsx",
        images: localImageEntry("/images/fleet/corolla-white.webp", "Al Fareed Rental Car Fleet — Sedans, SUVs & Luxury Cars"),
      },
      {
        route: "/city-services",
        file: "src/app/city-services/page.tsx",
        images: localImageEntry("/images/hero-islamabad.webp", "Pakistan City Car Rental Coverage"),
      },
      { route: "/reviews", file: "src/app/reviews/page.tsx" },
      { route: "/faq", file: "src/app/faq/page.tsx" },
      { route: "/blog", file: "src/app/blog/page.tsx" },
      { route: "/contact", file: "src/app/contact/page.tsx" },
      { route: "/booking-policy", file: "src/app/booking-policy/page.tsx" },
      { route: "/sitemap", file: "src/app/sitemap/page.tsx" },
    ];
    return dedupeAndFilter(
      corePages.map((p) => ({
        loc: pageUrl(p.route),
        lastmod: fileLastMod(p.file),
        ...(p.images?.length ? { images: p.images } : {}),
      })),
    );
  }

  if (segment === "services") {
    const mod = fileLastMod("src/data/service-details.ts");
    const pageMod = fileLastMod("src/app/services/[slug]/page.tsx");
    const lastmod = mod > pageMod ? mod : pageMod;
    return dedupeAndFilter(
      services.map((service) => {
        const heroImg = serviceDetails[service.slug]?.hero?.image;
        const images = localImageEntry(heroImg, `${service.name} — Al Fareed Rental Car`);
        return {
          loc: pageUrl(`/services/${service.slug}`),
          lastmod,
          ...(images.length ? { images } : {}),
        };
      }),
    );
  }

  if (segment === "vehicles") {
    const carsMod = fileLastMod("src/data/cars.ts");
    const carPageMod = fileLastMod("src/app/cars/[slug]/page.tsx");
    const catPageMod = fileLastMod("src/app/categories/[slug]/page.tsx");
    const vehicleMod = carsMod > carPageMod ? carsMod : carPageMod;
    const categoryMod = carsMod > catPageMod ? carsMod : catPageMod;

    return dedupeAndFilter([
      ...carCategories.map((category) => {
        const leadCar = getCarsForCategory(category.slug)[0];
        const images = localImageEntry(leadCar?.image, `${category.name} — Al Fareed Rental Car`);
        return {
          loc: pageUrl(`/categories/${category.slug}`),
          lastmod: categoryMod,
          ...(images.length ? { images } : {}),
        };
      }),
      ...carModels.map((car) => {
        const imgs = [
          ...localImageEntry(car.image, `${car.name} (${car.brand}) rental car`),
          ...(car.imageAlt && car.imageAlt !== car.image
            ? localImageEntry(car.imageAlt, `${car.name} (${car.brand}) alternate color`)
            : []),
        ];
        return {
          loc: pageUrl(`/cars/${car.slug}`),
          lastmod: vehicleMod,
          ...(imgs.length ? { images: imgs } : {}),
        };
      }),
    ]);
  }

  if (segment === "locations") {
    const citiesMod = fileLastMod("src/data/cities.ts");
    const citySeoMod = fileLastMod("src/data/city-seo.ts");
    const defaultMod = citiesMod;
    const enrichedMod = citySeoMod > citiesMod ? citySeoMod : citiesMod;
    const enrichedSlugs = new Set([
      "islamabad",
      "rawalpindi",
      "islamabad-airport",
      "f-6-islamabad",
      "f-7-islamabad",
      "f-8-islamabad",
      "blue-area",
      "g-11-islamabad",
      "g-13-islamabad",
      "b-17-islamabad",
      "pwd-islamabad",
      "dha-islamabad",
      "bahria-town",
      "gulberg-greens",
      "saddar-rawalpindi",
    ]);
    const isbHeroSlugs = new Set([
      "islamabad",
      "islamabad-airport",
      "dha-islamabad",
      "blue-area",
      "f-6-islamabad",
      "f-7-islamabad",
      "f-8-islamabad",
      "g-11-islamabad",
      "g-13-islamabad",
      "pwd-islamabad",
      "b-17-islamabad",
      "bahria-town",
      "gulberg-greens",
      "taxila",
    ]);

    return dedupeAndFilter(
      cities.map((city) => {
        const images = isbHeroSlugs.has(city.slug)
          ? localImageEntry("/services/islamabad.webp", `Rent a Car in ${city.name} with Driver`)
          : [];
        return {
          loc: pageUrl(`/rent-a-car/${city.slug}`),
          lastmod: enrichedSlugs.has(city.slug) ? enrichedMod : defaultMod,
          ...(images.length ? { images } : {}),
        };
      }),
    );
  }

  // blogs: include published posts + ONLY non-empty blog categories (avoid thin empty archives)
  const blogFileMod = fileLastMod("src/data/blog.ts");
  const categoryEntries = blogCategories
    .filter((cat) => getPostsByCategory(cat.slug).length > 0)
    .map((cat) => {
      const catDates = getPostsByCategory(cat.slug)
        .map((post) => safeDate(post.date, blogFileMod))
        .sort();
      return {
        loc: pageUrl(`/blog/${cat.slug}`),
        lastmod: catDates[catDates.length - 1] ?? blogFileMod,
      };
    });

  const postEntries = blogPosts.map((post) => {
    const images = localImageEntry(post.image, post.title);
    return {
      loc: pageUrl(`/blog/${post.slug}`),
      lastmod: safeDate(post.date, blogFileMod),
      ...(images.length ? { images } : {}),
    };
  });

  return dedupeAndFilter([...categoryEntries, ...postEntries]);
}

export function renderUrlSetXml(entries: SitemapUrlEntry[]): string {
  const hasImages = entries.some((entry) => entry.images && entry.images.length > 0);
  const body = entries
    .map((entry) => {
      const imgXml = (entry.images ?? [])
        .map(
          (img) =>
            `\n    <image:image>\n      <image:loc>${xmlEscape(img.loc)}</image:loc>\n      <image:title>${xmlEscape(img.title)}</image:title>\n    </image:image>`,
        )
        .join("");
      return `  <url>\n    <loc>${xmlEscape(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>${imgXml}\n  </url>`;
    })
    .join("\n");

  const imgNs = hasImages
    ? ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
    : "";
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"${imgNs}>\n${body}\n</urlset>\n`;
}

export function renderSitemapIndexXml(): string {
  const segments: SitemapSegment[] = [
    "pages",
    "services",
    "vehicles",
    "locations",
    "blogs",
  ];

  const items = segments
    .map((segment) => {
      const entries = getSegmentEntries(segment);
      const dates = entries.map((e) => e.lastmod).sort();
      const latestMod = dates[dates.length - 1] ?? "2026-12-24";
      return `  <sitemap>\n    <loc>${xmlEscape(`${siteUrl}/sitemaps/${segment}.xml`)}</loc>\n    <lastmod>${latestMod}</lastmod>\n  </sitemap>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</sitemapindex>\n`;
}
