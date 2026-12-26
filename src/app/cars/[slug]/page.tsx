import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CarDetailBody, CarsHero } from "@/components/cars";
import { CtaBanner } from "@/components/shared";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { brand, formatPrice } from "@/lib/brand";
import { carCategories, carModels } from "@/data";
import { SCHEMA_IDS, pageMeta, pageUrl, absoluteUrl } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return carModels.map((car) => ({ slug: car.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const car = carModels.find((item) => item.slug === slug);
  if (!car) return { title: "Car Not Found" };

  const shortTitle =
    `${car.name} Rental in Islamabad`.length <= 42
      ? `${car.name} Rental in Islamabad`
      : `${car.name} Rental`;

  return pageMeta({
    title: shortTitle,
    description: `Rent ${car.name} with driver from ${formatPrice(car.priceDay)}/day. ${car.seats} seats, ${car.transmission}, ${car.fuel}. Islamabad, Rawalpindi & Pakistan.`,
    path: `/cars/${car.slug}`,
    keywords: [
      `${car.name} rental`,
      `${car.name} for rent Islamabad`,
      `${car.brand} rent a car`,
      `${car.category} car rental Islamabad`,
    ],
    image: `/og/car-${car.slug}.jpg`,
    imageAlt: `${car.name} (${car.brand}) chauffeur-driven rental from ${formatPrice(car.priceDay)}/day — Al Fareed Rental Car`,
  });
}

export default async function CarModelPage({ params }: Props) {
  const { slug } = await params;
  const car = carModels.find((item) => item.slug === slug);
  if (!car) notFound();

  const category = carCategories.find((item) => item.slug === car.category);
  const related = carModels
    .filter((item) => item.category === car.category && item.slug !== car.slug)
    .slice(0, 3);

  // Service + Offer (avoids unnecessary Product schema for a chauffeur-driven rental service)
  const carUrl = pageUrl(`/cars/${car.slug}`);
  const vehicleRentalJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${carUrl}#service`,
    name: `${car.name} Rental`,
    description: `Rent a ${car.name} with a professional driver in Islamabad and Rawalpindi. ${car.seats} seats, ${car.transmission} transmission.`,
    url: carUrl,
    provider: { "@id": SCHEMA_IDS.business },
    areaServed: "Pakistan",
    serviceType: "Chauffeur-Driven Car Rental",
    offers: {
      "@type": "Offer",
      price: car.priceDay.toString(),
      priceCurrency: "PKR",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: car.priceDay.toString(),
        priceCurrency: "PKR",
        unitText: "DAY",
      },
      availability: "https://schema.org/InStock",
      seller: { "@id": SCHEMA_IDS.business },
    },
    ...(car.image
      ? {
          image: {
            "@type": "ImageObject",
            url: absoluteUrl(car.image),
          },
        }
      : {}),
  };

  const carFaqs = [
    {
      question: `How much does ${car.name} rental cost per day in Islamabad?`,
      answer: `Our verified catalog daily rate for the ${car.name} (${car.seats} seats, ${car.transmission}, ${car.fuel}) is ${formatPrice(car.priceDay)}/day with a professional chauffeur. Fuel, tolls, and outstation overnight arrangements are confirmed separately before booking.`,
    },
    {
      question: `Is the ${car.name} available for monthly rental?`,
      answer: `Yes. Our catalog 22-day monthly reference for the ${car.name} is ${formatPrice(car.priceMonth)}. Contact us on WhatsApp (${brand.phone}) with your city and expected monthly mileage for a tailored 30-day quote.`,
    },
    {
      question: `Is a driver included with the ${car.name}?`,
      answer: `Yes. Every ${brand.name} rental includes a background-checked chauffeur. For passenger records, you only need a valid CNIC or passport.`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: carFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicleRentalJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <CarsHero
        badge={car.badge ?? car.brand}
        title={car.name}
        accent="Rental"
        description={`Book the ${car.name} for daily, weekly, or monthly hire — comfortable travel with Al Fareed Rental Car across Pakistan.`}
        image={car.image}
        imageAlt={`${car.name} rental car available in Islamabad and Rawalpindi — Al Fareed Rental Car`}
        primaryCta={{ label: "Inquire Now", href: "/contact" }}
        secondaryCta={{ label: "Call Us", href: `tel:${brand.phone}` }}
        stats={[
          { value: formatPrice(car.priceDay), label: "Per Day" },
          { value: `${car.seats}`, label: "Seats" },
          { value: car.transmission, label: "Transmission" },
          { value: car.fuel, label: "Fuel" },
        ]}
      />

      {/* Breadcrumb below hero */}
      <div className="bg-white px-4 pb-2 pt-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Breadcrumb
            items={[
              { label: "Fleet", href: "/cars" },
              {
                label: category?.name ?? "Cars",
                href: `/categories/${car.category}`,
              },
              { label: car.name, href: `/cars/${car.slug}` },
            ]}
          />
        </div>
      </div>

      <CarDetailBody
        car={car}
        categoryName={category?.name ?? car.category}
        related={related}
      />

      <section className="bg-[#f8f9fa] py-12 sm:py-16">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-primary">
            {car.name} Rental FAQs
          </h2>
          <div className="mt-5 space-y-3">
            {carFaqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl border border-primary/10 bg-white p-4 sm:p-5"
              >
                <summary className="cursor-pointer list-none font-heading text-sm font-semibold text-primary sm:text-base">
                  {faq.question}
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title={`Ready to book the ${car.name}?`}
        description="Confirm dates on WhatsApp or call — we reply quickly with availability."
      />
    </>
  );
}
