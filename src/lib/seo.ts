import type { Metadata } from "next";
import { brand } from "@/lib/brand";

/** Always Al Fareed production domain (Hostinger). */
export const siteUrl = "https://alfareedrentalcar.com";

/** Canonical Schema.org entity @id anchors used consistently across all pages. */
export const SCHEMA_IDS = {
  business: `${siteUrl}/#business`,
  organization: `${siteUrl}/#organization`,
  website: `${siteUrl}/#website`,
} as const;

export const LOGO_WIDTH = 738;
export const LOGO_HEIGHT = 338;

/** Deterministic YYYY-MM-DD formatter (avoids local-TZ day shifts from toISOString). */
export function toIsoDate(dateStr: string): string {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  const y = parsed.getFullYear();
  const m = String(parsed.getMonth() + 1).padStart(2, "0");
  const d = String(parsed.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export const defaultKeywords = [
  "best car rental services in Rawalpindi and Islamabad",
  "best car rental services",
  "comfortable car rental services",
  "best pickup and drop airport services in Islamabad and Rawalpindi",
  "rent a car Islamabad",
  "rent a car Rawalpindi",
  "car rental F-7 Islamabad",
  "car rental Blue Area Islamabad",
  "car with driver Islamabad",
  "chauffeur-driven cars Islamabad Rawalpindi",
  "economy sedan SUV luxury car rental",
  "northern destinations car rental Pakistan",
  "Al Fareed Rental Car",
  "Islamabad airport pick and drop",
  "Rawalpindi airport pick and drop",
  "airport transfer Islamabad Rawalpindi",
  "chauffeur car rental twin cities",
  "car rental DHA Bahria Town Islamabad",
  "rent a car Saddar Rawalpindi",
] as const;

type PageMetaInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  /** Optional custom alt text for og:image / twitter:image */
  imageAlt?: string;
  noIndex?: boolean;
  /** Pass datePublished for Article pages (ISO string) — sets og:type="article" */
  datePublished?: string;
  /** Pass dateModified for Article pages (ISO string) */
  dateModified?: string;
  /** Optional author name for Article pages */
  author?: string;
};

const CANONICAL_HOST_RE = /^https?:\/\/(?:www\.)?alfareedrentalcar\.com(?=\/|$)/i;

export function absoluteUrl(path = "/") {
  if (path.startsWith("http")) {
    return path.replace(CANONICAL_HOST_RE, siteUrl);
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${normalized === "/" ? "" : normalized}`;
}

export function pageUrl(path: string) {
  const raw = absoluteUrl(path);
  const withoutHash = raw.split("#")[0];
  const withoutQuery = withoutHash.split("?")[0];
  return withoutQuery.replace(/\/+$/, "") + "/";
}

function inferImageMimeType(url: string): string | undefined {
  const clean = url.split("?")[0].toLowerCase();
  if (clean.endsWith(".jpg") || clean.endsWith(".jpeg")) return "image/jpeg";
  if (clean.endsWith(".png")) return "image/png";
  if (clean.endsWith(".webp")) return "image/webp";
  return undefined;
}

/**
 * Build a consistent Metadata object for every page.
 * Canonical always uses trailing-slash form to match next.config trailingSlash: true.
 */
export function pageMeta({
  title,
  description,
  path = "/",
  keywords = [],
  image,
  imageAlt,
  noIndex = false,
  datePublished,
  dateModified,
  author,
}: PageMetaInput): Metadata {
  const url = pageUrl(path);
  const ogImage = image ? absoluteUrl(image) : absoluteUrl("/og/home.jpg");
  const ogImageType = inferImageMimeType(ogImage);
  const ogAlt = imageAlt ?? `${title} — ${brand.name}`;
  const fullTitle = title.toLowerCase().includes(brand.name.toLowerCase())
    ? title
    : `${title} | ${brand.name}`;
  const isArticle = Boolean(datePublished);

  return {
    title: title.toLowerCase().includes(brand.name.toLowerCase())
      ? { absolute: title }
      : title,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": [
          {
            url: `${siteUrl}/feed.xml`,
            title: `${brand.name} — Blog & Travel Guides RSS Feed`,
          },
        ],
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: brand.name,
      locale: "en_PK",
      ...(isArticle
        ? {
            type: "article" as const,
            publishedTime: datePublished,
            modifiedTime: dateModified ?? datePublished,
            ...(author ? { authors: [author] } : {}),
          }
        : {
            type: "website" as const,
          }),
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogAlt,
          ...(ogImageType ? { type: ogImageType } : {}),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@alfareedrental",
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          alt: ogAlt,
        },
      ],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: { index: false, follow: false },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

/**
 * Generate a BreadcrumbList JSON-LD object.
 * Pass items as [{ name, url }] in order from home to current page.
 */
export function breadcrumbJsonLd(
  items: Array<{ name: string; url: string }>,
): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generate a Service JSON-LD object for service detail pages.
 */
export function serviceJsonLd(opts: {
  name: string;
  description: string;
  url: string;
  image?: string;
  areaServed?: string;
}): object {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${opts.url}#service`,
    name: opts.name,
    description: opts.description,
    url: opts.url,
    provider: { "@id": SCHEMA_IDS.business },
    areaServed: opts.areaServed ?? "Islamabad and Rawalpindi",
    serviceType: "Chauffeur-Driven Car Rental",
    ...(opts.image
      ? {
          image: {
            "@type": "ImageObject",
            url: absoluteUrl(opts.image),
          },
        }
      : {}),
  };
}

/**
 * Generate a BlogPosting JSON-LD object.
 * Uses Organization author when attributed to the team, Person otherwise.
 */
export function articleJsonLd(opts: {
  headline: string;
  description: string;
  url: string;
  image: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
}): object {
  const isOrgAuthor = /al\s*fareed|team/i.test(opts.authorName);
  const published = toIsoDate(opts.datePublished);
  const modified = toIsoDate(opts.dateModified ?? opts.datePublished);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${opts.url}#article`,
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(opts.image),
    },
    datePublished: published,
    dateModified: modified,
    author: isOrgAuthor
      ? { "@id": SCHEMA_IDS.organization }
      : {
          "@type": "Person",
          name: opts.authorName,
        },
    publisher: { "@id": SCHEMA_IDS.organization },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": opts.url,
    },
  };
}
