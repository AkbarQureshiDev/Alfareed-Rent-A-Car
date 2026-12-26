import Image from "next/image";
import Link from "next/link";
import type { CarModel } from "@/types";
import { formatPrice } from "@/lib/brand";

type RelatedRecommendationsProps = {
  car: CarModel;
  relatedCars: CarModel[];
};

type ServiceLink = { href: string; title: string; text: string; icon: string };
type GuideLink = { href: string; title: string; text: string; icon: string };

function getRecommendedServices(car: CarModel): ServiceLink[] {
  if (car.category === "luxury" || car.category === "executive-suv") {
    return [
      {
        href: "/services/wedding-car-rental",
        title: "Wedding Car Rental",
        text: "Decorated Baraat, Walima & Nikkah arrivals with uniformed chauffeurs.",
        icon: "favorite",
      },
      {
        href: "/services/executive-car-rental",
        title: "Executive Chauffeur Service",
        text: "VIP, diplomatic, and C-suite travel with discreet protocol drivers.",
        icon: "workspace_premium",
      },
      {
        href: "/services/airport-pick-drop",
        title: "VIP Airport Pick & Drop",
        text: "Tracked ISB arrivals with name-board meet & greet 24/7.",
        icon: "flight_land",
      },
    ];
  }

  if (car.category === "group-travel") {
    return [
      {
        href: "/services/airport-pick-drop",
        title: "Group Airport Transfers",
        text: "Spacious pickups for families and delegations carrying extra luggage.",
        icon: "airport_shuttle",
      },
      {
        href: "/services/wedding-car-rental",
        title: "Wedding Guest Shuttles",
        text: "Coordinated hotel-to-marquee transport for outstation guests.",
        icon: "groups",
      },
      {
        href: "/services/corporate-car-rental",
        title: "Corporate Retreats & Summits",
        text: "Multi-vehicle transport with monthly billing for approved accounts.",
        icon: "business_center",
      },
    ];
  }

  if (car.category === "premium" || car.category === "suv-hybrid") {
    return [
      {
        href: "/services/daily-car-rental",
        title: "Daily SUV Rental",
        text: "Weekend getaways, business days, and family trips with driver.",
        icon: "today",
      },
      {
        href: "/services/monthly-car-rental",
        title: "Monthly Rental Plans",
        text: "Long-term corporate and family plans with routine maintenance included.",
        icon: "calendar_month",
      },
      {
        href: "/services/corporate-car-rental",
        title: "Corporate & NGO Accounts",
        text: "Field-ready SUVs for project visits and consolidated monthly invoicing.",
        icon: "business_center",
      },
    ];
  }

  return [
    {
      href: "/services/daily-car-rental",
      title: "Daily Car Rental",
      text: "Affordable 1-day chauffeur bookings for city errands and meetings.",
      icon: "today",
    },
    {
      href: "/services/monthly-car-rental",
      title: "Monthly Car Rental",
      text: "Structured 30-day plans for commuters, offices, and relocating families.",
      icon: "calendar_month",
    },
    {
      href: "/services/airport-pick-drop",
      title: "Airport Pick & Drop",
      text: "Punctual Islamabad Airport transfers with live flight monitoring.",
      icon: "flight_land",
    },
  ];
}

function getDestinationGuides(car: CarModel): GuideLink[] {
  const northernReady =
    car.category === "premium" ||
    car.category === "executive-suv" ||
    car.category === "group-travel" ||
    car.slug === "kia-sportage" ||
    car.slug === "hyundai-tucson" ||
    car.slug === "haval-h6" ||
    car.slug === "oshan-x7";

  if (northernReady) {
    return [
      {
        href: "/blog/northern-areas-suv-guide",
        title: "Northern Areas SUV Guide",
        text: "What to know before booking a vehicle for Hunza, Naran, or Skardu.",
        icon: "terrain",
      },
      {
        href: "/rent-a-car/murree",
        title: "Rent a Car for Murree",
        text: "Seasonal mountain advice and vehicle tips from Islamabad.",
        icon: "landscape",
      },
      {
        href: "/rent-a-car/hunza",
        title: "Rent a Car for Hunza",
        text: "Plan Karakoram Highway trips with experienced mountain chauffeurs.",
        icon: "explore",
      },
    ];
  }

  return [
    {
      href: "/rent-a-car/islamabad",
      title: "Rent a Car in Islamabad",
      text: "Sector coverage, daily PKR rate guide, and local booking FAQs.",
      icon: "location_city",
    },
    {
      href: "/blog/islamabad-weekend-drive",
      title: "Best Weekend Drives Around Islamabad",
      text: "Scenic routes like Daman-e-Koh, Pir Sohawa, and Khanpur Lake.",
      icon: "directions_car",
    },
    {
      href: "/blog/airport-transfer-checklist",
      title: "Airport Transfer Checklist",
      text: "Prepare flight details, luggage sizing, and meet-and-greet steps.",
      icon: "checklist",
    },
  ];
}

export function RelatedRecommendations({ car, relatedCars }: RelatedRecommendationsProps) {
  const services = getRecommendedServices(car);
  const guides = getDestinationGuides(car);

  return (
    <div className="mt-14 space-y-12">
      {relatedCars.length > 0 ? (
        <div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-heading text-xl font-semibold text-primary sm:text-2xl">
              Similar Vehicles to Compare
            </h2>
            <Link
              href="/cars#compare-vehicles"
              className="text-xs font-semibold text-secondary hover:underline sm:text-sm"
            >
              Compare Side by Side →
            </Link>
          </div>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            {relatedCars.map((item) => (
              <Link
                key={item.slug}
                href={`/cars/${item.slug}`}
                className="group block overflow-hidden rounded-2xl border-2 border-secondary bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative aspect-[16/9] bg-[#f8fafc]">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={`${item.name} rental — Al Fareed Rental Car`}
                      fill
                      className="object-contain p-2 transition duration-500 group-hover:scale-105"
                      sizes="(max-width:640px) 100vw, 33vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-primary/30">
                      <span className="material-symbols-outlined text-4xl" aria-hidden="true">
                        directions_car
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-heading text-sm font-semibold text-primary">{item.name}</p>
                  <p className="mt-1 text-xs text-muted">
                    {item.seats} seats · {item.transmission} · {formatPrice(item.priceDay)} / day
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : null}

      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h2 className="font-heading text-lg font-semibold text-primary sm:text-xl">
            Popular Services for the {car.name}
          </h2>
          <ul className="mt-4 space-y-3">
            {services.map((service) => (
              <li key={service.href}>
                <Link
                  href={service.href}
                  className="group flex items-start gap-3 rounded-xl border border-primary/10 bg-[#f8fafc] p-4 transition hover:border-secondary hover:bg-white"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {service.icon}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-semibold text-primary group-hover:text-secondary">
                      {service.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{service.text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-heading text-lg font-semibold text-primary sm:text-xl">
            Helpful Destination &amp; Trip Guides
          </h2>
          <ul className="mt-4 space-y-3">
            {guides.map((guide) => (
              <li key={guide.href}>
                <Link
                  href={guide.href}
                  className="group flex items-start gap-3 rounded-xl border border-primary/10 bg-[#f8fafc] p-4 transition hover:border-secondary hover:bg-white"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/30 text-primary">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      {guide.icon}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="font-heading text-sm font-semibold text-primary group-hover:text-secondary">
                      {guide.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">{guide.text}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
