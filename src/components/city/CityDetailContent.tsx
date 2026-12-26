"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { CityPage } from "@/types";
import { CarCard } from "@/components/cars/CarCard";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { carModels } from "@/data";
import { getCitySeoContent } from "@/data/city-seo";
import { brand, formatPrice } from "@/lib/brand";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

/** Islamabad hero — local landmark image */
const ISLAMABAD_HERO = "/services/islamabad.webp";

const FLEET_IMAGE = "/images/hero-home.webp";

const AIRPORT_IMAGE = "/images/services/service-airport.webp";

const CITY_HERO_IMAGES: Record<string, string> = {
  islamabad: ISLAMABAD_HERO,
  "islamabad-airport": "/images/services/service-airport.webp",
  "dha-islamabad": ISLAMABAD_HERO,
  "blue-area": ISLAMABAD_HERO,
  "f-6-islamabad": ISLAMABAD_HERO,
  "f-7-islamabad": ISLAMABAD_HERO,
  "f-8-islamabad": ISLAMABAD_HERO,
  "g-11-islamabad": ISLAMABAD_HERO,
  "g-13-islamabad": ISLAMABAD_HERO,
  "pwd-islamabad": ISLAMABAD_HERO,
  "b-17-islamabad": ISLAMABAD_HERO,
  "bahria-town": ISLAMABAD_HERO,
  "gulberg-greens": ISLAMABAD_HERO,
  taxila: ISLAMABAD_HERO,
  rawalpindi: "/images/cities/rawalpindi.webp",
  "saddar-rawalpindi": "/images/cities/rawalpindi.webp",
  lahore: "/images/cities/lahore.webp",
  karachi: "/images/cities/karachi.webp",
  hunza: "/images/tours/hunza.webp",
  skardu: "/images/tours/skardu.webp",
  murree: "/images/services/service-outstation.webp",
  naran: "/images/tours/naran.webp",
  kaghan: "/images/tours/naran.webp",
  swat: "/images/tours/swat.webp",
  "neelum-valley": "/images/tours/naran.webp",
  "azad-kashmir": "/images/tours/swat.webp",
  faisalabad: "/images/cities/faisalabad.webp",
  multan: "/images/cities/multan.webp",
  peshawar: "/images/cities/peshawar.webp",
  abbottabad: "/images/cities/abbottabad.webp",
  haripur: "/images/cities/abbottabad.webp",
};

function getCityHeroImage(city: CityPage) {
  if (CITY_HERO_IMAGES[city.slug]) return CITY_HERO_IMAGES[city.slug];
  if (city.type === "tourist") {
    return "/images/tours/hunza.webp";
  }
  return ISLAMABAD_HERO;
}

const CATEGORIES = ["Luxury SUV", "Premium Sedan", "Economy", "Wedding Fleet", "Group Travel"];

type CityDetailContentProps = {
  city: CityPage;
};

function cityBlurb(city: CityPage) {
  if (city.type === "tourist") {
    return `Affordable, reliable and premium car rental for ${city.name} trips departing from Islamabad & Rawalpindi — ideal for tourism, family getaways, and scenic mountain travel.`;
  }
  if (city.type === "local") {
    return `Fast chauffeur-driven car rental in ${city.name} (Islamabad & Rawalpindi) — dispatched from our British Homes office for daily travel, business meetings, weddings, and ISB Airport transfers.`;
  }
  if (city.slug === "islamabad" || city.slug === "rawalpindi") {
    return `Trusted chauffeur-driven car rental across ${city.name} and every nearby twin-city sector — economy to luxury fleet from PKR 4,000/day with 24/7 dispatch.`;
  }
  return `Chauffeur-driven intercity car rental for ${city.name} departing from our Islamabad & Rawalpindi hub — for business, tourism, and family travel.`;
}

function airportCopy(city: CityPage) {
  if (city.slug === "islamabad-airport") {
    return "Meet-and-greet transfers right from Islamabad International Airport to your hotel, home, or meeting point.";
  }
  if (city.type === "tourist") {
    return `Comfortable pickups arranged for your ${city.name} journey — from major airports and city hubs to your mountain destination.`;
  }
  if (city.type === "local") {
    return `Seamless transfers covering ${city.name} and nearby Islamabad / Rawalpindi routes, including airport links on request.`;
  }
  return `Seamless transfers from the nearest airport and major hubs directly to your destination in ${city.name}.`;
}

export function CityDetailContent({ city }: CityDetailContentProps) {
  const [pickupDate, setPickupDate] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const heroImage = getCityHeroImage(city);
  const seoContent = getCitySeoContent(city);

  const popularCars = useMemo(
    () =>
      [...carModels]
        .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
        .slice(0, 4),
    [],
  );

  const priceTableCars = useMemo(() => {
    if (!seoContent?.priceSlugs?.length) return [];
    return seoContent.priceSlugs
      .map((slug) => carModels.find((car) => car.slug === slug))
      .filter((car): car is NonNullable<typeof car> => Boolean(car));
  }, [seoContent]);

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = [
      `Hello ${brand.name},`,
      "",
      `I want to rent a car in ${city.name}.`,
      `Pickup Location: ${city.name}, Pakistan`,
      `Pickup Date: ${pickupDate || "Flexible"}`,
      `Vehicle Category: ${category}`,
      "",
      "Please confirm availability. Thank you!",
    ].join("\n");

    window.open(
      `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <>
      <section className="relative flex min-h-[420px] items-center overflow-hidden px-4 pb-12 pt-24 sm:min-h-[480px] sm:px-6 sm:pb-16 sm:pt-28 lg:min-h-[520px] lg:px-16 lg:pb-20 lg:pt-32">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImage}
            alt={`Rent a car in ${city.name} with driver — Al Fareed Rental Car`}
            fill
            priority
            fetchPriority="high"
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-black/45" />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center text-center">
          {/* Breadcrumb navigation */}
          <div className="mb-4 self-start">
            <Breadcrumb
              variant="light"
              items={[
                { label: "Cities", href: "/city-services" },
                { label: `Rent a Car in ${city.name}`, href: `/rent-a-car/${city.slug}` },
              ]}
            />
          </div>

          <h1 className="hero-shadow animate-fade-up font-heading text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-tight">
            Rent A Car In <span className="text-accent">{city.name}</span>
          </h1>
          <p className="animate-fade-up-delay mt-3 max-w-2xl text-sm text-white/85 sm:mt-4 sm:text-base lg:text-lg">
            {cityBlurb(city)}
          </p>

          <form
            onSubmit={handleSearch}
            className="animate-fade-up-delay-2 mt-6 w-full max-w-5xl rounded-xl border border-white/20 bg-[#1a1a1a]/90 p-3 shadow-[0_10px_30px_-10px_rgba(14,28,46,0.35)] sm:mt-8 sm:p-4 md:grid md:grid-cols-4 md:items-end md:gap-4"
          >
            <label className="mb-4 flex flex-col gap-2 text-left md:mb-0">
              <span className="px-2 text-xs font-semibold uppercase tracking-wider text-white/80">
                Pickup Location
              </span>
              <span className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-primary/45">
                  location_on
                </span>
                <input
                  readOnly
                  value={`${city.name}, Pakistan`}
                  className="w-full rounded-lg border-none bg-white py-3 pl-10 pr-4 text-sm text-primary outline-none focus:ring-2 focus:ring-accent"
                />
              </span>
            </label>

            <label className="mb-4 flex flex-col gap-2 text-left md:mb-0">
              <span className="px-2 text-xs font-semibold uppercase tracking-wider text-white/80">
                Pickup Date
              </span>
              <span className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-primary/45">
                  calendar_month
                </span>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  className="w-full min-w-0 max-w-full cursor-pointer rounded-lg border-none bg-white py-3 pl-10 pr-4 text-sm text-primary outline-none focus:ring-2 focus:ring-accent"
                />
              </span>
            </label>

            <label className="mb-4 flex flex-col gap-2 text-left md:mb-0">
              <span className="px-2 text-xs font-semibold uppercase tracking-wider text-white/80">
                Vehicle Category
              </span>
              <span className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-primary/45">
                  directions_car
                </span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none rounded-lg border-none bg-white py-3 pl-10 pr-10 text-sm text-primary outline-none focus:ring-2 focus:ring-accent"
                >
                  {CATEGORIES.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                <span className="material-symbols-outlined pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[18px] text-primary/45">
                  expand_more
                </span>
              </span>
            </label>

            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-primary transition hover:brightness-95"
            >
              <span className="material-symbols-outlined text-[20px]">search</span>
              Search Cars
            </button>
          </form>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-24 lg:py-[100px]">
        <Container>
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-16">
              <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                Why Choose Al Fareed in {city.name}?
              </h2>
              <p className="mt-4 text-sm text-primary/65 sm:text-base">
                Experience unmatched professionalism, pristine vehicles, and seamless service tailored for
                travel in {city.name}.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Reveal className="md:col-span-2">
              <div className="flex h-full flex-col justify-between rounded-xl bg-[#f3f4f5] p-6 shadow-[0_10px_30px_-10px_rgba(14,28,46,0.08)] sm:p-8">
                <div>
                  <span className="mb-4 inline-flex rounded-full bg-primary p-3 text-white">
                    <span className="material-symbols-outlined text-3xl">diamond</span>
                  </span>
                  <h3 className="font-heading text-xl font-semibold sm:text-2xl">Luxury Fleet</h3>
                  <p className="mt-3 mb-6 text-sm text-primary/65 sm:text-base">
                    From executive sedans to premium SUVs, our immaculately maintained fleet ensures you
                    travel across {city.name} in supreme comfort and style.
                  </p>
                </div>
                <div className="relative h-40 overflow-hidden rounded-lg sm:h-48">
                  <Image src={FLEET_IMAGE} alt="Luxury fleet" fill className="object-cover" sizes="(max-width:768px) 100vw, 66vw" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="flex h-full flex-col rounded-xl bg-[#f3f4f5] p-6 shadow-[0_10px_30px_-10px_rgba(14,28,46,0.08)] sm:p-8">
                <span className="mb-4 inline-flex w-fit rounded-full bg-[#e1e3e4] p-3 text-primary">
                  <span className="material-symbols-outlined text-3xl">support_agent</span>
                </span>
                <h3 className="font-heading text-xl font-semibold sm:text-2xl">24/7 Support</h3>
                <p className="mt-3 flex-1 text-sm text-primary/65 sm:text-base">
                  Round-the-clock assistance ensuring your journey in {city.name} is uninterrupted.
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="flex h-full flex-col rounded-xl bg-[#f3f4f5] p-6 shadow-[0_10px_30px_-10px_rgba(14,28,46,0.08)] sm:p-8">
                <span className="mb-4 inline-flex w-fit rounded-full bg-[#e1e3e4] p-3 text-primary">
                  <span className="material-symbols-outlined text-3xl">payments</span>
                </span>
                <h3 className="font-heading text-xl font-semibold sm:text-2xl">Affordable Prices</h3>
                <p className="mt-3 flex-1 text-sm text-primary/65 sm:text-base">
                  Transparent pricing with no hidden fees, offering premium service at competitive rates.
                </p>
              </div>
            </Reveal>

            <Reveal delay={140} className="md:col-span-2">
              <div className="flex h-full flex-col items-stretch justify-between gap-6 rounded-xl bg-[#f3f4f5] p-6 shadow-[0_10px_30px_-10px_rgba(14,28,46,0.08)] sm:p-8 md:flex-row md:items-center">
                <div className="flex-1">
                  <span className="mb-4 inline-flex rounded-full bg-[#e1e3e4] p-3 text-primary">
                    <span className="material-symbols-outlined text-3xl">flight_land</span>
                  </span>
                  <h3 className="font-heading text-xl font-semibold sm:text-2xl">Airport Pickup</h3>
                  <p className="mt-3 text-sm text-primary/65 sm:text-base">{airportCopy(city)}</p>
                </div>
                <div className="relative h-40 w-full flex-1 overflow-hidden rounded-lg">
                  <Image
                    src={AIRPORT_IMAGE}
                    alt="Airport pickup"
                    fill
                    className="object-cover"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-24 lg:py-[100px]">
        <Container>
          <Reveal>
            <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
              <div>
                <h2 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl lg:text-4xl">
                  Popular Cars in {city.name}
                </h2>
                <p className="mt-2 text-sm text-primary/65 sm:text-base">
                  Select from our most requested vehicles for {city.name} travel.
                </p>
              </div>
              <Link
                href="/cars"
                className="hidden items-center gap-1 text-sm font-semibold text-primary transition hover:text-secondary md:inline-flex"
              >
                View All Cars <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {popularCars.map((car, index) => (
              <Reveal key={car.slug} delay={index * 80}>
                <CarCard car={car} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={200}>
            <Link
              href="/cars"
              className="mt-8 block rounded-full bg-secondary py-3 text-center text-sm font-semibold !text-white md:hidden"
            >
              View All Cars
            </Link>
          </Reveal>
        </Container>
      </section>

      {seoContent ? (
        <>
          <section className="bg-white py-14 sm:py-20">
            <Container>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-7 space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                    Local Rental Guide
                  </p>
                  <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
                    {seoContent.heading}
                  </h2>
                  {seoContent.intro.map((para) => (
                    <p key={para.slice(0, 24)} className="text-sm leading-relaxed text-primary/80 sm:text-base">
                      {para}
                    </p>
                  ))}

                  <div className="pt-3">
                    <h3 className="font-heading text-lg font-semibold text-primary">
                      {seoContent.highlightsTitle}
                    </h3>
                    <div className="mt-4 grid gap-4 sm:grid-cols-3">
                      {seoContent.highlights.map((item) => (
                        <div key={item.title} className="rounded-xl border border-primary/10 bg-[#f8fafc] p-4">
                          <h4 className="font-heading text-sm font-bold text-primary">{item.title}</h4>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.text}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {seoContent.localAreas?.length ? (
                    <div className="pt-4">
                      <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-muted">
                        Connected Areas &amp; Guides
                      </h3>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {seoContent.localAreas.map((area) =>
                          area.href ? (
                            <Link
                              key={area.label}
                              href={area.href}
                              className="rounded-full border border-primary/10 bg-[#f8fafc] px-3.5 py-1.5 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
                            >
                              {area.label}
                            </Link>
                          ) : (
                            <span
                              key={area.label}
                              className="rounded-full bg-[#f3f4f6] px-3.5 py-1.5 text-xs font-medium text-primary/80"
                            >
                              {area.label}
                            </span>
                          ),
                        )}
                      </div>
                    </div>
                  ) : null}
                </div>

                {seoContent.showOfficeNap ? (
                  <aside className="lg:col-span-5">
                    <div className="rounded-2xl border-2 border-secondary bg-[#0b1628] p-6 text-white shadow-lg sm:p-7">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                        Head Office &amp; Dispatch
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-bold">{brand.name}</h3>
                      <p className="mt-1 text-xs text-white/70">{brand.location.label}</p>
                      <address className="mt-4 not-italic space-y-2 text-sm text-white/85">
                        <p>{brand.location.address}, Pakistan</p>
                        <p>
                          Phone / WhatsApp:{" "}
                          <a href={`tel:${brand.phoneE164}`} className="font-semibold text-accent hover:underline">
                            {brand.phone}
                          </a>
                        </p>
                        <p>
                          Email:{" "}
                          <a href={`mailto:${brand.email}`} className="hover:underline">
                            {brand.email}
                          </a>
                        </p>
                      </address>
                      <div className="mt-6 flex flex-col gap-2.5">
                        <a
                          href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                            `Hello ${brand.name}, I want to book a car in ${city.name}.`,
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl bg-accent px-5 py-3 text-center text-sm font-bold text-primary transition hover:brightness-95"
                        >
                          Check Availability on WhatsApp
                        </a>
                        <a
                          href={brand.location.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-xl border border-white/25 px-5 py-2.5 text-center text-xs font-semibold text-white transition hover:bg-white/10"
                        >
                          Open Google Maps Pin
                        </a>
                      </div>
                    </div>
                  </aside>
                ) : null}
              </div>
            </Container>
          </section>

          {seoContent.showPriceTable && priceTableCars.length > 0 ? (
            <section className="bg-[#f5f7fa] py-14 sm:py-20">
              <Container>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                      Verified Catalog Rates
                    </p>
                    <h2 className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl">
                      {city.name} Car Rental Daily Rates (PKR)
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-muted">
                      Base daily rental rate with professional driver. Fuel, motorway tolls/M-Tag,
                      parking, and outstation overnight terms are confirmed upfront before dispatch.
                    </p>
                  </div>
                  <Link
                    href="/cars#price-estimator"
                    className="text-sm font-semibold text-secondary hover:underline"
                  >
                    Open Price Estimator →
                  </Link>
                </div>

                <div className="mt-6 overflow-x-auto rounded-2xl border border-primary/10 bg-white shadow-sm">
                  <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                    <thead className="bg-[#0b1628] text-white">
                      <tr>
                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Vehicle</th>
                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Seats</th>
                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Transmission / Fuel</th>
                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Daily Rate</th>
                        <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-primary/8">
                      {priceTableCars.map((car) => (
                        <tr key={car.slug} className="hover:bg-[#f8fafc]">
                          <td className="px-4 py-3 font-semibold text-primary">
                            <Link href={`/cars/${car.slug}`} className="hover:text-secondary hover:underline">
                              {car.name}
                            </Link>
                          </td>
                          <td className="px-4 py-3 text-muted">{car.seats} seats</td>
                          <td className="px-4 py-3 text-muted">
                            {car.transmission} · {car.fuel}
                          </td>
                          <td className="px-4 py-3 font-bold text-primary">
                            {formatPrice(car.priceDay)}/day
                          </td>
                          <td className="px-4 py-3">
                            <a
                              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                                `Hello ${brand.name}, I want to rent the ${car.name} (${formatPrice(car.priceDay)}/day) in ${city.name}.`,
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-bold text-secondary hover:underline"
                            >
                              Book →
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Container>
            </section>
          ) : null}

          {seoContent.faqs.length > 0 ? (
            <section className="bg-white py-14 sm:py-20">
              <Container className="max-w-4xl">
                <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
                  Frequently Asked Questions — {city.name}
                </h2>
                <div className="mt-6 space-y-3">
                  {seoContent.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="rounded-xl border border-primary/10 bg-[#f8fafc] p-5 open:border-secondary/40 open:bg-white"
                    >
                      <summary className="cursor-pointer list-none font-heading text-sm font-semibold text-primary sm:text-base">
                        {faq.question}
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </Container>
            </section>
          ) : null}
        </>
      ) : null}

      {/* Airport Transfers, Key Services & Related Links for Every Location */}
      <section
        aria-label={`Airport transfers and services for ${city.name}`}
        className="border-t border-primary/10 bg-[#f8f9fb] py-12 sm:py-14"
      >
        <Container>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-heading text-xl font-bold text-primary sm:text-2xl">
                Airport Transfers &amp; Rental Services for {city.name}
              </h2>
              <p className="mt-1 text-sm text-muted">
                Connect your {city.name} itinerary directly with airport pickups, corporate plans, or northern tours.
              </p>
            </div>
            <Link
              href="/city-services/"
              className="text-sm font-semibold text-secondary underline-offset-4 hover:underline"
            >
              All 31 locations →
            </Link>
          </div>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            <li>
              <Link
                href="/services/airport-pick-drop/"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
              >
                Airport Pick &amp; Drop Service
              </Link>
            </li>
            {city.slug !== "islamabad-airport" ? (
              <li>
                <Link
                  href="/rent-a-car/islamabad-airport/"
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
                >
                  Islamabad Airport (ISB) Pickup
                </Link>
              </li>
            ) : null}
            <li>
              <Link
                href="/services/hotel-transfer/"
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
              >
                Hotel Transfer Service
              </Link>
            </li>
            <li>
              <Link
                href={city.type === "tourist" ? "/services/weekly-car-rental/" : "/services/daily-car-rental/"}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
              >
                {city.type === "tourist" ? "Weekly Tour Packages" : "Daily Car Rental"}
              </Link>
            </li>
            <li>
              <Link
                href={city.type === "tourist" ? "/categories/tourism/" : "/services/corporate-car-rental/"}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
              >
                {city.type === "tourist" ? "Tourism SUV & Van Fleet" : "Corporate Car Rental"}
              </Link>
            </li>
            <li>
              <Link
                href={city.type === "tourist" ? "/blog/northern-areas-suv-guide/" : "/blog/airport-transfer-checklist/"}
                className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
              >
                {city.type === "tourist" ? "Northern Areas SUV Guide" : "Airport Transfer Checklist"}
              </Link>
            </li>
          </ul>
        </Container>
      </section>
    </>
  );
}
