"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LuArrowRight, LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const CITY_CARDS = [
  {
    slug: "islamabad",
    name: "Islamabad",
    tag: "Capital Hub · All Sectors",
    image: "/images/cities/islamabad.webp",
  },
  {
    slug: "rawalpindi",
    name: "Rawalpindi",
    tag: "Head Office · British Homes",
    image: "/images/cities/rawalpindi.webp",
  },
  {
    slug: "f-7-islamabad",
    name: "F-7 Islamabad",
    tag: "Jinnah Super & F-7/1–F-7/4",
    image: "/services/islamabad.webp",
  },
  {
    slug: "f-6-islamabad",
    name: "F-6 Islamabad",
    tag: "Super Market & Kohsar",
    image: "/images/hero-islamabad.webp",
  },
  {
    slug: "blue-area",
    name: "Blue Area",
    tag: "Corporate & Jinnah Avenue",
    image: "/images/cities/islamabad.webp",
  },
  {
    slug: "f-8-islamabad",
    name: "F-8 Islamabad",
    tag: "Markaz & District Courts",
    image: "/services/islamabad.webp",
  },
  {
    slug: "dha-islamabad",
    name: "DHA Islamabad",
    tag: "Phases 1–5 & GT Road",
    image: "/images/hero-islamabad.webp",
  },
  {
    slug: "bahria-town",
    name: "Bahria Town",
    tag: "Phases 1–8 · Civic Center",
    image: "/images/cities/rawalpindi.webp",
  },
  {
    slug: "saddar-rawalpindi",
    name: "Saddar Rawalpindi",
    tag: "Cantt, Mall Rd & Chaklala",
    image: "/images/cities/rawalpindi.webp",
  },
  {
    slug: "islamabad-airport",
    name: "Islamabad Airport",
    tag: "24/7 ISB Meet & Greet",
    image: "/images/services/service-airport.webp",
  },
  {
    slug: "gulberg-greens",
    name: "Gulberg Greens",
    tag: "Expressway & Farmhouses",
    image: "/services/islamabad.webp",
  },
  {
    slug: "g-11-islamabad",
    name: "G-11 Islamabad",
    tag: "Markaz & Srinagar Hwy",
    image: "/images/hero-islamabad.webp",
  },
] as const;

export function HomeCoverage() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  function updateScrollState() {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, []);

  function scrollByDirection(dir: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.72, 280);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  }

  function jumpToCity(index: number) {
    setActiveIndex(index);
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.children[index] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  }

  return (
    <section
      className={`font-[family-name:var(--font-poppins)] bg-white py-16 sm:py-20 lg:py-24`}
    >
      <Container className="max-w-[1200px]">
        {/* Header Row + Navigation Arrows */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Twin-City Focus
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-tight text-[#111111] sm:text-4xl lg:text-[42px]">
                Serving Islamabad, Rawalpindi &amp; Key Sectors
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Fast local dispatch from our Rawalpindi head office across F-6, F-7, F-8, Blue Area,
                G-11, G-13, B-17, DHA, Bahria Town, Gulberg Greens, PWD, Saddar, and ISB Airport —
                plus northern tours and intercity trips on request.{" "}
                <Link href="/city-services" className="font-semibold text-secondary hover:underline">
                  View all 31 locations →
                </Link>
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                aria-label="Previous cities"
                onClick={() => scrollByDirection(-1)}
                disabled={!canScrollLeft}
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200",
                  canScrollLeft
                    ? "border-neutral-200 bg-white text-primary hover:border-primary hover:bg-primary hover:text-white active:scale-95"
                    : "cursor-not-allowed border-neutral-100 bg-neutral-50 text-neutral-300",
                )}
              >
                <LuChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Next cities"
                onClick={() => scrollByDirection(1)}
                disabled={!canScrollRight}
                className={cn(
                  "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-200",
                  canScrollRight
                    ? "border-neutral-200 bg-white text-primary hover:border-primary hover:bg-primary hover:text-white active:scale-95"
                    : "cursor-not-allowed border-neutral-100 bg-neutral-50 text-neutral-300",
                )}
              >
                <LuChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Interactive City Quick-Jump Pills */}
          <div className="mt-7 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {CITY_CARDS.map((city, index) => (
              <button
                key={city.slug}
                type="button"
                onClick={() => jumpToCity(index)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-200",
                  activeIndex === index
                    ? "border-primary bg-primary text-white"
                    : "border-neutral-200 bg-white text-neutral-600 hover:border-primary/40 hover:text-primary",
                )}
              >
                {city.name}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Horizontal Snap-Scroll Gallery */}
        <Reveal delay={100}>
          <div
            ref={scrollerRef}
            onScroll={updateScrollState}
            className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-5 [&::-webkit-scrollbar]:hidden"
          >
            {CITY_CARDS.map((city, index) => (
              <Link
                key={city.slug}
                href={`/rent-a-car/${city.slug}`}
                onMouseEnter={() => setActiveIndex(index)}
                className="group relative flex w-[76vw] max-w-[270px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-neutral-200/80 bg-white p-2.5 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-neutral-300 hover:shadow-[0_18px_40px_rgba(0,0,0,0.08)] sm:w-[260px]"
              >
                {/* City Image */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-neutral-200">
                  <Image
                    src={city.image}
                    alt={`${city.name} car rental`}
                    fill
                    unoptimized
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="270px"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60"
                    aria-hidden="true"
                  />
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between gap-3 px-2 pb-1.5 pt-3.5">
                  <div className="min-w-0">
                    <h3 className="truncate text-lg font-semibold text-primary transition-colors group-hover:text-secondary">
                      {city.name}
                    </h3>
                    <p className="truncate text-xs text-neutral-500">{city.tag}</p>
                  </div>

                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-primary transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-accent group-hover:text-primary"
                    aria-hidden="true"
                  >
                    <LuArrowRight className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}