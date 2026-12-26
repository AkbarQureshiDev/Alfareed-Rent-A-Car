"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { RouteTripPlanner } from "@/components/city/RouteTripPlanner";
import { Container } from "@/components/ui/Container";
import { IconCard } from "@/components/ui/IconCard";
import { Reveal } from "@/components/ui/Reveal";
import { carModels, cities } from "@/data";
import { brand } from "@/lib/brand";
import type { CityPage } from "@/types";

const HERO_IMAGE = "/images/hero-islamabad.webp";

const CITY_TYPE_TABS = [
  { id: "all", label: `All Locations (${cities.length})` },
  { id: "local", label: "Islamabad & Pindi Areas" },
  { id: "primary", label: "Twin Cities & Intercity" },
  { id: "tourist", label: "Northern & Tourist" },
] as const;

const POPULAR_ROUTES = [
  {
    from: "Islamabad",
    to: "Murree",
    icon: "landscape",
    text: "Approx. 1.5–3 hr mountain climb via Murree Expressway (E-75). SUVs advised in winter.",
    href: "/rent-a-car/murree",
  },
  {
    from: "Islamabad Airport",
    to: "City Center",
    icon: "flight_land",
    text: "24/7 meet-and-greet transfers with live flight tracking — approx. 30–45 min depending on sector.",
    href: "/services/airport-pick-drop",
  },
  {
    from: "Islamabad",
    to: "Hunza & Skardu",
    icon: "terrain",
    text: "Multi-day northern trips on M-15 and KKH with diesel SUVs, Land Cruisers, or Hiace vans.",
    href: "/rent-a-car/hunza",
  },
  {
    from: "Islamabad",
    to: "Lahore",
    icon: "route",
    text: "Approx. 4–5 hr intercity drive via the M-2 Motorway (M-Tag required on motorways).",
    href: "/rent-a-car/lahore",
  },
  {
    from: "Rawalpindi",
    to: "Naran & Kaghan",
    icon: "hiking",
    text: "Seasonal May–Sep valley trips in Prado, Fortuner, or group vans from our twin-city base.",
    href: "/rent-a-car/naran",
  },
  {
    from: "Islamabad",
    to: "Swat Valley",
    icon: "directions_car",
    text: "Approx. 4–5 hr via Swat Motorway (M-16) to Mingora; SUVs recommended for Kalam.",
    href: "/rent-a-car/swat",
  },
];

const WHY_CITY = [
  {
    icon: "person_pin_circle",
    title: "Local, Vetted Drivers",
    text: "Experienced chauffeurs who know city sectors, motorway rules, and northern highway conditions.",
  },
  {
    icon: "home_pin",
    title: "Doorstep Delivery",
    text: "Pickups at your home, office, hotel, or airport terminal across twin cities and major hubs.",
  },
  {
    icon: "terrain",
    title: "Right Vehicle for Every Terrain",
    text: "Hatchbacks and sedans for cities; diesel SUVs, 4x4 pickups, and vans for mountain routes.",
  },
  {
    icon: "sell",
    title: "Clear Upfront PKR Rates",
    text: "Verified catalog daily rates with fuel, tolls, and outstation terms confirmed before dispatch.",
  },
];

const SERVICE_LINKS = [
  { href: "/services/airport-pick-drop", label: "Airport Pick & Drop", icon: "flight_land" },
  { href: "/services/daily-car-rental", label: "Daily Car Rental", icon: "today" },
  { href: "/services/monthly-car-rental", label: "Monthly Plans", icon: "calendar_month" },
  { href: "/services/corporate-car-rental", label: "Corporate & NGO", icon: "business_center" },
  { href: "/services/wedding-car-rental", label: "Wedding Cars", icon: "favorite" },
];

const STEPS = [
  { icon: "travel_explore", title: "Select City & Route", text: "Choose your pickup hub, destination, and travel dates." },
  { icon: "directions_car", title: "Pick a Vehicle", text: "Compare 48 economy, sedan, SUV, luxury, and group models." },
  { icon: "chat", title: "Confirm on WhatsApp", text: "Verify live availability, fuel/toll terms, and chauffeur details." },
];

function cityGroupLabel(type: CityPage["type"]) {
  if (type === "tourist") return "Northern & Tourist";
  if (type === "local") return "Twin-City Area";
  return "Major City";
}

function cityHelperText(city: CityPage) {
  if (city.slug === "islamabad-airport") {
    return "24/7 ISB arrivals & departures with flight tracking and meet-and-greet.";
  }
  if (city.slug === "rawalpindi") {
    return "Home of our British Homes head office — fast dispatch across Saddar, Cantt & Bahria.";
  }
  if (city.slug === "islamabad") {
    return "Full capital coverage across F/G sectors, Blue Area, DHA, Gulberg & airport links.";
  }
  if (city.type === "tourist") {
    return `Chauffeur-driven SUVs, sedans & group vans for ${city.name} trips.`;
  }
  if (city.type === "local") {
    return `Doorstep pickups in ${city.name} for city travel, offices & airport runs.`;
  }
  return `Sedans, SUVs & corporate rentals arranged across ${city.name}.`;
}

function relevantServicesFor(city: CityPage) {
  if (city.slug === "islamabad-airport") {
    return [
      { label: "Airport Transfer", href: "/services/airport-pick-drop" },
      { label: "Daily Rental", href: "/services/daily-car-rental" },
    ];
  }
  if (city.type === "tourist") {
    return [
      { label: "SUV Fleet", href: "/categories/premium" },
      { label: "Group Vans", href: "/categories/group-travel" },
    ];
  }
  return [
    { label: "Daily", href: "/services/daily-car-rental" },
    { label: "Monthly", href: "/services/monthly-car-rental" },
    { label: "Airport", href: "/services/airport-pick-drop" },
  ];
}

export function CityServicesContent() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | CityPage["type"]>("all");

  const normalizedQuery = query.trim().toLowerCase();

  const matchCount = useMemo(
    () =>
      cities.filter((city) => {
        const typeOk = typeFilter === "all" || city.type === typeFilter;
        if (!typeOk) return false;
        if (!normalizedQuery) return true;
        return `${city.name} ${city.slug} ${city.type}`.toLowerCase().includes(normalizedQuery);
      }).length,
    [normalizedQuery, typeFilter],
  );

  const sortedCities = useMemo(
    () => [
      ...cities.filter((c) => c.slug === "islamabad" || c.slug === "rawalpindi"),
      ...cities.filter((c) => c.type === "local"),
      ...cities.filter((c) => c.type === "tourist"),
      ...cities.filter((c) => c.type === "primary" && c.slug !== "islamabad" && c.slug !== "rawalpindi"),
    ],
    [],
  );

  const primaryCount = cities.filter((c) => c.type === "primary").length;
  const localCount = cities.filter((c) => c.type === "local").length;
  const touristCount = cities.filter((c) => c.type === "tourist").length;

  return (
    <>
      <section className="relative flex min-h-[400px] items-center justify-center overflow-hidden px-4 py-14 sm:min-h-[460px] sm:px-6 lg:px-8">
        <Image
          src={HERO_IMAGE}
          alt="Islamabad and northern Pakistan car rental coverage — Al Fareed Rental Car"
          fill
          priority
          fetchPriority="high"
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0b1628]/65" />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <nav className="mb-5 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/80">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="material-symbols-outlined text-sm" aria-hidden="true">
              chevron_right
            </span>
            <span className="text-white">Locations &amp; Routes</span>
          </nav>
          <h1 className="font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
            Car Rental Across Islamabad, Rawalpindi &amp; Key Sectors
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-white/85 sm:text-base">
            Fast local dispatch from Rawalpindi across {localCount} Islamabad &amp; Rawalpindi
            areas (F-6, F-7, F-8, Blue Area, G-11, G-13, B-17, PWD, DHA, Bahria Town, Gulberg
            Greens, Saddar &amp; ISB Airport) — plus northern tours &amp; intercity trips.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#location-explorer"
              className="rounded-xl bg-accent px-6 py-3 text-sm font-bold text-primary transition hover:brightness-95"
            >
              Browse All {cities.length} Locations
            </a>
            <a
              href="#trip-planner"
              className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Open Route Planner
            </a>
          </div>
        </div>
      </section>

      {/* Feature #7: Location Explorer (ALL 31 locations remain in initial HTML for SEO!) */}
      <section id="location-explorer" className="scroll-mt-24 py-14 sm:py-20">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                Location Explorer
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-primary sm:text-4xl">
                Genuinely Served Cities, Tourist Hubs &amp; Twin-City Areas
              </h2>
              <p className="mt-3 text-sm text-muted sm:text-base">
                Filter by city type or search a sector name. Every location links directly to its
                dedicated rental page and matching services.
              </p>
            </div>

            <label className="relative block w-full lg:max-w-xs">
              <span className="sr-only">Search served locations</span>
              <span
                className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-primary/40"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search city or sector..."
                className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] py-3 pl-11 pr-4 text-sm text-primary outline-none focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/20"
              />
            </label>
          </div>

          <div
            role="tablist"
            aria-label="Filter locations by type"
            className="-mx-1 mt-6 flex gap-2 overflow-x-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {CITY_TYPE_TABS.map((tab) => {
              const active = typeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTypeFilter(tab.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-secondary !text-white"
                      : "bg-[#f3f4f6] text-primary hover:bg-[#e5e7eb]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <p aria-live="polite" className="mt-3 text-xs text-muted">
            Showing <strong className="text-primary">{matchCount}</strong> of {cities.length} served locations
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {sortedCities.map((city) => {
              const visible =
                (typeFilter === "all" || city.type === typeFilter) &&
                (!normalizedQuery ||
                  `${city.name} ${city.slug} ${city.type}`.toLowerCase().includes(normalizedQuery));
              const services = relevantServicesFor(city);

              return (
                <article
                  key={city.slug}
                  hidden={!visible}
                  className="flex flex-col rounded-2xl border border-primary/10 bg-white p-5 shadow-sm transition hover:border-secondary hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-full bg-secondary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-secondary">
                      {cityGroupLabel(city.type)}
                    </span>
                    <span className="material-symbols-outlined text-[18px] text-primary/35" aria-hidden="true">
                      location_on
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-bold text-primary">
                    <Link href={`/rent-a-car/${city.slug}`} className="hover:text-secondary">
                      {city.name}
                    </Link>
                  </h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted">
                    {cityHelperText(city)}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {services.map((svc) => (
                      <Link
                        key={svc.href}
                        href={svc.href}
                        className="rounded-md bg-[#f3f4f6] px-2 py-1 text-[11px] font-medium text-primary/80 hover:bg-secondary/10 hover:text-secondary"
                      >
                        {svc.label}
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-primary/8 pt-3">
                    <Link
                      href={`/rent-a-car/${city.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-secondary hover:underline"
                    >
                      View Location
                      <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                        arrow_forward
                      </span>
                    </Link>
                    <a
                      href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                        `Hello ${brand.name}, I want to book a car in ${city.name}.`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-accent px-2.5 py-1 text-[11px] font-bold text-primary hover:brightness-95"
                    >
                      Book
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Service Quick Bar */}
          <div className="mt-10 rounded-2xl border border-primary/10 bg-[#f8fafc] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Connect Any Location With Our Rental Services
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {SERVICE_LINKS.map((svc) => (
                <Link
                  key={svc.href}
                  href={svc.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/10 bg-white px-4 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary sm:text-sm"
                >
                  <span className="material-symbols-outlined text-[16px] text-secondary" aria-hidden="true">
                    {svc.icon}
                  </span>
                  {svc.label}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Feature #3: Route & Trip Planner */}
      <RouteTripPlanner />

      <section className="py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                Frequent Journeys
              </span>
              <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Popular Intercity &amp; Northern Routes
              </h2>
              <p className="mt-3 text-sm text-muted sm:text-base">
                The trips booked most often from Islamabad and Rawalpindi, linked directly to the
                matching destination or service page.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {POPULAR_ROUTES.map((route, index) => (
              <Reveal key={`${route.from}-${route.to}`} delay={Math.min(index, 5) * 60}>
                <IconCard
                  icon={route.icon}
                  title={`${route.from} ↔ ${route.to}`}
                  text={route.text}
                  href={route.href}
                  linkLabel="Explore route"
                />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="overflow-hidden bg-navy py-16 text-white sm:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-white/5 shadow-2xl">
            <Image
              src="/images/islamabad-rawalpindi-map.webp"
              alt="Islamabad and Rawalpindi car rental coverage map covering F-6, F-7, F-8, Blue Area, DHA, Bahria Town and Saddar"
              fill
              unoptimized
              className="object-contain p-4"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Verified Coverage Snapshot
            </span>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Based in Rawalpindi, Built for the Twin Cities
            </h2>
            <p className="text-sm text-white/75 sm:text-base">
              Headquartered at {brand.location.address}, focused primarily on Islamabad &amp;
              Rawalpindi (F-6, F-7, F-8, Blue Area, G-11, G-13, B-17, DHA, Bahria Town, Gulberg
              Greens, PWD, Saddar &amp; ISB Airport), with northern tours and intercity departures
              available on request.
            </p>
            <div className="grid grid-cols-2 gap-5 pt-2 sm:grid-cols-4 lg:grid-cols-2">
              <div className="border-l-2 border-accent pl-4">
                <div className="font-heading text-3xl font-bold">{localCount}</div>
                <div className="text-xs uppercase tracking-wider text-white/60">Twin-City Areas</div>
              </div>
              <div className="border-l-2 border-accent pl-4">
                <div className="font-heading text-3xl font-bold">{touristCount}</div>
                <div className="text-xs uppercase tracking-wider text-white/60">Northern Routes</div>
              </div>
              <div className="border-l-2 border-accent pl-4">
                <div className="font-heading text-3xl font-bold">{primaryCount}</div>
                <div className="text-xs uppercase tracking-wider text-white/60">Cities Connected</div>
              </div>
              <div className="border-l-2 border-accent pl-4">
                <div className="font-heading text-3xl font-bold">{carModels.length}</div>
                <div className="text-xs uppercase tracking-wider text-white/60">Verified Models</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-[#f8f9fa] py-16 sm:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CITY.map((item) => (
              <IconCard key={item.title} icon={item.icon} title={item.title} text={item.text} />
            ))}
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.title} className="rounded-2xl border border-primary/8 bg-white p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                  <span className="material-symbols-outlined text-3xl" aria-hidden="true">
                    {step.icon}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-sm text-muted">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="rounded-[28px] bg-navy px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <h2 className="font-heading text-2xl font-semibold sm:text-4xl">
              Planning a Multi-City or Northern Trip?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/80 sm:text-base">
              Share your starting city, stops, passenger count, and travel month on WhatsApp—or read
              verified customer feedback before booking.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/cars"
                className="rounded-xl bg-accent px-8 py-3.5 text-sm font-bold text-primary transition hover:brightness-95"
              >
                Browse {carModels.length} Vehicles
              </Link>
              <Link
                href="/reviews"
                className="rounded-xl border border-white/25 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Read Customer Reviews
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
