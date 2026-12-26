"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { carModels, cities } from "@/data";
import { trackEvent } from "@/lib/analytics";
import { brand, formatPrice } from "@/lib/brand";

type RentalPriceEstimatorProps = {
  id?: string;
  initialCarSlug?: string;
  className?: string;
};

const DURATION_PRESETS = [
  { label: "1 Day", days: 1 },
  { label: "3 Days", days: 3 },
  { label: "7 Days", days: 7 },
  { label: "Monthly Ref.", days: 22 },
  { label: "30 Days", days: 30 },
] as const;

const TWIN_CITY_SLUGS = new Set([
  "islamabad",
  "rawalpindi",
  "islamabad-airport",
  "bahria-town",
  "dha-islamabad",
  "blue-area",
  "saddar-rawalpindi",
  "gulberg-greens",
  "f-6-islamabad",
  "f-7-islamabad",
  "f-8-islamabad",
  "g-11-islamabad",
  "g-13-islamabad",
  "pwd-islamabad",
  "b-17-islamabad",
]);

export function RentalPriceEstimator({
  id = "price-estimator",
  initialCarSlug = "toyota-corolla",
  className = "",
}: RentalPriceEstimatorProps) {
  const [carSlug, setCarSlug] = useState(
    carModels.some((c) => c.slug === initialCarSlug) ? initialCarSlug : carModels[0].slug,
  );
  const [days, setDays] = useState(1);
  const [pickupSlug, setPickupSlug] = useState("islamabad");
  const [destinationSlug, setDestinationSlug] = useState("rawalpindi");

  const selectedCar = useMemo(
    () => carModels.find((c) => c.slug === carSlug) ?? carModels[0],
    [carSlug],
  );
  const pickupCity = useMemo(
    () => cities.find((c) => c.slug === pickupSlug) ?? cities[0],
    [pickupSlug],
  );
  const destinationCity = useMemo(
    () => cities.find((c) => c.slug === destinationSlug) ?? cities[1],
    [destinationSlug],
  );

  const isMonthlyRef = days === 22 || days >= 30;
  const isOutstation =
    destinationCity.type === "tourist" ||
    !(TWIN_CITY_SLUGS.has(pickupCity.slug) && TWIN_CITY_SLUGS.has(destinationCity.slug));
  const isAirport =
    pickupCity.slug === "islamabad-airport" || destinationCity.slug === "islamabad-airport";

  // STRICT RULE: Only use verified catalog rates from src/data/cars.ts
  // Do NOT invent fuel, toll, surcharge, or weekly discount percentages.
  const baseTotal = selectedCar.priceDay * days;
  const monthlyRefTotal = selectedCar.priceMonth; // priceDay * 22 from cars.ts

  const whatsAppUrl = useMemo(() => {
    const summaryLines = [
      `Hello ${brand.name},`,
      "",
      "I would like a confirmed quote based on this estimate:",
      `Vehicle: ${selectedCar.name} (${formatPrice(selectedCar.priceDay)}/day catalog rate)`,
      `Duration: ${days} ${days === 1 ? "day" : "days"}`,
      `Pickup: ${pickupCity.name}`,
      `Destination: ${destinationCity.name}`,
      `Estimated Base Rental Only: ${formatPrice(days >= 30 ? monthlyRefTotal : baseTotal)}`,
      "",
      "Please confirm fuel, tolls, driver terms, and live availability.",
    ];
    return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(summaryLines.join("\n"))}`;
  }, [baseTotal, days, destinationCity.name, monthlyRefTotal, pickupCity.name, selectedCar]);

  return (
    <section
      id={id}
      aria-labelledby="price-estimator-heading"
      className={`scroll-mt-24 py-14 sm:py-20 ${className}`}
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              Transparent Cost Preview
            </p>
            <h2
              id="price-estimator-heading"
              className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl"
            >
              Interactive Rental Price Estimator
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Calculate the verified base vehicle rate from our catalog before you inquire. Fuel,
              tolls, and route-specific charges are listed separately so there are zero surprises.
            </p>

            <div className="mt-6 grid gap-4 rounded-2xl border border-primary/10 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-6">
              <label className="block sm:col-span-2">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                  1. Select Vehicle
                </span>
                <select
                  value={carSlug}
                  onChange={(e) => {
                    const nextSlug = e.target.value;
                    setCarSlug(nextSlug);
                    trackEvent(
                      "calculator_interaction",
                      { action: "select_vehicle", vehicle_slug: nextSlug, rental_days: days },
                      { dedupeKey: `calc_vehicle|${nextSlug}`, cooldownMs: 1500 },
                    );
                  }}
                  className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] px-4 py-3 text-sm font-medium text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {carModels.map((car) => (
                    <option key={car.slug} value={car.slug}>
                      {car.name} — {car.seats} seats · {car.transmission} · {formatPrice(car.priceDay)}/day
                    </option>
                  ))}
                </select>
              </label>

              <div className="sm:col-span-2">
                <label
                  htmlFor="estimator-days"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  2. Rental Duration (Days)
                </label>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    id="estimator-days"
                    type="number"
                    min={1}
                    max={90}
                    value={days}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      const nextDays = Number.isFinite(val) ? Math.min(90, Math.max(1, Math.round(val))) : 1;
                      setDays(nextDays);
                      trackEvent(
                        "calculator_interaction",
                        { action: "change_duration", vehicle_slug: carSlug, rental_days: nextDays },
                        { dedupeKey: "calc_duration", cooldownMs: 1500 },
                      );
                    }}
                    className="w-24 rounded-xl border border-primary/15 bg-[#f8fafc] px-3 py-2.5 text-sm font-semibold text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                  />
                  {DURATION_PRESETS.map((preset) => {
                    const active = days === preset.days;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setDays(preset.days);
                          trackEvent(
                            "calculator_interaction",
                            { action: "select_preset", vehicle_slug: carSlug, rental_days: preset.days },
                            { dedupeKey: `calc_preset|${preset.days}`, cooldownMs: 1500 },
                          );
                        }}
                        className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                          active
                            ? "bg-secondary !text-white"
                            : "bg-[#f3f4f6] text-primary hover:bg-[#e5e7eb]"
                        }`}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                  3. Pickup Location
                </span>
                <select
                  value={pickupSlug}
                  onChange={(e) => {
                    const next = e.target.value;
                    setPickupSlug(next);
                    trackEvent(
                      "calculator_interaction",
                      { action: "select_pickup", city_slug: next, vehicle_slug: carSlug },
                      { dedupeKey: `calc_pickup|${next}`, cooldownMs: 1500 },
                    );
                  }}
                  className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] px-4 py-3 text-sm font-medium text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {cities.map((city) => (
                    <option key={city.slug} value={city.slug}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                  4. Destination
                </span>
                <select
                  value={destinationSlug}
                  onChange={(e) => {
                    const next = e.target.value;
                    setDestinationSlug(next);
                    trackEvent(
                      "calculator_interaction",
                      { action: "select_destination", city_slug: next, vehicle_slug: carSlug },
                      { dedupeKey: `calc_dest|${next}`, cooldownMs: 1500 },
                    );
                  }}
                  className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] px-4 py-3 text-sm font-medium text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {cities.map((city) => (
                    <option key={city.slug} value={city.slug}>
                      {city.name}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <aside
            aria-live="polite"
            className="rounded-2xl border-2 border-secondary bg-[#0b1628] p-6 text-white shadow-xl lg:col-span-5 sm:p-7"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              Base Vehicle Estimate
            </p>
            <h3 className="mt-1 font-heading text-xl font-bold">{selectedCar.name}</h3>
            <p className="mt-1 text-xs text-white/70">
              {selectedCar.seats} seats · {selectedCar.transmission} · {selectedCar.fuel} · Chauffeur included
            </p>

            <div className="mt-5 rounded-xl bg-white/10 p-4">
              {days === 30 ? (
                <>
                  <p className="text-xs text-white/70">
                    30-day monthly catalog reference (22 × {formatPrice(selectedCar.priceDay)})
                  </p>
                  <p className="mt-1 font-heading text-3xl font-bold text-accent">
                    {formatPrice(monthlyRefTotal)}
                  </p>
                  <p className="mt-1 text-[11px] text-white/65">
                    30 separate single days would be {formatPrice(baseTotal)}. Final monthly contract rate depends on km cap &amp; duty hours.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xs text-white/70">
                    {formatPrice(selectedCar.priceDay)}/day × {days} {days === 1 ? "day" : "days"}
                    {isMonthlyRef ? " (catalog monthly reference)" : ""}
                  </p>
                  <p className="mt-1 font-heading text-3xl font-bold text-accent">
                    {formatPrice(baseTotal)}
                  </p>
                </>
              )}
            </div>

            <div className="mt-5 space-y-2.5 text-xs text-white/85">
              <p className="font-semibold uppercase tracking-wider text-white/60">
                Not Included — Confirm Before Booking
              </p>
              <ul className="space-y-2">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined mt-0.5 text-[16px] text-accent" aria-hidden="true">
                    local_gas_station
                  </span>
                  <span>
                    Fuel is typically excluded (full-to-full / customer-paid) unless quoted inclusive.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined mt-0.5 text-[16px] text-accent" aria-hidden="true">
                    toll
                  </span>
                  <span>Motorway tolls, M-Tag charges, and parking are billed at actual cost.</span>
                </li>
                {isOutstation ? (
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined mt-0.5 text-[16px] text-accent" aria-hidden="true">
                      hotel
                    </span>
                    <span>
                      Outstation route ({pickupCity.name} → {destinationCity.name}): confirm driver
                      overnight stay/meals and intercity mileage terms upfront.
                    </span>
                  </li>
                ) : null}
                {isAirport ? (
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined mt-0.5 text-[16px] text-accent" aria-hidden="true">
                      flight_land
                    </span>
                    <span>
                      Airport transfer? Ask for a fixed one-way/return point-to-point fare instead of a full-day rate.
                    </span>
                  </li>
                ) : null}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="price_estimator"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-primary transition hover:brightness-95"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                Confirm Exact Quote on WhatsApp
              </a>
              <Link
                href={`/cars/${selectedCar.slug}`}
                className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10"
              >
                View {selectedCar.name} Details
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
