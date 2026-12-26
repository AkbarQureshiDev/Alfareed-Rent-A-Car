"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { CarModel } from "@/types";
import { Section } from "@/components/ui/Section";
import { brand, formatPrice } from "@/lib/brand";
import { RelatedRecommendations } from "@/components/shared/RelatedRecommendations";

type CarDetailBodyProps = {
  car: CarModel;
  categoryName: string;
  related: CarModel[];
};

function buildVehicleSummary(car: CarModel, categoryName: string) {
  const colorsText = car.colors?.length ? car.colors.join(" and ") : "selected colors on request";
  const categoryUseCase: Record<string, string> = {
    economy:
      "city errands, daily commutes, hospital visits, and budget airport runs across Islamabad and Rawalpindi",
    standard:
      "business meetings, airport transfers with luggage, family city outings, and motorway trips to Lahore or Abbottabad",
    premium:
      "family weekends, corporate field visits, and mountain highways such as Murree, Naran, Hunza, and Skardu",
    "suv-hybrid":
      "comfortable highway cruising, modern executive commutes, and family travel with extra cabin space",
    luxury:
      "Baraat and Walima wedding entrances, diplomatic visits, VIP airport arrivals, and executive occasions",
    "executive-suv":
      "VIP protocol movements, wedding convoys, and long-distance northern Pakistan tours requiring commanding 7-seat comfort",
    "group-travel":
      "extended families, wedding guest shuttles, overseas airport pickups, school trips, and corporate retreats",
  };
  const useCase = categoryUseCase[car.category] ?? "city travel, airport transfers, and outstation journeys";

  return [
    `The ${car.name} (${car.seats}-seat, ${car.transmission}, ${car.fuel}) is part of our ${categoryName.toLowerCase()} lineup, available in ${colorsText} with a background-verified Al Fareed chauffeur.`,
    `At ${formatPrice(car.priceDay)}/day (22-day monthly catalog reference: ${formatPrice(car.priceMonth)}), it is well suited for ${useCase}. Fuel, motorway tolls/M-Tag, parking, and outstation overnight driver terms are confirmed upfront before dispatch.`,
  ];
}

export function CarDetailBody({ car, categoryName, related }: CarDetailBodyProps) {
  const specs = [
    { label: "Brand", value: car.brand },
    { label: "Category", value: categoryName },
    { label: "Seats", value: `${car.seats}` },
    { label: "Transmission", value: car.transmission },
    { label: "Fuel", value: car.fuel },
    { label: "Driver", value: "Chauffeur Included" },
    { label: "22-Day Monthly Ref.", value: formatPrice(car.priceMonth) },
    { label: "Colors", value: car.colors?.join(", ") ?? "Available on request" },
  ];
  const paragraphs = buildVehicleSummary(car, categoryName);

  return (
    <Section className="bg-white">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Overview</p>
          <h2 className="font-heading text-2xl font-semibold text-primary sm:text-3xl">
            Why rent the {car.name} in Islamabad &amp; Rawalpindi?
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-primary/75">
            {paragraphs.map((text) => (
              <p key={text.slice(0, 24)}>{text}</p>
            ))}
          </div>

          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
            }}
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {specs.map((item) => (
              <motion.li
                key={item.label}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
                }}
                className="rounded-xl border-2 border-secondary bg-white px-4 py-3"
              >
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-primary">{item.value}</p>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="overflow-hidden rounded-2xl border-2 border-secondary bg-white shadow-[0_16px_40px_rgba(0,11,29,0.08)]">
            <div className="relative aspect-[16/9] bg-gradient-to-b from-[#f3f5f8] to-[#e8ecf1]">
              {car.image ? (
                <Image
                  src={car.image}
                  alt={`${car.name} available for rent in Islamabad — Al Fareed Rental Car`}
                  fill
                  className="object-contain p-1"
                  sizes="(max-width:1024px) 100vw, 40vw"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-primary/35">
                  <span className="material-symbols-outlined text-[56px]">directions_car</span>
                  <span className="text-xs font-semibold uppercase tracking-wider">Photo soon</span>
                </div>
              )}
            </div>
            <div className="space-y-4 p-6">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted">From</p>
                <p className="font-heading text-2xl font-semibold text-primary">
                  {formatPrice(car.priceDay)} <span className="text-sm font-medium text-muted">/ day</span>
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Link
                  href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(`Hi, I want to book ${car.name} (${formatPrice(car.priceDay)}/day catalog rate).`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta-location="vehicle_detail_card"
                  className="rounded-full bg-accent px-6 py-3 text-center text-sm font-semibold text-primary transition hover:brightness-110"
                >
                  Book on WhatsApp
                </Link>
                <Link
                  href={`tel:${brand.phoneE164}`}
                  data-cta-location="vehicle_detail_card"
                  className="rounded-full bg-secondary px-6 py-3 text-center text-sm font-semibold !text-white transition hover:brightness-95"
                >
                  Call {brand.phone}
                </Link>
                <Link
                  href="/cars/#price-estimator"
                  data-track-cta="vehicle_detail_estimator"
                  data-cta-location="vehicle_detail_card"
                  className="rounded-full border border-primary/15 px-6 py-2.5 text-center text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
                >
                  Calculate Multi-Day Estimate
                </Link>
                <p className="pt-1 text-center text-[11px] text-muted">
                  Verified chauffeur included · Fuel &amp; tolls confirmed upfront
                </p>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>

      <RelatedRecommendations car={car} relatedCars={related} />
    </Section>
  );
}
