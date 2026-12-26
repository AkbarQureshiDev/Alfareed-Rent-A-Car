import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/contact/ContactForm";
import { RentalPriceEstimator } from "@/components/tools/RentalPriceEstimator";
import { BookCta } from "@/components/shared";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cities, homeFaqs } from "@/data";
import { brand, formatPhoneDisplay } from "@/lib/brand";
import { SCHEMA_IDS, pageMeta, pageUrl } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Contact & Book a Car in Islamabad & Rawalpindi",
  description:
    "Contact Al Fareed Rental Car to book a chauffeur-driven car in Islamabad & Rawalpindi — F-6, F-7, F-8, Blue Area, DHA, Bahria Town, Saddar & ISB Airport.",
  path: "/contact",
  image: "/og/contact.jpg",
  imageAlt: "Contact Al Fareed Rental Car — Rawalpindi Head Office & Islamabad booking",
  keywords: [
    "car rental contact Islamabad",
    "book rent a car Rawalpindi",
    "WhatsApp car rental F-7 Islamabad",
  ],
});

const CONTACT_ROWS = [
  { icon: "chat", label: "WhatsApp", value: formatPhoneDisplay(), href: `https://wa.me/${brand.whatsapp}` },
  { icon: "call", label: "Call", value: formatPhoneDisplay(), href: `tel:${brand.phone}` },
  { icon: "mail", label: "Email", value: brand.email, href: `mailto:${brand.email}` },
  { icon: "location_on", label: "Head Office", value: brand.location.address, href: brand.location.mapsUrl },
] as const;

const SIDE_LINKS = [
  { label: "Bookings", icon: "event" },
  { label: "Inquiries", icon: "help" },
  { label: "Corporate", icon: "business_center" },
  { label: "Events", icon: "celebration" },
  { label: "Tours", icon: "explore" },
  { label: "Airport", icon: "flight" },
] as const;

const EXTRA = [
  { icon: "request_quote", title: "Custom Quotations" },
  { icon: "manage_accounts", title: "Dedicated Account Manager" },
  { icon: "tune", title: "Flexible Packages" },
  { icon: "star", title: "Special Requests" },
  { icon: "pin_drop", title: "Multiple Location Support" },
] as const;

const serviceAreas = [
  ...cities.filter((c) => c.slug === "islamabad" || c.slug === "rawalpindi"),
  ...cities.filter((c) =>
    ["f-7-islamabad", "f-6-islamabad", "f-8-islamabad", "blue-area", "dha-islamabad", "bahria-town", "saddar-rawalpindi", "islamabad-airport"].includes(c.slug),
  ),
];

export default function ContactPage() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${pageUrl("/contact")}#webpage`,
    name: "Contact Al Fareed Rental Car",
    url: pageUrl("/contact"),
    description:
      "Contact Al Fareed Rental Car to book a chauffeur-driven car in Islamabad, Rawalpindi, Lahore, or Karachi.",
    mainEntity: { "@id": SCHEMA_IDS.business },
    isPartOf: { "@id": SCHEMA_IDS.website },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <header className="relative min-h-[62vh] overflow-hidden sm:min-h-[70vh]">
        <Image
          src="/images/contact-hero-v2.webp"
          alt="Book a car rental in Pakistan — Al Fareed Rental Car contact office"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1628]/90 via-[#0b1628]/70 to-[#0b1628]/40" />
        <Container className="relative z-10 grid min-h-[52vh] items-center gap-8 py-12 sm:min-h-[70vh] sm:py-16 lg:grid-cols-[1fr_220px]">
          <div className="min-w-0 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">Contact Us</p>
            <h1 className="mt-3 max-w-2xl font-heading text-[1.75rem] font-bold leading-tight sm:text-5xl">
              Book a Car in <span className="text-secondary">Islamabad &amp; Rawalpindi</span> — We&apos;re Ready to Help
            </h1>
            <p className="mt-4 max-w-lg text-sm text-white/80 sm:text-base">
              Bookings, quotes, corporate plans, and tour support — our team responds quickly on WhatsApp and phone.
            </p>
            <div className="mt-7 flex flex-wrap gap-2 sm:gap-3">
              {[
                { icon: "support_agent", label: "24/7 Support" },
                { icon: "bolt", label: "Quick Response" },
                { icon: "groups", label: "Dedicated Team" },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2.5 text-xs sm:px-4 sm:py-3 sm:text-sm"
                >
                  <span className="material-symbols-outlined text-secondary">{item.icon}</span>
                  {item.label}
                </span>
              ))}
            </div>
          </div>
          <div className="hidden rounded-2xl border border-white/15 bg-white/10 p-3 backdrop-blur lg:block">
            {SIDE_LINKS.map((item) => (
              <div key={item.label} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/85">
                <span className="material-symbols-outlined text-accent">{item.icon}</span>
                {item.label}
              </div>
            ))}
          </div>
        </Container>
      </header>

      <section className="bg-[#f5f7fa] py-12 sm:py-16">
        <Container className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)_280px]">
          <Reveal className="order-2 lg:order-1">
            <div className="space-y-4">
              {CONTACT_ROWS.map((row) => (
                <a
                  key={row.label}
                  href={row.href}
                  target={row.href.startsWith("http") ? "_blank" : undefined}
                  rel={row.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex gap-3 rounded-2xl border border-primary/8 bg-white p-4 transition hover:border-secondary/30"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <span className="material-symbols-outlined">{row.icon}</span>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{row.label}</span>
                    <span className="mt-1 block break-words text-sm font-semibold text-primary">{row.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="order-1 lg:order-2">
            <div className="rounded-2xl bg-[#0b1628] p-5 text-white sm:p-8">
              <h2 className="font-heading text-xl font-bold sm:text-2xl">We&apos;d Love to Hear From You</h2>
              <p className="mt-2 text-sm text-white/65">Send your details and we will reply on WhatsApp.</p>
              <div className="mt-6">
                <ContactForm variant="dark" />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="order-3">
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-primary/8 bg-white">
                <div className="relative aspect-[4/3]">
                  <Image src="/images/about-hero-v2.webp" alt="Live support" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 280px" />
                </div>
                <div className="p-4">
                  <span className="inline-flex rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700">
                    Live Support — We&apos;re Online
                  </span>
                  <p className="mt-2 text-sm text-muted">Our agents help with bookings and trip changes.</p>
                </div>
              </div>
              <div className="rounded-2xl bg-secondary p-5 text-white">
                <h3 className="font-heading text-lg font-bold">Need Immediate Assistance?</h3>
                <a
                  href={`https://wa.me/${brand.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-bold text-primary sm:w-auto"
                >
                  Chat on WhatsApp
                  <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <Container className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)_240px]">
          <div className="rounded-2xl border border-primary/8 bg-[#f8fafc] p-5">
            <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl">
              <Image src="/images/about-hero.webp" alt="Head office" fill className="object-cover" sizes="280px" />
            </div>
            <h3 className="font-heading text-lg font-bold text-primary">{brand.location.label}</h3>
            <p className="mt-2 break-words text-sm text-muted">{brand.location.address}</p>
            <a
              href={brand.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-secondary"
            >
              Get Directions
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </a>
          </div>
          <a
            href={brand.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Al Fareed Rental Car on Google Maps"
            className="group relative block min-h-[260px] overflow-hidden rounded-2xl border border-primary/8 bg-[#f3f4f6] transition hover:border-secondary/40"
          >
            <Image
              src="/images/contact-coverage-map.webp"
              alt="Al Fareed coverage map — Islamabad, Rawalpindi and nearby cities"
              fill
              unoptimized
              className="object-contain p-3 transition duration-300 group-hover:scale-[1.02] sm:p-4"
              sizes="50vw"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-2 bg-[#0b1628]/80 py-3 text-sm font-semibold text-white opacity-90 transition group-hover:opacity-100">
              <span className="material-symbols-outlined text-[18px] text-accent">map</span>
              Open in Google Maps
            </span>
          </a>
          <div>
            <h3 className="font-heading text-lg font-bold text-primary">Islamabad &amp; Pindi Areas</h3>
            <ul className="mt-4 space-y-2">
              {serviceAreas.map((city) => (
                <li key={city.slug}>
                  <Link href={`/rent-a-car/${city.slug}`} className="inline-flex items-center gap-2 text-sm text-primary hover:text-secondary">
                    <span className="material-symbols-outlined text-[16px] text-secondary">location_on</span>
                    {city.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-[#0b1628] py-10 text-white">
        <Container>
          <h2 className="text-center font-heading text-2xl font-bold">More Than Just a Booking</h2>
          <div className="mt-8 grid grid-cols-1 min-[400px]:grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {EXTRA.map((item) => (
              <div key={item.title} className="text-center">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary/20 text-secondary">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </span>
                <p className="mt-2 text-xs font-semibold sm:text-sm">{item.title}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <RentalPriceEstimator className="bg-white border-t border-primary/5" />

      <section className="bg-[#f5f7fa] py-12 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)_240px]">
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary">Quick Answers</h2>
            <p className="mt-2 text-sm text-muted">Common questions before you book.</p>
          </div>
          <div className="space-y-3">
            {homeFaqs.slice(0, 4).map((faq) => (
              <details key={faq.question} className="rounded-xl border border-primary/8 bg-white p-4">
                <summary className="cursor-pointer list-none font-heading text-sm font-semibold text-primary">
                  {faq.question}
                </summary>
                <p className="mt-2 text-sm text-muted">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            <div className="relative aspect-[3/4]">
              <Image src="/images/about-hero-v2.webp" alt="Trusted customers" fill className="object-cover" sizes="240px" />
            </div>
            <p className="p-4 text-center text-sm font-bold text-primary">Trusted by 1000+ Customers</p>
          </div>
        </Container>
      </section>

      <BookCta title="Get in Touch Today" text="Book on WhatsApp or call our team for a fast confirmation." />
    </>
  );
}
