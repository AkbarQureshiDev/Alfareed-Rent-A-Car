import { renderSitemapIndexXml } from "@/lib/sitemap-builder";

export const dynamic = "force-static";

export function GET() {
  return new Response(renderSitemapIndexXml(), {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
