"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import {
  LuArrowRight,
  LuAward,
  LuBanknote,
  LuCarFront,
  LuClock,
  LuHeadphones,
  LuShieldCheck,
  LuSparkles,
  LuUsers,
} from "react-icons/lu";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const HERO_IMAGE = "/images/about-hero-v2.webp";

const REASONS = [
  {
    id: "rates",
    Icon: LuBanknote,
    title: "Affordable Rates",
    desc: "Transparent pricing with no hidden charges.",
  },
  {
    id: "punctual",
    Icon: LuClock,
    title: "On-Time Service",
    desc: "Punctual pickups you can rely on.",
  },
  {
    id: "drivers",
    Icon: LuShieldCheck,
    title: "Verified Drivers",
    desc: "Trained, background-checked chauffeurs.",
  },
  {
    id: "clean",
    Icon: LuSparkles,
    title: "Clean Vehicles",
    desc: "Sanitized and inspected before every trip.",
  },
  {
    id: "support",
    Icon: LuHeadphones,
    title: "24/7 Support",
    desc: "Help whenever you need it, day or night.",
  },
  {
    id: "fleet",
    Icon: LuAward,
    title: "Premium Fleet",
    desc: "From economy to luxury SUVs and sedans.",
  },
] as const;

const STATS = [
  { Icon: LuUsers, value: "5000+", label: "Happy Customers" },
  { Icon: LuCarFront, value: "100+", label: "Vehicles in Fleet" },
  { Icon: LuShieldCheck, value: "99%", label: "On-Time Rate" },
] as const;

export function WhyChooseUs() {
  const [activeIndex, setActiveIndex] = useState(0);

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
              {STATS.map(({ Icon, value, label }) => (
                <div key={label} className="flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-[#111111]">
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="font-heading text-xl font-semibold sm:text-2xl">
                      {value}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500">{label}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-7">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-neutral-200">
              <Image
                src={HERO_IMAGE}
                alt="Al Fareed Car Rental"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </Reveal>
        </div>

        {/* 6 Interactive Reason Cards (after stats) */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map(({ id, Icon, title, desc }, index) => {
            const isActive = index === activeIndex;
            return (
              <Reveal key={id} delay={120 + index * 40}>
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
                    <Icon
                      className="h-6 w-6 text-primary"
                      aria-hidden="true"
                    />
                    <h3 className="mt-4 text-base font-semibold text-[#111111]">
                      {title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-neutral-500">
                    {desc}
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
              <LuArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}