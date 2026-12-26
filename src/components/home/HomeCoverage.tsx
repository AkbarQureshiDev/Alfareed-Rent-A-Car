"use client";

import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const CITY_CARDS = [
  {
    slug: "islamabad",
    name: "Islamabad",
    tag: "The Capital City",
    image: "/images/cities/islamabad.webp",
  },
  {
    slug: "rawalpindi",
    name: "Rawalpindi",
    tag: "Twin City",
    image: "/images/cities/rawalpindi.webp",
  },
  {
    slug: "lahore",
    name: "Lahore",
    tag: "City of Heritage",
    image: "/images/cities/lahore.webp",
  },
  {
    slug: "karachi",
    name: "Karachi",
    tag: "City of Opportunities",
    image: "/images/cities/karachi.webp",
  },
  {
    slug: "faisalabad",
    name: "Faisalabad",
    tag: "City of Industry",
    image: "/images/cities/faisalabad.webp",
  },
  {
    slug: "multan",
    name: "Multan",
    tag: "City of Saints",
    image: "/images/cities/multan.webp",
  },
  {
    slug: "peshawar",
    name: "Peshawar",
    tag: "City of Culture",
    image: "/images/cities/peshawar.webp",
  },
  {
    slug: "abbottabad",
    name: "Abbottabad",
    tag: "Gateway to North",
    image: "/images/cities/abbottabad.webp",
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
      className={`${poppins.className} bg-white py-16 sm:py-20 lg:py-24`}
    >
      <Container className="max-w-[1200px]">
        {/* Header Row + Navigation Arrows */}
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Our Coverage
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-tight text-[#111111] sm:text-4xl lg:text-[42px]">
                Serving Major Cities Across Pakistan
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                Reliable car rental services in all major cities with professional chauffeurs.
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
                <span className="material-symbols-outlined text-[22px]">chevron_left</span>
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
                <span className="material-symbols-outlined text-[22px]">chevron_right</span>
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

                  {/* Subtle Brand Badge */}
                  <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-white/95 shadow-sm backdrop-blur-sm">
                    <Image
                      src="/logo.png"
                      alt="Al Fareed"
                      width={24}
                      height={24}
                      unoptimized
                      className="h-5 w-5 object-contain"
                    />
                  </span>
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
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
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