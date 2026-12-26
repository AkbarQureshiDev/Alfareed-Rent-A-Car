import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CarGridSection, CarsHero } from "@/components/cars";
import { CtaBanner } from "@/components/shared";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { brand } from "@/lib/brand";
import { carCategories, getCarsForCategory } from "@/data";
import { pageMeta, pageUrl, absoluteUrl } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return carCategories.map((category) => ({ slug: category.slug }));
}

/** Richer descriptions per category for better SERP snippets */
const CATEGORY_META: Record<string, { description: string; keywords: string[] }> = {
  economy: {
    description:
      "Economy car rental in Islamabad from PKR 4,000/day. Suzuki Alto, Wagon R, Cultus, and Swift — affordable city travel with professional drivers.",
    keywords: ["economy car rental Islamabad", "cheap car rental Pakistan", "affordable car hire Islamabad"],
  },
  standard: {
    description:
      "Standard sedan rental in Islamabad — Toyota Corolla, Honda Civic, and Yaris from PKR 5,000/day. Comfortable cars for business, family, and airport transfers.",
    keywords: ["sedan car rental Islamabad", "Toyota Corolla rental Pakistan", "standard car hire Islamabad"],
  },
  premium: {
    description:
      "Premium SUV rental in Islamabad — Toyota Prado, Fortuner, and Revo from PKR 14,000/day. Ideal for northern tours, families, and VIP travel.",
    keywords: ["SUV rental Islamabad", "Toyota Prado rental Pakistan", "4x4 rental Islamabad"],
  },
  "suv-hybrid": {
    description:
      "SUV rental in Islamabad — Kia Sportage, Hyundai Tucson, Haval H6, and Oshan X7 from PKR 14,000/day. Modern SUVs for families and business trips.",
    keywords: ["Kia Sportage rental Islamabad", "Hyundai Tucson rental Pakistan", "SUV hire Islamabad"],
  },
  luxury: {
    description:
      "Luxury car rental in Islamabad — Mercedes, Audi, Lexus, and G-Wagon from PKR 35,000/day. VIP chauffeur service for weddings, diplomats, and executives.",
    keywords: ["luxury car rental Islamabad", "Mercedes rental Pakistan", "VIP car hire Islamabad"],
  },
  "executive-suv": {
    description:
      "Executive SUV rental in Islamabad — Toyota Land Cruiser V8, LC300, and Lexus LX from PKR 35,000/day. For official visits, VIP travel, and premium tours.",
    keywords: ["Land Cruiser rental Islamabad", "executive SUV hire Pakistan", "LC300 rental Islamabad"],
  },
  "group-travel": {
    description:
      "Group travel vans in Islamabad — Toyota Hiace, Coaster (22–28 seats) & Karvaan from PKR 8,000/day for tours, schools, weddings & corporate teams.",
    keywords: ["Toyota Hiace rental Islamabad", "Coaster rental Pakistan", "group van hire Islamabad"],
  },
  corporate: {
    description:
      "Corporate car rental in Islamabad — dedicated fleet of Corolla, Civic, Sportage, and Tucson with monthly billing and account managers.",
    keywords: ["corporate car rental Islamabad", "office car rental Pakistan", "business fleet Islamabad"],
  },
  "wedding-event": {
    description:
      "Wedding and event car rental in Islamabad — Mercedes, Maybach, Audi, and Land Cruiser for Baraat, Walima, Nikkah, and special occasions.",
    keywords: ["wedding car rental Islamabad", "baraat car hire Pakistan", "luxury wedding car Rawalpindi"],
  },
  tourism: {
    description:
      "Tourism fleet for northern Pakistan — Prado, Land Cruiser, Hiace, and Coaster for Hunza, Naran, Skardu, and Murree trips with professional drivers.",
    keywords: ["northern areas car rental Pakistan", "tour van Islamabad", "Hunza car rental"],
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = carCategories.find((item) => item.slug === slug);
  if (!category) return { title: "Category Not Found" };

  const meta = CATEGORY_META[slug];

  return pageMeta({
    title: `${category.name} Rental`,
    description:
      meta?.description ??
      `Browse ${category.name.toLowerCase()} for rent with chauffeur in Islamabad & Rawalpindi.`,
    path: `/categories/${category.slug}`,
    image: `/og/category-${category.slug}.jpg`,
    imageAlt: `${category.name} available for rent in Islamabad and Rawalpindi — Al Fareed Rental Car`,
    keywords: meta?.keywords ?? [
      `${category.name} rental Islamabad`,
      `${category.name} Pakistan`,
    ],
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = carCategories.find((item) => item.slug === slug);
  if (!category) notFound();

  const models = getCarsForCategory(category.slug);
  const heroImage = models[0]?.image ?? "/images/fleet/corolla-white.webp";
  const nameParts = category.name.split(" ");
  const accent = nameParts.length > 1 ? nameParts[nameParts.length - 1] : undefined;
  const title = accent ? nameParts.slice(0, -1).join(" ") : category.name;

  // ItemList schema listing all cars in this category
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${category.name} — Al Fareed Rental Car`,
    url: pageUrl(`/categories/${category.slug}`),
    numberOfItems: models.length,
    itemListElement: models.map((car, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: car.name,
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

      <CarsHero
        badge="Car Category"
        title={title || category.name}
        accent={accent}
        description={
          CATEGORY_META[slug]?.description ??
          category.description ??
          `Explore our ${category.name.toLowerCase()} available for city and outstation travel in Islamabad and Rawalpindi.`
        }
        image={heroImage}
        imageAlt={`${category.name} available for rent in Islamabad — Al Fareed Rental Car`}
        primaryCta={{ label: "View Models", href: "#available-models" }}
        secondaryCta={{ label: "WhatsApp", href: `https://wa.me/${brand.whatsapp}` }}
        stats={[
          { value: `${models.length}`, label: "Cars Available" },
          { value: "Chauffeur", label: "With Every Hire" },
          { value: "Flexible", label: "Rental Plans" },
          { value: "Islamabad", label: "& Nationwide" },
        ]}
      />

      {/* Breadcrumb */}
      <div className="bg-white px-4 pb-2 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb
            items={[
              { label: "Fleet", href: "/cars" },
              { label: category.name, href: `/categories/${category.slug}` },
            ]}
          />
        </div>
      </div>

      <div id="available-models">
        <CarGridSection
          title="Available models"
          description={`Book any ${category.name.toLowerCase()} vehicle via WhatsApp, call, or inquiry.`}
          cars={models}
          viewAllHref="/cars"
          viewAllLabel="View All Cars"
          className="bg-white"
          fleetLabel={category.name.replace(/ Fleet$/i, "")}
        />
      </div>
      <CtaBanner />
    </>
  );
}
