import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Keep /_next/, /static/, and public asset folders crawlable so bots can load CSS, JS, fonts, and images.
        // Do NOT disallow /terms/, /privacy/, or /seo-dashboard/ here — those pages use
        // <meta name="robots" content="noindex, nofollow">, which bots must crawl to respect.
        // Note: robots.txt is never a substitute for real auth/security on internal pages.
        disallow: ["/api/"],
      },
    ],
    // Omit deprecated `host` directive (not part of RFC 9309; canonical domain is enforced via 301 redirects & canonical tags).
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
