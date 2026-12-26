"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const REASONS = [
  {
    id: "rates",
    icon: "payments",
    title: "Affordable Rates",
    desc: "Transparent pricing with no hidden charges.",
    image: "/images/about-hero-v2.webp",
  },
  {
    id: "punctual",
    icon: "schedule",
    title: "On-Time Service",
    desc: "Punctual pickups you can rely on.",
    image: "/images/tours/naran.webp",
  },
  {
    id: "drivers",
    icon: "verified_user",
    title: "Verified Drivers",
    desc: "Trained, background-checked chauffeurs.",
    image: "/images/tours/hunza.webp",
  },
  {
    id: "clean",
    icon: "cleaning_services",
    title: "Clean Vehicles",
    desc: "Sanitized and inspected before every trip.",
    image: "/images/about-hero-v2.webp",
  },
  {
    id: "support",
    icon: "support_agent",
    title: "24/7 Support",
    desc: "Help whenever you need it, day or night.",
    image: "/images/tours/skardu.webp",
  },
  {
    id: "fleet",
    icon: "workspace_premium",
    title: "Premium Fleet",
    desc: "From economy to luxury SUVs and sedans.",
    image: "/images/tours/hunza.webp",
  },
] as const;

const STATS = [
  { icon: "groups", value: "5000+", label: "Happy Customers" },
  { icon: "directions_car", value: "100+", label: "Vehicles in Fleet" },
  { icon: "verified_user", value: "99%", label: "On-Time Rate" },
] as const;

export function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = REASONS[activeIndex];

  return (
    <section
      className={`${poppins.className} bg-white py-16 sm:py-20 lg:py-24`}
    >
      <Container className="max-w-[1200px]">
        {/* Top Row: Editorial Intro + Stats | Clean Photo */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
              Why Choose Us
            </p>

            <h2 className="mt-4 text-3xl font-semibold leading-[1.08] tracking-tight text-[#111111] sm:text-4xl lg:text-[42px]">
              Your Comfort, Our Priority
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-neutral-600">
              From airport runs to northern tours, Al Fareed keeps every journey smooth, safe, and
              on time.
            </p>

            {/* Keeps original project font (font-sans / font-heading) */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-neutral-200 pt-6 font-sans">
              {STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-[#111111]">
                    <span className="material-symbols-outlined text-[20px]">
                      {stat.icon}
                    </span>
                    <span className="font-heading text-xl font-semibold sm:text-2xl">
                      {stat.value}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-7">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-neutral-200">
              <Image
                key={`${active.id}-${active.image}`}
                src={active.image}
                alt={active.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </Reveal>
        </div>

        {/* 6 Interactive Reason Cards (after stats) */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <Reveal key={item.id} delay={120 + index * 40}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-pressed={isActive}
                  className={cn(
                    "flex h-full w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 sm:p-6",
                    isActive
                      ? "border-primary bg-white shadow-[0_8px_24px_rgba(0,0,0,0.08)]"
                      : "border-neutral-200 bg-white/70 hover:border-neutral-300 hover:bg-white",
                  )}
                >
                  <div>
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors",
                        isActive
                          ? "bg-accent text-primary"
                          : "bg-neutral-100 text-primary",
                      )}
                    >
                      <span className="material-symbols-outlined text-[20px]">
                        {item.icon}
                      </span>
                    </span>
                    <h3 className="mt-4 text-base font-semibold text-[#111111]">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                    {item.desc}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Bottom Reservation Bar */}
        <Reveal delay={260}>
          <div className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <p className="text-sm font-medium text-[#111111] sm:text-[15px]">
              Your next journey begins with a single reservation.
            </p>
            <Link
              href="/contact/"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold !text-white transition hover:bg-primary/90"
            >
              <span>Reserve now</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}