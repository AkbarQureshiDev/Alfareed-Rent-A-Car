import {
  blogCategories,
  blogPosts,
  carCategories,
  carModels,
  cities,
  getCarsForCategory,
  getPostsByCategory,
  homeFaqs,
  serviceDetails,
  services,
} from "@/data";
import { brand, formatPrice } from "@/lib/brand";
import { pageUrl, siteUrl } from "@/lib/seo";

const CORE_PAGES: Array<{ title: string; path: string; description: string }> = [
  {
    title: "Home",
    path: "/",
    description:
      "Al Fareed Rental Car overview — chauffeur-driven car rental across Islamabad, Rawalpindi, major cities, and northern Pakistan.",
  },
  {
    title: "About Us",
    path: "/about",
    description:
      "Company history since 2018, mission, values, verified driver standards, and nationwide coverage.",
  },
  {
    title: "Services",
    path: "/services",
    description:
      "All chauffeur-driven rental services including airport transfers, corporate, daily, weekly, monthly, executive, wedding, and hotel transfers.",
  },
  {
    title: "Vehicle Fleet",
    path: "/cars",
    description:
      "Complete catalog of economy cars, sedans, SUVs, 4x4s, luxury vehicles, vans, and coasters with daily PKR base rates.",
  },
  {
    title: "City & Location Services",
    path: "/city-services",
    description:
      "Directory of genuine cities, northern tourist destinations, and Islamabad/Rawalpindi sectors served.",
  },
  {
    title: "Reviews",
    path: "/reviews",
    description:
      "Customer testimonials and Google Business review link for Al Fareed Rental Car.",
  },
  {
    title: "Frequently Asked Questions (FAQ)",
    path: "/faq",
    description:
      "Answers covering booking, required documents, chauffeur service, fuel, M-Tag, payments, airport pickups, and policies.",
  },
  {
    title: "Travel Guides & Blog",
    path: "/blog",
    description:
      "Practical guides for Islamabad, Rawalpindi, Lahore, Murree, northern areas SUV travel, airport transfers, and corporate fleets.",
  },
  {
    title: "Booking Policy",
    path: "/booking-policy",
    description:
      "Reservation steps, advance deposits, payment methods, cancellation windows, late return, modification, and no-show rules.",
  },
  {
    title: "Contact",
    path: "/contact",
    description:
      "24/7 phone, WhatsApp, email, and Rawalpindi head office details for quotes and bookings.",
  },
];

const COMPANY_TIMELINE: Array<{ year: string; note: string }> = [
  {
    year: "2018",
    note: "Started with a small fleet focused on twin-city airport transfers.",
  },
  {
    year: "2020",
    note: "Expanded into corporate accounts and monthly rental plans.",
  },
  {
    year: "2022",
    note: "Added luxury SUVs and northern tour packages.",
  },
  {
    year: "2024",
    note: "Expanded nationwide coverage with trained chauffeurs in major cities.",
  },
  {
    year: "2025",
    note: "Introduced live trip sharing and dedicated customer success support.",
  },
];

const VERIFIED_KEY_FAQS: Array<{ question: string; answer: string }> = [
  ...homeFaqs,
  {
    question: "What is the cheapest car to rent in Islamabad with a driver?",
    answer:
      "The Suzuki Alto Manual starts at PKR 4,000/day with a professional driver, followed by the Alto Automatic, Suzuki Swift Manual, Toyota Yaris Manual, and Toyota Corolla GLi Manual at PKR 5,000/day. Fuel and tolls are confirmed separately.",
  },
  {
    question: "Is M-Tag required for motorways in Pakistan?",
    answer:
      "Yes. M-Tag is required on Pakistan's motorways (effective February 2025); vehicles without M-Tag face surcharges at toll plazas. Confirm M-Tag status and toll billing with dispatch before M-1/M-2/M-15 motorway trips.",
  },
  {
    question: "Do international visitors need an International Driving Permit (IDP)?",
    answer:
      "No for chauffeur-driven bookings. Because Al Fareed rentals include a driver, international visitors and overseas Pakistanis only need a valid passport for passenger records. An IDP is only required when driving yourself in Pakistan.",
  },
  {
    question: "How long does the drive from Islamabad Airport (ISB) take?",
    answer:
      "Typical drive time from Islamabad International Airport (ISB) to central Islamabad is about 30-45 minutes, and to Rawalpindi neighborhoods is about 35-55 minutes depending on traffic and destination.",
  },
  {
    question: "Can I take a rental car to Hunza, Skardu, Naran, or Gilgit-Baltistan?",
    answer:
      "Yes, with prior approval and a suitable vehicle such as a Toyota Prado, Fortuner, Revo, or Land Cruiser for mountain highways. Certain unpaved side tracks require local 4x4 jeeps arranged on arrival.",
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "Cash on pickup, major debit/credit cards, bank transfers, and JazzCash / EasyPaisa. Approved corporate accounts can arrange consolidated monthly invoicing.",
  },
  {
    question: "Is the driver's food and accommodation included on outstation trips?",
    answer:
      "Arrangements vary by trip length and route. Confirm whether driver allowance is included in your written quote or paid separately before departure.",
  },
];

function categoryPriceRange(slug: string): string {
  const cars = getCarsForCategory(slug);
  if (cars.length === 0) return "";
  const prices = cars.map((car) => car.priceDay).sort((a, b) => a - b);
  const min = prices[0];
  const max = prices[prices.length - 1];
  return min === max
    ? `${formatPrice(min)}/day`
    : `${formatPrice(min)}-${formatPrice(max)}/day`;
}

function uniqueSortedCars() {
  return [...carModels].sort((a, b) => a.priceDay - b.priceDay || a.name.localeCompare(b.name));
}

function socialLinksLines(): string[] {
  const entries: Array<[string, string]> = [
    ["Google Business Profile", brand.googleBusiness],
    ["Leave a Google Review", brand.location.reviewUrl],
    ["Facebook", brand.social.facebook],
    ["Instagram", brand.social.instagram],
    ["X (Twitter)", brand.social.twitter],
    ["Pinterest", brand.social.pinterest],
  ];
  return entries
    .filter(([, url]) => Boolean(url))
    .map(([label, url]) => `- ${label}: ${url}`);
}

function contactBlockLines(): string[] {
  return [
    `- Brand Name: ${brand.name}`,
    `- Operating Since: 2018`,
    `- Service Model: Chauffeur-driven car rental focused on Islamabad & Rawalpindi (F-6, F-7, F-8, Blue Area, G-11, G-13, B-17, PWD, DHA, Bahria Town, Gulberg Greens, Saddar & ISB Airport), plus northern tours & intercity routes on request`,
    `- Head Office: ${brand.location.label}`,
    `- Street Address: ${brand.location.address}`,
    `- Phone (Call / 24/7 Support): ${brand.phone} (${brand.phoneE164})`,
    `- WhatsApp: https://wa.me/${brand.whatsapp}`,
    `- Email: ${brand.email}`,
    `- Currency: ${brand.currency}`,
    `- Official Website: ${pageUrl("/")}`,
    `- XML Sitemap: ${siteUrl}/sitemap.xml`,
    `- Fleet Catalog Size: ${carModels.length} listed vehicle models across ${carCategories.length} categories`,
  ];
}

function groupedCities() {
  return {
    primary: cities.filter((city) => city.type === "primary"),
    tourist: cities.filter((city) => city.type === "tourist"),
    local: cities.filter((city) => city.type === "local"),
  };
}

/**
 * Concise, llmstxt.org-aligned directory generated from verified source data.
 * Note: llms.txt helps AI tools discover verified facts and canonical URLs,
 * and does not guarantee search engine rankings or AI visibility.
 */
export function renderLlmsTxt(): string {
  const { primary, tourist, local } = groupedCities();
  const nonEmptyBlogCategories = blogCategories.filter(
    (category) => getPostsByCategory(category.slug).length > 0,
  );

  const lines: string[] = [
    `# ${brand.name}`,
    "",
    `> ${brand.name} is a chauffeur-driven car rental company headquartered in Rawalpindi (operating since 2018) and focused primarily on **Islamabad & Rawalpindi** — covering key sectors and neighborhoods including F-6, F-7 (Jinnah Super), F-8, Blue Area, G-11, G-13, B-17, PWD, DHA Islamabad, Bahria Town, Gulberg Greens, Saddar Rawalpindi, Cantt, Chaklala, and Islamabad International Airport (ISB). Northern tours (Murree, Naran, Hunza, Skardu, Swat) and intercity departures are available on request. Fleet catalog includes ${carModels.length} models across economy sedans, SUVs, 4x4s, luxury cars, and group vans/coasters.`,
    "",
    "## Verified Business & Contact Information",
    "",
    ...contactBlockLines(),
    ...socialLinksLines(),
    "",
    "## Core Pages",
    "",
    ...CORE_PAGES.map(
      (page) => `- [${page.title}](${pageUrl(page.path)}): ${page.description}`,
    ),
    "",
    "## Services",
    "",
    ...services.map((service) => {
      const detail = serviceDetails[service.slug];
      const summary = detail?.metaDescription ?? `${service.name} with professional chauffeur.`;
      return `- [${service.name}](${pageUrl(`/services/${service.slug}`)}): ${summary}`;
    }),
    "",
    "## Vehicle Categories",
    "",
    ...carCategories.map((category) => {
      const range = categoryPriceRange(category.slug);
      const count = getCarsForCategory(category.slug).length;
      const meta = range ? ` (${count} models, ${range})` : "";
      return `- [${category.name}](${pageUrl(`/categories/${category.slug}`)}): ${category.description}${meta}`;
    }),
    "",
    "## Service Locations",
    "",
    "### Primary Focus — Islamabad & Rawalpindi Local Areas",
    ...local.map(
      (city) => `- [${city.name}](${pageUrl(`/rent-a-car/${city.slug}`)})`,
    ),
    "",
    "### Twin Cities & Intercity Routes",
    ...primary.map(
      (city) => `- [${city.name}](${pageUrl(`/rent-a-car/${city.slug}`)})`,
    ),
    "",
    "### Northern & Tourist Destinations (From Islamabad & Rawalpindi)",
    ...tourist.map(
      (city) => `- [${city.name}](${pageUrl(`/rent-a-car/${city.slug}`)})`,
    ),
    "",
    "## Booking Methods & Key Policies",
    "",
    `- Booking Channels: WhatsApp (https://wa.me/${brand.whatsapp}), Phone (${brand.phoneE164}), Email (${brand.email}), or online inquiry form (${pageUrl("/contact")}).`,
    "- Payment Methods: Cash on pickup, debit/credit card, bank transfer, JazzCash / EasyPaisa, and monthly corporate invoicing for approved accounts.",
    "- Fuel & Tolls: Standard daily rates typically exclude fuel (Full-to-Full policy) and tolls/parking/M-Tag unless a fixed all-inclusive transfer fare is agreed in writing.",
    "- Documentation: Valid CNIC or passport is required for passenger records on chauffeur-driven bookings; an International Driving Permit (IDP) is not needed when riding with a chauffeur.",
    `- Full Policy Reference: [Booking Policy](${pageUrl("/booking-policy")}) — covers deposits, modifications, late returns, peak season bookings, no-show rules, and cancellations. Travelers should confirm final written terms in their booking voucher.`,
    "",
    "## Travel Guides & Blog",
    "",
    "### Categories",
    ...nonEmptyBlogCategories.map(
      (category) =>
        `- [${category.name}](${pageUrl(`/blog/${category.slug}`)})`,
    ),
    "",
    "### Published Articles",
    ...blogPosts.map(
      (post) =>
        `- [${post.title}](${pageUrl(`/blog/${post.slug}`)}): ${post.excerpt} (${post.date})`,
    ),
    "",
    "## Optional",
    "",
    `- [Full Reference (llms-full.txt)](${siteUrl}/llms-full.txt): Complete fleet pricing table, detailed service breakdowns, verified FAQs, and travel guide summaries.`,
    `- [XML Sitemap Index](${siteUrl}/sitemap.xml): Canonical index of pages, services, vehicles, locations, and blog sitemaps.`,
    "",
  ];

  return lines.join("\n");
}

/**
 * Comprehensive Markdown reference with full verified catalog, service details,
 * policies, FAQs, and travel guides. Generated directly from repo source files.
 */
export function renderLlmsFullTxt(): string {
  const { primary, tourist, local } = groupedCities();
  const nonEmptyBlogCategories = blogCategories.filter(
    (category) => getPostsByCategory(category.slug).length > 0,
  );
  const allCars = uniqueSortedCars();

  const serviceSections: string[] = [];
  for (const service of services) {
    const detail = serviceDetails[service.slug];
    serviceSections.push(`### ${service.name}`);
    serviceSections.push(`- URL: ${pageUrl(`/services/${service.slug}`)}`);
    if (detail) {
      serviceSections.push(`- Summary: ${detail.metaDescription}`);
      if (detail.features?.items?.length) {
        serviceSections.push(
          `- Key Features: ${detail.features.items.map((item) => item.title).join(", ")}`,
        );
      }
      if (detail.included?.items?.length) {
        serviceSections.push(
          `- Inclusions: ${detail.included.items.map((item) => item.text).join("; ")}`,
        );
      }
      if (detail.audience?.items?.length) {
        serviceSections.push(
          `- Best For: ${detail.audience.items.map((item) => item.title).join(", ")}`,
        );
      }
      if (detail.faqs?.items?.length) {
        serviceSections.push("- Service FAQs:");
        for (const faq of detail.faqs.items) {
          serviceSections.push(`  - Q: ${faq.question}`);
          serviceSections.push(`    A: ${faq.answer}`);
        }
      }
    }
    serviceSections.push("");
  }

  const categorySections: string[] = [];
  for (const category of carCategories) {
    const cars = getCarsForCategory(category.slug);
    const range = categoryPriceRange(category.slug);
    categorySections.push(`### ${category.name}`);
    categorySections.push(`- URL: ${pageUrl(`/categories/${category.slug}`)}`);
    categorySections.push(`- Description: ${category.description}`);
    if (range) {
      categorySections.push(`- Catalog Base Rate Range: ${range} (${cars.length} models listed)`);
    }
    if (cars.length > 0) {
      categorySections.push(
        `- Vehicles: ${cars.map((car) => `[${car.name}](${pageUrl(`/cars/${car.slug}`)}) (${formatPrice(car.priceDay)}/day)`).join(", ")}`,
      );
    }
    categorySections.push("");
  }

  const lines: string[] = [
    `# ${brand.name} — Full Verified Reference`,
    "",
    `> Comprehensive factual guide to ${brand.name} (${pageUrl("/")}), a chauffeur-driven car rental provider operating in Pakistan since 2018. All details below are generated directly from the website's verified source data. Note: This file assists automated readers in finding accurate public facts and does not guarantee search engine rankings or AI visibility.`,
    "",
    "## 1. Company Profile & Contact Information",
    "",
    ...contactBlockLines(),
    "",
    "### Official Social & Review Profiles",
    ...socialLinksLines(),
    "",
    "### Company Timeline",
    ...COMPANY_TIMELINE.map((item) => `- **${item.year}:** ${item.note}`),
    "",
    "## 2. Core Public Pages",
    "",
    ...CORE_PAGES.map(
      (page) => `- [${page.title}](${pageUrl(page.path)}): ${page.description}`,
    ),
    "",
    "## 3. Rental Services",
    "",
    ...serviceSections,
    "## 4. Vehicle Categories & Fleet Pricing Catalog",
    "",
    "All prices below are catalog base daily rates in PKR (typically excluding fuel and tolls unless agreed in writing as an all-inclusive package). Monthly catalog estimates use 22× daily rate; custom corporate and long-term quotes are confirmed prior to booking.",
    "",
    ...categorySections,
    "### Complete Vehicle Catalog Table",
    "",
    "| Vehicle | Brand | Seats | Transmission | Fuel | Base Rate/Day | Est. Monthly (22x) | Page |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ...allCars.map(
      (car) =>
        `| ${car.name} | ${car.brand} | ${car.seats} | ${car.transmission} | ${car.fuel} | ${formatPrice(car.priceDay)} | ${formatPrice(car.priceMonth)} | ${pageUrl(`/cars/${car.slug}`)} |`,
    ),
    "",
    "## 5. Genuine Service Locations",
    "",
    "### Primary Focus — Islamabad & Rawalpindi Local Areas",
    ...local.map(
      (city) =>
        `- [${city.name}](${pageUrl(`/rent-a-car/${city.slug}`)}): Pickup, drop-off, and chauffeur service covering ${city.name}.`,
    ),
    "",
    "### Twin Cities & Intercity Routes",
    ...primary.map(
      (city) => `- [${city.name}](${pageUrl(`/rent-a-car/${city.slug}`)}): Chauffeur-driven car rental serving ${city.name}.`,
    ),
    "",
    "### Northern & Tourist Destinations (From Islamabad & Rawalpindi)",
    ...tourist.map(
      (city) =>
        `- [${city.name}](${pageUrl(`/rent-a-car/${city.slug}`)}): SUV, sedan, and group van rentals for ${city.name} trips.`,
    ),
    "",
    "## 6. Booking Methods & Policies",
    "",
    `Canonical policy page: ${pageUrl("/booking-policy")}`,
    "",
    "### How to Book",
    `1. **Select a Vehicle:** Browse ${pageUrl("/cars/")} or request a recommendation based on passenger count, luggage, and route.`,
    `2. **Submit Details:** Share city, pickup location, travel dates, duration, and flight number (if airport pickup) via WhatsApp (https://wa.me/${brand.whatsapp}), phone (${brand.phoneE164}), email (${brand.email}), or the contact form (${pageUrl("/contact/")}).`,
    "3. **Receive Confirmation:** Bookings are finalized once the confirmation voucher is issued via WhatsApp or email.",
    "4. **Pickup & Ride:** Your assigned chauffeur arrives at the scheduled location and time.",
    "",
    "### Payment Methods",
    "- Cash on pickup",
    "- Credit / Debit card",
    "- Bank transfer",
    "- JazzCash / EasyPaisa",
    "- Consolidated monthly invoicing (approved corporate, NGO, and embassy accounts)",
    "",
    "### Core Policy Summaries",
    "- **Service Model:** Core rentals are chauffeur-driven; only the assigned driver operates the vehicle for safety and insurance compliance.",
    "- **Documents Required:** Original valid CNIC or passport for passenger records. International Driving Permit (IDP) is not required for chauffeur-driven bookings (required only if self-driving in Pakistan).",
    "- **Fuel Policy:** Standard rentals use a Full-to-Full fuel policy; fixed-fare airport/hotel transfers confirm fuel inclusion upfront.",
    "- **Mileage & Tolls:** Standard rentals typically include 200 km/day (unlimited/custom mileage available on corporate/monthly plans). Tolls, parking, and M-Tag charges are billed separately unless included in a written package.",
    "- **Late Return Grace Period:** A 59-minute grace period is listed on the Booking Policy page; extended delays may incur an additional daily fee.",
    "- **Modification & Cancellation:** Date/vehicle/location changes can be requested up to 24 hours before pickup subject to availability. Cancellations: full refund more than 72 hours before pickup, 50% refund between 24 and 72 hours, and non-refundable within 24 hours or for no-shows (confirm exact terms on your booking voucher).",
    "- **No-Show Rule:** Failure to arrive within 60 minutes of scheduled pickup without prior notice may result in release of the vehicle and forfeiture of the deposit.",
    "- **Peak Season & Holidays:** During Eid, public holidays, and wedding season, booking at least 7 days ahead is recommended.",
    "- **Smoking Policy:** All vehicles are strictly non-smoking; cleaning fees apply for violations.",
    "- **Security Deposit & Insurance:** Comprehensive commercial insurance with standard excess applies (optional zero-excess protection available). Refundable deposit amounts vary by vehicle category and are refunded within 3-5 business days for cash, bank transfer, or JazzCash/EasyPaisa (card reversals may take 14-21 working days depending on your bank).",
    "",
    "## 7. Frequently Asked Questions (Verified)",
    "",
    ...VERIFIED_KEY_FAQS.flatMap((faq) => [
      `### ${faq.question}`,
      faq.answer,
      "",
    ]),
    "## 8. Travel Guides & Blog Articles",
    "",
    `Blog hub: ${pageUrl("/blog/")}`,
    "",
    "### Categories",
    ...nonEmptyBlogCategories.map(
      (category) => `- [${category.name}](${pageUrl(`/blog/${category.slug}`)})`,
    ),
    "",
    "### Published Guides",
    ...blogPosts.flatMap((post) => [
      `### ${post.title}`,
      `- URL: ${pageUrl(`/blog/${post.slug}`)}`,
      `- Published: ${post.date} | Read Time: ${post.readTime} | Author: ${post.author}`,
      `- Summary: ${post.excerpt}`,
      ...(post.tips?.length
        ? [`- Key Tips: ${post.tips.join(" ")}`]
        : []),
      "",
    ]),
    "## 9. Sitemaps & Machine-Readable Endpoints",
    "",
    `- Concise Directory: ${siteUrl}/llms.txt`,
    `- Full Reference: ${siteUrl}/llms-full.txt`,
    `- XML Sitemap Index: ${siteUrl}/sitemap.xml`,
    `- Robots Directives: ${siteUrl}/robots.txt`,
    "",
  ];

  return lines.join("\n");
}
