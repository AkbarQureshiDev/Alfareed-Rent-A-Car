const FEATURES = [
  { icon: "directions_car", label: "Wide Range of Vehicles" },
  { icon: "payments", label: "Affordable Rates" },
  { icon: "support_agent", label: "24/7 Support" },
  { icon: "flight_takeoff", label: "Airport Transfers" },
  { icon: "celebration", label: "Wedding & Event Car Rental" },
  { icon: "business_center", label: "Corporate Travel" },
  { icon: "location_city", label: "All Major Cities in Pakistan" },
] as const;

function FeatureItem({ icon, label }: { icon: string; label: string }) {
  return (
    <li className="features-strip-item mx-3 flex shrink-0 items-center gap-3 sm:mx-6">
      <span className="features-strip-icon inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:h-11 sm:w-11">
        <span className="material-symbols-outlined text-[22px] sm:text-[24px]">{icon}</span>
      </span>
      <span className="whitespace-nowrap text-sm font-semibold text-primary sm:text-[15px]">
        {label}
      </span>
      <span className="ml-3 h-5 w-px bg-secondary/20 sm:ml-6" aria-hidden="true" />
    </li>
  );
}

export function FeaturesStrip() {
  const loop = [...FEATURES, ...FEATURES, ...FEATURES];

  return (
    <section className="features-strip overflow-hidden border-b border-primary/8 bg-white py-5 sm:py-6">
      <div className="marquee-track features-strip-track flex w-max items-center">
        {loop.map((item, index) => (
          <FeatureItem key={`${item.label}-${index}`} icon={item.icon} label={item.label} />
        ))}
      </div>
    </section>
  );
}
