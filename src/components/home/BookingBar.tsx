"use client";

import { Poppins } from "next/font/google";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  FiArrowRight,
  FiBriefcase,
  FiCalendar,
  FiCompass,
  FiFlag,
  FiHeart,
  FiMapPin,
  FiNavigation,
  FiTruck,
  FiUser,
} from "react-icons/fi";
import { carModels, cities } from "@/data";
import { trackEvent } from "@/lib/analytics";
import { brand, formatPrice } from "@/lib/brand";
import { cn } from "@/lib/utils";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const locationOptions = cities.filter(
  (city) => city.type === "primary" || city.type === "tourist" || city.type === "local",
);

const CATEGORIES = [
  "Economy (from PKR 4,000/day)",
  "Standard Sedan (from PKR 5,000/day)",
  "SUV / 4x4 (from PKR 14,000/day)",
  "Luxury / VIP (from PKR 35,000/day)",
  "Hiace / Coaster (from PKR 16,000/day)",
  "Wedding Cars",
] as const;

const SERVICE_TABS = [
  { id: "driver", label: "With Driver", icon: FiUser },
  { id: "tours", label: "Tours & Travel", icon: FiCompass },
  { id: "airport", label: "Airport Transfer", icon: FiNavigation },
  { id: "corporate", label: "Corporate Rental", icon: FiBriefcase },
  { id: "events", label: "Events & Marriage", icon: FiHeart },
] as const;

type BookingBarProps = {
  className?: string;
  variant?: "card" | "hero";
};

type SearchFieldProps = {
  label: string;
  icon: IconType;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  required?: boolean;
  compact?: boolean;
};

function SearchField({
  label,
  icon: Icon,
  value,
  onChange,
  options,
  placeholder,
  required,
  compact,
}: SearchFieldProps) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(() => {
    const query = value.trim().toLowerCase();
    if (!query) return options.slice(0, 10);
    return options.filter((item) => item.toLowerCase().includes(query)).slice(0, 10);
  }, [options, value]);

  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <label className="block min-w-0">
      <span className="mb-1.5 ml-0.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
        {label}
      </span>
      <div className="relative" ref={rootRef}>
        <Icon
          className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[#71717A]"
          aria-hidden="true"
        />
        <input
          id={id}
          type="text"
          value={value}
          required={required}
          placeholder={placeholder}
          autoComplete="off"
          aria-expanded={open}
          onFocus={() => setOpen(true)}
          onChange={(event) => {
            onChange(event.target.value);
            setOpen(true);
          }}
          className={cn(
            "w-full rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] text-sm font-medium text-[#09090B] placeholder:text-[#A1A1AA] outline-none transition-all duration-200 hover:border-[#D4D4D8] focus:border-[#09090B] focus:bg-white focus:ring-2 focus:ring-[#09090B]/10",
            compact ? "py-2.5 pl-10 pr-3" : "py-3 pl-10 pr-4",
          )}
        />
        {open && filtered.length > 0 ? (
          <ul
            role="listbox"
            className="absolute left-0 right-0 z-30 mt-1.5 max-h-52 overflow-y-auto rounded-xl border border-[#E4E4E7] bg-white py-1.5 shadow-[0_12px_32px_rgba(0,0,0,0.08)]"
          >
            {filtered.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  role="option"
                  aria-selected={item === value}
                  className={cn(
                    "w-full px-3.5 py-2.5 text-left text-sm transition hover:bg-[#F4F4F5]",
                    item === value
                      ? "bg-[#F4F4F5] font-semibold text-[#09090B]"
                      : "text-[#3F3F46]",
                  )}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => {
                    onChange(item);
                    setOpen(false);
                  }}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </label>
  );
}

function calcDays(start: string, end: string): number | null {
  if (!start || !end) return null;
  const s = new Date(start);
  const e = new Date(end);
  if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || e < s) return null;
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, diff + 1);
}

export function BookingBar({ className, variant = "hero" }: BookingBarProps) {
  const [tab, setTab] = useState<(typeof SERVICE_TABS)[number]["id"]>("driver");
  const [pickup, setPickup] = useState("Islamabad");
  const [drop, setDrop] = useState("Rawalpindi");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState<string>(CATEGORIES[1]);

  const locationNames = useMemo(() => locationOptions.map((city) => city.name), []);
  const vehicleOptions = useMemo(
    () => [
      ...CATEGORIES,
      ...carModels.map((car) => `${car.name} (${formatPrice(car.priceDay)}/day)`),
    ],
    [],
  );

  const matchedCar = useMemo(() => {
    const clean = selectedVehicle.trim().toLowerCase();
    return carModels.find(
      (car) =>
        `${car.name} (${formatPrice(car.priceDay)}/day)`.toLowerCase() === clean ||
        car.name.toLowerCase() === clean,
    );
  }, [selectedVehicle]);

  const rentalDays = useMemo(() => calcDays(startDate, endDate), [endDate, startDate]);
  const isHero = variant === "hero";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const serviceLabel = SERVICE_TABS.find((item) => item.id === tab)?.label ?? "With Driver";

    trackEvent(
      "form_submit",
      {
        form_name: "booking_bar",
        service_type: serviceLabel,
        pickup_location: pickup.trim() || "Not specified",
        destination: drop.trim() || "Not specified",
        vehicle_slug: matchedCar?.slug,
        rental_days: rentalDays ?? undefined,
        cta_location: isHero ? "hero_booking_bar" : "card_booking_bar",
      },
      { cooldownMs: 5000 },
    );

    const lines = [
      `Hello ${brand.name},`,
      "",
      `I want to book (${serviceLabel}) with these details:`,
      "",
      `Pickup Location: ${pickup.trim() || "Not specified"}`,
      `Destination / Drop: ${drop.trim() || "Not specified"}`,
      `Pick Up Date: ${startDate || "Flexible"}`,
      `Return Date: ${endDate || "Flexible"}`,
      rentalDays ? `Estimated Duration: ${rentalDays} ${rentalDays === 1 ? "day" : "days"}` : null,
      `Vehicle Selection: ${selectedVehicle.trim() || "Any suitable car"}`,
      matchedCar && rentalDays
        ? `Catalog Base Reference (excl. fuel/tolls): ${formatPrice(matchedCar.priceDay * rentalDays)}`
        : null,
      "",
      "Please confirm live availability, fuel/toll terms, and final PKR quote. Thank you!",
    ].filter(Boolean);

    window.open(
      `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <div
      className={cn(
        poppins.className,
        "mx-auto w-full max-w-[1200px] bg-white",
        isHero ? "px-5 py-8 sm:px-8 sm:py-10" : "rounded-2xl p-5 sm:p-7",
        className,
      )}
    >
      {isHero ? (
        <div className="mb-7">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#52525B]">
            Quick Booking
          </p>
          <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-3xl font-medium leading-[1.12] tracking-[-0.02em] text-[#09090B] sm:text-4xl lg:text-[42px]">
                Book your ride instantly.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#52525B] sm:text-[15px]">
                From city trips to long getaways, reserve a chauffeur-driven vehicle
                maintained to the highest standards for your next journey.
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Booking service type"
            className="mt-7 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {SERVICE_TABS.map((item) => {
              const active = tab === item.id;
              const TabIcon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-200",
                    active
                      ? "bg-[#09090B] text-white shadow-sm"
                      : "bg-[#F4F4F5] text-[#18181B] hover:bg-[#E4E4E7]",
                  )}
                >
                  <TabIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="whitespace-nowrap">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="mb-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#52525B]">
            Quick Booking Enquiry
          </p>
          <h2 className="mt-1.5 text-2xl font-medium tracking-[-0.02em] text-[#09090B]">
            Car Rental Inquiry
          </h2>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className={cn(
          isHero
            ? "grid grid-cols-1 gap-3.5 rounded-2xl border border-[#F0F0F2] bg-white p-4 sm:grid-cols-2 lg:grid-cols-[repeat(5,minmax(0,1fr))_auto] lg:items-end lg:p-5"
            : "space-y-4 bg-white",
        )}
      >
        <SearchField
          label="Pickup Location"
          icon={FiMapPin}
          value={pickup}
          onChange={setPickup}
          options={locationNames}
          placeholder="Islamabad"
          required
          compact={isHero}
        />

        <SearchField
          label="Drop / Destination"
          icon={FiFlag}
          value={drop}
          onChange={setDrop}
          options={locationNames}
          placeholder="Rawalpindi"
          required
          compact={isHero}
        />

        <label className="block min-w-0">
          <span className="mb-1.5 ml-0.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
            Pickup Date
          </span>
          <div className="relative">
            <FiCalendar
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
              aria-hidden="true"
            />
            <input
              type="date"
              value={startDate}
              onChange={(e) => {
                const nextStart = e.target.value;
                setStartDate(nextStart);
                if (endDate && nextStart && endDate < nextStart) {
                  setEndDate(nextStart);
                }
              }}
              className={cn(
                "w-full min-w-0 rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] pl-10 pr-3 text-sm font-medium text-[#09090B] outline-none transition-all duration-200 hover:border-[#D4D4D8] focus:border-[#09090B] focus:bg-white focus:ring-2 focus:ring-[#09090B]/10",
                isHero ? "py-2.5" : "py-3",
              )}
            />
          </div>
        </label>

        <label className="block min-w-0">
          <span className="mb-1.5 ml-0.5 block text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
            Return Date
          </span>
          <div className="relative">
            <FiCalendar
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717A]"
              aria-hidden="true"
            />
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
              className={cn(
                "w-full min-w-0 rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] pl-10 pr-3 text-sm font-medium text-[#09090B] outline-none transition-all duration-200 hover:border-[#D4D4D8] focus:border-[#09090B] focus:bg-white focus:ring-2 focus:ring-[#09090B]/10",
                isHero ? "py-2.5" : "py-3",
              )}
            />
          </div>
        </label>

        <SearchField
          label="Vehicle / Class"
          icon={FiTruck}
          value={selectedVehicle}
          onChange={setSelectedVehicle}
          options={vehicleOptions}
          placeholder="Select vehicle"
          required
          compact={isHero}
        />

        <button
          type="submit"
          className={cn(
            "inline-flex items-center justify-center gap-2 rounded-full bg-[#09090B] text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#27272A] active:scale-[0.99]",
            isHero
              ? "mt-1 min-h-[44px] w-full px-6 py-2.5 lg:mt-0 lg:min-w-[170px] lg:self-end"
              : "mt-2 w-full py-3.5",
          )}
        >
          {isHero ? "WhatsApp Quote" : "Send on WhatsApp"}
          <FiArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>

        {matchedCar && rentalDays ? (
          <p className="col-span-full pt-1 text-xs text-[#52525B]">
            Base catalog reference for{" "}
            <strong className="font-semibold text-[#09090B]">{matchedCar.name}</strong> (
            {rentalDays} {rentalDays === 1 ? "day" : "days"}):{" "}
            <strong className="font-semibold text-[#09090B]">
              {formatPrice(matchedCar.priceDay * rentalDays)}
            </strong>{" "}
            — chauffeur included; fuel, tolls &amp; outstation charges confirmed on WhatsApp.
          </p>
        ) : null}
      </form>
    </div>
  );
}