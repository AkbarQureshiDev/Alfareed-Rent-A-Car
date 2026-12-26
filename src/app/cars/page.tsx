import type { Metadata } from "next";
import { CarsPageContent } from "@/components/cars/CarsPageContent";
import { carModels } from "@/data";
import { pageMeta, pageUrl, absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Rental Cars with Drivers and Daily Rates",
  description:
    "Browse economy, sedan, SUV, luxury, and Hiace rental cars. Transparent daily rates with Al Fareed Rental Car.",
  path: "/cars",
  image: "/og/cars.jpg",
  imageAlt: "Al Fareed Rental Car — 48 chauffeur-driven vehicles from PKR 4,000/day",
  keywords: ["car fleet Pakistan", "SUV rental", "luxury car hire"],
});

export default function CarsPage() {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Al Fareed Rental Car Fleet — All Models",
    url: pageUrl("/cars"),
    numberOfItems: carModels.length,
    itemListElement: carModels.map((car, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${car.name} Rental`,
      url: pageUrl(`/cars/${car.slug}`),
      ...(car.image ? { image: absoluteUrl(car.image) } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
      />
      <CarsPageContent />
    </>
  );
}
