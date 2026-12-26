import Image from "next/image";
import Link from "next/link";
import { CarCard } from "@/components/cars/CarCard";
import { CtaBanner } from "@/components/shared";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { carModels } from "@/data";
import type { ServiceDetail } from "@/types";
import { ServiceFaqAccordion } from "./ServiceFaqAccordion";
import { IconCard } from "@/components/ui/IconCard";
import { ServiceFeatureGrid } from "./ServiceFeatureGrid";
import { ServiceTestimonials } from "./ServiceTestimonials";

type DailyCarRentalDetailProps = {
  data: ServiceDetail;
};

const fleetCars = carModels.filter((car) => Boolean(car.image)).slice(0, 8);

export function DailyCarRentalDetail({ data }: DailyCarRentalDetailProps) {
  const { hero, features, fleet, testimonials, faqs, included, audience } = data;

  return (
    <>
      <section className="relative flex min-h-[420px] items-center overflow-hidden py-14 sm:min-h-[480px] sm:py-16 lg:min-h-[520px] lg:py-20">
        <Image src={hero.image} alt={hero.title} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/45 to-primary/10" />
        <Container className="relative z-10">
          <div className="max-w-3xl text-white">
            <span className="glass-panel mb-4 inline-flex animate-fade-up items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-widest sm:mb-6">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {hero.badge}
            </span>
            <h1 className="hero-shadow animate-fade-up font-heading text-3xl font-bold leading-[1.12] tracking-tight sm:text-4xl lg:text-5xl">
              {hero.title}
              {hero.accent ? (
                <>
                  {" "}
                  <span className="text-accent">{hero.accent}</span>
                </>
              ) : null}
            </h1>
            <p className="animate-fade-up-delay mt-4 max-w-xl text-sm text-white/85 sm:mt-5 sm:text-base lg:text-lg">
              {hero.description}
            </p>
            <div className="animate-fade-up-delay-2 mt-7 flex flex-wrap gap-3">
              <Link
                href="#fleet"
                className="inline-flex rounded-full bg-accent px-6 py-3 text-sm font-bold text-primary transition hover:brightness-105"
              >
                Explore Fleet
              </Link>
              <Link
                href="/contact"
                className="inline-flex rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
              >
                Book Now
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24 lg:py-[100px]">
        <Container>
          <Reveal>
            <div className="mb-12 text-center sm:mb-16">
              <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{features.title}</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted sm:text-lg">{features.description}</p>
            </div>
          </Reveal>
          <ServiceFeatureGrid items={features.items} />
        </Container>
      </section>

      <section className="py-16 sm:py-24 lg:py-[100px]" id="fleet">
        <Container>
          <Reveal>
            <div className="mb-12 flex flex-col gap-4 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                  {fleet.title || "Explore Our Fleet"}
                </h2>
                <p className="mt-4 text-muted sm:text-lg">
                  {fleet.description || "Choose from our chauffeur-driven fleet with clear daily rates."}
                </p>
              </div>
              <Link
                href="/cars"
                className="inline-flex items-center gap-1 text-sm font-semibold text-secondary transition hover:brightness-90"
              >
                View All Cars
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {fleetCars.map((car, index) => (
              <Reveal key={car.slug} delay={Math.min(index, 5) * 60}>
                <CarCard car={car} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {included ? (
        <section className="bg-[#f8f9fa] py-16 sm:py-24 lg:py-[100px]">
          <Container>
            <div className="mb-12 max-w-xl sm:mb-16">
              <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{included.title}</h2>
              {included.description ? <p className="mt-4 text-muted sm:text-lg">{included.description}</p> : null}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {included.items.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-4 rounded-xl border-2 border-secondary bg-white p-5 shadow-[0_10px_30px_rgba(14,28,46,0.04)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                    <span className="material-symbols-outlined text-lg">{item.icon}</span>
                  </span>
                  <p className="text-sm font-medium text-primary">{item.text}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {audience ? (
        <section className="py-16 sm:py-24 lg:py-[100px]">
          <Container>
            <div className="mb-12 max-w-xl sm:mb-16">
              <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">{audience.title}</h2>
              {audience.description ? <p className="mt-4 text-muted sm:text-lg">{audience.description}</p> : null}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {audience.items.map((item) => (
                <IconCard key={item.title} icon={(item.icon ?? "info") as string} title={item.title ?? ""} text={item.text} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {testimonials ? (
        <section className="py-16 sm:py-24 lg:py-[100px]">
          <Container>
            <div className="grid gap-12 lg:grid-cols-3">
              <div>
                <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                  {testimonials.title}
                </h2>
                {testimonials.ratingSummary ? (
                  <div className="mt-8 flex items-center gap-4">
                    <span
                      className="material-symbols-outlined text-3xl text-accent"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      star
                    </span>
                    <div>
                      <span className="block font-semibold">{testimonials.ratingSummary.value}</span>
                      <span className="text-sm text-muted">{testimonials.ratingSummary.label}</span>
                    </div>
                  </div>
                ) : null}
              </div>
              <div className="lg:col-span-2">
                <ServiceTestimonials items={testimonials.items} />
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {faqs ? (
        <section className="bg-[#f8f9fa] py-16 sm:py-24 lg:py-[100px]">
          <Container>
            <div className="mx-auto max-w-3xl">
              <h2 className="mb-12 text-center font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                {faqs.title}
              </h2>
              <ServiceFaqAccordion items={faqs.items} />
            </div>
          </Container>
        </section>
      ) : null}

      <CtaBanner
        title={`Ready to book ${data.name.toLowerCase()}?`}
        description="Pick your vehicle and get clear daily rates with doorstep delivery across major cities."
      />
    </>
  );
}
