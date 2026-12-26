import {
  LuBuilding2,
  LuCarFront,
  LuHeadphones,
  LuShieldCheck,
  LuUsers,
} from "react-icons/lu";

const STATS = [
  { Icon: LuUsers, value: "Since 2018", label: "Serving Pakistan" },
  { Icon: LuCarFront, value: "48", label: "Verified Vehicle Models" },
  { Icon: LuBuilding2, value: "31", label: "Cities, Areas & Routes" },
  { Icon: LuShieldCheck, value: "Chauffeur", label: "Included on Every Hire" },
  { Icon: LuHeadphones, value: "24/7", label: "Customer Support" },
] as const;

export function StatsStrip() {
  return (
    <section className="border-y border-white/10 bg-black py-9 sm:py-11">
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-y-6 sm:grid-cols-3 sm:gap-x-8 lg:grid-cols-5 lg:gap-x-8">
          {STATS.map(({ Icon, value, label }) => (
            <div
              key={label}
              className="group flex flex-col items-center gap-3 text-center sm:flex-row sm:justify-center sm:gap-3.5 sm:text-left lg:justify-start"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-neutral-200 transition-all duration-200 group-hover:scale-105 group-hover:border-white group-hover:bg-white group-hover:text-black">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="font-heading text-lg font-bold leading-none tracking-tight text-neutral-200 sm:text-xl">
                  {value}
                </p>
                <p className="mt-1.5 text-[11px] leading-snug text-neutral-400 sm:text-xs">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}