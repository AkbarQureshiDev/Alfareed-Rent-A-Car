"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { carCategories, carModels } from "@/data";
import { brand, formatPrice } from "@/lib/brand";
import type { CarModel } from "@/types";

type VehicleComparatorProps = {
  /** Optional controlled slugs from parent fleet filter cards */
  selectedSlugs?: string[];
  onChangeSlugs?: (slugs: string[]) => void;
  id?: string;
};

const DEFAULT_SLUGS = ["toyota-corolla", "toyota-fortuner", "toyota-prado"];

function categoryLabel(slug: string) {
  return carCategories.find((cat) => cat.slug === slug)?.name.replace(/ Fleet$/i, "") ?? slug;
}

export function VehicleComparator({
  selectedSlugs,
  onChangeSlugs,
  id = "compare-vehicles",
}: VehicleComparatorProps) {
  const [internalSlugs, setInternalSlugs] = useState<string[]>(DEFAULT_SLUGS);
  const slugs = selectedSlugs ?? internalSlugs;

  const setSlugs = (next: string[]) => {
    const cleaned = next.slice(0, 4);
    if (onChangeSlugs) {
      onChangeSlugs(cleaned);
    } else {
      setInternalSlugs(cleaned);
    }
  };

  const comparedCars = useMemo(
    () =>
      slugs
        .map((slug) => carModels.find((car) => car.slug === slug))
        .filter((car): car is CarModel => Boolean(car)),
    [slugs],
  );

  function updateSlot(index: number, newSlug: string) {
    const next = [...slugs];
    next[index] = newSlug;
    // Prevent duplicate entries while preserving user intent
    setSlugs(Array.from(new Set(next)));
  }

  function addSlot() {
    if (slugs.length >= 4) return;
    const candidate = carModels.find((car) => !slugs.includes(car.slug));
    if (candidate) setSlugs([...slugs, candidate.slug]);
  }

  function removeSlot(index: number) {
    if (slugs.length <= 2) return;
    setSlugs(slugs.filter((_, i) => i !== index));
  }

  const compareWhatsAppUrl = useMemo(() => {
    const names = comparedCars.map((car) => `${car.name} (${formatPrice(car.priceDay)}/day)`).join(", ");
    const message = [
      `Hello ${brand.name},`,
      "",
      `I am comparing these vehicles: ${names}.`,
      "Please share availability and final PKR quote for my trip.",
    ].join("\n");
    return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;
  }, [comparedCars]);

  return (
    <section
      id={id}
      aria-labelledby="vehicle-comparator-heading"
      className="scroll-mt-24 bg-[#f5f7fa] py-14 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
              Side-by-Side Comparison
            </p>
            <h2
              id="vehicle-comparator-heading"
              className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl"
            >
              Compare Rental Vehicles
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-muted sm:text-base">
              Pick two to four cars from our verified fleet to compare seating, transmission, fuel type,
              driver availability, and catalog daily PKR rates.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {slugs.length < 4 ? (
              <button
                type="button"
                onClick={addSlot}
                className="inline-flex items-center gap-1.5 rounded-full border border-secondary bg-white px-4 py-2 text-xs font-semibold text-secondary transition hover:bg-secondary hover:!text-white sm:text-sm"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  add
                </span>
                Add Vehicle
              </button>
            ) : null}
            <a
              href={compareWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-bold text-primary transition hover:brightness-95 sm:text-sm"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                chat
              </span>
              Ask on WhatsApp
            </a>
          </div>
        </div>

        {/* Selectors */}
        <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {slugs.map((slug, index) => (
            <div
              key={`${slug}-${index}`}
              className="rounded-xl border border-primary/10 bg-white p-3 shadow-sm"
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <label
                  htmlFor={`compare-slot-${index}`}
                  className="text-[11px] font-semibold uppercase tracking-wider text-muted"
                >
                  Vehicle {index + 1}
                </label>
                {slugs.length > 2 ? (
                  <button
                    type="button"
                    onClick={() => removeSlot(index)}
                    aria-label={`Remove vehicle ${index + 1} from comparison`}
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted transition hover:bg-red-50 hover:text-red-600"
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      close
                    </span>
                  </button>
                ) : null}
              </div>
              <select
                id={`compare-slot-${index}`}
                value={slug}
                onChange={(e) => updateSlot(index, e.target.value)}
                className="w-full rounded-lg border border-primary/10 bg-[#f8fafc] px-3 py-2 text-sm font-medium text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
              >
                {carModels.map((car) => (
                  <option key={car.slug} value={car.slug}>
                    {car.name} — {formatPrice(car.priceDay)}/day
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        {/* Accessible comparison table (all initial HTML visible to crawlers) */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-primary/10 bg-white shadow-sm">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="sr-only">
              Comparison of selected Al Fareed Rental Car vehicles by specs and verified PKR rates
            </caption>
            <thead>
              <tr className="border-b border-primary/10 bg-[#0b1628] text-white">
                <th scope="col" className="w-[180px] px-4 py-4 text-xs font-semibold uppercase tracking-wider text-white/75">
                  Specification
                </th>
                {comparedCars.map((car) => (
                  <th key={car.slug} scope="col" className="px-4 py-4 align-top">
                    <Link href={`/cars/${car.slug}`} className="group block">
                      <div className="relative mb-3 aspect-[16/10] w-full overflow-hidden rounded-lg bg-white/10">
                        {car.image ? (
                          <Image
                            src={car.image}
                            alt={`${car.name} for rent in Islamabad — Al Fareed Rental Car`}
                            fill
                            unoptimized
                            className="object-contain p-2 transition duration-300 group-hover:scale-105"
                            sizes="(max-width:768px) 45vw, 240px"
                          />
                        ) : null}
                      </div>
                      <span className="block font-heading text-base font-bold text-white group-hover:text-accent">
                        {car.name}
                      </span>
                      <span className="mt-0.5 block text-xs font-normal text-white/70">
                        {car.brand}
                      </span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-primary/8">
              <tr>
                <th scope="row" className="bg-[#f8fafc] px-4 py-3.5 font-semibold text-primary">
                  Verified Daily Rate
                </th>
                {comparedCars.map((car) => (
                  <td key={car.slug} className="px-4 py-3.5">
                    <span className="font-heading text-base font-bold text-primary">
                      {formatPrice(car.priceDay)}
                    </span>
                    <span className="text-xs text-muted"> / day</span>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="bg-[#f8fafc] px-4 py-3.5 font-semibold text-primary">
                  22-Day Monthly Ref.
                </th>
                {comparedCars.map((car) => (
                  <td key={car.slug} className="px-4 py-3.5 text-muted">
                    {formatPrice(car.priceMonth)}*
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="bg-[#f8fafc] px-4 py-3.5 font-semibold text-primary">
                  Category
                </th>
                {comparedCars.map((car) => (
                  <td key={car.slug} className="px-4 py-3.5">
                    <Link
                      href={`/categories/${car.category}`}
                      className="font-medium text-secondary hover:underline"
                    >
                      {categoryLabel(car.category)}
                    </Link>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="bg-[#f8fafc] px-4 py-3.5 font-semibold text-primary">
                  Seating Capacity
                </th>
                {comparedCars.map((car) => (
                  <td key={car.slug} className="px-4 py-3.5 font-medium text-primary">
                    {car.seats} Seats
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="bg-[#f8fafc] px-4 py-3.5 font-semibold text-primary">
                  Transmission
                </th>
                {comparedCars.map((car) => (
                  <td key={car.slug} className="px-4 py-3.5 text-primary/85">
                    {car.transmission}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="bg-[#f8fafc] px-4 py-3.5 font-semibold text-primary">
                  Fuel Type
                </th>
                {comparedCars.map((car) => (
                  <td key={car.slug} className="px-4 py-3.5 text-primary/85">
                    {car.fuel}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="bg-[#f8fafc] px-4 py-3.5 font-semibold text-primary">
                  Driver Availability
                </th>
                {comparedCars.map((car) => (
                  <td key={car.slug} className="px-4 py-3.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                        verified
                      </span>
                      With Chauffeur
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="bg-[#f8fafc] px-4 py-3.5 font-semibold text-primary">
                  Listed Colors
                </th>
                {comparedCars.map((car) => (
                  <td key={car.slug} className="px-4 py-3.5 text-muted">
                    {car.colors?.join(", ") ?? "Confirm on request"}
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row" className="bg-[#f8fafc] px-4 py-4 font-semibold text-primary">
                  Book Now
                </th>
                {comparedCars.map((car) => (
                  <td key={car.slug} className="px-4 py-4">
                    <div className="flex flex-col gap-2">
                      <a
                        href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                          `Hello ${brand.name}, I want to book the ${car.name} (${formatPrice(car.priceDay)}/day). Please confirm availability.`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-lg bg-accent px-3 py-2 text-xs font-bold text-primary transition hover:brightness-95"
                      >
                        Book on WhatsApp
                      </a>
                      <Link
                        href={`/cars/${car.slug}`}
                        className="inline-flex items-center justify-center rounded-lg border border-primary/15 px-3 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
                      >
                        View Details
                      </Link>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted">
          *Rates shown reflect base vehicle rental per day from our fleet catalog. The 22-day monthly
          reference equals 22 × daily rate; confirm final 30-day contract terms, fuel, motorway tolls,
          and outstation overnight driver charges on WhatsApp before booking.
        </p>
      </div>
    </section>
  );
}
