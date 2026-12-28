import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { Container } from "@/components/ui/Container";
import {
  blogCategories,
  blogPosts,
  carCategories,
  carModels,
  cities,
  getCarsForCategory,
  getPostsByCategory,
  services,
} from "@/data";
import { brand, formatPrice } from "@/lib/brand";
import { SCHEMA_IDS, pageMeta, pageUrl } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "HTML Sitemap — Fleet, Cities & Guides",
  description:
    "Browse every page on Al Fareed Rental Car: rental services, 48 vehicles, airport transfers, 31 cities & northern destinations, and travel guides.",
  path: "/sitemap",
  image: "/og/sitemap.jpg",
  imageAlt: "HTML Sitemap — Al Fareed Rental Car pages, fleet, services and locations",
  keywords: [
    "Al Fareed Rental Car sitemap",
    "car rental pages Islamabad",
    "Pakistan car rental directory",
  ],
});

const MAIN_PAGES = [
  { label: "Home", href: "/", desc: "Chauffeur-driven car rental in Islamabad & Rawalpindi" },
  { label: "About Us", href: "/about/", desc: "Our story, mission & fleet standards since 2018" },
  { label: "All Rental Cars", href: "/cars/", desc: "Browse our complete fleet with daily PKR rates" },
  { label: "Car Rental Services", href: "/services/", desc: "Overview of all chauffeur rental packages" },
  { label: "Cities & Destinations", href: "/city-services/", desc: "Nationwide city & northern area coverage" },
  { label: "Customer Reviews", href: "/reviews/", desc: "4.9-star Google reviews from verified clients" },
  { label: "Frequently Asked Questions", href: "/faq/", desc: "Pricing, fuel, documents & booking answers" },
  { label: "Blog & Travel Guides", href: "/blog/", desc: "Tips, routes & road trip advice for Pakistan" },
  { label: "Contact & Book a Car", href: "/contact/", desc: "24/7 booking form, WhatsApp & phone dispatch" },
  { label: "Booking Policy", href: "/booking-policy/", desc: "Deposits, modifications & cancellation terms" },
] as const;

const AIRPORT_LINKS = [
  {
    label: "Airport Pick & Drop Service",
    href: "/services/airport-pick-drop/",
    desc: "24/7 meet & greet with live flight tracking for ISB (Islamabad & Rawalpindi)",
  },
  {
    label: "Islamabad Airport (ISB) Car Rental",
    href: "/rent-a-car/islamabad-airport/",
    desc: "Direct chauffeur rides from ISB terminal to Islamabad, Rawalpindi & Murree",
  },
  {
    label: "Hotel Transfer Service",
    href: "/services/hotel-transfer/",
    desc: "Door-to-door transfers between airports, offices & major hotels",
  },
  {
    label: "Airport Transfer Checklist (Guide)",
    href: "/blog/airport-transfer-checklist/",
    desc: "Flight delays, baggage meeting points & booking preparation tips",
  },
] as const;

const CONTACT_BOOKING_LINKS = [
  { label: "Contact & Online Booking Form", href: "/contact/", desc: "Request a quote or confirm your car online" },
  { label: "Booking Policy", href: "/booking-policy/", desc: "Clear rules on deposits, timing & cancellations" },
  { label: "Frequently Asked Questions", href: "/faq/", desc: "Common questions before you reserve" },
  { label: "Customer Reviews", href: "/reviews/", desc: "See feedback from past bookings" },
  { label: "Privacy Policy", href: "/privacy/", desc: "How we protect your booking information" },
  { label: "Terms & Conditions", href: "/terms/", desc: "General rental & chauffeur terms of service" },
] as const;

const SECTION_JUMP_LINKS = [
  { id: "main-pages", label: "Main Pages" },
  { id: "rental-services", label: "Rental Services" },
  { id: "airport-transfers", label: "Airport Transfers" },
  { id: "vehicles", label: "Vehicles" },
  { id: "service-locations", label: "Service Locations" },
  { id: "travel-destinations", label: "Travel Destinations" },
  { id: "blog-articles", label: "Blog Articles" },
  { id: "contact-booking", label: "Contact & Booking" },
] as const;

export default function HtmlSitemapPage() {
  const primaryCities = cities.filter((c) => c.type === "primary");
  const localAreas = cities.filter((c) => c.type === "local");
  const touristDestinations = cities.filter((c) => c.type === "tourist");
  const nonEmptyBlogCategories = blogCategories.filter(
    (cat) => getPostsByCategory(cat.slug).length > 0,
  );
  const totalVehicles = carModels.length;

  const sitemapSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl("/sitemap")}#webpage`,
    name: "HTML Sitemap — Al Fareed Rental Car",
    url: pageUrl("/sitemap"),
    description:
      "Complete directory of all main pages, rental services, vehicles, locations, airport transfers, travel destinations, and blog guides on Al Fareed Rental Car.",
    isPartOf: { "@id": SCHEMA_IDS.website },
    about: { "@id": SCHEMA_IDS.business },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sitemapSchema) }}
      />

      {/* Hero Header */}
      <header className="border-b border-primary/10 bg-[#0b1628] text-white">
        <Container className="py-14 sm:py-16 lg:py-20">
          <div className="mb-5">
            <Breadcrumb variant="light" items={[{ label: "Sitemap", href: "/sitemap/" }]} />
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Site Directory
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-bold tracking-tight text-white sm:text-5xl">
            HTML Sitemap
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            Quickly find every page on {brand.name} — including our rental services,{" "}
            {totalVehicles} chauffeur-driven vehicles, airport transfers, {cities.length} service
            cities and northern destinations, travel guides, and booking resources.
          </p>

          {/* Quick stats */}
          <dl className="mt-8 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "Rental Services", value: services.length },
              { label: "Fleet Vehicles", value: totalVehicles },
              { label: "Cities & Areas", value: cities.length },
              { label: "Blog Articles", value: blogPosts.length },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3"
              >
                <dt className="text-[11px] font-medium uppercase tracking-wider text-white/65">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-heading text-2xl font-bold text-accent">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </header>

      {/* Sticky Jump Navigation */}
      <nav
        aria-label="Sitemap sections"
        className="sticky top-0 z-20 border-b border-primary/10 bg-white/95 backdrop-blur"
      >
        <Container className="py-3">
          <ul className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {SECTION_JUMP_LINKS.map((item) => (
              <li key={item.id} className="shrink-0">
                <a
                  href={`#${item.id}`}
                  className="inline-flex items-center rounded-full border border-primary/15 bg-surface px-3.5 py-1.5 text-xs font-semibold text-primary transition hover:border-secondary hover:bg-secondary hover:!text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {/* Main Directory Content */}
      <main className="bg-[#f8f9fb] py-12 sm:py-16">
        <Container className="space-y-10">
          {/* 1. Main Pages */}
          <section
            id="main-pages"
            aria-labelledby="heading-main-pages"
            className="scroll-mt-20 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  home
                </span>
              </span>
              <div>
                <h2 id="heading-main-pages" className="font-heading text-2xl font-bold text-primary">
                  Main Pages
                </h2>
                <p className="text-sm text-muted">Core sections and overview pages</p>
              </div>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {MAIN_PAGES.map((page) => (
                <li key={page.href}>
                  <Link
                    href={page.href}
                    className="group block h-full rounded-xl border border-primary/10 p-4 transition hover:border-secondary hover:bg-secondary/[0.03]"
                  >
                    <span className="font-heading text-sm font-semibold text-primary group-hover:text-secondary">
                      {page.label}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">
                      {page.desc}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Rental Services & 3. Airport Transfers */}
          <div className="grid gap-8 lg:grid-cols-2">
            <section
              id="rental-services"
              aria-labelledby="heading-rental-services"
              className="scroll-mt-20 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    support_agent
                  </span>
                </span>
                <div>
                  <h2
                    id="heading-rental-services"
                    className="font-heading text-2xl font-bold text-primary"
                  >
                    Rental Services
                  </h2>
                  <p className="text-sm text-muted">{services.length} chauffeur-driven packages</p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}/`}
                      className="flex items-center justify-between rounded-xl border border-primary/10 px-4 py-3 text-sm font-medium text-primary transition hover:border-secondary hover:bg-secondary/[0.03] hover:text-secondary"
                    >
                      <span>{service.name}</span>
                      <span
                        className="material-symbols-outlined text-[18px] text-primary/35"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="airport-transfers"
              aria-labelledby="heading-airport-transfers"
              className="scroll-mt-20 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/25 text-primary">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    flight_land
                  </span>
                </span>
                <div>
                  <h2
                    id="heading-airport-transfers"
                    className="font-heading text-2xl font-bold text-primary"
                  >
                    Airport Transfers
                  </h2>
                  <p className="text-sm text-muted">
                    24/7 pickups for Islamabad International Airport (ISB) serving Islamabad &amp; Rawalpindi
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {AIRPORT_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group block rounded-xl border border-primary/10 p-4 transition hover:border-secondary hover:bg-secondary/[0.03]"
                    >
                      <span className="font-heading text-sm font-semibold text-primary group-hover:text-secondary">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-muted">
                        {item.desc}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* 4. Vehicles by Category */}
          <section
            id="vehicles"
            aria-labelledby="heading-vehicles"
            className="scroll-mt-20 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    directions_car
                  </span>
                </span>
                <div>
                  <h2 id="heading-vehicles" className="font-heading text-2xl font-bold text-primary">
                    Vehicles by Category
                  </h2>
                  <p className="text-sm text-muted">
                    {carCategories.length} categories · {totalVehicles} maintained models with daily
                    PKR rates
                  </p>
                </div>
              </div>
              <Link
                href="/cars/"
                className="text-sm font-semibold text-secondary underline-offset-4 hover:underline"
              >
                Browse full fleet →
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {carCategories.map((category) => {
                const listed = getCarsForCategory(category.slug);
                const seenSlugs = new Set(listed.map((c) => c.slug));
                const extras = carModels.filter(
                  (c) => c.category === category.slug && !seenSlugs.has(c.slug),
                );
                const models = [...listed, ...extras];
                return (
                  <div
                    key={category.slug}
                    className="rounded-xl border border-primary/10 bg-[#f8f9fb] p-5"
                  >
                    <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-primary/10 pb-2.5">
                      <h3 className="font-heading text-base font-bold text-primary">
                        <Link
                          href={`/categories/${category.slug}/`}
                          className="transition hover:text-secondary"
                        >
                          {category.name}
                        </Link>
                      </h3>
                      <span className="shrink-0 text-xs font-medium text-muted">
                        {models.length} models
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {models.map((car) => (
                        <li key={`${category.slug}-${car.slug}`}>
                          <Link
                            href={`/cars/${car.slug}/`}
                            className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm text-primary/85 transition hover:bg-white hover:text-secondary"
                          >
                            <span className="truncate">{car.name}</span>
                            <span className="shrink-0 text-xs font-medium text-muted">
                              {formatPrice(car.priceDay)}/day
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 5. Service Locations & 6. Travel Destinations */}
          <div className="grid gap-8 lg:grid-cols-12">
            <section
              id="service-locations"
              aria-labelledby="heading-service-locations"
              className="scroll-mt-20 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <div>
                  <h2
                    id="heading-service-locations"
                    className="font-heading text-2xl font-bold text-primary"
                  >
                    Service Locations
                  </h2>
                  <p className="text-sm text-muted">
                    {primaryCities.length} major cities &amp; {localAreas.length} Islamabad /
                    Rawalpindi areas
                  </p>
                </div>
              </div>

              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Major Cities in Pakistan
              </h3>
              <ul className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {primaryCities.map((city) => (
                  <li key={city.slug}>
                    <Link
                      href={`/rent-a-car/${city.slug}/`}
                      className="block rounded-lg border border-primary/10 px-3 py-2 text-sm font-medium text-primary transition hover:border-secondary hover:bg-secondary/[0.03] hover:text-secondary"
                    >
                      Rent a Car in {city.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                Islamabad &amp; Rawalpindi Local Areas
              </h3>
              <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {localAreas.map((area) => (
                  <li key={area.slug}>
                    <Link
                      href={`/rent-a-car/${area.slug}/`}
                      className="block rounded-lg border border-primary/10 px-3 py-2 text-sm font-medium text-primary transition hover:border-secondary hover:bg-secondary/[0.03] hover:text-secondary"
                    >
                      {area.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="travel-destinations"
              aria-labelledby="heading-travel-destinations"
              className="scroll-mt-20 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8 lg:col-span-5"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/25 text-primary">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    landscape
                  </span>
                </span>
                <div>
                  <h2
                    id="heading-travel-destinations"
                    className="font-heading text-2xl font-bold text-primary"
                  >
                    Travel Destinations
                  </h2>
                  <p className="text-sm text-muted">
                    Northern Pakistan tours &amp; hill stations
                  </p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {touristDestinations.map((dest) => (
                  <li key={dest.slug}>
                    <Link
                      href={`/rent-a-car/${dest.slug}/`}
                      className="flex items-center justify-between rounded-xl border border-primary/10 px-4 py-3 text-sm font-medium text-primary transition hover:border-secondary hover:bg-secondary/[0.03] hover:text-secondary"
                    >
                      <span>Car Rental for {dest.name}</span>
                      <span
                        className="material-symbols-outlined text-[18px] text-primary/35"
                        aria-hidden="true"
                      >
                        arrow_forward
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* 7. Blog Articles */}
          <section
            id="blog-articles"
            aria-labelledby="heading-blog-articles"
            className="scroll-mt-20 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                    article
                  </span>
                </span>
                <div>
                  <h2
                    id="heading-blog-articles"
                    className="font-heading text-2xl font-bold text-primary"
                  >
                    Blog Articles &amp; Travel Guides
                  </h2>
                  <p className="text-sm text-muted">
                    {nonEmptyBlogCategories.length} categories · {blogPosts.length} published guides
                  </p>
                </div>
              </div>
              <Link
                href="/blog/"
                className="text-sm font-semibold text-secondary underline-offset-4 hover:underline"
              >
                Visit Blog →
              </Link>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              {nonEmptyBlogCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/blog/${cat.slug}/`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-surface px-3.5 py-1.5 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
                >
                  <span>{cat.name}</span>
                  <span className="text-muted">({getPostsByCategory(cat.slug).length})</span>
                </Link>
              ))}
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {blogPosts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="group block h-full rounded-xl border border-primary/10 p-4 transition hover:border-secondary hover:bg-secondary/[0.03]"
                  >
                    <span className="font-heading text-sm font-semibold text-primary group-hover:text-secondary">
                      {post.title}
                    </span>
                    <span className="mt-1 block text-xs text-muted">
                      {post.date} · {post.readTime}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* 8. Contact & Booking Pages */}
          <section
            id="contact-booking"
            aria-labelledby="heading-contact-booking"
            className="scroll-mt-20 rounded-2xl border border-primary/10 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="mb-6 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent/25 text-primary">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  call
                </span>
              </span>
              <div>
                <h2
                  id="heading-contact-booking"
                  className="font-heading text-2xl font-bold text-primary"
                >
                  Contact &amp; Booking Pages
                </h2>
                <p className="text-sm text-muted">
                  Direct booking options, policies &amp; machine-readable sitemap
                </p>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CONTACT_BOOKING_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group block h-full rounded-xl border border-primary/10 p-4 transition hover:border-secondary hover:bg-secondary/[0.03]"
                  >
                    <span className="font-heading text-sm font-semibold text-primary group-hover:text-secondary">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">
                      {item.desc}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-primary/10 pt-6">
              <a
                href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                  `Hello ${brand.name}, I would like to book a chauffeur-driven car.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-semibold !text-white transition hover:brightness-95"
              >
                WhatsApp Booking ({brand.phone})
              </a>
              <a
                href={`tel:${brand.phoneE164}`}
                className="inline-flex items-center gap-2 rounded-xl border border-primary/15 bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition hover:border-secondary hover:text-secondary"
              >
                Call {brand.phone}
              </a>
              <a
                href={brand.location.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-primary/15 bg-surface px-5 py-2.5 text-sm font-semibold text-primary transition hover:border-secondary hover:text-secondary"
              >
                Rawalpindi Head Office Map
              </a>
              <div className="ml-auto flex flex-wrap items-center gap-4">
                <a
                  href="/feed.xml"
                  className="text-xs font-medium text-muted underline-offset-4 hover:text-primary hover:underline"
                >
                  RSS Feed (/feed.xml)
                </a>
                <a
                  href="/sitemap.xml"
                  className="text-xs font-medium text-muted underline-offset-4 hover:text-primary hover:underline"
                >
                  XML Sitemap (/sitemap.xml)
                </a>
              </div>
            </div>
          </section>
        </Container>
      </main>
    </>
  );
}
