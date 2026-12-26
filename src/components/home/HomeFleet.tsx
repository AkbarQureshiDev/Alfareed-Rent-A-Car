"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HiArrowLeft, HiArrowRight, HiArrowUpRight } from "react-icons/hi2";
import { LuCarFront, LuGauge, LuMessageCircle, LuShieldCheck, LuUsers } from "react-icons/lu";
import { carModels, fleetSections } from "@/data";
import { brand, formatPrice } from "@/lib/brand";
import { cn } from "@/lib/utils";
import type { CarModel } from "@/types";

const FILTERS = [
  { id: "all", label: "All Vehicles" },
  ...fleetSections.map((section) => ({
    id: section.slug,
    label: section.name.replace(/ Fleet$/i, ""),
  })),
] as const;

const MOBILE_VISIBLE = 3;
const MAX_VISIBLE = 6;
const ROTATE_MS = 6000;

function carsForFilter(filterId: string): CarModel[] {
  if (filterId === "all") {
    const seen = new Set<string>();
    const list: CarModel[] = [];
    for (const section of fleetSections) {
      for (const slug of section.carSlugs) {
        if (seen.has(slug)) continue;
        const car = carModels.find((item) => item.slug === slug);
        if (!car) continue;
        seen.add(slug);
        list.push(car);
      }
    }
    return list;
  }

  const section = fleetSections.find((item) => item.slug === filterId);
  if (!section) return carModels.filter((car) => car.category === filterId);

  const ordered = section.carSlugs
    .map((slug) => carModels.find((car) => car.slug === slug))
    .filter((car): car is CarModel => Boolean(car));

  if (ordered.length > 0) return ordered;
  return carModels.filter((car) => car.category === filterId);
}

const FLEET_LABELS: Record<string, string> = {
  economy: "Popular",
  standard: "Executive",
  premium: "Premium",
  "suv-hybrid": "SUV",
  luxury: "Luxury",
  "executive-suv": "Executive",
  "group-travel": "Group",
  corporate: "Corporate",
  "wedding-event": "Wedding",
  tourism: "Tourism",
};

function FleetCard({ car, className }: { car: CarModel; className?: string }) {
  const href = `/cars/${car.slug}`;
  const badge = FLEET_LABELS[car.category] ?? "Fleet";
  const waHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    `Hello ${brand.name}, I want to book the ${car.name}.`,
  )}`;

  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl bg-[#F7F7F6]/95 text-left shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.05] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_36px_rgba(15,23,42,0.09)]",
        className,
      )}
    >
      {/* Full uncropped image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F1F2F4] p-3">
        {car.image ? (
          <Image
            src={car.image}
            alt={`${car.name} rental`}
            fill
            unoptimized
            className="object-contain object-center p-2 transition-transform duration-500 ease-out group-hover:scale-[1.05]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-black/30">
            <LuCarFront className="h-12 w-12" />
          </div>
        )}
        <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary shadow-sm">
          {badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.015em] text-[#141517]">
            {car.name}
          </h3>

          {/* Interactive react-icons spec pills */}
          <ul className="mt-3.5 flex flex-wrap items-center gap-2">
            <li className="group/pill inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-white px-2.5 py-1 text-[12px] font-medium text-[#1F2937] transition-all duration-200 hover:border-black/25 hover:bg-[#141517] hover:text-white">
              <LuUsers
                className="h-3.5 w-3.5 text-black transition-transform duration-200 group-hover/pill:scale-110 group-hover/pill:text-white"
                aria-hidden="true"
              />
              {car.seats} Seats
            </li>

            <li className="group/pill inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-white px-2.5 py-1 text-[12px] font-medium text-[#1F2937] transition-all duration-200 hover:border-black/25 hover:bg-[#141517] hover:text-white">
              <LuGauge
                className="h-3.5 w-3.5 text-black transition-transform duration-200 group-hover/pill:rotate-12 group-hover/pill:text-white"
                aria-hidden="true"
              />
              {car.transmission}
            </li>

            <li className="group/pill inline-flex items-center gap-1.5 rounded-full border border-black/[0.07] bg-white px-2.5 py-1 text-[12px] font-medium text-[#1F2937] transition-all duration-200 hover:border-black/25 hover:bg-[#141517] hover:text-white">
              <LuShieldCheck
                className="h-3.5 w-3.5 text-black transition-transform duration-200 group-hover/pill:scale-110 group-hover/pill:text-white"
                aria-hidden="true"
              />
              With Driver
            </li>
          </ul>
        </div>

        <div className="mt-5 border-t border-black/[0.06] pt-4">
          <div className="flex items-baseline justify-between">
            <p className="text-[16px] font-bold tracking-tight text-[#141517]">
              {formatPrice(car.priceDay)}{" "}
              <span className="text-xs font-medium text-[#6B7280]">/ day</span>
            </p>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2.5">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex items-center justify-center gap-1.5 rounded-xl bg-accent px-3 py-2.5 text-xs font-bold text-primary transition-all duration-200 hover:brightness-105 active:scale-[0.98]"
            >
              <LuMessageCircle
                className="h-4 w-4 text-black transition-transform duration-200 group-hover/btn:-rotate-6 group-hover/btn:scale-110"
                aria-hidden="true"
              />
              WhatsApp
            </a>

            <Link
              href={href}
              className="group/btn inline-flex items-center justify-center gap-1 rounded-xl bg-[#141517] px-3 py-2.5 text-xs font-semibold !text-white transition-all duration-200 hover:bg-black active:scale-[0.98]"
            >
              View Details
              <HiArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function HomeFleet() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = FILTERS[activeIndex]?.id ?? "all";
  const allCars = useMemo(() => carsForFilter(active), [active]);
  const visibleCars = allCars.slice(0, MAX_VISIBLE);
  const hasMoreMobile = allCars.length > MOBILE_VISIBLE;
  const hasMoreDesktop = allCars.length > MAX_VISIBLE;

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FILTERS.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  function shift(delta: number) {
    setPaused(true);
    setActiveIndex((prev) => (prev + delta + FILTERS.length) % FILTERS.length);
  }

  return (
    <section
      className={`font-[family-name:var(--font-poppins)] bg-white py-16 sm:py-20 lg:py-24`}
    >
      <div className="relative mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Header + Arrow Controls */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C6066]">
              Our Fleet
            </p>
            <h2 className="mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-[#141517] sm:text-4xl lg:text-[42px]">
              Comfortable
              <br />
              vehicles available.
            </h2>
            <p className="mt-4 max-w-[460px] text-[14px] leading-[1.6] text-[#61656B] sm:text-[15px]">
              From city trips to long getaways, our chauffeur-driven fleet is maintained to the
              highest standards and ready for your next journey.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous category"
              onClick={() => shift(-1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-neutral-100 text-black transition-all duration-200 hover:scale-105 hover:border-black hover:bg-black hover:text-white active:scale-95"
            >
              <HiArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next category"
              onClick={() => shift(1)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/15 bg-neutral-100 text-black transition-all duration-200 hover:scale-105 hover:border-black hover:bg-black hover:text-white active:scale-95"
            >
              <HiArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filter Bar */}
        <div
          className="-mx-4 mt-8 overflow-x-auto overscroll-x-contain px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] touch-pan-x sm:mx-0 sm:mt-10 sm:px-0 [&::-webkit-scrollbar]:hidden"
          onMouseLeave={() => setPaused(false)}
        >
          <div className="flex w-max min-w-full flex-nowrap items-center justify-start gap-2 sm:gap-2.5">
            {FILTERS.map((filter, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onMouseEnter={() => {
                    setPaused(true);
                    setActiveIndex(index);
                  }}
                  onFocus={() => {
                    setPaused(true);
                    setActiveIndex(index);
                  }}
                  onClick={() => {
                    setPaused(true);
                    setActiveIndex(index);
                  }}
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:px-5 sm:py-2.5 sm:text-sm",
                    isActive
                      ? "bg-[#141517] !text-white shadow-sm"
                      : "bg-neutral-100 text-[#374151] ring-1 ring-black/[0.06] hover:bg-neutral-200",
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid: max 3 on mobile, max 6 on sm+ */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {visibleCars.map((car, index) => (
            <FleetCard
              key={`${active}-${car.slug}`}
              car={car}
              className={cn(index >= MOBILE_VISIBLE && "hidden sm:flex")}
            />
          ))}
        </div>

        {allCars.length === 0 ? (
          <p className="mt-10 text-center text-sm text-[#6B7280]">
            No cars in this category right now.
          </p>
        ) : (hasMoreMobile || hasMoreDesktop) ? (
          <div
            className={cn(
              "mt-10 flex justify-center",
              !hasMoreMobile && "hidden sm:flex",
              !hasMoreDesktop && "sm:hidden",
            )}
          >
            <Link
              href={active === "all" ? "/cars" : `/cars?category=${active}`}
              className="group inline-flex min-w-[200px] items-center justify-center gap-2 rounded-full border border-[#141517] px-8 py-3 text-sm font-semibold text-[#141517] transition-all duration-200 hover:bg-[#141517] hover:!text-white"
            >
              View All Cars
              <HiArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}