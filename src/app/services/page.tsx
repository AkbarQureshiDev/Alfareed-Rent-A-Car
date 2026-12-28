import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookCta } from "@/components/shared";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cities, homeFaqs } from "@/data";
import { SCHEMA_IDS, pageMeta, pageUrl } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Islamabad & Rawalpindi Car Services | Al Fareed Rental Car",
  description:
    "Chauffeur-driven economy, sedan, SUV & luxury car rental in Islamabad & Rawalpindi with 24/7 ISB airport pick & drop — daily, monthly, corporate & wedding.",
  path: "/services",
  image: "/og/services.jpg",
  imageAlt: "Al Fareed Rental Car — Chauffeur-driven economy, sedan, SUV, luxury car rental and airport pick & drop in Islamabad & Rawalpindi",
  keywords: [
    "Al Fareed Rental Car",
    "chauffeur-driven cars",
    "economy sedan SUV luxury fleet",
    "best car rental services in Rawalpindi and Islamabad",
    "best car rental services",
    "comfortable car rental services",
    "best pickup and drop airport services in Islamabad and Rawalpindi",
    "chauffeur service Islamabad Rawalpindi",
    "Islamabad and Rawalpindi airport transfer",
    "corporate car rental Blue Area",
    "wedding car rental Rawalpindi",
  ],
});

const HERO_CARDS = [
  { title: "Daily Rental", href: "/services/daily-car-rental/", image: "/images/fleet/civic-black.webp", icon: "today" },
  { title: "Monthly Rental", href: "/services/monthly-car-rental/", image: "/images/fleet/fortuner-white.webp", icon: "calendar_month" },
  { title: "Tours & Travel", href: "/city-services/", image: "/images/fleet/prado-white.webp", icon: "explore" },
  { title: "Corporate Rental", href: "/services/corporate-car-rental/", image: "/images/fleet/s400-white.webp", icon: "business_center" },
  { title: "Events & Marriage", href: "/services/wedding-car-rental/", image: "/images/fleet/audi-a5-white.webp", icon: "favorite" },
  { title: "Airport Transfers", href: "/services/airport-pick-drop/", image: "/images/fleet/revo-black.webp", icon: "flight" },
] as const;

const DETAIL_BLOCKS = [
  {
    eyebrow: "Daily Rental",
    title: "Flexible Cars for Everyday City Travel",
    text: "Book by the day for meetings, shopping, family visits, and short city hops with a professional chauffeur.",
    href: "/services/daily-car-rental/",
    cta: "Book Daily Rental",
    image: "/images/fleet/civic-black.webp",
    chips: ["City Travel", "Meetings", "Shopping", "Family Visits"],
    reverse: false,
  },
  {
    eyebrow: "Tours & Travel",
    title: "Northern Trips and Cultural Routes",
    text: "Comfortable SUVs and experienced drivers for Hunza, Skardu, Naran, Swat, and weekend getaways.",
    href: "/city-services/",
    cta: "Plan Your Tour",
    image: "/images/fleet/prado-white.webp",
    chips: ["Northern Areas", "Cultural Tours", "Weekend Trips", "Group Travel"],
    reverse: true,
  },
  {
    eyebrow: "Corporate Rental",
    title: "Business Mobility Made Simple",
    text: "Priority fleet, clear invoicing, and dedicated support for offices, client meetings, and VIP guests.",
    href: "/services/corporate-car-rental/",
    cta: "Get Corporate Quote",
    image: "/images/fleet/s400-white.webp",
    chips: ["Office Travel", "Client Meetings", "VIP Guests", "Monthly Plans"],
    reverse: false,
  },
  {
    eyebrow: "Events & Marriage",
    title: "Decorated Cars for Your Big Day",
    text: "Luxury sedans and SUVs for baraat, walima, and event convoys with optional decoration packages.",
    href: "/services/wedding-car-rental/",
    cta: "Book for Event",
    image: "/images/fleet/audi-a5-white.webp",
    chips: ["Weddings", "Walima", "Receptions", "VIP Convoy"],
    reverse: true,
  },
  {
    eyebrow: "Airport Transfers",
    title: "Meet & Greet at Islamabad (ISB) Airport for Twin Cities",
    text: "24/7 flight-tracked pickups and doorstep drops across Islamabad & Rawalpindi — connecting ISB Airport to F-6, F-7, F-8, Blue Area, DHA, Bahria Town & Saddar.",
    href: "/services/airport-pick-drop/",
    cta: "Book Airport Transfer",
    image: "/images/fleet/revo-black.webp",
    chips: ["ISB Airport", "Islamabad", "Rawalpindi", "Meet & Greet"],
    reverse: false,
  },
] as const;

const STEPS = [
  { icon: "category", title: "Choose Service" },
  { icon: "edit_note", title: "Share Details" },
  { icon: "verified", title: "Get Confirmation" },
  { icon: "airline_seat_recline_extra", title: "Enjoy Your Ride" },
] as const;

const WHY = [
  { icon: "person", title: "Professional Drivers", text: "Trained chauffeurs for city and long routes." },
  { icon: "cleaning_services", title: "Clean & Maintained", text: "Inspected vehicles before every trip." },
  { icon: "payments", title: "Transparent Pricing", text: "Clear quotes with no surprise fees." },
  { icon: "schedule", title: "On-Time Pickups", text: "Punctual arrivals for airports and meetings." },
  { icon: "support_agent", title: "24/7 Support", text: "Help on WhatsApp and phone anytime." },
  { icon: "workspace_premium", title: "Premium Fleet", text: "Economy to luxury options in one place." },
] as const;

const popularCities = [
  ...cities.filter((c) => c.slug === "islamabad" || c.slug === "rawalpindi"),
  ...cities.filter((c) =>
    ["f-7-islamabad", "f-6-islamabad", "blue-area", "dha-islamabad", "bahria-town", "saddar-rawalpindi"].includes(c.slug),
  ),
];

const SERVICE_SCHEMA_LIST = [
  { name: "Daily Car Rental", slug: "daily-car-rental", desc: "Daily chauffeur-driven car rental in Islamabad and Rawalpindi with professional drivers." },
  { name: "Monthly Car Rental", slug: "monthly-car-rental", desc: "Monthly car rental with driver in Islamabad from PKR 95,000/month." },
  { name: "Corporate Car Rental", slug: "corporate-car-rental", desc: "Corporate fleet with dedicated account managers and monthly billing for businesses." },
  { name: "Airport Pick & Drop", slug: "airport-pick-drop", desc: "24/7 airport transfer service with flight tracking and meet-and-greet." },
  { name: "Wedding Car Rental", slug: "wedding-car-rental", desc: "Luxury wedding cars for Baraat, Walima, and Nikkah ceremonies." },
  { name: "Executive Car Rental", slug: "executive-car-rental", desc: "VIP chauffeur service with Mercedes, Audi, and Land Cruiser for diplomats and executives." },
  { name: "Hotel Transfer", slug: "hotel-transfer", desc: "Door-to-door hotel transfer service across major cities in Pakistan." },
  { name: "Weekly Car Rental", slug: "weekly-car-rental", desc: "7-day car rental packages with professional chauffeurs — better rates than daily." },
];

export default function ServicesIndexPage() {
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Al Fareed Rental Car Services",
    url: pageUrl("/services"),
    numberOfItems: SERVICE_SCHEMA_LIST.length,
    itemListElement: SERVICE_SCHEMA_LIST.map((s, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: s.name,
      url: pageUrl(`/services/${s.slug}`),
      description: s.desc,
      item: {
        "@type": "Service",
        "@id": `${pageUrl(`/services/${s.slug}`)}#service`,
        name: s.name,
        description: s.desc,
        url: pageUrl(`/services/${s.slug}`),
        provider: { "@id": SCHEMA_IDS.business },
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />
      <header className="relative overflow-hidden">
        <div className="relative min-h-[58vh] sm:min-h-[68vh]">
          <Image src="/images/hero-islamabad.webp" alt="Islamabad skyline and Margalla Hills — Al Fareed Rental Car services" fill priority fetchPriority="high" className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-[#0b1628]/75" />
          <Container className="relative z-10 flex min-h-[48vh] flex-col justify-end pb-8 pt-16 sm:min-h-[68vh] sm:pb-10 sm:pt-20">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Our Services</p>
            <h1 className="mt-3 max-w-3xl font-heading text-[1.75rem] font-bold leading-tight text-white sm:text-5xl">
              With-Driver Car Rental Services in Islamabad &amp; Rawalpindi
            </h1>
          </Container>
        </div>
        <Container className="relative z-20 -mt-8 pb-10 sm:-mt-14">
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {HERO_CARDS.map((card) => (
              <Link
                key={card.title}
                href={card.href}
                className="group overflow-hidden rounded-xl border border-white/10 bg-[#0b1628] shadow-lg"
              >
                <div className="relative aspect-[16/10] bg-white/5">
                  <Image src={card.image} alt={card.title} fill unoptimized className="object-contain p-2" sizes="200px" />
                </div>
                <div className="flex items-center justify-between gap-2 px-3 py-3">
                  <div className="min-w-0">
                    <span className="material-symbols-outlined text-[16px] text-accent">{card.icon}</span>
                    <p className="truncate text-sm font-semibold text-white">{card.title}</p>
                  </div>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-primary transition group-hover:scale-105">
                    <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </header>

      {DETAIL_BLOCKS.map((block) => (
        <section key={block.eyebrow} className="border-b border-primary/5 bg-white py-12 sm:py-16">
          <Container
            className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-12 ${block.reverse ? "lg:[&>*:first-child]:order-2" : ""}`}
          >
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">{block.eyebrow}</p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl">{block.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{block.text}</p>
              <ul className="mt-5 space-y-2">
                {block.chips.map((chip) => (
                  <li key={chip} className="flex items-center gap-2 text-sm text-primary">
                    <span className="material-symbols-outlined text-[18px] text-accent">check_circle</span>
                    {chip}
                  </li>
                ))}
              </ul>
              <Link
                href={block.href}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-primary"
              >
                {block.cta}
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </Reveal>
            <Reveal delay={100}>
              <div className="relative overflow-hidden rounded-2xl bg-[#f3f4f6]">
                <div className="relative aspect-[5/4]">
                  <Image src={block.image} alt={block.title} fill unoptimized className="object-contain p-6" sizes="50vw" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  {block.chips.slice(0, 3).map((chip) => (
                    <span
                      key={chip}
                      className="rounded-full bg-[#0b1628]/90 px-3 py-1.5 text-[11px] font-semibold text-white"
                    >
                      {chip}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </Container>
        </section>
      ))}

      <section className="bg-[#0b1628] py-12 text-white sm:py-16">
        <Container>
          <Reveal>
            <h2 className="text-center font-heading text-2xl font-bold sm:text-3xl">How Our Service Works</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <div key={step.title} className="text-center">
                <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-white">
                  <span className="material-symbols-outlined text-[26px]">{step.icon}</span>
                </span>
                <p className="mt-3 text-xs font-bold text-accent">0{index + 1}</p>
                <h3 className="mt-1 font-heading text-base font-bold">{step.title}</h3>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container>
          <Reveal>
            <h2 className="text-center font-heading text-2xl font-bold text-primary sm:text-3xl">
              Why Choose Al Fareed
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map((item) => (
              <div key={item.title} className="rounded-2xl border border-primary/8 bg-[#f8fafc] p-5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-primary">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#0b1628] py-12 text-white sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/5">
              <Image
                src="/images/islamabad-rawalpindi-map.webp"
                alt="Map showing Al Fareed Rental Car coverage across Islamabad, Rawalpindi, and Pakistan"
                fill
                unoptimized
                className="object-contain p-4"
                sizes="50vw"
              />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">Our Coverage</h2>
              <p className="mt-2 text-sm text-white/70">
                Primary service across Islamabad &amp; Rawalpindi sectors — plus northern tours &amp; intercity routes on request.
              </p>
              <div className="mt-6 grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 sm:grid-cols-4">
                {popularCities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/rent-a-car/${city.slug}`}
                    className="rounded-xl border border-white/10 bg-white/5 px-3 py-4 text-center text-sm font-semibold hover:border-accent/40"
                  >
                    {city.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#f5f7fa] py-12 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">Frequently Asked Questions</h2>
            <div className="mt-6 space-y-3">
              {homeFaqs.slice(0, 5).map((faq) => (
                <details key={faq.question} className="rounded-xl border border-primary/8 bg-white p-4">
                  <summary className="cursor-pointer list-none font-heading text-sm font-semibold text-primary sm:text-base">
                    {faq.question}
                  </summary>
                  <p className="mt-2 text-sm text-muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-[#0b1628] p-6 text-white">
            <h3 className="font-heading text-xl font-bold">Still Have Questions?</h3>
            <p className="mt-2 text-sm text-white/70">Talk to our team for a quick quote and booking help.</p>
            <Link
              href="/contact"
              className="mt-5 inline-flex rounded-full bg-accent px-5 py-3 text-sm font-bold text-primary"
            >
              Contact Us
            </Link>
          </div>
        </Container>
      </section>

      <BookCta title="Ready to Travel with AL FAREED?" />
    </>
  );
}
