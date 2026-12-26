import Link from "next/link";
import { NotFoundSearch } from "@/components/shared/NotFoundSearch";
import { Container } from "@/components/ui/Container";
import { brand, formatPhoneDisplay } from "@/lib/brand";

const VEHICLE_LINKS = [
  { label: "All Rental Cars (48)", href: "/cars/" },
  { label: "Economy Fleet", href: "/categories/economy/" },
  { label: "Standard Sedans", href: "/categories/standard/" },
  { label: "SUV & 4x4 Fleet", href: "/categories/premium/" },
  { label: "Luxury & VIP Cars", href: "/categories/luxury/" },
  { label: "Toyota Fortuner", href: "/cars/toyota-fortuner/" },
  { label: "Toyota Prado", href: "/cars/toyota-prado/" },
  { label: "Hiace & Coaster Vans", href: "/categories/group-travel/" },
] as const;

const SERVICE_LINKS = [
  { label: "Airport Pick & Drop", href: "/services/airport-pick-drop/" },
  { label: "Daily Car Rental", href: "/services/daily-car-rental/" },
  { label: "Weekly Car Rental", href: "/services/weekly-car-rental/" },
  { label: "Monthly Car Rental", href: "/services/monthly-car-rental/" },
  { label: "Corporate Car Rental", href: "/services/corporate-car-rental/" },
  { label: "Wedding Car Rental", href: "/services/wedding-car-rental/" },
  { label: "Executive Car Rental", href: "/services/executive-car-rental/" },
  { label: "Hotel Transfer", href: "/services/hotel-transfer/" },
] as const;

const LOCATION_LINKS = [
  { label: "Islamabad", href: "/rent-a-car/islamabad/" },
  { label: "Rawalpindi", href: "/rent-a-car/rawalpindi/" },
  { label: "F-7 Islamabad", href: "/rent-a-car/f-7-islamabad/" },
  { label: "Blue Area Islamabad", href: "/rent-a-car/blue-area/" },
  { label: "DHA Islamabad", href: "/rent-a-car/dha-islamabad/" },
  { label: "Bahria Town", href: "/rent-a-car/bahria-town/" },
  { label: "Saddar Rawalpindi", href: "/rent-a-car/saddar-rawalpindi/" },
  { label: "Islamabad Airport (ISB)", href: "/rent-a-car/islamabad-airport/" },
] as const;

export default function NotFound() {
  const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    `Hello ${brand.name}, I could not find the page I was looking for. Please help me book a car.`,
  )}`;

  return (
    <div className="bg-[#f8f9fb]">
      {/* Dark Branded Hero */}
      <section className="relative overflow-hidden bg-[#0b1628] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-secondary/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-accent/15 blur-3xl"
        />

        <Container className="relative z-10 py-16 text-center sm:py-20 lg:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Error 404 · Page Not Found
          </span>

          <h1 className="mt-5 font-heading text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Looks like this route took a wrong turn.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
            The page you requested could not be found, may have been moved, or the address may be
            mistyped. Search our fleet, cities, and services below — or jump straight back to
            booking with {brand.name}.
          </p>

          {/* Instant Client Search */}
          <NotFoundSearch />

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-bold text-primary transition hover:brightness-105"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                home
              </span>
              Back to Homepage
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-6 py-3 text-sm font-bold !text-white transition hover:brightness-95"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              WhatsApp Booking
            </a>
            <a
              href={`tel:${brand.phoneE164}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold !text-white transition hover:bg-white/20"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                call
              </span>
              Call {formatPhoneDisplay()}
            </a>
          </div>
        </Container>
      </section>

      {/* Helpful Navigation Columns */}
      <Container className="py-12 sm:py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {/* Vehicles */}
          <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  directions_car
                </span>
              </span>
              <h2 className="font-heading text-lg font-bold text-primary">Popular Vehicles</h2>
            </div>
            <ul className="space-y-2">
              {VEHICLE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm text-primary/80 transition hover:text-secondary"
                  >
                    <span className="text-secondary" aria-hidden="true">
                      ›
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  support_agent
                </span>
              </span>
              <h2 className="font-heading text-lg font-bold text-primary">Rental Services</h2>
            </div>
            <ul className="space-y-2">
              {SERVICE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm text-primary/80 transition hover:text-secondary"
                  >
                    <span className="text-secondary" aria-hidden="true">
                      ›
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div className="rounded-2xl border border-primary/10 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2.5">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/25 text-primary">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  location_on
                </span>
              </span>
              <h2 className="font-heading text-lg font-bold text-primary">Top Locations</h2>
            </div>
            <ul className="space-y-2">
              {LOCATION_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-sm text-primary/80 transition hover:text-secondary"
                  >
                    <span className="text-secondary" aria-hidden="true">
                      ›
                    </span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Secondary Footer Strip */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/10 bg-white px-6 py-4 text-sm">
          <p className="text-muted">
            Still looking for something specific? Browse every page on our site.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/sitemap/" className="font-semibold text-secondary hover:underline">
              HTML Sitemap
            </Link>
            <Link href="/faq/" className="font-semibold text-primary hover:text-secondary">
              FAQ
            </Link>
            <Link href="/contact/" className="font-semibold text-primary hover:text-secondary">
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
