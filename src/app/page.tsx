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
    title: "Rent a Car in Islamabad & Rawalpindi | Al Fareed Rental Car",
    description:
      "Chauffeur-driven car rental in Islamabad & Rawalpindi from PKR 4,000/day. Serving F-6, F-7, F-8, Blue Area, G-11, DHA, Bahria Town, Saddar & ISB Airport.",
    path: "/",
    image: "/og/home.jpg",
    imageAlt: "Al Fareed Rental Car — Chauffeur-driven car rental in Islamabad, Rawalpindi & F-7",
    keywords: [
      "rent a car Islamabad with driver",
      "rent a car Rawalpindi",
      "car rental F-7 Islamabad",
      "car rental Blue Area Islamabad",
      "chauffeur service Islamabad Rawalpindi",
      "Islamabad airport pick and drop",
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
      <section aria-label="Quick booking enquiry" className="bg-white py-10 sm:py-14">
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <BookingBar variant="hero" />
        </div>
      </section>
      <HomeBlog />
      <HomeCta />
    </>
  );
}
