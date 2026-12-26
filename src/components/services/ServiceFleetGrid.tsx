"use client";

import Image from "next/image";
import { useState } from "react";
import type { CarModel, ServiceFleetItem } from "@/types";
import { InquireModal } from "@/components/cars/InquireModal";
import { Reveal } from "@/components/ui/Reveal";
import { brand, formatPrice } from "@/lib/brand";
import { cn } from "@/lib/utils";

type ServiceFleetGridProps = {
  items: ServiceFleetItem[];
};

function toCarModel(item: ServiceFleetItem): CarModel {
  return {
    slug: item.name.toLowerCase().replace(/\s+/g, "-"),
    name: item.name,
    brand: "Al Fareed",
    category: "luxury",
    seats: item.seats,
    transmission: item.transmission === "Manual" ? "Manual" : "Automatic",
    fuel: "Petrol",
    priceDay: item.priceDay,
    priceMonth: item.priceDay * 22,
    image: item.image,
    imageAlt: item.imageAlt,
    badge: item.tag,
  };
}

function FleetCard({ item }: { item: ServiceFleetItem }) {
  const [inquireOpen, setInquireOpen] = useState(false);
  const [showAlt, setShowAlt] = useState(false);
  const car = toCarModel(item);
  const hasAlt = Boolean(item.imageAlt && item.imageAlt !== item.image);
  const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    `Hi, I want to inquire about ${item.name} rental.`,
  )}`;

  function toggleAltImage() {
    if (hasAlt) setShowAlt((value) => !value);
  }

  return (
    <>
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border-2 border-secondary bg-white shadow-[0_10px_30px_rgba(14,28,46,0.06)] transition duration-500 hover:-translate-y-1">
        <div
          className="relative aspect-[16/10] cursor-pointer overflow-hidden bg-transparent sm:aspect-[16/9]"
          onMouseEnter={() => hasAlt && setShowAlt(true)}
          onMouseLeave={() => setShowAlt(false)}
          onClick={toggleAltImage}
          role={hasAlt ? "button" : undefined}
          tabIndex={hasAlt ? 0 : undefined}
          aria-label={hasAlt ? `View alternate image of ${item.name}` : undefined}
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            className={cn(
              "object-contain p-1 transition duration-500 sm:p-1.5",
              hasAlt && showAlt ? "scale-105 opacity-0" : "opacity-100",
              !hasAlt && "group-hover:scale-105",
            )}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {hasAlt ? (
            <Image
              src={item.imageAlt!}
              alt={`${item.name} alternate`}
              fill
              className={cn(
                "object-contain p-1 transition duration-500 sm:p-1.5",
                showAlt ? "scale-105 opacity-100" : "opacity-0",
              )}
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : null}
          <span className="absolute left-3 top-3 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-primary">
            {item.tag}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-heading text-lg font-semibold sm:text-xl">{item.name}</h3>
          <div className="mt-2 flex gap-3 text-xs text-muted">
            <span>{item.seats} Seats</span>
            <span className="text-primary/25">·</span>
            <span>{item.transmission}</span>
          </div>
          <p className="mt-4 text-sm font-semibold text-primary">
            {formatPrice(item.priceDay)}
            <span className="font-normal text-muted"> / day</span>
          </p>

          <div className="mt-auto grid grid-cols-3 gap-2 pt-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-[#25D366] bg-[#25D366]/10 px-1 text-[11px] font-semibold text-[#128C7E] transition hover:bg-[#25D366] hover:!text-white sm:text-xs"
            >
              WhatsApp
            </a>
            <a
              href={`tel:${brand.phone}`}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-secondary bg-secondary/10 px-1 text-[11px] font-semibold text-secondary transition hover:bg-secondary hover:!text-white sm:text-xs"
            >
              Call
            </a>
            <button
              type="button"
              onClick={() => setInquireOpen(true)}
              className="inline-flex min-h-11 items-center justify-center rounded-xl border-2 border-accent bg-accent/15 px-1 text-[11px] font-semibold text-primary transition hover:bg-accent sm:text-xs"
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

export function ServiceFleetGrid({ items }: ServiceFleetGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, index) => (
        <Reveal key={item.name} delay={Math.min(index, 5) * 80}>
          <FleetCard item={item} />
        </Reveal>
      ))}
    </div>
  );
}
