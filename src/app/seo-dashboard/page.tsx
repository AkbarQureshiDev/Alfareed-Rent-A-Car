import type { Metadata } from "next";
import { SeoDashboardClient } from "@/components/seo-dashboard/SeoDashboardClient";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "SEO Analytics Dashboard (Internal)",
  description:
    "Internal SEO analytics dashboard for Al Fareed Rental Car — GSC, GA4, GBP, technical health, local citations, backlinks, conversions, and tasks.",
  path: "/seo-dashboard",
  noIndex: true,
});

export default function SeoDashboardPage() {
  return <SeoDashboardClient />;
}
