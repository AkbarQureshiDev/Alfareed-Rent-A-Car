import type { Metadata } from "next";
import { CityServicesContent } from "@/components/city/CityServicesContent";
import { cities } from "@/data";
import { pageMeta, pageUrl } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Islamabad & Rawalpindi Areas, Northern Tours & Routes",
  description:
    "Car rental across Islamabad & Rawalpindi — F-6, F-7, F-8, Blue Area, G-11, G-13, B-17, DHA, Bahria Town, Gulberg Greens, Saddar & ISB Airport — plus northern tours.",
  path: "/city-services",
  image: "/og/city-services.jpg",
  imageAlt: "Car rental coverage in Islamabad, Rawalpindi, F-7, Blue Area, DHA, Bahria Town & northern areas",
  keywords: [
    "rent a car Islamabad sectors",
    "car rental F-7 Islamabad",
    "rent a car Rawalpindi Saddar",
    "car rental Blue Area DHA Bahria Town",
  ],
});

export default function CityServicesPage() {
  const cityListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Car Rental Cities and Tour Destinations — Al Fareed Rental Car",
    url: pageUrl("/city-services"),
    numberOfItems: cities.length,
    itemListElement: cities.map((city, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Rent a Car in ${city.name}`,
      url: pageUrl(`/rent-a-car/${city.slug}`),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cityListSchema) }}
      />
      <CityServicesContent />
    </>
  );
}
