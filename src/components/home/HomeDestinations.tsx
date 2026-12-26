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

const DESTINATIONS = [
  {
    name: "Hunza",
    meta: "Nature's Paradise",
    desc: "Karimabad, Attabad Lake & Passu Cones with experienced mountain chauffeurs.",
    tag: "Northern Tour",
    href: "/rent-a-car/hunza",
    image: "/images/tours/hunza.webp",
  },
  {
    name: "Skardu",
    meta: "Heaven on Earth",
    desc: "Shangrila, Deosai Plains & Cold Desert drives in 4x4 SUVs and Prado fleets.",
    tag: "4x4 Ready",
    href: "/rent-a-car/skardu",
    image: "/images/tours/skardu.webp",
  },
  {
    name: "Naran",
    meta: "Mountain Beauty",
    desc: "Saif-ul-Malook, Babusar Top & Kaghan Valley family-friendly road trips.",
    tag: "Family Favorite",
    href: "/rent-a-car/naran",
    image: "/images/tours/naran.webp",
  },
  {
    name: "Swat",
    meta: "Valley of Peace",
    desc: "Malam Jabba, Kalam & Mingora comfort rides departing daily from Islamabad.",
    tag: "Scenic Route",
    href: "/rent-a-car/swat",
    image: "/images/tours/swat.webp",
  },
] as const;

export function HomeDestinations() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className={`${poppins.className} bg-white py-16 sm:py-20 lg:py-24`}
    >
      <Container className="max-w-[1200px]">
        {/* Header Row */}
        <Reveal>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">
                Explore Pakistan
              </p>
              <h2 className="mt-3 text-3xl font-semibold leading-[1.1] tracking-tight text-[#111111] sm:text-4xl lg:text-[42px]">
                Tours Across Beautiful Destinations
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600 sm:text-base">
                From northern areas to cultural cities, travel in comfort with our professional
                drivers.
              </p>
            </div>

            <Link
              href="/city-services"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#111111] px-5 py-3 text-sm font-semibold !text-white transition-all duration-200 hover:bg-neutral-800 active:scale-[0.98]"
            >
              <span>Explore Tours</span>
              <span
                className="material-symbols-outlined text-[18px] transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>
        </Reveal>

        {/* Interactive Expanding Destination Cards */}
        <Reveal delay={80}>
          <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 lg:flex lg:h-[440px] lg:flex-row lg:gap-4">
            {DESTINATIONS.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    "group relative min-h-[260px] overflow-hidden rounded-3xl bg-neutral-200 transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] sm:min-h-[300px] lg:min-h-0",
                    isActive ? "lg:flex-[2.2]" : "lg:flex-[1]",
                  )}
                >
                  {/* Background Image */}
                  <Image
                    src={item.image}
                    alt={`${item.name} car rental tours`}
                    fill
                    className={cn(
                      "object-cover object-center transition-transform duration-700 ease-out",
                      isActive ? "scale-105" : "scale-100 group-hover:scale-105",
                    )}
                    sizes={
                      isActive
                        ? "(max-width: 1024px) 100vw, 48vw"
                        : "(max-width: 1024px) 50vw, 22vw"
                    }
                  />

                  {/* Clean Gradient Overlay */}
                  <div
                    className={cn(
                      "absolute inset-0 bg-gradient-to-t transition-opacity duration-500",
                      isActive
                        ? "from-black/85 via-black/30 to-transparent"
                        : "from-black/75 via-black/20 to-transparent",
                    )}
                    aria-hidden="true"
                  />

                  {/* Top Tag Badge */}
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between sm:left-5 sm:top-5">
                    <span
                      className={cn(
                        "rounded-full px-3 py-1 text-[11px] font-semibold backdrop-blur-md transition-all duration-300",
                        isActive
                          ? "bg-white text-[#111111]"
                          : "bg-black/40 text-white",
                      )}
                    >
                      {item.tag}
                    </span>

                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#111111] shadow-sm transition-all duration-300",
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "lg:-translate-y-1 lg:opacity-0",
                      )}
                      aria-hidden="true"
                    >
                      <span className="material-symbols-outlined text-[18px]">
                        north_east
                      </span>
                    </span>
                  </div>

                  {/* Bottom Content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                      {item.meta}
                    </p>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      {item.name}
                    </h3>

                    {/* Smooth Reveal Description on Active Card */}
                    <div
                      className={cn(
                        "grid transition-all duration-300 ease-out",
                        isActive
                          ? "mt-2 grid-rows-[1fr] opacity-100"
                          : "lg:mt-0 lg:grid-rows-[0fr] lg:opacity-0",
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-md text-sm leading-relaxed text-white/85">
                          {item.desc}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                          <span className="border-b border-white/50 pb-0.5">
                            View {item.name} tours
                          </span>
                          <span aria-hidden="true">→</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}