import type { Metadata } from "next";
import {
  BookingBar,
  BrandStrip,
  HomeCta,
  HomeCoverage,
  HomeDestinations,
  HomeFaqs,
  HomeBlog,
  HomeFleet,
  HomeHero,
  HomeReviews,
  HomeServices,
  HowItWorks,
  StatsStrip,
  WhyChooseUs,
} from "@/components/home";
import { pageMeta } from "@/lib/seo";
import { HomeTestimonials } from "@/components/home/HomeTestimonials";
import { homeFaqs } from "@/data";

export const metadata: Metadata = {
  ...pageMeta({
    title: "Chauffeur Car Rental Islamabad | Al Fareed Rental Car",
    description:
      "Book chauffeur-driven cars in Islamabad & Rawalpindi from PKR 4,000/day. 48 verified economy, sedan, SUV, luxury & van models with 24/7 WhatsApp booking.",
    path: "/",
    image: "/og/home.jpg",
    imageAlt: "Al Fareed Rental Car — Chauffeur-driven car rental in Islamabad and Rawalpindi",
    keywords: [
      "chauffeur service Islamabad",
      "car with driver Islamabad",
      "rent a car Islamabad with driver",
      "rent a car Rawalpindi",
      "car hire Pakistan",
    ],
  }),
};

export default function HomePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: homeFaqs.slice(0, 8).map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HomeHero />
      <BrandStrip />
      <section aria-label="Quick booking enquiry" className="bg-white py-10 sm:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <BookingBar variant="hero" />
        </div>
      </section>
      <HomeServices />
      <StatsStrip />
      <HomeFleet />
      <HowItWorks />
      <HomeCoverage />
      <HomeDestinations />
      <HomeReviews />
      <HomeTestimonials />
      <WhyChooseUs />
      <HomeFaqs />
      <HomeBlog />
      <HomeCta />
    </>
  );
}
