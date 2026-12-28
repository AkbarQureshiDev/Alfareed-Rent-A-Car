import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/shared";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import {
  AirportPickDropDetail,
  CorporateCarRentalDetail,
  DailyCarRentalDetail,
  ExecutiveCarRentalDetail,
  HotelTransferDetail,
  MonthlyCarRentalDetail,
  WeddingCarRentalDetail,
  WeeklyCarRentalDetail,
} from "@/components/services";
import { serviceDetails, services } from "@/data";
import { pageMeta, serviceJsonLd, pageUrl } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

const detailComponents = {
  "airport-pick-drop": AirportPickDropDetail,
  "hotel-transfer": HotelTransferDetail,
  "executive-car-rental": ExecutiveCarRentalDetail,
  "wedding-car-rental": WeddingCarRentalDetail,
  "daily-car-rental": DailyCarRentalDetail,
  "monthly-car-rental": MonthlyCarRentalDetail,
  "weekly-car-rental": WeeklyCarRentalDetail,
  "corporate-car-rental": CorporateCarRentalDetail,
} as const;

/** Geo-enhanced meta descriptions for all services */
const SERVICE_META: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  "airport-pick-drop": {
    title: "Airport Pick & Drop Islamabad & Pindi",
    description:
      "Best pickup and drop airport services in Islamabad & Rawalpindi (ISB) with flight tracking, meet & greet & 24/7 comfortable chauffeur-driven rides.",
    keywords: [
      "best pickup and drop airport services in Islamabad and Rawalpindi",
      "airport pick and drop Islamabad",
      "airport pick and drop Rawalpindi",
      "airport transfer Islamabad and Rawalpindi",
      "meet and greet Islamabad airport",
      "ISB airport car service Islamabad Rawalpindi",
    ],
  },
  "corporate-car-rental": {
    title: "Corporate Car Rental in Islamabad",
    description:
      "Reliable corporate, embassy & NGO car rental in Islamabad & Rawalpindi. Dedicated account manager, monthly invoicing, priority fleet & vetted chauffeurs.",
    keywords: [
      "corporate car rental Islamabad",
      "corporate car rental Pakistan",
      "embassy car rental Islamabad",
      "business car rental Rawalpindi",
    ],
  },
  "daily-car-rental": {
    title: "Daily Car Rental Islamabad from PKR 4k",
    description:
      "Need a car for a day in Islamabad or Rawalpindi? Daily chauffeur rentals from PKR 4,000/day — Alto, Corolla, Civic, Fortuner & Prado with clear upfront rates.",
    keywords: [
      "daily car rental Islamabad",
      "car rental per day Islamabad",
      "daily car hire Rawalpindi",
      "one day car rental Islamabad",
    ],
  },
  "weekly-car-rental": {
    title: "Weekly Car Rental Islamabad & Pindi",
    description:
      "Rent a car for a week in Islamabad or Rawalpindi with a professional driver. Flexible 7-day packages for families, corporate teams, and northern trips.",
    keywords: [
      "weekly car rental Islamabad",
      "7 day car rental Pakistan",
      "car hire for a week Islamabad",
    ],
  },
  "monthly-car-rental": {
    title: "Monthly Car Rental Islamabad & Pindi",
    description:
      "Monthly car rental with driver in Islamabad & Rawalpindi. Routine servicing & replacement cover for offices, expats & long-stay families.",
    keywords: [
      "monthly car rental Islamabad",
      "monthly rent a car Rawalpindi",
      "car on monthly basis Islamabad",
      "monthly car hire Pakistan",
    ],
  },
  "executive-car-rental": {
    title: "Executive Car Rental in Islamabad",
    description:
      "Executive and VIP car rental in Islamabad. Mercedes, Audi, Land Cruiser, and Lexus LX with professional chauffeurs for diplomatic and corporate travel.",
    keywords: [
      "executive car rental Islamabad",
      "VIP car rental Pakistan",
      "luxury chauffeur Islamabad",
    ],
  },
  "wedding-car-rental": {
    title: "Wedding Car Rental Islamabad & Pindi",
    description:
      "Decorated wedding cars in Islamabad & Rawalpindi for Baraat, Walima & Nikkah. Mercedes, Maybach, Audi & Land Cruiser with chauffeurs.",
    keywords: [
      "wedding car rental Islamabad",
      "baraat car rental Islamabad",
      "luxury wedding car Pakistan",
      "wedding car hire Rawalpindi",
    ],
  },
  "hotel-transfer": {
    title: "Hotel Transfer Service in Pakistan",
    description:
      "Comfortable hotel transfer services across Pakistan. Fixed-price, professional chauffeurs, and door-to-door luxury from airports to hotels in every city.",
    keywords: [
      "hotel transfer Islamabad",
      "airport to hotel car Pakistan",
      "hotel car service Pakistan",
    ],
  },
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return { title: "Service Not Found" };

  const meta = SERVICE_META[slug];
  const detail = serviceDetails[slug];

  return pageMeta({
    title: meta?.title ?? service.name,
    description:
      meta?.description ??
      detail?.metaDescription ??
      `${service.name} with Al Fareed Rental Car — professional and on-time service across Pakistan.`,
    path: `/services/${service.slug}`,
    image: `/og/service-${service.slug}.jpg`,
    imageAlt: `${meta?.title ?? service.name} — Al Fareed Rental Car`,
    keywords: meta?.keywords ?? [
      service.name.toLowerCase(),
      "car rental service Pakistan",
    ],
  });
}

const SERVICE_RELATED_LINKS: Record<
  string,
  Array<{ label: string; href: string; tag: string }>
> = {
  "airport-pick-drop": [
    { label: "Islamabad Airport (ISB)", href: "/rent-a-car/islamabad-airport/", tag: "Location" },
    { label: "Rent a Car in Islamabad", href: "/rent-a-car/islamabad/", tag: "Location" },
    { label: "Rent a Car in Rawalpindi", href: "/rent-a-car/rawalpindi/", tag: "Location" },
    { label: "Hotel Transfer", href: "/services/hotel-transfer/", tag: "Service" },
    { label: "Toyota Corolla", href: "/cars/toyota-corolla/", tag: "Vehicle" },
    { label: "Toyota Fortuner", href: "/cars/toyota-fortuner/", tag: "Vehicle" },
    { label: "Airport Transfer Checklist", href: "/blog/airport-transfer-checklist/", tag: "Guide" },
  ],
  "corporate-car-rental": [
    { label: "Corporate Fleet", href: "/categories/corporate/", tag: "Category" },
    { label: "Honda Civic 2025", href: "/cars/honda-civic-2025/", tag: "Vehicle" },
    { label: "Toyota Corolla Altis", href: "/cars/toyota-corolla-altis/", tag: "Vehicle" },
    { label: "Monthly Car Rental", href: "/services/monthly-car-rental/", tag: "Service" },
    { label: "Rent a Car in Islamabad", href: "/rent-a-car/islamabad/", tag: "Location" },
    { label: "Corporate Fleet Guide", href: "/blog/corporate-fleet-guide/", tag: "Guide" },
  ],
  "daily-car-rental": [
    { label: "Economy Fleet", href: "/categories/economy/", tag: "Category" },
    { label: "Suzuki Alto", href: "/cars/suzuki-alto/", tag: "Vehicle" },
    { label: "Toyota Yaris", href: "/cars/toyota-yaris/", tag: "Vehicle" },
    { label: "Weekly Car Rental", href: "/services/weekly-car-rental/", tag: "Service" },
    { label: "Rent a Car in Rawalpindi", href: "/rent-a-car/rawalpindi/", tag: "Location" },
  ],
  "weekly-car-rental": [
    { label: "Tourism Fleet", href: "/categories/tourism/", tag: "Category" },
    { label: "Toyota Prado", href: "/cars/toyota-prado/", tag: "Vehicle" },
    { label: "Kia Sportage", href: "/cars/kia-sportage/", tag: "Vehicle" },
    { label: "Car Rental for Murree", href: "/rent-a-car/murree/", tag: "Location" },
    { label: "Car Rental for Azad Kashmir", href: "/rent-a-car/azad-kashmir/", tag: "Location" },
    { label: "Car Rental for Neelum Valley", href: "/rent-a-car/neelum-valley/", tag: "Location" },
  ],
  "monthly-car-rental": [
    { label: "Corporate Fleet", href: "/categories/corporate/", tag: "Category" },
    { label: "Toyota Corolla", href: "/cars/toyota-corolla/", tag: "Vehicle" },
    { label: "Honda Civic 2025", href: "/cars/honda-civic-2025/", tag: "Vehicle" },
    { label: "Rent a Car in Islamabad", href: "/rent-a-car/islamabad/", tag: "Location" },
    { label: "Rent a Car in Haripur", href: "/rent-a-car/haripur/", tag: "Location" },
  ],
  "executive-car-rental": [
    { label: "Luxury Fleet", href: "/categories/luxury/", tag: "Category" },
    { label: "Executive SUVs", href: "/categories/executive-suv/", tag: "Category" },
    { label: "Toyota Land Cruiser V8", href: "/cars/toyota-land-cruiser-v8/", tag: "Vehicle" },
    { label: "Mercedes S-Class", href: "/cars/mercedes-s500/", tag: "Vehicle" },
    { label: "Blue Area Islamabad", href: "/rent-a-car/blue-area/", tag: "Location" },
  ],
  "wedding-car-rental": [
    { label: "Wedding & Event Fleet", href: "/categories/wedding-event/", tag: "Category" },
    { label: "Mercedes Maybach", href: "/cars/mercedes-maybach/", tag: "Vehicle" },
    { label: "Audi A5", href: "/cars/audi-a5/", tag: "Vehicle" },
    { label: "Toyota Land Cruiser V8", href: "/cars/toyota-land-cruiser-v8/", tag: "Vehicle" },
    { label: "Rent a Car in Rawalpindi", href: "/rent-a-car/rawalpindi/", tag: "Location" },
  ],
  "hotel-transfer": [
    { label: "Airport Pick & Drop", href: "/services/airport-pick-drop/", tag: "Service" },
    { label: "Islamabad Airport (ISB)", href: "/rent-a-car/islamabad-airport/", tag: "Location" },
    { label: "Toyota Corolla", href: "/cars/toyota-corolla/", tag: "Vehicle" },
    { label: "Toyota Fortuner", href: "/cars/toyota-fortuner/", tag: "Vehicle" },
    { label: "Rent a Car in Rawalpindi", href: "/rent-a-car/rawalpindi/", tag: "Location" },
  ],
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();

  const meta = SERVICE_META[slug];
  const detail = serviceDetails[slug];
  const DetailComponent =
    detailComponents[slug as keyof typeof detailComponents];

  // Service JSON-LD
  const schema = serviceJsonLd({
    name: meta?.title ?? service.name,
    description:
      meta?.description ??
      detail?.metaDescription ??
      `${service.name} with Al Fareed Rental Car.`,
    url: pageUrl(`/services/${service.slug}`),
  });

  const content = (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {/* Breadcrumb — rendered here so it appears on every service detail page */}
      <div className="bg-white px-4 pb-2 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb
            items={[
              { label: "Services", href: "/services" },
              { label: meta?.title?.split(" —")[0] ?? service.name, href: `/services/${service.slug}` },
            ]}
          />
        </div>
      </div>
    </>
  );

  const relatedLinks = SERVICE_RELATED_LINKS[service.slug] ?? [];
  const relatedStrip = relatedLinks.length > 0 ? (
    <section aria-label="Related vehicles, services, and locations" className="border-t border-primary/10 bg-[#f8f9fb] py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-heading text-lg font-bold text-primary sm:text-xl">
          Popular Vehicles, Locations &amp; Guides for {service.name}
        </h2>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {relatedLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
              >
                <span>{item.label}</span>
                <span className="text-[10px] font-medium text-muted">· {item.tag}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  ) : null;

  if (DetailComponent && detail) {
    return (
      <>
        {content}
        <DetailComponent data={detail} />
        {relatedStrip}
      </>
    );
  }

  return (
    <>
      {content}
      <ContentPage
        title={service.name}
        description={`Book ${service.name.toLowerCase()} with Al Fareed Rental Car.`}
        body={[
          `Our ${service.name.toLowerCase()} service is designed for comfort, reliability, and clear pricing.`,
          "Contact us with your schedule and preferred vehicle to confirm availability.",
        ]}
      />
      {relatedStrip}
    </>
  );
}
