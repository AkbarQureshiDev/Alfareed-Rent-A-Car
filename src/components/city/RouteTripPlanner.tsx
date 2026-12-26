"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { carModels } from "@/data";
import { brand, formatPrice } from "@/lib/brand";

type RoutePreset = {
  from: string;
  to: string;
  toSlug: string;
  driveTime: string;
  corridor: string;
  terrain: string;
  seasonNote: string;
  recommendedSlugs: string[];
  guideHref: string;
  guideLabel: string;
};

const START_LOCATIONS = [
  "Islamabad",
  "Rawalpindi",
  "Islamabad Airport",
  "Lahore",
  "Karachi",
] as const;

const VEHICLE_CLASSES = [
  { id: "economy", label: "Economy Hatchback (from PKR 4,000/day)", slugs: ["suzuki-alto", "suzuki-swift-auto", "toyota-yaris"] },
  { id: "sedan", label: "Standard Sedan (from PKR 5,000/day)", slugs: ["toyota-corolla", "toyota-corolla-grande", "honda-civic-2025"] },
  { id: "family", label: "Family 7-Seater (from PKR 8,000/day)", slugs: ["changan-karvaan", "honda-br-v", "oshan-x7"] },
  { id: "suv", label: "4x4 / Diesel SUV (from PKR 14,000/day)", slugs: ["toyota-fortuner", "toyota-prado", "toyota-revo", "toyota-land-cruiser-v8"] },
  { id: "group", label: "Group Van / Coaster (from PKR 16,000/day)", slugs: ["grand-cabin", "toyota-hiace-high-roof", "coaster-4c", "coaster-5c"] },
  { id: "luxury", label: "Luxury / VIP (from PKR 35,000/day)", slugs: ["audi-a6", "mercedes-s400", "mercedes-maybach", "lexus-lx"] },
] as const;

const ROUTE_DATA: RoutePreset[] = [
  {
    from: "Islamabad",
    to: "Murree",
    toSlug: "murree",
    driveTime: "Approx. 1.5–3 hours (traffic & weather dependent)",
    corridor: "Murree Expressway (E-75)",
    terrain: "Paved mountain climb; fog, rain & winter snow possible",
    seasonNote: "SUVs recommended in winter snow or monsoon weekends; sedans manage clear summer roads.",
    recommendedSlugs: ["toyota-fortuner", "toyota-prado", "toyota-corolla"],
    guideHref: "/blog/murree-car-rental-tips",
    guideLabel: "Murree Car Rental Tips",
  },
  {
    from: "Islamabad",
    to: "Naran",
    toSlug: "naran",
    driveTime: "Approx. 7–8 hours (seasonal road flow)",
    corridor: "Hazara Motorway (M-15) → Mansehra → Balakot → Naran",
    terrain: "Highway approach followed by winding valley roads",
    seasonNote: "Typically accessible May–September before winter snow closes higher passes.",
    recommendedSlugs: ["toyota-prado", "toyota-fortuner", "grand-cabin"],
    guideHref: "/blog/northern-areas-suv-guide",
    guideLabel: "Northern Areas SUV Guide",
  },
  {
    from: "Islamabad",
    to: "Hunza",
    toSlug: "hunza",
    driveTime: "Approx. 12–14 hours (often split over 2 stages)",
    corridor: "Hazara Motorway (M-15) → Karakoram Highway (N-35)",
    terrain: "Long high-altitude highway with occasional landslide delays",
    seasonNote: "Build buffer days into itineraries. Prado, Land Cruiser, or Hiace recommended for comfort.",
    recommendedSlugs: ["toyota-prado", "toyota-land-cruiser-v8", "toyota-land-cruiser-lc300"],
    guideHref: "/blog/northern-areas-suv-guide",
    guideLabel: "Northern Areas SUV Guide",
  },
  {
    from: "Islamabad",
    to: "Skardu",
    toSlug: "skardu",
    driveTime: "Approx. 15+ hours by road (flight option also exists via ISB)",
    corridor: "Karakoram Highway → Jaglot–Skardu Road",
    terrain: "High-altitude mountain highway; side valleys may need local 4x4 jeeps",
    seasonNote: "Best planned in summer months with buffer time for weather and roadworks.",
    recommendedSlugs: ["toyota-prado", "toyota-land-cruiser-v8", "toyota-revo"],
    guideHref: "/blog/northern-areas-suv-guide",
    guideLabel: "Northern Areas SUV Guide",
  },
  {
    from: "Islamabad",
    to: "Swat",
    toSlug: "swat",
    driveTime: "Approx. 4–5 hours to Mingora (longer to Malam Jabba / Kalam)",
    corridor: "Swat Motorway (M-16)",
    terrain: "Smooth motorway to valley floor; steeper hill stretches beyond Mingora",
    seasonNote: "Sedans suit Mingora; crossovers or SUVs recommended for Kalam or snowy Malam Jabba trips.",
    recommendedSlugs: ["toyota-fortuner", "kia-sportage", "toyota-prado"],
    guideHref: "/rent-a-car/swat",
    guideLabel: "Swat Car Rental Page",
  },
  {
    from: "Islamabad",
    to: "Lahore",
    toSlug: "lahore",
    driveTime: "Approx. 4–5 hours",
    corridor: "M-2 Motorway (M-Tag required on motorways)",
    terrain: "Paved multi-lane motorway with toll plazas",
    seasonNote: "Morning departures help avoid winter fog delays on M-2.",
    recommendedSlugs: ["toyota-corolla", "honda-civic-2025", "kia-sportage"],
    guideHref: "/blog/lahore-city-rental-guide",
    guideLabel: "Lahore City Rental Guide",
  },
  {
    from: "Islamabad",
    to: "Abbottabad",
    toSlug: "abbottabad",
    driveTime: "Approx. 2–2.5 hours",
    corridor: "Hazara Motorway (M-15)",
    terrain: "Modern motorway and hill-town roads",
    seasonNote: "Year-round gateway city connecting to Naran, Nathia Gali, and northern routes.",
    recommendedSlugs: ["toyota-corolla", "toyota-fortuner", "honda-br-v"],
    guideHref: "/rent-a-car/abbottabad",
    guideLabel: "Abbottabad Rental Page",
  },
  {
    from: "Islamabad",
    to: "Taxila",
    toSlug: "taxila",
    driveTime: "Approx. 45–75 minutes",
    corridor: "Srinagar Highway / GT Road (N-5)",
    terrain: "Urban & highway day-trip route",
    seasonNote: "Great half-day cultural or business trip combined with Khanpur Dam.",
    recommendedSlugs: ["toyota-corolla", "toyota-yaris", "suzuki-alto"],
    guideHref: "/blog/islamabad-weekend-drive",
    guideLabel: "Islamabad Weekend Drives",
  },
  {
    from: "Islamabad Airport",
    to: "Islamabad",
    toSlug: "islamabad",
    driveTime: "Approx. 30–45 minutes depending on sector & traffic",
    corridor: "Airport Link Road → Srinagar Highway",
    terrain: "Multi-lane paved city corridor",
    seasonNote: "24/7 pickups with flight tracking and arrivals meet-and-greet.",
    recommendedSlugs: ["toyota-corolla", "toyota-fortuner", "grand-cabin"],
    guideHref: "/blog/airport-transfer-checklist",
    guideLabel: "Airport Transfer Checklist",
  },
  {
    from: "Islamabad Airport",
    to: "Rawalpindi",
    toSlug: "rawalpindi",
    driveTime: "Approx. 35–55 minutes depending on neighborhood & traffic",
    corridor: "Airport Link Road → Peshawar Road / GT Road",
    terrain: "Urban & highway access into Saddar, Cantt, Bahria & British Homes",
    seasonNote: "Allow extra time during peak evening rush hours for departures.",
    recommendedSlugs: ["toyota-corolla", "honda-br-v", "grand-cabin"],
    guideHref: "/services/airport-pick-drop",
    guideLabel: "Airport Pick & Drop Service",
  },
];

const DESTINATIONS = [
  "Murree",
  "Naran",
  "Hunza",
  "Skardu",
  "Swat",
  "Lahore",
  "Abbottabad",
  "Taxila",
  "Islamabad",
  "Rawalpindi",
  "Neelum Valley",
  "Azad Kashmir",
] as const;

export function RouteTripPlanner({ id = "trip-planner" }: { id?: string }) {
  const [from, setFrom] = useState<string>("Islamabad");
  const [to, setTo] = useState<string>("Murree");
  const [vehicleClass, setVehicleClass] = useState<string>("suv");

  const matchedRoute = useMemo(() => {
    const exact = ROUTE_DATA.find((r) => r.from === from && r.to === to);
    if (exact) return exact;
    const byDest = ROUTE_DATA.find((r) => r.to === to);
    if (byDest) {
      return {
        ...byDest,
        from,
        driveTime: `Varies from ${from} (benchmark from ${byDest.from}: ${byDest.driveTime})`,
      };
    }
    return null;
  }, [from, to]);

  const classObj = VEHICLE_CLASSES.find((v) => v.id === vehicleClass) ?? VEHICLE_CLASSES[3];

  const suggestedVehicles = useMemo(() => {
    const slugs = matchedRoute
      ? Array.from(new Set([...classObj.slugs, ...matchedRoute.recommendedSlugs])).slice(0, 3)
      : classObj.slugs.slice(0, 3);
    return slugs
      .map((slug) => carModels.find((c) => c.slug === slug))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
  }, [classObj.slugs, matchedRoute]);

  const whatsAppUrl = useMemo(() => {
    const message = [
      `Hello ${brand.name},`,
      "",
      "I am planning a trip and need vehicle availability + quote:",
      `Starting Location: ${from}`,
      `Destination: ${to}`,
      `Preferred Vehicle Class: ${classObj.label}`,
      "",
      "Please share recommended vehicle, fuel/toll terms, and final PKR rate.",
    ].join("\n");
    return `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`;
  }, [classObj.label, from, to]);

  return (
    <section
      id={id}
      aria-labelledby="route-planner-heading"
      className="scroll-mt-24 bg-[#f8f9fa] py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
            Plan Your Route
          </span>
          <h2
            id="route-planner-heading"
            className="mt-2 font-heading text-2xl font-bold text-primary sm:text-4xl"
          >
            Route &amp; Trip Planner
          </h2>
          <p className="mt-3 text-sm text-muted sm:text-base">
            Pick your starting city, destination, and vehicle class to review approximate travel
            guidance, terrain notes, and suitable fleet options before messaging us.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
            <div className="space-y-4">
              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                  Starting Location
                </span>
                <select
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] px-4 py-3 text-sm font-medium text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {START_LOCATIONS.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                  Destination
                </span>
                <select
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] px-4 py-3 text-sm font-medium text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {DESTINATIONS.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted">
                  Vehicle Type
                </span>
                <select
                  value={vehicleClass}
                  onChange={(e) => setVehicleClass(e.target.value)}
                  className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] px-4 py-3 text-sm font-medium text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                >
                  {VEHICLE_CLASSES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </label>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3.5 text-sm font-bold text-primary transition hover:brightness-95"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chat
                </span>
                Send Trip Enquiry on WhatsApp
              </a>
            </div>
          </div>

          <div
            aria-live="polite"
            className="rounded-2xl border-2 border-secondary bg-white p-5 shadow-sm sm:p-7 lg:col-span-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/10 pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
                  Route Snapshot
                </p>
                <h3 className="font-heading text-xl font-bold text-primary sm:text-2xl">
                  {from} → {to}
                </h3>
              </div>
              {matchedRoute ? (
                <Link
                  href={matchedRoute.guideHref}
                  className="inline-flex items-center gap-1 rounded-full bg-secondary/10 px-3.5 py-1.5 text-xs font-semibold text-secondary transition hover:bg-secondary hover:!text-white"
                >
                  {matchedRoute.guideLabel}
                  <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              ) : null}
            </div>

            {matchedRoute ? (
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#f8fafc] p-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Typical Drive Time
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-primary">{matchedRoute.driveTime}</dd>
                </div>
                <div className="rounded-xl bg-[#f8fafc] p-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Main Corridor
                  </dt>
                  <dd className="mt-1 text-sm font-medium text-primary">{matchedRoute.corridor}</dd>
                </div>
                <div className="rounded-xl bg-[#f8fafc] p-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Road &amp; Terrain
                  </dt>
                  <dd className="mt-1 text-sm text-primary/85">{matchedRoute.terrain}</dd>
                </div>
                <div className="rounded-xl bg-[#f8fafc] p-3.5">
                  <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Planning Note
                  </dt>
                  <dd className="mt-1 text-sm text-primary/85">{matchedRoute.seasonNote}</dd>
                </div>
              </dl>
            ) : (
              <p className="mt-5 rounded-xl bg-[#f8fafc] p-4 text-sm text-muted">
                Custom route selected ({from} to {to}). Share your travel dates and group size on
                WhatsApp so our dispatch team can advise on road conditions, vehicle suitability, and
                exact outstation terms.
              </p>
            )}

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Suitable Fleet Options (Base Daily Rate — Confirm Fuel &amp; Tolls)
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {suggestedVehicles.map((car) => (
                  <Link
                    key={car.slug}
                    href={`/cars/${car.slug}`}
                    className="group rounded-xl border border-primary/10 bg-[#f8fafc] p-3 transition hover:border-secondary hover:bg-white"
                  >
                    <p className="font-heading text-sm font-bold text-primary group-hover:text-secondary">
                      {car.name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      {car.seats} seats · {car.transmission}
                    </p>
                    <p className="mt-2 text-xs font-bold text-primary">
                      {formatPrice(car.priceDay)}/day
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
