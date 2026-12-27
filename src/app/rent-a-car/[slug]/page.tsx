import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CityDetailContent } from "@/components/city/CityDetailContent";
import { cities } from "@/data";
import { getCitySeoContent } from "@/data/city-seo";
import { SCHEMA_IDS, pageMeta, pageUrl } from "@/lib/seo";
import { brand } from "@/lib/brand";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return cities.map((city) => ({ slug: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = cities.find((item) => item.slug === slug);
  if (!city) return { title: "City Not Found" };

  const customMeta: Record<string, { title: string; description: string }> = {
    islamabad: {
      title: "Best Car Rental Services in Islamabad with Driver",
      description:
        "Comfortable, chauffeur-driven car rental services in Islamabad from PKR 4,000/day. Corolla, Prado, Fortuner, luxury & Hiace across F-sectors, Blue Area, DHA & ISB Airport.",
    },
    rawalpindi: {
      title: "Best Car Rental Services in Rawalpindi with Driver",
      description:
        "Comfortable car rental services with driver in Rawalpindi from our British Homes office. Economy to luxury & Hiace from PKR 4,000/day across Saddar, Cantt & Bahria Town.",
    },
    lahore: {
      title: "Car Rental & Airport Pick and Drop in Lahore",
      description:
        "Comfortable car rental and 24/7 airport pick & drop at Allama Iqbal International Airport (LHE), Lahore. Sedans, SUVs, luxury & Hiace with professional drivers.",
    },
    "islamabad-airport": {
      title: "Islamabad Airport (ISB) Pick & Drop Car Rental",
      description:
        "24/7 pickup and drop airport service at Islamabad International Airport (ISB) with flight tracking, meet & greet & comfortable rides to Islamabad, Rawalpindi & Murree.",
    },
    "f-7-islamabad": {
      title: "Rent a Car in F-7 Islamabad with Driver",
      description:
        "Book a car with driver in F-7 Islamabad (Jinnah Super, F-7/1–F-7/4) from PKR 4,000/day. Corolla, Civic, Prado, Fortuner & luxury fleet with fast pickup.",
    },
    "f-6-islamabad": {
      title: "Rent a Car in F-6 Islamabad with Driver",
      description:
        "Chauffeur-driven car rental in F-6 Islamabad — Super Market, Kohsar Market & diplomatic area. Clean sedans, SUVs & luxury cars from PKR 4,000/day.",
    },
    "f-8-islamabad": {
      title: "Rent a Car in F-8 Islamabad with Driver",
      description:
        "Car rental with driver in F-8 Islamabad (F-8 Markaz & District Courts). Daily & monthly sedans, SUVs & ISB airport pickups from PKR 4,000/day.",
    },
    "blue-area": {
      title: "Rent a Car in Blue Area Islamabad",
      description:
        "Corporate & executive car rental with driver in Blue Area Islamabad (Jinnah Avenue). Monthly invoicing, sedans, Prado, Audi & Mercedes fleet.",
    },
    "g-11-islamabad": {
      title: "Rent a Car in G-11 Islamabad with Driver",
      description:
        "Doorstep car rental with driver in G-11 Islamabad (G-11 Markaz & G-11/1–G-11/4). Fast Srinagar Highway access to ISB Airport from PKR 4,000/day.",
    },
    "g-13-islamabad": {
      title: "Rent a Car in G-13 Islamabad with Driver",
      description:
        "Rent a car in G-13 Islamabad with driver — 20–30 min to ISB Airport & direct M-1/M-2 motorway access. Economy, sedans, SUVs & Hiace vans.",
    },
    "b-17-islamabad": {
      title: "Rent a Car in B-17 Islamabad (Multi Gardens)",
      description:
        "Chauffeur-driven car rental in B-17 Multi Gardens Islamabad. Reliable pickups across Blocks A–G for central Islamabad, Rawalpindi, ISB Airport & M-1 trips.",
    },
    "pwd-islamabad": {
      title: "Rent a Car in PWD Islamabad with Driver",
      description:
        "Fast car rental with driver in PWD Islamabad, Soan Garden & Korang Town. Economy to SUV & wedding vans dispatched from nearby Rawalpindi.",
    },
    "dha-islamabad": {
      title: "Rent a Car in DHA Islamabad (Phases 1–5)",
      description:
        "Chauffeur-driven car rental in DHA Islamabad Phases 1–5. Sedans, Prado, Fortuner, luxury cars & 24/7 ISB airport pickups from our Rawalpindi office.",
    },
    "bahria-town": {
      title: "Rent a Car in Bahria Town Rawalpindi & Islamabad",
      description:
        "Book a car with driver in Bahria Town Phases 1–8. Fast dispatch from our British Homes Rawalpindi office for airport runs, weddings & daily travel.",
    },
    "gulberg-greens": {
      title: "Rent a Car in Gulberg Greens Islamabad",
      description:
        "Car rental with driver in Gulberg Greens & Residencia Islamabad. Farmhouse wedding convoys, Hiace/Coaster vans, sedans & 24/7 ISB airport transfers.",
    },
    "saddar-rawalpindi": {
      title: "Rent a Car in Saddar Rawalpindi with Driver",
      description:
        "Fast car rental in Saddar, Cantt, Chaklala & Mall Road Rawalpindi from our British Homes head office. Economy to luxury & Hiace from PKR 4,000/day.",
    },
  };

  // Richer description with accurate geo and service context (kept <= 160 chars)
  const description =
    customMeta[city.slug]?.description ??
    (city.type === "tourist"
      ? `Rent a car for ${city.name} with driver. SUVs, sedans & vans for tours and family trips from Islamabad & Rawalpindi.`
      : city.type === "local"
        ? `Chauffeur-driven car rental in ${city.name}, Islamabad & Rawalpindi. Daily, monthly & ISB airport transfers with Al Fareed Rental Car.`
        : `Chauffeur-driven car rental in ${city.name} departing from Islamabad & Rawalpindi. Sedans, SUVs & vans for business & family trips.`);

  return pageMeta({
    title: customMeta[city.slug]?.title ?? `Rent a Car in ${city.name}`,
    description,
    path: `/rent-a-car/${city.slug}`,
    image: `/og/city-${city.slug}.jpg`,
    imageAlt: `Rent a car in ${city.name} with driver — Al Fareed Rental Car`,
    keywords: [
      `rent a car ${city.name}`,
      `${city.name} car rental`,
      `car hire ${city.name}`,
      `car with driver ${city.name}`,
    ],
  });
}

export default async function CityPage({ params }: Props) {
  const { slug } = await params;
  const city = cities.find((item) => item.slug === slug);
  if (!city) notFound();

  // Emit Service (not duplicate #business LocalBusiness) referencing the single canonical
  // Rawalpindi head-office entity via @id — dynamic city goes strictly in areaServed.
  const cityUrl = pageUrl(`/rent-a-car/${city.slug}`);
  const parentCity =
    city.slug === "saddar-rawalpindi"
      ? "Rawalpindi"
      : city.slug === "bahria-town"
        ? "Rawalpindi and Islamabad"
        : city.type === "local" && city.slug !== "islamabad-airport"
          ? "Islamabad"
          : null;

  const areaServed =
    city.slug === "islamabad-airport"
      ? { "@type": "Airport", name: "Islamabad International Airport (ISB)" }
      : parentCity
        ? {
            "@type": "Place",
            name: city.name,
            containedInPlace: { "@type": "City", name: parentCity },
          }
        : city.name;

  const cityServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${cityUrl}#service`,
    name: `Rent a Car in ${city.name} with Driver`,
    url: cityUrl,
    provider: { "@id": SCHEMA_IDS.business },
    areaServed,
    serviceType: "Chauffeur-Driven Car Rental",
    description: `${brand.name} provides chauffeur-driven vehicles serving ${city.name} from our Rawalpindi head office (serving Islamabad & Rawalpindi) for airport transfers, business travel, tourism, and family trips.`,
  };

  const seoContent = getCitySeoContent(city);
  const faqSchema =
    seoContent && seoContent.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: seoContent.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cityServiceJsonLd) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      ) : null}
      <CityDetailContent city={city} />
    </>
  );
}