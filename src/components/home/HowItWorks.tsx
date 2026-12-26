import { Poppins } from "next/font/google";
import { Reveal } from "@/components/ui/Reveal";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const steps = [
  {
    number: "01",
    icon: "directions_car",
    title: "Choose your vehicle",
    text: "Browse economy to luxury and pick the car that fits your trip.",
  },
  {
    number: "02",
    icon: "edit_note",
    title: "Share your details",
    text: "Tell us pickup, drop-off, dates, and passengers on WhatsApp or the form.",
  },
  {
    number: "03",
    icon: "verified",
    title: "Confirm booking",
    text: "Get a clear quote, lock your booking, and we assign a verified chauffeur.",
  },
  {
    number: "04",
    icon: "airline_seat_recline_extra",
    title: "Enjoy your ride",
    text: "Your driver arrives on time — relax and travel safely across Pakistan.",
  },
] as const;

export function HowItWorks() {
  return (
    <section
      className={`${poppins.className} bg-white py-16 sm:py-20 lg:py-28`}
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Left-aligned Header */}
        <Reveal>
          <div className="max-w-xl text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6066]">
              How It Works
            </p>
            <h2 className="mt-3 text-3xl font-medium leading-[1.1] tracking-tight text-primary sm:text-4xl lg:text-[42px]">
              How to book a car
              <br />
              with AL FAREED.
            </h2>
          </div>
        </Reveal>

        {/* Wider 4-Column Cards (2x2 on tablet/laptop, 4-col on desktop) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 80} className="h-full">
              <div className="group flex h-full min-h-[340px] flex-col justify-between rounded-[24px] border border-white/10 bg-[#141517] p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:shadow-[0_12px_32px_rgba(0,0,0,0.25)] sm:p-8">
                {/* Top Row: Step Number + Larger Visual */}
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-200 text-xs font-bold tracking-wide text-[#141517]">
                    {step.number}
                  </span>

                  <div className="relative flex h-32 w-36 items-center justify-center">
                    <div
                      className="h-28 w-28 rounded-full bg-white/10 transition-transform duration-300 group-hover:scale-105"
                      aria-hidden="true"
                    />
                    <span
                      className="material-symbols-outlined absolute text-[48px] text-white transition-transform duration-300 group-hover:scale-105"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      {step.icon}
                    </span>
                  </div>
                </div>

                {/* Bottom Area: Title + Description */}
                <div className="mt-12 text-left">
                  <h3 className="text-xl font-medium tracking-tight text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-neutral-400">
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}