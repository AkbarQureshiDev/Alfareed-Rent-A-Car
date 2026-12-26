"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { BookCta } from "@/components/shared";
import { VehicleComparator } from "@/components/cars/VehicleComparator";
import { RentalPriceEstimator } from "@/components/tools/RentalPriceEstimator";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { brand, formatPrice } from "@/lib/brand";
import { carModels, fleetSections } from "@/data";
import type { CarModel } from "@/types";

const HERO_IMAGE =
  carModels.find((car) => car.slug === "toyota-prado")?.image ??
  carModels[0]?.image ??
  "/images/fleet/prado-white.webp";

const STAND_OUT = [
  { icon: "build", title: "Regular Servicing" },
  { icon: "cleaning_services", title: "Clean & Sanitized" },
  { icon: "gps_fixed", title: "GPS Tracking" },
  { icon: "person", title: "Chauffeur Included" },
  { icon: "verified", title: "Verified Catalog Rates" },
  { icon: "support_agent", title: "24/7 Support" },
] as const;

const SEAT_OPTIONS = [
  { id: "all", label: "Any Seats" },
  { id: "2-4", label: "2–4 Seats" },
  { id: "5", label: "5 Seats" },
  { id: "7", label: "7 Seats" },
  { id: "9-14", label: "9–14 Seats (Vans)" },
  { id: "22-28", label: "22–28 Seats (Coasters)" },
] as const;

const PRICE_OPTIONS = [
  { id: "all", label: "Any Daily Rate" },
  { id: "under-7000", label: "Under PKR 7,000" },
  { id: "7000-15000", label: "PKR 7,000 – 15,000" },
  { id: "15001-50000", label: "PKR 15,001 – 50,000" },
  { id: "over-50000", label: "Over PKR 50,000" },
] as const;

const TRANSMISSION_OPTIONS = [
  { id: "all", label: "Any Transmission" },
  { id: "Automatic", label: "Automatic" },
  { id: "Manual", label: "Manual" },
] as const;

const DRIVER_OPTIONS = [
  { id: "with-driver", label: "With Driver (Included on All)" },
] as const;

function matchesSeats(seats: number, seatFilter: string) {
  if (seatFilter === "all") return true;
  if (seatFilter === "2-4") return seats >= 2 && seats <= 4;
  if (seatFilter === "5") return seats === 5;
  if (seatFilter === "7") return seats === 7;
  if (seatFilter === "9-14") return seats >= 9 && seats <= 14;
  if (seatFilter === "22-28") return seats >= 22 && seats <= 28;
  return true;
}

function matchesPrice(priceDay: number, priceFilter: string) {
  if (priceFilter === "all") return true;
  if (priceFilter === "under-7000") return priceDay < 7000;
  if (priceFilter === "7000-15000") return priceDay >= 7000 && priceDay <= 15000;
  if (priceFilter === "15001-50000") return priceDay > 15000 && priceDay <= 50000;
  if (priceFilter === "over-50000") return priceDay > 50000;
  return true;
}

function matchesCategory(car: CarModel, categoryFilter: string) {
  if (categoryFilter === "all") return true;
  const section = fleetSections.find((s) => s.slug === categoryFilter);
  if (section) return section.carSlugs.includes(car.slug);
  return car.category === categoryFilter;
}

export function CarsPageContent() {
  const [category, setCategory] = useState("all");
  const [seats, setSeats] = useState("all");
  const [price, setPrice] = useState("all");
  const [transmission, setTransmission] = useState("all");
  const [driver, setDriver] = useState("with-driver");
  const [query, setQuery] = useState("");
  const [compareSlugs, setCompareSlugs] = useState<string[]>([
    "toyota-corolla",
    "toyota-fortuner",
    "toyota-prado",
  ]);

  const filteredCars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return carModels.filter((car) => {
      if (!matchesCategory(car, category)) return false;
      if (!matchesSeats(car.seats, seats)) return false;
      if (!matchesPrice(car.priceDay, price)) return false;
      if (transmission !== "all" && car.transmission !== transmission) return false;
      if (q && !`${car.name} ${car.brand} ${car.category} ${car.fuel}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [category, price, query, seats, transmission]);

  const hasActiveFilter =
    category !== "all" || seats !== "all" || price !== "all" || transmission !== "all" || query.trim() !== "";

  function resetFilters() {
    setCategory("all");
    setSeats("all");
    setPrice("all");
    setTransmission("all");
    setDriver("with-driver");
    setQuery("");
  }

  function toggleCompare(slug: string) {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) {
        if (prev.length <= 2) return prev;
        return prev.filter((item) => item !== slug);
      }
      if (prev.length >= 4) {
        return [...prev.slice(1), slug];
      }
      return [...prev, slug];
    });
  }

  return (
    <>
      <header className="bg-[#f5f7fa] pb-10 pt-8 sm:pb-14 sm:pt-12">
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                Our Fleet · {carModels.length} Verified Models
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold text-primary sm:text-5xl">
                Chauffeur-Driven Fleet for <span className="text-secondary">Every Journey</span>
              </h1>
              <p className="mt-4 max-w-xl text-sm text-muted sm:text-base">
                Browse all {carModels.length} economy hatchbacks, sedans, SUVs, luxury vehicles,
                Hiace vans, and Coasters—with verified daily PKR rates, instant comparison, and a
                transparent base-rate estimator.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#fleet-directory"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold !text-white transition hover:brightness-95"
                >
                  Filter Fleet
                </a>
                <a
                  href="#compare-vehicles"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-5 py-2.5 text-sm font-semibold text-primary transition hover:border-secondary hover:text-secondary"
                >
                  Compare Cars ({compareSlugs.length})
                </a>
                <a
                  href="#price-estimator"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-primary transition hover:brightness-95"
                >
                  Price Estimator
                </a>
              </div>
            </div>
            <div className="relative aspect-[5/3] overflow-hidden rounded-2xl bg-white shadow-lg">
              <Image
                src={HERO_IMAGE}
                alt="Toyota Prado SUV from Al Fareed Rental Car chauffeur fleet in Islamabad"
                fill
                priority
                unoptimized
                className="object-contain p-4"
                sizes="(max-width:1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </Container>
      </header>

      {/* Full crawlable fleet directory + accessible filters */}
      <section id="fleet-directory" className="scroll-mt-24 bg-white py-12 sm:py-16">
        <Container>
          <div className="rounded-2xl border border-primary/10 bg-[#f8fafc] p-4 shadow-sm sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-heading text-xl font-bold text-primary sm:text-2xl">
                  Filter All {carModels.length} Rental Vehicles
                </h2>
                <p className="text-xs text-muted sm:text-sm">
                  Showing <strong className="text-primary">{filteredCars.length}</strong> of {carModels.length} models · Select up to 4 cars to compare below.
                </p>
              </div>
              {hasActiveFilter ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex w-fit items-center gap-1 rounded-full border border-primary/15 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    restart_alt
                  </span>
                  Reset Filters
                </button>
              ) : null}
            </div>

            {/* Category Pills */}
            <div
              role="group"
              aria-label="Filter by vehicle category"
              className="-mx-1 mt-4 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <button
                type="button"
                onClick={() => setCategory("all")}
                aria-pressed={category === "all"}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  category === "all"
                    ? "bg-secondary !text-white"
                    : "bg-white text-primary ring-1 ring-primary/10 hover:bg-[#e5e7eb]"
                }`}
              >
                All ({carModels.length})
              </button>
              {fleetSections.map((section) => (
                <button
                  key={section.slug}
                  type="button"
                  onClick={() => setCategory(section.slug)}
                  aria-pressed={category === section.slug}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    category === section.slug
                      ? "bg-secondary !text-white"
                      : "bg-white text-primary ring-1 ring-primary/10 hover:bg-[#e5e7eb]"
                  }`}
                >
                  {section.name.replace(/ Fleet$/i, "")}
                </button>
              ))}
            </div>

            {/* Multi-facet Filter Controls */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Search Model
                </span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="e.g. Corolla, Prado, Audi"
                  className="w-full rounded-lg border border-primary/10 bg-white px-3 py-2.5 text-sm text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Seating Capacity
                </span>
                <select
                  value={seats}
                  onChange={(e) => setSeats(e.target.value)}
                  className="w-full rounded-lg border border-primary/10 bg-white px-3 py-2.5 text-sm text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {SEAT_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Daily Price (PKR)
                </span>
                <select
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-lg border border-primary/10 bg-white px-3 py-2.5 text-sm text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {PRICE_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Transmission
                </span>
                <select
                  value={transmission}
                  onChange={(e) => setTransmission(e.target.value)}
                  className="w-full rounded-lg border border-primary/10 bg-white px-3 py-2.5 text-sm text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {TRANSMISSION_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Driver Option
                </span>
                <select
                  value={driver}
                  onChange={(e) => setDriver(e.target.value)}
                  className="w-full rounded-lg border border-primary/10 bg-white px-3 py-2.5 text-sm text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {DRIVER_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {filteredCars.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-primary/20 bg-[#f8fafc] p-10 text-center">
              <p className="font-heading text-lg font-semibold text-primary">
                No vehicles match those exact filters.
              </p>
              <p className="mt-1 text-sm text-muted">
                Try clearing a filter or ask us directly on WhatsApp for fleet options.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold !text-white"
              >
                Show All {carModels.length} Vehicles
              </button>
            </div>
          ) : (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredCars.map((car) => {
                const isCompared = compareSlugs.includes(car.slug);
                return (
                  <article
                    key={car.slug}
                    className="flex flex-col overflow-hidden rounded-2xl border border-primary/10 bg-white shadow-sm transition hover:border-secondary/50 hover:shadow-md"
                  >
                    <Link
                      href={`/cars/${car.slug}`}
                      className="relative aspect-[16/10] bg-[#f3f4f6]"
                    >
                      {car.image ? (
                        <Image
                          src={car.image}
                          alt={`${car.name} rental car in Islamabad — Al Fareed Rental Car`}
                          fill
                          unoptimized
                          className="object-contain p-2"
                          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                        />
                      ) : null}
                    </Link>
                    <div className="flex flex-1 flex-col p-4">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-heading text-base font-bold text-primary">
                          <Link href={`/cars/${car.slug}`} className="hover:text-secondary">
                            {car.name}
                          </Link>
                        </h3>
                        <span className="shrink-0 rounded-full bg-secondary/10 px-2 py-0.5 text-[10px] font-semibold uppercase text-secondary">
                          {car.brand}
                        </span>
                      </div>

                      <ul className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted">
                        <li className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px] text-secondary" aria-hidden="true">
                            person
                          </span>
                          {car.seats} Seats
                        </li>
                        <li className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px] text-secondary" aria-hidden="true">
                            settings
                          </span>
                          {car.transmission}
                        </li>
                        <li className="inline-flex items-center gap-1">
                          <span className="material-symbols-outlined text-[14px] text-secondary" aria-hidden="true">
                            airline_seat_recline_extra
                          </span>
                          With Driver
                        </li>
                      </ul>

                      <p className="mt-3 text-base font-bold text-primary">
                        {formatPrice(car.priceDay)} <span className="text-xs font-medium text-muted">/ day</span>
                      </p>

                      <div className="mt-auto flex items-center justify-between gap-2 border-t border-primary/8 pt-3">
                        <button
                          type="button"
                          onClick={() => toggleCompare(car.slug)}
                          aria-pressed={isCompared}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                            isCompared
                              ? "bg-secondary !text-white"
                              : "bg-[#f3f4f6] text-primary hover:bg-[#e5e7eb]"
                          }`}
                        >
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            {isCompared ? "check_box" : "check_box_outline_blank"}
                          </span>
                          {isCompared ? "Comparing" : "Compare"}
                        </button>
                        <Link
                          href={`/cars/${car.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:underline"
                        >
                          Details
                          <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                            arrow_forward
                          </span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </Container>
      </section>

      {/* Feature #1: Smart Vehicle Comparison */}
      <VehicleComparator selectedSlugs={compareSlugs} onChangeSlugs={setCompareSlugs} />

      {/* Feature #2: Interactive Rental Price Estimator */}
      <RentalPriceEstimator className="bg-white" />

      {/* Explore by Category — crawlable links to all 10 categories */}
      <section className="bg-[#f5f7fa] py-12 sm:py-16">
        <Container>
          <Reveal>
            <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
              Explore by Vehicle Category
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {fleetSections.map((section) => {
              const sample = carModels.find((c) => section.carSlugs.includes(c.slug));
              return (
                <Link
                  key={section.slug}
                  href={`/categories/${section.slug}`}
                  className="group overflow-hidden rounded-2xl bg-[#0b1628] text-white transition hover:-translate-y-0.5"
                >
                  <div className="relative aspect-[16/10] bg-white/5">
                    {sample?.image ? (
                      <Image
                        src={sample.image}
                        alt={section.name}
                        fill
                        unoptimized
                        className="object-contain p-3"
                        sizes="(max-width:640px) 100vw, 20vw"
                      />
                    ) : null}
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-base font-bold group-hover:text-accent">
                      {section.name.replace(/ Fleet$/i, "")}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-white/70">{section.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="border-y border-primary/5 bg-white py-10">
        <Container>
          <h2 className="text-center font-heading text-xl font-bold text-primary sm:text-2xl">
            Why Our Vehicles Stand Out
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {STAND_OUT.map((item) => (
              <div key={item.title} className="text-center">
                <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {item.icon}
                  </span>
                </span>
                <p className="mt-2 text-xs font-semibold text-primary sm:text-sm">{item.title}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <BookCta
        title="Book Your Desired Car Today"
        text="City travel, tours, corporate, events, and airport transfers — all chauffeur-driven with clear PKR rates."
      />

      {/* Quick floating jump bar only when comparing custom picks inside this section */}
      {compareSlugs.length >= 2 ? (
        <div className="border-t border-primary/5 bg-[#f8fafc] py-3 text-center text-xs text-muted">
          Comparing <strong className="text-primary">{compareSlugs.length} vehicles</strong> ·{" "}
          <a href="#compare-vehicles" className="font-semibold text-secondary hover:underline">
            Jump to Comparison Table
          </a>{" "}
          · Call{" "}
          <a href={`tel:${brand.phone}`} className="font-semibold text-primary hover:underline">
            {brand.phone}
          </a>
        </div>
      ) : null}
    </>
  );
}
