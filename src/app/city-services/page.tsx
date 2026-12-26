import type { Metadata } from "next";
import { CityServicesContent } from "@/components/city/CityServicesContent";
import { cities } from "@/data";
import { pageMeta, pageUrl } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Car Rental Cities & Tour Destinations",
  description:
    "Rent a car in Islamabad, Rawalpindi, Lahore, Karachi, Murree, Hunza, Skardu, and more cities across Pakistan.",
  path: "/city-services",
  image: "/og/city-services.jpg",
  imageAlt: "Car rental coverage across 31 cities and northern destinations in Pakistan",
  keywords: ["city car rental", "rent a car Lahore", "rent a car Karachi"],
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
