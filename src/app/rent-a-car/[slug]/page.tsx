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
      title: "Rent a Car in Islamabad with Driver",
      description:
        "Rent a car in Islamabad with a driver from PKR 4,000/day. Corolla, Prado, Fortuner, luxury & Hiace fleet across F-sectors, Blue Area, DHA & Bahria Town.",
    },
    rawalpindi: {
      title: "Rent a Car in Rawalpindi with Driver",
      description:
        "Book a car with driver in Rawalpindi from our British Homes head office. Economy to luxury & Hiace from PKR 4,000/day across Saddar, Cantt & Bahria Town.",
    },
    "islamabad-airport": {
      title: "Islamabad Airport (ISB) Car Rental",
      description:
        "Arriving at Islamabad International Airport (ISB)? Pre-book a car with driver for direct rides to Islamabad, Rawalpindi, Murree, Abbottabad & northern areas.",
    },
  };

  // Richer description with accurate geo and service context (kept <= 160 chars)
  const description =
    customMeta[city.slug]?.description ??
    (city.type === "tourist"
      ? `Rent a car for ${city.name} with driver. SUVs, sedans & vans for tours and family trips from Islamabad & Rawalpindi.`
      : city.type === "local"
        ? `Chauffeur-driven car rental in ${city.name}, twin cities. Daily, monthly & airport transfers with Al Fareed Rental Car.`
        : `Chauffeur-driven car rental in ${city.name}. Sedans, SUVs & vans for business, airport & family trips across Pakistan.`);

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
      `${city.name} chauffeur service`,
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
  const cityServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${cityUrl}#service`,
    name: `Rent a Car in ${city.name} with Driver`,
    url: cityUrl,
    provider: { "@id": SCHEMA_IDS.business },
    areaServed: city.name,
    serviceType: "Chauffeur-Driven Car Rental",
    description: `${brand.name} provides chauffeur-driven vehicles serving ${city.name} from our Rawalpindi head office for airport transfers, business travel, tourism, and family trips.`,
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