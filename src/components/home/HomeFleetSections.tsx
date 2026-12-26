import Link from "next/link";
import { CarCard } from "@/components/cars/CarCard";
import { Container } from "@/components/ui/Container";
import { carModels, fleetSections } from "@/data";
import type { CarModel } from "@/types";

const SECTIONS = [
  {
    slug: "executive-suv",
    title: "Executive Fleet",
    description: "Luxury SUVs designed for VIP travel, official visits, and premium tours.",
    href: "/categories/executive-suv",
    carSlugs: ["toyota-land-cruiser-v8", "toyota-prado", "toyota-fortuner"],
  },
  {
    slug: "premium",
    title: "Premium Fleet",
    description: "Premium vehicles offering luxury, comfort, and everyday performance.",
    href: "/categories/premium",
    carSlugs: ["honda-hr-v", "toyota-revo", "toyota-prado"],
  },
  {
    slug: "luxury",
    title: "Luxury Fleet",
    description: "Executive luxury vehicles for VIP guests, diplomats, and corporate travel.",
    href: "/categories/luxury",
    carSlugs: ["mercedes-s400", "mercedes-s500", "mercedes-e250"],
  },
  {
    slug: "suv-hybrid",
    title: "Hybrid Fleet",
    description: "Modern SUVs ideal for families, business trips, and long-distance travel.",
    href: "/categories/suv-hybrid",
    carSlugs: ["kia-sportage", "haval-h6", "oshan-x7"],
  },
] as const;

function carsForSection(section: (typeof SECTIONS)[number]): CarModel[] {
  const ordered = section.carSlugs
    .map((slug) => carModels.find((car) => car.slug === slug))
    .filter((car): car is CarModel => Boolean(car));
  if (ordered.length > 0) return ordered.slice(0, 3);

  const fleet = fleetSections.find((item) => item.slug === section.slug);
  if (!fleet) return carModels.filter((car) => car.category === section.slug).slice(0, 3);
  return fleet.carSlugs
    .map((slug) => carModels.find((car) => car.slug === slug))
    .filter((car): car is CarModel => Boolean(car))
    .slice(0, 3);
}

export function HomeFleetSections() {
  return (
    <section className="bg-[#f7f8fa] py-12 sm:py-16 lg:py-20">
      <Container className="space-y-16 sm:space-y-20 lg:space-y-24">
        {SECTIONS.map((section) => {
          const cars = carsForSection(section);
          if (cars.length === 0) return null;

          return (
            <div key={section.slug}>
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Our Fleet</p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl md:text-4xl">
                  {section.title}
                </h2>
                <p className="mx-auto mt-3 max-w-2xl text-sm text-muted sm:text-base">{section.description}</p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                {cars.map((car) => (
                  <CarCard
                    key={car.slug}
                    car={car}
                    fleetLabel={section.title.replace(/ Fleet$/i, "")}
                  />
                ))}
              </div>

              <div className="mt-8 flex justify-center sm:mt-10">
                <Link
                  href={section.href}
                  className="inline-flex min-w-[200px] items-center justify-center rounded-2xl bg-primary px-8 py-3.5 text-sm font-semibold !text-white transition hover:brightness-110 sm:min-w-[220px]"
                >
                  View {section.title}
                </Link>
              </div>
            </div>
          );
        })}
      </Container>
    </section>
  );
}
