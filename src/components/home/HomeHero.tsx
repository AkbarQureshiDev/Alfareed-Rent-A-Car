"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { Container } from "@/components/ui/Container";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

const STATS = [
  { value: "Since 2018", label: "Serving twin cities" },
  { value: "48", label: "Verified fleet models" },
  { value: "24/7", label: "WhatsApp & dispatch" },
] as const;

const SLIDE_DURATION_MS = 5000;

const SLIDES = [
  {
    eyebrow: "Chauffeur Service · Since 2018",
    title: (
      <>
        Chauffeur-Driven
        <br />
        Car Rental in
        <br />
        Islamabad &amp; Rawalpindi
      </>
    ),
    description:
      "Comfortable car rental services with 48 maintained economy, sedan, SUV, luxury, and group vehicles starting from PKR 4,000/day — trained drivers and 24/7 WhatsApp booking.",
    image: "/images/hero-home.webp",
    alt: "Al Fareed Rental Car chauffeur-driven sedans and SUVs ready for service in Islamabad and Rawalpindi",
    action: "Book a Car",
    href: `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(`Hello ${brand.name}, I want to book a chauffeur-driven car.`)}`,
    secondary: "View Our Cars",
    secondaryHref: "/cars",
    external: true,
  },
  {
    eyebrow: "Islamabad & Rawalpindi",
    title: (
      <>
        City rides,
        <br />
        made easy.
      </>
    ),
    description:
      "Move between Islamabad and Rawalpindi with a comfortable car and a professional driver, for airport pickups, meetings, and everyday travel.",
    image: "/images/hero-islamabad.webp",
    alt: "Islamabad city skyline and Margalla Hills served by Al Fareed Rental Car",
    action: "Book a Car",
    href: "/rent-a-car/islamabad",
    secondary: "Airport Transfers",
    secondaryHref: "/services/airport-pick-drop",
  },
  {
    eyebrow: "Weddings & Special Events",
    title: (
      <>
        Make an entrance.
        <br />
        Enjoy the day.
      </>
    ),
    description:
      "Choose an elegant ride for your wedding, family celebration, or special event. Tell us your date and we’ll help plan the journey.",
    image: "/images/services/service-wedding.webp",
    alt: "Wedding car rental for a special occasion",
    action: "Plan Wedding Ride",
    href: "/services/wedding-car-rental",
    secondary: "View Our Cars",
    secondaryHref: "/cars",
  },
  {
    eyebrow: "Tours Across Pakistan",
    title: (
      <>
        Take the scenic
        <br />
        route north.
      </>
    ),
    description:
      "Travel to Murree, Naran, Hunza, and other northern destinations with room for your people and luggage.",
    image: "/images/tours/hunza.webp",
    alt: "Scenic road to Hunza and Pakistan northern destinations — Al Fareed Rental Car SUV tours",
    action: "Explore Tours",
    href: "/city-services",
    secondary: "View Our Cars",
    secondaryHref: "/cars",
  },
  {
    eyebrow: "Airport Pick & Drop",
    title: (
      <>
        Travel in comfort.
        <br />
        Arrive in style.
      </>
    ),
    description:
      "Book comfortable airport pickup and drop services in Islamabad and Rawalpindi (ISB Airport) with flight tracking, meet & greet, and professional chauffeurs.",
    image: "/images/services/service-airport.webp",
    alt: "24/7 airport pickup and drop service in Islamabad and Rawalpindi (ISB)",
    action: "Book Transfer",
    href: "/services/airport-pick-drop",
    secondary: "View Our Cars",
    secondaryHref: "/cars",
  },
] as const;

export function HomeHero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<number | null>(null);

  const goTo = useCallback((index: number) => {
    const wrapped = (index + SLIDES.length) % SLIDES.length;
    setActive(wrapped);
    const track = trackRef.current;
    track?.scrollTo({
      left: wrapped * track.clientWidth,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      const track = trackRef.current;
      if (!track || document.hidden || dragStart.current !== null || track.matches(":focus-within")) {
        return;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const current = Math.round(track.scrollLeft / track.clientWidth);
      goTo(current + 1);
    }, SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [goTo, paused]);

  return (
    <section
      aria-label="Al Fareed car rental highlights"
      className={cn(
        "group/hero relative overflow-hidden bg-black outline-none font-[family-name:var(--font-poppins)]",
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") goTo(active + 1);
        if (e.key === "ArrowLeft") goTo(active - 1);
      }}
      tabIndex={0}
    >
      <div
        ref={trackRef}
        className="hero-slider-track flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        onScroll={(event) => {
          const track = event.currentTarget;
          if (!track.clientWidth) return;
          const index = Math.round(track.scrollLeft / track.clientWidth);
          setActive(Math.min(Math.max(index, 0), SLIDES.length - 1));
        }}
        onPointerDown={(event) => {
          dragStart.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (dragStart.current === null) return;
          const delta = dragStart.current - event.clientX;
          if (Math.abs(delta) > 60) goTo(active + (delta > 0 ? 1 : -1));
          dragStart.current = null;
        }}
        onPointerCancel={() => {
          dragStart.current = null;
        }}
      >
        {SLIDES.map((slide, index) => {
          const isCurrent = index === active;

          return (
            <article
              key={slide.eyebrow}
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${SLIDES.length}`}
              className="relative flex min-h-[540px] w-full shrink-0 snap-start items-center py-14 sm:min-h-[600px] sm:py-16 lg:min-h-[640px]"
            >
              {/* Background Image + Balanced Dark Overlay */}
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "low"}
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="100vw"
                  className={cn(
                    "object-cover object-center transition-transform duration-[6000ms] ease-out",
                    isCurrent ? "scale-[1.03]" : "scale-100",
                  )}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />
              </div>

              {/* Content Container aligned to max-w-[1200px] */}
              <Container className="relative z-10 mx-auto w-full max-w-[1200px]">
                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                  <div className="flex max-w-4xl flex-col items-center text-center text-white sm:items-start sm:text-left">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80 sm:text-xs">
                      {slide.eyebrow}
                    </p>

                    {index === 0 ? (
                      <h1 className="mt-4 max-w-4xl font-heading text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-[68px]">
                        {slide.title}
                      </h1>
                    ) : (
                      <h2 className="mt-4 max-w-4xl font-heading text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.03em] text-white sm:text-6xl lg:text-[68px]">
                        {slide.title}
                      </h2>
                    )}

                    <p className="mt-5 max-w-2xl text-[14px] leading-relaxed text-white/80 sm:text-[15px]">
                      {slide.description}
                    </p>

                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                      {"external" in slide && slide.external ? (
                        <a
                          href={slide.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex items-center gap-2 rounded-[8px] bg-[#FFF000] px-5 py-3 text-sm font-bold !text-black transition hover:bg-[#e6d800]"
                        >
                          <span className="font-bold text-black">{slide.action}</span>
                          <FiArrowRight className="h-4 w-4 text-black transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                        </a>
                      ) : (
                        <Link
                          href={slide.href}
                          className="group/btn inline-flex items-center gap-2 rounded-[8px] bg-[#FFF000] px-5 py-3 text-sm font-bold !text-black transition hover:bg-[#e6d800]"
                        >
                          <span className="font-bold text-black">{slide.action}</span>
                          <FiArrowRight className="h-4 w-4 text-black transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                        </Link>
                      )}

                      <Link
                        href={slide.secondaryHref}
                        className="group/sec inline-flex items-center gap-2 rounded-[8px] border border-white/15 bg-[#121315]/80 px-5 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:border-white/30 hover:bg-[#1b1c1f]"
                      >
                        <span className="font-bold">{slide.secondary}</span>
                        <FiArrowRight className="h-4 w-4 text-white/80 transition-transform duration-200 group-hover/sec:translate-x-0.5" />
                      </Link>
                    </div>

                    {/* Stats hidden on mobile, visible on sm+ */}
                    <div className="mt-8 hidden flex-wrap items-center divide-x divide-white/20 sm:flex">
                      {STATS.map((stat, idx) => (
                        <div
                          key={stat.label}
                          className={cn(
                            "pr-6 sm:pr-8",
                            idx > 0 && "pl-6 sm:pl-8",
                          )}
                        >
                          <div className="text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
                            {stat.value}
                          </div>
                          <div className="mt-0.5 text-xs text-white/70 sm:text-[13px]">
                            {stat.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Slide Dots hidden on mobile, visible on sm+ */}
                  <div
                    className="hidden items-center gap-2 sm:flex"
                    role="tablist"
                    aria-label="Choose hero slide"
                  >
                    {SLIDES.map((s, i) => (
                      <button
                        key={s.eyebrow}
                        type="button"
                        role="tab"
                        aria-selected={i === active}
                        aria-label={`Go to slide ${i + 1}: ${s.eyebrow}`}
                        onClick={() => goTo(i)}
                        className={cn(
                          "h-1.5 rounded-full transition-all duration-300",
                          i === active ? "w-7 bg-[#FFF000]" : "w-2 bg-white/35 hover:bg-white/65",
                        )}
                      />
                    ))}
                  </div>
                </div>
              </Container>
            </article>
          );
        })}
      </div>
    </section>
  );
}