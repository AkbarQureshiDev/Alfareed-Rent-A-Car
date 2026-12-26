import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookCta } from "@/components/shared";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cities } from "@/data";
import { SCHEMA_IDS, pageMeta, pageUrl } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Us — Islamabad & Rawalpindi Car Rental Since 2018",
  description:
    "Al Fareed Rental Car is a Rawalpindi-based chauffeur car rental serving Islamabad & Rawalpindi (F-6, F-7, F-8, Blue Area, DHA, Bahria Town & Saddar) since 2018.",
  path: "/about",
  image: "/og/about.jpg",
  imageAlt: "About Al Fareed Rental Car — serving Islamabad, Rawalpindi and twin-city sectors since 2018",
  keywords: [
    "about Al Fareed Rental Car",
    "car rental company Rawalpindi",
    "chauffeur service Islamabad",
  ],
});

const TIMELINE = [
  { year: "2018", text: "Started with a small fleet focused on twin-city airport transfers." },
  { year: "2020", text: "Expanded into corporate accounts and monthly rental plans." },
  { year: "2022", text: "Added luxury SUVs and northern tour packages." },
  { year: "2024", text: "Nationwide coverage with trained chauffeurs in major cities." },
  { year: "2025", text: "Live trip sharing and dedicated customer success support." },
] as const;

const PURPOSE = [
  {
    icon: "track_changes",
    title: "Mission",
    text: "Deliver safe, punctual, and comfortable chauffeur-driven travel for every occasion.",
  },
  {
    icon: "visibility",
    title: "Vision",
    text: "Become Pakistan’s most trusted premium car rental brand for families and businesses.",
  },
  {
    icon: "diamond",
    title: "Values",
    items: ["Customer First", "Safety Always", "Professionalism", "Transparent Pricing"],
  },
] as const;

const DIFFERENT = [
  {
    icon: "verified_user",
    title: "Verified & Trained Drivers",
    text: "Background-checked chauffeurs trained for city, airport, and outstation routes.",
    image: "/images/about/verified-drivers.webp",
  },
  {
    icon: "share_location",
    title: "Real-Time Trip Tracking",
    text: "Share live journey updates with family or office for peace of mind.",
    image: "/images/about/trip-tracking.webp",
  },
  {
    icon: "tune",
    title: "Trip Customization",
    text: "Choose vehicle class, stops, wait time, and package length that fit your plan.",
    image: "/images/about/trip-customization.webp",
  },
  {
    icon: "support_agent",
    title: "Dedicated Customer Support",
    text: "WhatsApp, call, chat, and email support before, during, and after every booking.",
    image: "/images/about/customer-support.webp",
  },
  {
    icon: "workspace_premium",
    title: "Premium Chauffeur Service",
    text: "Uniformed drivers, punctual pickups, and a polished guest experience every time.",
    image: "/images/about/professional-drivers.webp",
  },
  {
    icon: "map",
    title: "Wide Service Coverage",
    text: "City transfers, airport runs, and connected routes across major destinations.",
    image: "/images/about/coverage-map.webp",
  },
] as const;

const DRIVER_POINTS = [
  { icon: "security", title: "Safe Driving Practices" },
  { icon: "map", title: "Route Planning" },
  { icon: "handshake", title: "Professional Conduct" },
  { icon: "cleaning_services", title: "Vehicle Care Standards" },
] as const;

const JOURNEY = [
  { icon: "directions_car", title: "Book Your Car" },
  { icon: "mark_email_read", title: "Get Confirmation" },
  { icon: "person", title: "Meet Your Driver" },
  { icon: "airline_seat_recline_extra", title: "Enjoy Your Journey" },
  { icon: "forum", title: "We Stay in Touch" },
] as const;

const featuredCities = [
  ...cities.filter((c) => c.slug === "islamabad" || c.slug === "rawalpindi"),
  ...cities.filter((c) =>
    ["f-7-islamabad", "blue-area", "dha-islamabad", "bahria-town", "saddar-rawalpindi", "f-6-islamabad", "islamabad-airport"].includes(c.slug),
  ),
];

export default function AboutPage() {
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${pageUrl("/about")}#webpage`,
    name: "About Al Fareed Rental Car",
    url: pageUrl("/about"),
    description:
      "Premium chauffeur-driven car rental across Pakistan since 2018 — economy to luxury vehicles with verified professional drivers.",
    mainEntity: { "@id": SCHEMA_IDS.organization },
    isPartOf: { "@id": SCHEMA_IDS.website },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />
      <header className="relative min-h-[58vh] overflow-hidden sm:min-h-[78vh]">
        <Image
          src="/images/about-hero-v2.webp"
          alt="Al Fareed professional chauffeur service"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1628]/90 via-[#0b1628]/70 to-[#0b1628]/35" />
        <Container className="relative z-10 flex min-h-[58vh] flex-col justify-center py-12 text-white sm:min-h-[78vh] sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">About Al Fareed</p>
          <h1 className="mt-3 max-w-3xl font-heading text-[1.75rem] font-bold leading-tight sm:text-5xl lg:text-6xl">
            Trusted Chauffeur Car Rental in Pakistan — <span className="text-accent">Our Story Since 2018</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm text-white/80 sm:text-base">
            Chauffeur-driven car rental headquartered in Rawalpindi and focused on Islamabad &amp;
            Rawalpindi sectors (F-6, F-7, F-8, Blue Area, DHA, Bahria Town, Saddar &amp; ISB
            Airport) — built on safety, punctuality, and a fleet you can count on.
          </p>
          <div className="mt-7 flex flex-wrap gap-5 text-sm">
            {[
              { icon: "shield", label: "Safe Journeys" },
              { icon: "directions_car", label: "Premium Vehicles" },
              { icon: "person", label: "Professional Drivers" },
            ].map((item) => (
              <span key={item.label} className="inline-flex items-center gap-2 text-white/90">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                </span>
                {item.label}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#our-story" className="inline-flex rounded-full bg-accent px-6 py-3 text-sm font-bold text-primary">
              Our Journey
            </a>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white">
              <span className="material-symbols-outlined text-accent">play_circle</span>
              Watch Our Story
            </span>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-xs text-white/75 sm:text-sm">
            <span className="rounded-full bg-white/10 px-4 py-2">1000+ Happy Customers</span>
            <span className="rounded-full bg-white/10 px-4 py-2">4.9/5 Customer Rating</span>
          </div>
        </Container>
      </header>

      <section id="our-story" className="bg-white py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Our Story</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-primary sm:text-4xl">
              From a Simple Idea to a Trusted Brand
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Al Fareed Rental Car began with a clear goal: make chauffeur-driven travel reliable for families,
              executives, and travelers across Pakistan. Today we offer economy to luxury vehicles with trained drivers,
              transparent pricing, and support that stays with you for the whole trip.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative rounded-2xl border border-primary/8 bg-[#f8fafc] p-6 sm:p-8">
              <div className="space-y-5">
                {TIMELINE.map((item, index) => (
                  <div key={item.year} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-xs font-bold !text-white">
                        {index + 1}
                      </span>
                      {index < TIMELINE.length - 1 ? <span className="mt-1 h-full w-px bg-secondary/25" /> : null}
                    </div>
                    <div className="pb-2">
                      <p className="text-sm font-bold text-secondary">{item.year}</p>
                      <p className="mt-1 text-sm text-muted">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="relative overflow-hidden py-14 sm:py-20">
        <Image src="/images/hero-islamabad.webp" alt="Islamabad cityscape served by Al Fareed Rental Car" fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[#0b1628]/85" />
        <Container className="relative z-10">
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Our Purpose</p>
              <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">Mission, Vision & Values</h2>
            </div>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {PURPOSE.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-6 text-white backdrop-blur">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent">
                    <span className="material-symbols-outlined text-[24px]">{item.icon}</span>
                  </span>
                  <h3 className="mt-4 font-heading text-xl font-bold">{item.title}</h3>
                  {"text" in item ? (
                    <p className="mt-2 text-sm text-white/75">{item.text}</p>
                  ) : (
                    <ul className="mt-3 space-y-2">
                      {item.items.map((value) => (
                        <li key={value} className="flex items-center gap-2 text-sm text-white/85">
                          <span className="material-symbols-outlined text-[16px] text-accent">check_circle</span>
                          {value}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f5f7fa] py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">What Makes Us Different</p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-primary sm:text-4xl">More Than Just a Ride</h2>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DIFFERENT.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <article className="overflow-hidden rounded-2xl border border-primary/8 bg-white shadow-sm">
                  <div className="relative aspect-[16/10] bg-[#f3f4f6]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </span>
                    <h3 className="mt-3 font-heading text-lg font-bold text-primary">{item.title}</h3>
                    <p className="mt-2 text-sm text-muted">{item.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/about/professional-drivers.webp"
                alt="Professional Al Fareed driver"
                fill
                unoptimized
                className="object-cover"
                sizes="50vw"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Driver Training</p>
            <h2 className="mt-2 font-heading text-3xl font-bold text-primary sm:text-4xl">Professional Drivers You Can Trust</h2>
            <p className="mt-3 text-sm text-muted sm:text-base">
              Every chauffeur is screened, trained, and briefed for punctuality, route knowledge, and guest hospitality.
            </p>
            <p className="mt-4 inline-flex rounded-full bg-secondary/10 px-4 py-2 text-sm font-bold text-secondary">
              100% Background Verified
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {DRIVER_POINTS.map((item) => (
                <div key={item.title} className="rounded-xl border border-primary/8 bg-[#f8fafc] p-4">
                  <span className="material-symbols-outlined text-secondary">{item.icon}</span>
                  <p className="mt-2 text-sm font-semibold text-primary">{item.title}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-[#0b1628] py-14 text-white sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Our Coverage</p>
              <h2 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
                Focused on Islamabad, Rawalpindi &amp; Key Sectors
              </h2>
            </div>
          </Reveal>
          <div className="grid items-center gap-8 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white/5">
              <Image
                src="/images/islamabad-rawalpindi-map.webp"
                alt="Al Fareed Rental Car coverage map for Islamabad and Rawalpindi sectors"
                fill
                unoptimized
                className="object-contain p-4"
                sizes="50vw"
              />
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {featuredCities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/rent-a-car/${city.slug}`}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-5 text-center transition hover:border-accent/40 hover:bg-white/10"
                >
                  <span className="material-symbols-outlined text-accent">location_on</span>
                  <p className="mt-2 text-sm font-semibold">{city.name}</p>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <Container>
          <Reveal>
            <div className="mb-10 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">The Journey</p>
              <h2 className="mt-2 font-heading text-3xl font-bold text-primary sm:text-4xl">How We Stay With You</h2>
            </div>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {JOURNEY.map((item, index) => (
              <Reveal key={item.title} delay={index * 50}>
                <div className="text-center">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <span className="material-symbols-outlined text-[28px]">{item.icon}</span>
                  </span>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-accent">0{index + 1}</p>
                  <h3 className="mt-1 font-heading text-base font-bold text-primary">{item.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <BookCta title="Book Your Car Today" text="Experience the Al Fareed standard — safe, comfortable, and on time." />
    </>
  );
}
