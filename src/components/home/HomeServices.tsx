import Image from "next/image";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { HiArrowUpRight } from "react-icons/hi2";
import {
  LuBriefcase,
  LuCalendarDays,
  LuCompass,
  LuHeart,
  LuPlaneTakeoff,
  LuRepeat,
} from "react-icons/lu";
import { Reveal } from "@/components/ui/Reveal";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const SERVICES = [
  {
    Icon: LuCompass,
    title: "Tours & Travel",
    text: "Plan a city escape or northern trip from Islamabad and Rawalpindi with a comfortable car and an experienced driver.",
    href: "/city-services",
    image: "/images/services/service-outstation.webp",
    featured: true,
  },
  {
    Icon: LuHeart,
    title: "Wedding Car Rental",
    text: "Arrive in style with elegant cars for baraat, walima, and wedding events in Islamabad and Rawalpindi.",
    href: "/services/wedding-car-rental",
    image: "/images/services/service-wedding.webp",
    featured: true,
  },
  {
    Icon: LuCalendarDays,
    title: "Daily Rental",
    text: "Flexible chauffeur-driven bookings by the day with transparent flat pricing.",
    href: "/services/daily-car-rental",
    image: "/images/services/service-daily.webp",
  },
  {
    Icon: LuRepeat,
    title: "Monthly Rental",
    text: "Long-term plans for families and offices with replacement cover and support.",
    href: "/services/monthly-car-rental",
    image: "/images/services/service-monthly.webp",
  },
  {
    Icon: LuPlaneTakeoff,
    title: "Airport Transfer",
    text: "Meet-and-greet pickups and drop-offs for Islamabad and major airports.",
    href: "/services/airport-pick-drop",
    image: "/images/services/service-airport.webp",
  },
  {
    Icon: LuBriefcase,
    title: "Corporate Rental",
    text: "Priority fleet, clear invoicing, and dedicated support for business teams.",
    href: "/services/corporate-car-rental",
    image: "/images/services/service-corporate.webp",
  },
] as const;

export function HomeServices() {
  return (
    <section
      className={`${poppins.className} bg-white py-16 sm:py-20 lg:py-24`}
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Left-aligned Editorial Header */}
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5C6066]">
                Our Services
              </p>
              <h2 className="mt-3 max-w-[600px] text-3xl font-normal leading-[1.08] tracking-[-0.025em] text-[#141517] sm:text-4xl lg:text-[42px]">
                Tours, weddings &amp; car rental services.
              </h2>
              <p className="mt-4 max-w-[460px] text-[14px] leading-[1.6] text-[#61656B] sm:text-[15px]">
                Chauffeur-driven travel tailored for Islamabad, Rawalpindi, and nationwide routes.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/services/weekly-car-rental/"
                className="inline-flex items-center rounded-full border border-black/15 px-4 py-2 text-xs font-medium text-[#141517] transition hover:border-secondary hover:text-secondary"
              >
                Weekly Rental
              </Link>
              <Link
                href="/services/hotel-transfer/"
                className="inline-flex items-center rounded-full border border-black/15 px-4 py-2 text-xs font-medium text-[#141517] transition hover:border-secondary hover:text-secondary"
              >
                Hotel Transfer
              </Link>
              <Link
                href="/services/"
                className="group inline-flex w-fit items-center gap-1.5 rounded-full border border-[#141517] px-6 py-2.5 text-sm font-semibold text-[#141517] transition-all duration-200 hover:bg-[#141517] hover:!text-white"
              >
                View All Services
                <HiArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* 3-Column Editorial Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {SERVICES.map((item, index) => {
            const Icon = item.Icon;
            return (
              <Reveal key={item.title} delay={index * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-[#F7F7F6]/95 text-left shadow-[0_1px_2px_rgba(0,0,0,0.03)] ring-1 ring-black/[0.05] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_16px_36px_rgba(15,23,42,0.09)]">
                  {/* Top Image */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E5E7EB]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      unoptimized
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    {"featured" in item && item.featured ? (
                      <span className="absolute left-3 top-3 z-10 inline-flex items-center rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-primary shadow-sm">
                        Featured
                      </span>
                    ) : null}
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-black/[0.07] bg-white text-black transition-all duration-200 group-hover:bg-[#141517] group-hover:text-white">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.015em] text-[#141517]">
                          {item.title}
                        </h3>
                      </div>

                      <p className="mt-3 text-[13.5px] leading-[1.6] text-[#6B7280]">
                        {item.text}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-black/[0.06] pt-4">
                      <Link
                        href={item.href}
                        className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-[#141517] transition-colors hover:text-black"
                      >
                        Book Now
                        <HiArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}