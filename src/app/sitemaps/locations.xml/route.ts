import { getSegmentEntries, renderUrlSetXml } from "@/lib/sitemap-builder";

export const dynamic = "force-static";

export function GET() {
  return new Response(renderUrlSetXml(getSegmentEntries("locations")), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
