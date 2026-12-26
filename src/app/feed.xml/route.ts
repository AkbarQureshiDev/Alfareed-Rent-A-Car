import fs from "node:fs";
import path from "node:path";
import { blogCategories, blogPosts } from "@/data";
import { brand } from "@/lib/brand";
import { absoluteUrl, pageUrl, siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const ROOT = process.cwd();
const FEED_URL = `${siteUrl}/feed.xml`;

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function parseDate(dateStr: string): Date {
  // Parse explicit date string as UTC midnight/noon to avoid local TZ drift in static builds
  const parsed = new Date(`${dateStr} UTC`);
  if (!Number.isNaN(parsed.getTime())) return parsed;
  const fallback = new Date(dateStr);
  return Number.isNaN(fallback.getTime()) ? new Date("2026-01-01T00:00:00Z") : fallback;
}

function getEnclosure(slug: string): { url: string; length: number; type: string } | null {
  const ogRel = `public/og/blog-${slug}.jpg`;
  const ogFull = path.join(/*turbopackIgnore: true*/ ROOT, ogRel);
  if (fs.existsSync(ogFull)) {
    const stat = fs.statSync(ogFull);
    return {
      url: absoluteUrl(`/og/blog-${slug}.jpg`),
      length: stat.size,
      type: "image/jpeg",
    };
  }
  return null;
}

export async function GET() {
  const categoryNameBySlug = new Map(blogCategories.map((c) => [c.slug, c.name]));

  // Deduplicate by canonical article URL & sort newest first
  const seen = new Set<string>();
  const items = blogPosts
    .map((post) => {
      const link = pageUrl(`/blog/${post.slug}`);
      const pubDate = parseDate(post.date);
      const updatedDate = post.updatedDate ? parseDate(post.updatedDate) : pubDate;
      return {
        post,
        link,
        pubDate,
        updatedDate,
        categoryName: categoryNameBySlug.get(post.category) ?? "Travel Guides",
      };
    })
    .filter((entry) => {
      if (seen.has(entry.link)) return false;
      seen.add(entry.link);
      return true;
    })
    .sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  const lastBuildDate =
    items.length > 0
      ? new Date(Math.max(...items.map((i) => i.updatedDate.getTime())))
      : new Date("2026-01-01T00:00:00Z");

  const itemsXml = items
    .map(({ post, link, pubDate, updatedDate, categoryName }) => {
      const enclosure = getEnclosure(post.slug);
      const enclosureXml = enclosure
        ? `\n      <enclosure url="${xmlEscape(enclosure.url)}" length="${enclosure.length}" type="${enclosure.type}" />`
        : "";
      const author = post.author?.trim() || `${brand.name} Team`;

      return `    <item>
      <title>${xmlEscape(post.title)}</title>
      <link>${xmlEscape(link)}</link>
      <guid isPermaLink="true">${xmlEscape(link)}</guid>
      <pubDate>${pubDate.toUTCString()}</pubDate>
      <atom:updated>${updatedDate.toISOString()}</atom:updated>
      <dc:creator>${xmlEscape(author)}</dc:creator>
      <category>${xmlEscape(categoryName)}</category>
      <description>${xmlEscape(post.excerpt)}</description>${enclosureXml}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${xmlEscape(`${brand.name} — Blog & Travel Guides`)}</title>
    <link>${xmlEscape(pageUrl("/blog"))}</link>
    <description>${xmlEscape("Car rental tips, Pakistan travel guides, airport transfer checklists, and fleet updates from Al Fareed Rental Car.")}</description>
    <language>en-pk</language>
    <lastBuildDate>${lastBuildDate.toUTCString()}</lastBuildDate>
    <atom:link href="${xmlEscape(FEED_URL)}" rel="self" type="application/rss+xml" />
    <image>
      <url>${xmlEscape(absoluteUrl("/logo.png"))}</url>
      <title>${xmlEscape(brand.name)}</title>
      <link>${xmlEscape(pageUrl("/blog"))}</link>
    </image>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
