import Image from "next/image";
import Link from "next/link";
import { CarCard } from "@/components/cars/CarCard";
import { CtaBanner } from "@/components/shared";
import { Container } from "@/components/ui/Container";
import { IconCard } from "@/components/ui/IconCard";
import { Reveal } from "@/components/ui/Reveal";
import { carModels } from "@/data";
import { brand, formatPrice } from "@/lib/brand";
import type { ServiceDetail } from "@/types";
import { ServiceFaqAccordion } from "./ServiceFaqAccordion";
import { ServiceFeatureGrid } from "./ServiceFeatureGrid";

type MonthlyCarRentalDetailProps = {
  data: ServiceDetail;
};

const MONTHLY_TABLE_SLUGS = [
  "suzuki-alto",
  "toyota-corolla-gli-manual",
  "toyota-corolla",
  "toyota-corolla-grande",
  "honda-civic-2022",
  "honda-civic-2025",
  "honda-br-v",
  "hyundai-tucson",
  "toyota-fortuner",
  "toyota-prado",
  "toyota-land-cruiser-v8",
  "grand-cabin",
] as const;

const MONTHLY_FAQS = [
  {
    question: "Is monthly car rental cheaper than daily hire in Pakistan?",
    answer:
      "Yes. For example, our Toyota Corolla GLi Automatic carries a daily catalog rate of PKR 6,000 (PKR 180,000 across 30 separate single days), while the catalog 22-day monthly reference is PKR 132,000 — roughly 27% less, before custom multi-month or corporate contract adjustments.",
  },
  {
    question: "Are monthly rentals available in both Islamabad and Rawalpindi?",
    answer:
      "Yes. Monthly chauffeur-driven plans cover doorstep delivery, routine servicing, and replacement-car support across both Islamabad and Rawalpindi, as well as coordinated bookings in Lahore and Karachi.",
  },
  {
    question: "What happens if the car needs maintenance or repairs mid-month?",
    answer:
      "Al Fareed handles scheduled servicing, oil changes, and tire maintenance. If a vehicle requires extended service or repairs, we arrange a replacement vehicle of equivalent class.",
  },
  {
    question: "Can I swap or upgrade my vehicle mid-month?",
    answer:
      "Yes, subject to fleet availability. Upgrades or downgrades are adjusted pro-rata on your next billing cycle; confirm logistics details with your account advisor.",
  },
  {
    question: "What is the minimum duration for a monthly contract?",
    answer:
      "Monthly plans are billed on a 30-day cycle. You may return earlier, though the minimum billing commitment remains 30 days.",
  },
  {
    question: "Is fuel included, and is a driver included on monthly plans?",
    answer:
      "Every Al Fareed rental includes a professional chauffeur. Fuel is typically paid separately by the client, and monthly mileage limits plus driver duty hours are agreed in writing before handover.",
  },
];

export function MonthlyCarRentalDetail({ data }: MonthlyCarRentalDetailProps) {
  const { hero, features, included, audience } = data;

  const monthlyTableCars = MONTHLY_TABLE_SLUGS.map((slug) =>
    carModels.find((car) => car.slug === slug),
  ).filter((car): car is NonNullable<typeof car> => Boolean(car));

  const featuredCards = [
    "toyota-corolla",
    "honda-civic-2025",
    "toyota-fortuner",
    "toyota-prado",
  ]
    .map((slug) => carModels.find((car) => car.slug === slug))
    .filter((car): car is NonNullable<typeof car> => Boolean(car));

  const corolla = carModels.find((c) => c.slug === "toyota-corolla");
  const corollaDaily30 = (corolla?.priceDay ?? 6000) * 30;
  const corollaMonthlyRef = corolla?.priceMonth ?? 132000;

  return (
    <>
      <section className="relative flex min-h-[420px] items-center overflow-hidden py-14 sm:min-h-[480px] lg:min-h-[520px]">
        <Image
          src="/images/services/service-monthly.webp"
          alt="Monthly chauffeur-driven car rental in Islamabad and Rawalpindi — Al Fareed Rental Car"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1628]/90 via-[#0b1628]/60 to-[#0b1628]/20" />
        <Container className="relative z-10">
          <div className="max-w-3xl text-white">
            <span className="glass-panel mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest sm:mb-6">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Long-Term Chauffeur Mobility
            </span>
            <h1 className="font-heading text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
              Monthly Car Rental in{" "}
              <span className="text-accent">Islamabad &amp; Rawalpindi</span> — With Driver
            </h1>
            <p className="mt-4 max-w-xl text-sm text-white/85 sm:text-base lg:text-lg">
              {hero.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                  `Hello ${brand.name}, I want a monthly car rental quote for Islamabad/Rawalpindi.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-accent px-6 py-3 text-sm font-bold text-primary transition hover:brightness-95"
              >
                Request Monthly Rate Card
              </a>
              <a
                href="#monthly-rates"
                className="inline-flex rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                View Reference Rates
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Verified Monthly Reference Table */}
      <section id="monthly-rates" className="scroll-mt-24 bg-white py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">
                Catalog Pricing
              </span>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-primary sm:text-4xl">
                Monthly Car Rental Reference Rates (PKR)
              </h2>
              <p className="mt-3 text-sm text-muted sm:text-base">
                Reference monthly figures below reflect our catalog calculation (22 × daily rate).
                Final 30-day contracts depend on monthly km allowance, driver duty hours, and fleet
                volume.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-primary/10 bg-white shadow-sm">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead className="bg-[#0b1628] text-white">
                <tr>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Vehicle</th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Seats / Fuel</th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Daily Rate</th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">22-Day Monthly Ref.</th>
                  <th className="px-4 py-3.5 text-xs font-semibold uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/8">
                {monthlyTableCars.map((car) => (
                  <tr key={car.slug} className="hover:bg-[#f8fafc]">
                    <td className="px-4 py-3.5 font-semibold text-primary">
                      <Link href={`/cars/${car.slug}`} className="hover:text-secondary hover:underline">
                        {car.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5 text-muted">
                      {car.seats} seats · {car.transmission} · {car.fuel}
                    </td>
                    <td className="px-4 py-3.5 text-primary/85">{formatPrice(car.priceDay)}/day</td>
                    <td className="px-4 py-3.5 font-bold text-primary">
                      {formatPrice(car.priceMonth)}
                    </td>
                    <td className="px-4 py-3.5">
                      <a
                        href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
                          `Hello ${brand.name}, please share a 30-day monthly quote for the ${car.name} in Islamabad/Rawalpindi.`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-secondary hover:underline"
                      >
                        Get Quote →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-3 text-xs text-muted">
            Fuel, motorway tolls/M-Tag, and parking are typically billed separately unless specified
            in a written corporate agreement.
          </p>
        </Container>
      </section>

      {/* Monthly vs Daily Comparison */}
      <section className="bg-[#f5f7fa] py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-4xl">
            <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
              Monthly vs. Daily Rental — Real Cost Comparison
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Example using our most popular sedan, the{" "}
              <Link href="/cars/toyota-corolla" className="font-semibold text-secondary hover:underline">
                Toyota Corolla GLi Automatic
              </Link>{" "}
              ({formatPrice(corolla?.priceDay ?? 6000)}/day catalog rate):
            </p>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-primary/10 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  30 Separate Daily Bookings
                </p>
                <p className="mt-2 font-heading text-3xl font-bold text-primary">
                  {formatPrice(corollaDaily30)}
                </p>
                <p className="mt-2 text-sm text-muted">
                  Best for occasional city errands, short business visits, or stays under 10 days.
                </p>
                <Link
                  href="/services/daily-car-rental"
                  className="mt-4 inline-flex text-sm font-semibold text-secondary hover:underline"
                >
                  View Daily Rental →
                </Link>
              </div>
              <div className="rounded-2xl border-2 border-secondary bg-[#0b1628] p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                  22-Day Monthly Reference
                </p>
                <p className="mt-2 font-heading text-3xl font-bold text-accent">
                  {formatPrice(corollaMonthlyRef)}
                </p>
                <p className="mt-2 text-sm text-white/80">
                  Roughly 27% lower vs. 30 separate days — plus scheduled servicing &amp; replacement
                  vehicle support.
                </p>
                <Link
                  href="/cars#price-estimator"
                  className="mt-4 inline-flex text-sm font-semibold text-accent hover:underline"
                >
                  Estimate Another Car →
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="mb-12 text-center">
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              {features.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted sm:text-lg">{features.description}</p>
          </div>
          <ServiceFeatureGrid items={features.items} />
        </Container>
      </section>

      <section className="bg-[#f8f9fa] py-16 sm:py-20">
        <Container>
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
              Popular Monthly Vehicles
            </h2>
            <Link href="/cars" className="text-sm font-semibold text-secondary hover:underline">
              Browse All {carModels.length} Models →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCards.map((car) => (
              <CarCard key={car.slug} car={car} />
            ))}
          </div>
        </Container>
      </section>

      {included ? (
        <section className="bg-white py-16 sm:py-20">
          <Container>
            <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
              {included.title}
            </h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {included.items.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-4 rounded-xl border border-primary/10 bg-[#f8fafc] p-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <p className="text-sm font-medium text-primary sm:text-base">{item.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {audience ? (
        <section className="bg-[#f5f7fa] py-16 sm:py-20">
          <Container>
            <div className="mb-10 max-w-2xl">
              <h2 className="font-heading text-3xl font-semibold text-primary sm:text-4xl">
                {audience.title}
              </h2>
              {audience.description ? (
                <p className="mt-3 text-muted sm:text-lg">{audience.description}</p>
              ) : null}
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {audience.items.map((item) => (
                <IconCard
                  key={item.title ?? item.icon}
                  icon={item.icon}
                  title={item.title ?? ""}
                  text={item.text ?? ""}
                />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      <section className="bg-white py-16 sm:py-20">
        <Container className="max-w-4xl">
          <h2 className="mb-8 text-center font-heading text-2xl font-bold text-primary sm:text-4xl">
            Frequently Asked Questions — Monthly Rental
          </h2>
          <ServiceFaqAccordion items={MONTHLY_FAQS} />
        </Container>
      </section>

      <CtaBanner
        title="Need a Monthly Car in Islamabad or Rawalpindi?"
        description="Share your preferred vehicle, start date, and expected monthly usage for a written quote with chauffeur & maintenance terms."
      />
    </>
  );
}
