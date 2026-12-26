"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { CarModel } from "@/types";
import { InquireModal } from "@/components/cars/InquireModal";
import { trackEvent } from "@/lib/analytics";
import { brand, formatPrice } from "@/lib/brand";
import { cn } from "@/lib/utils";

type CarCardProps = {
  car: CarModel;
  className?: string;
  /** Fleet section label shown on the card badge (e.g. Economy, Premium) */
  fleetLabel?: string;
};

const CATEGORY_LABELS: Record<string, string> = {
  economy: "Economy",
  standard: "Standard",
  premium: "Premium",
  "suv-hybrid": "SUV",
  luxury: "Luxury",
  "executive-suv": "Executive",
  "group-travel": "Group",
  corporate: "Corporate",
  "wedding-event": "Wedding",
  tourism: "Tourism",
};

export function CarCard({ car, className, fleetLabel }: CarCardProps) {
  const router = useRouter();
  const [inquireOpen, setInquireOpen] = useState(false);
  const [showAlt, setShowAlt] = useState(false);
  const [paused, setPaused] = useState(false);
  const hasImage = Boolean(car.image);
  const hasAlt = Boolean(hasImage && car.imageAlt && car.imageAlt !== car.image);
  const href = `/cars/${car.slug}/`;
  const badge = fleetLabel ?? CATEGORY_LABELS[car.category] ?? "Fleet";
  const colorLabel = car.colors?.length ? car.colors.join(" / ") : null;

  useEffect(() => {
    if (!hasAlt || paused) return;
    const id = window.setInterval(() => setShowAlt((prev) => !prev), 2800);
    return () => window.clearInterval(id);
  }, [hasAlt, paused]);

  const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    `Hi, I want to inquire about ${car.name} rental.`,
  )}`;

  return (
    <>
      <article
        className={cn(
          "group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border-2 border-secondary bg-white shadow-[0_10px_28px_rgba(14,28,46,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,115,255,0.12)]",
          className,
        )}
        onClick={() => router.push(href)}
      >
        <div
          className="relative aspect-[16/10] overflow-hidden bg-gradient-to-b from-[#f3f5f8] to-[#e8ecf1]"
          onMouseEnter={() => {
            if (!hasAlt) return;
            setPaused(true);
            setShowAlt(true);
          }}
          onMouseLeave={() => {
            if (!hasAlt) return;
            setPaused(false);
            setShowAlt(false);
          }}
        >
          {hasImage ? (
            <>
              <Image
                src={car.image!}
                alt={`${car.name} (${car.brand}) ${car.colors?.[0] ? `${car.colors[0]} ` : ""}rental car`}
                fill
                unoptimized
                className={cn(
                  "object-contain p-0.5 transition duration-700",
                  hasAlt && showAlt ? "scale-105 opacity-0" : "scale-100 opacity-100",
                  !hasAlt && "group-hover:scale-105",
                )}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              {hasAlt ? (
                <Image
                  src={car.imageAlt!}
                  alt={`${car.name} (${car.brand}) ${car.colors?.[1] ? `${car.colors[1]} ` : "alternate color "}view`}
                  fill
                  unoptimized
                  className={cn(
                    "object-contain p-0.5 transition duration-700",
                    showAlt ? "scale-105 opacity-100" : "scale-100 opacity-0",
                  )}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : null}
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-primary/35">
              <span className="material-symbols-outlined text-[48px]">directions_car</span>
              <span className="text-[11px] font-semibold uppercase tracking-wider">Photo soon</span>
            </div>
          )}

          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-primary shadow-sm">
            {badge}
          </span>

          <span className="absolute bottom-3 left-3 rounded-full bg-primary/80 px-3 py-1.5 text-xs font-bold !text-white shadow-sm backdrop-blur-sm">
            {formatPrice(car.priceDay)}{" "}
            <span className="font-medium text-white/80">/ day</span>
          </span>
        </div>

        <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-secondary">
            {car.brand}
          </p>
          <h3 className="mt-1 min-w-0 text-lg font-bold leading-snug text-primary">
            <Link href={href} onClick={(e) => e.stopPropagation()} className="line-clamp-2 break-words">
              {car.name}
            </Link>
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-muted">
            {[`${car.seats} Seats`, car.transmission, car.fuel, colorLabel].filter(Boolean).join(" | ")}
          </p>

          <p className="mt-3 text-base font-bold text-primary">
            {formatPrice(car.priceDay)}
            <span className="text-sm font-medium text-muted"> / day</span>
          </p>

          <div
            className="mt-auto grid grid-cols-3 gap-1.5 pt-4 sm:gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta-location="car_card"
              className="inline-flex min-h-10 items-center justify-center rounded-xl border-2 border-[#25D366] bg-[#25D366]/10 px-0.5 text-[10px] font-semibold text-[#128C7E] transition hover:bg-[#25D366] hover:!text-white sm:min-h-11 sm:px-1 sm:text-xs"
            >
              WhatsApp
            </a>
            <a
              href={`tel:${brand.phoneE164}`}
              data-cta-location="car_card"
              className="inline-flex min-h-10 items-center justify-center rounded-xl border-2 border-secondary bg-secondary/10 px-0.5 text-[10px] font-semibold text-secondary transition hover:bg-secondary hover:!text-white sm:min-h-11 sm:px-1 sm:text-xs"
            >
              Call
            </a>
            <button
              type="button"
              data-track-cta="car_card_inquiry"
              data-cta-location="car_card"
              onClick={() => {
                trackEvent("vehicle_enquiry", {
                  action: "open_modal",
                  vehicle_slug: car.slug,
                  vehicle_name: car.name,
                  vehicle_category: car.category,
                  price_day: car.priceDay,
                  currency: "PKR",
                  cta_location: "car_card",
                });
                setInquireOpen(true);
              }}
              className="inline-flex min-h-10 items-center justify-center rounded-xl border-2 border-accent bg-accent/15 px-0.5 text-[10px] font-semibold text-primary transition hover:bg-accent sm:min-h-11 sm:px-1 sm:text-xs"
            >
              Inquiry
            </button>
          </div>
        </div>
      </article>

      <InquireModal car={car} open={inquireOpen} onClose={() => setInquireOpen(false)} />
    </>
  );
}
