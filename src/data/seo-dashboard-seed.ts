import { blogPosts, carCategories, carModels, cities, services } from "@/data";
import { brand } from "@/lib/brand";
import type {
  CitationRow,
  KeywordTargetRow,
  SeoTaskItem,
  TechnicalCheckRow,
} from "@/lib/seo-dashboard-types";

export const SITE_INVENTORY_STATS = {
  totalVehicles: carModels.length,
  totalLocations: cities.length,
  primaryCities: cities.filter((c) => c.type === "primary").length,
  touristDestinations: cities.filter((c) => c.type === "tourist").length,
  localAreas: cities.filter((c) => c.type === "local").length,
  totalServices: services.length,
  totalCategories: carCategories.length,
  totalBlogPosts: blogPosts.length,
  // Static pages in sitemap (Home, About, Reviews, FAQ, Cars, City Services, Services, Blog, Contact, Booking Policy)
  estimatedIndexableUrls:
    10 + cities.length + services.length + carCategories.length + carModels.length + blogPosts.length + 5,
};

/**
 * Verified real audit findings from live codebase inspection (Dec 26, 2026).
 */
export const VERIFIED_TECHNICAL_CHECKS: TechnicalCheckRow[] = [
  {
    id: "tech-1",
    area: "Indexing",
    item: "Static sitemap.xml & robots.txt",
    target: "/sitemap.xml · /robots.txt",
    status: "Pass",
    severity: "Critical",
    details: "force-static sitemap covers core, city, service, category, car, and blog URLs. /seo-dashboard/, /terms/, and /privacy/ are excluded from indexing.",
  },
  {
    id: "tech-2",
    area: "NAP / Local",
    item: "Head office NAP label & structured schema",
    target: "src/lib/brand.ts · layout.tsx · Footer.tsx",
    status: "Pass",
    severity: "Critical",
    details: "Relabeled to Rawalpindi Head Office (46000), split streetAddress cleanly, added visible Footer <address>, and fixed city JSON-LD to use areaServed.",
  },
  {
    id: "tech-3",
    area: "Schema",
    item: "FAQPage JSON-LD coverage",
    target: "/ · /faq/ · /rent-a-car/[slug]/ · /cars/[slug]/",
    status: "Pass",
    severity: "High",
    details: "FAQPage schema live on Homepage, FAQ page, Islamabad/Rawalpindi/ISB Airport pages, and all 48 vehicle pages.",
  },
  {
    id: "tech-4",
    area: "On-Page",
    item: "Dedicated Monthly Car Rental component",
    target: "/services/monthly-car-rental/",
    status: "Pass",
    severity: "Critical",
    details: "Replaced duplicate DailyCarRentalDetail with dedicated MonthlyCarRentalDetail and verified 22-day PKR catalog reference table.",
  },
  {
    id: "tech-5",
    area: "On-Page",
    item: "Verified service fleet & pricing sync",
    target: "src/data/service-details.ts",
    status: "Pass",
    severity: "High",
    details: "Removed remaining non-fleet vehicles (BMW 7 Series, BMW 5 Series, Range Rover) and synced every service card rate to src/data/cars.ts.",
  },
  {
    id: "tech-6",
    area: "Indexing",
    item: "All 48 vehicles & 31 locations crawlable in initial HTML",
    target: "/cars/ · /city-services/ · /faq/",
    status: "Pass",
    severity: "High",
    details: "Removed old 8-car / 12-city caps and converted Smart FAQ to semantic <details>/<summary> so crawlers read every answer.",
  },
  {
    id: "tech-7",
    area: "Assets",
    item: "Honda City fleet image mismatch",
    target: "/cars/honda-city/",
    status: "Needs Action",
    severity: "Medium",
    details: "src/data/cars.ts still assigns civic-white.png / civic-black.png to honda-city. Upload genuine Honda City photos.",
  },
  {
    id: "tech-8",
    area: "NAP / Local",
    item: "Verify exact Khan Plaza / British Homes GPS coordinates",
    target: "src/app/layout.tsx",
    status: "Verify Live",
    severity: "Medium",
    details: "Coordinates 33.5651, 73.0169 are generic Rawalpindi center. Copy exact lat/lng from verified GBP pin.",
  },
  {
    id: "tech-9",
    area: "Policy",
    item: "Unified cancellation & deposit refund SLA",
    target: "/faq/ · /booking-policy/ · /terms/ · /llms-full.txt",
    status: "Pass",
    severity: "High",
    details: "Aligned all policy pages & llms-full.txt on 72h full / 24–72h 50% / <24h non-refundable cancellation and 3–5 business day refund (14–21 working days for card bank reversals).",
  },
  {
    id: "tech-10",
    area: "NAP / Local",
    item: "Replace temporary Facebook /share/ URL",
    target: "src/lib/brand.ts",
    status: "Needs Action",
    severity: "Low",
    details: "Update Facebook link to permanent canonical Page URL for cleaner sameAs entity signals.",
  },
  {
    id: "tech-11",
    area: "Assets",
    item: "Migrated external Google & Unsplash images to local WebP",
    target: "service-details.ts · CityDetailContent.tsx · reviews · faq",
    status: "Pass",
    severity: "Medium",
    details: "Replaced all 43 lh3.googleusercontent.com and 12 Unsplash URLs with verified local WebP assets under public/images/ for reliable loading and faster LCP.",
  },
  {
    id: "tech-12",
    area: "Indexing",
    item: "Live Google Search Console coverage & CWV verification",
    target: "https://alfareedrentalcar.com/",
    status: "Verify Live",
    severity: "Critical",
    details: "Import GSC Performance CSV or run scripts/seo-sync/sync-seo-data.mjs with authorized credentials to track real indexing and clicks.",
  },
];

/**
 * Core keyword-to-URL targets sourced from keyword-url-map.csv (no fabricated rankings!).
 */
export const KEYWORD_TARGET_MAP: KeywordTargetRow[] = [
  { cluster: "A1", primaryKeyword: "rent a car Islamabad", url: "/rent-a-car/islamabad/", intent: "Transactional", priority: 10, location: "Islamabad" },
  { cluster: "A2", primaryKeyword: "rent a car Rawalpindi", url: "/rent-a-car/rawalpindi/", intent: "Transactional", priority: 10, location: "Rawalpindi" },
  { cluster: "A3", primaryKeyword: "daily car rental Islamabad", url: "/services/daily-car-rental/", intent: "Transactional", priority: 9, location: "Islamabad" },
  { cluster: "A4", primaryKeyword: "monthly car rental Islamabad", url: "/services/monthly-car-rental/", intent: "Commercial", priority: 10, location: "Islamabad" },
  { cluster: "A5", primaryKeyword: "chauffeur service Islamabad", url: "/", intent: "Transactional", priority: 8, location: "Islamabad" },
  { cluster: "A6", primaryKeyword: "corporate car rental Islamabad", url: "/services/corporate-car-rental/", intent: "Commercial", priority: 8, location: "Islamabad" },
  { cluster: "B1", primaryKeyword: "airport pick and drop Islamabad", url: "/services/airport-pick-drop/", intent: "Transactional", priority: 10, location: "Islamabad Airport" },
  { cluster: "B2", primaryKeyword: "Islamabad airport car rental", url: "/rent-a-car/islamabad-airport/", intent: "Transactional", priority: 10, location: "Islamabad Airport" },
  { cluster: "C1", primaryKeyword: "economy car rental Islamabad", url: "/categories/economy/", intent: "Transactional", priority: 7, location: "Islamabad" },
  { cluster: "C3", primaryKeyword: "SUV rental Islamabad", url: "/categories/premium/", intent: "Transactional", priority: 8, location: "Islamabad" },
  { cluster: "C4", primaryKeyword: "luxury car rental Islamabad", url: "/categories/luxury/", intent: "Commercial", priority: 9, location: "Islamabad" },
  { cluster: "C5", primaryKeyword: "family car rental Islamabad", url: "/categories/group-travel/", intent: "Transactional", priority: 7, location: "Islamabad" },
  { cluster: "D7", primaryKeyword: "Toyota Corolla rental Islamabad", url: "/cars/toyota-corolla/", intent: "Transactional", priority: 10, location: "Islamabad" },
  { cluster: "D9", primaryKeyword: "Toyota Prado rental Islamabad", url: "/cars/toyota-prado/", intent: "Transactional", priority: 10, location: "Islamabad" },
  { cluster: "D10", primaryKeyword: "Toyota Fortuner rental Islamabad", url: "/cars/toyota-fortuner/", intent: "Transactional", priority: 10, location: "Islamabad" },
  { cluster: "D12", primaryKeyword: "Toyota Hiace rental Islamabad", url: "/cars/grand-cabin/", intent: "Transactional", priority: 8, location: "Islamabad" },
  { cluster: "D14", primaryKeyword: "Toyota Land Cruiser rental Islamabad", url: "/cars/toyota-land-cruiser-v8/", intent: "Transactional", priority: 8, location: "Islamabad" },
  { cluster: "D19", primaryKeyword: "Mercedes rental Islamabad", url: "/cars/mercedes-maybach/", intent: "Commercial", priority: 8, location: "Islamabad" },
  { cluster: "E1", primaryKeyword: "rent a car Murree", url: "/rent-a-car/murree/", intent: "Transactional", priority: 9, location: "Northern Areas" },
  { cluster: "E2", primaryKeyword: "rent a car Naran", url: "/rent-a-car/naran/", intent: "Transactional", priority: 8, location: "Northern Areas" },
  { cluster: "E3", primaryKeyword: "rent a car Hunza", url: "/rent-a-car/hunza/", intent: "Transactional", priority: 9, location: "Northern Areas" },
  { cluster: "E6", primaryKeyword: "rent a car Lahore", url: "/rent-a-car/lahore/", intent: "Transactional", priority: 7, location: "Lahore" },
  { cluster: "F9", primaryKeyword: "wedding car rental Islamabad", url: "/services/wedding-car-rental/", intent: "Transactional", priority: 9, location: "Islamabad" },
];

/**
 * Verified initial citations from local-citation-list.csv
 */
export const INITIAL_CITATIONS: CitationRow[] = [
  { directory: "Google Business Profile", category: "Maps & Local Pack", priority: "Critical", status: "Live — Audit Pin", liveUrl: brand.location.mapsUrl, notes: "Verify exact Khan Plaza coords, hours & categories" },
  { directory: "WhatsApp Business Profile", category: "Messaging", priority: "Critical", status: "Live — Add Catalog", liveUrl: `https://wa.me/${brand.whatsapp}`, notes: "Add verified PKR fleet items" },
  { directory: "Facebook Business Page", category: "Social & Reviews", priority: "Critical", status: "Live — Update URL", liveUrl: brand.social.facebook, notes: "Switch /share/ URL to permanent Page URL" },
  { directory: "Bing Places for Business", category: "Maps & Search", priority: "High", status: "To Claim", liveUrl: "", notes: "Import from verified GBP" },
  { directory: "Apple Business Connect", category: "Maps & Search", priority: "High", status: "To Claim", liveUrl: "", notes: "Important for iOS & overseas travelers" },
  { directory: "Instagram Business Profile", category: "Social", priority: "High", status: "Live", liveUrl: brand.social.instagram, notes: "Add Rawalpindi/Islamabad location tag" },
  { directory: "LinkedIn Company Page", category: "B2B / Corporate", priority: "High", status: "To Create", liveUrl: "", notes: "Trust signal for embassies & NGOs" },
  { directory: "Tripadvisor", category: "Travel & Tourism", priority: "High", status: "To Claim", liveUrl: "", notes: "High trust for northern tour visitors" },
  { directory: "Pakistan Yellow Pages (Jamals)", category: "Directory", priority: "High", status: "To Check", liveUrl: "", notes: "Verify listing before submitting" },
  { directory: "Rawalpindi Chamber (RCCI)", category: "Institutional", priority: "High", status: "Check Membership", liveUrl: "", notes: "Only if registered member" },
  { directory: "OpenStreetMap", category: "Open Map Data", priority: "Medium", status: "To Submit", liveUrl: "", notes: "Feeds third-party navigation apps" },
  { directory: "HamariWeb Directory", category: "Local Directory", priority: "Medium", status: "To Check", liveUrl: "", notes: "Check live moderation quality" },
  { directory: "TikTok Business", category: "Short Video", priority: "Medium", status: "Not Claimed", liveUrl: "", notes: "Claim @alfareedrentalcar" },
  { directory: "YouTube Channel", category: "Video", priority: "Medium", status: "To Create", liveUrl: "", notes: "Fleet tours & customer videos" },
];

export const INITIAL_SEO_TASKS: SeoTaskItem[] = [
  { id: "task-1", title: "Export & import last 90 days GSC Queries/Pages CSV", category: "Technical", priority: "Critical", status: "Todo", owner: "SEO Lead", targetUrl: "/seo-dashboard/", dueDate: "2027-01-05" },
  { id: "task-2", title: "Verify Khan Plaza, British Homes exact lat/lng on GBP pin", category: "Local SEO", priority: "High", status: "Todo", owner: "Owner", targetUrl: "src/app/layout.tsx", dueDate: "2027-01-06" },
  { id: "task-3", title: "Confirm unified 72h/24h cancellation & refund SLA with ops team", category: "Content", priority: "Medium", status: "Done", owner: "Owner", targetUrl: "/booking-policy/", dueDate: "2026-12-26" },
  { id: "task-4", title: "Upload real Honda City photos (replace civic images)", category: "Content", priority: "Medium", status: "Todo", owner: "Ops", targetUrl: "/cars/honda-city/", dueDate: "2027-01-10" },
  { id: "task-5", title: "Publish Article #1: Islamabad & Rawalpindi Car Rental Rates Guide", category: "Content", priority: "High", status: "Todo", owner: "Content", targetUrl: "/blog/", dueDate: "2027-01-05" },
  { id: "task-6", title: "Claim Bing Places & Apple Business Connect listings", category: "Local SEO", priority: "High", status: "Todo", owner: "Marketing", targetUrl: "/rent-a-car/rawalpindi/", dueDate: "2027-01-12" },
  { id: "task-7", title: "Replace third-party lh3.googleusercontent.com hero images with local assets", category: "Technical", priority: "Medium", status: "Done", owner: "Dev", targetUrl: "/services/", dueDate: "2026-12-26" },
  { id: "task-8", title: "Launch WhatsApp post-trip Google review request workflow", category: "Conversions", priority: "High", status: "Todo", owner: "Dispatch", targetUrl: "/reviews/", dueDate: "2027-01-07" },
];
