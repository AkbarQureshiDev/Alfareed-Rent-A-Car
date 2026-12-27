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
    title: "Best Car Rental Services in Rawalpindi & Islamabad | Al Fareed",
    description:
      "Comfortable, chauffeur-driven car rental services in Rawalpindi & Islamabad from PKR 4,000/day. 24/7 airport pick & drop in Islamabad (ISB) & Lahore (LHE).",
    path: "/",
    image: "/og/home.jpg",
    imageAlt: "Al Fareed Rental Car — Best comfortable car rental & airport pick and drop in Islamabad, Rawalpindi & Lahore",
    keywords: [
      "best car rental services in Rawalpindi and Islamabad",
      "best car rental services",
      "comfortable car rental services",
      "best pickup and drop airport services in Islamabad and Lahore",
      "rent a car Islamabad with driver",
      "rent a car Rawalpindi",
      "car rental F-7 Islamabad",
      "car rental Blue Area Islamabad",
      "chauffeur service Islamabad Rawalpindi",
      "Islamabad and Lahore airport pick and drop",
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
