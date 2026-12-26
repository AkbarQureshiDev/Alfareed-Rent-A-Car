import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { brand, formatPhoneDisplay } from "@/lib/brand";

type BookCtaProps = {
  title?: string;
  text?: string;
  image?: string;
  imageAlt?: string;
};

export function BookCta({
  title = "Book Your Car Today",
  text = "Tell us your route and we will confirm the right vehicle within minutes.",
  image = "/images/hero-islamabad.webp",
  imageAlt = "Islamabad cityscape — book a chauffeur-driven car with Al Fareed Rental Car",
}: BookCtaProps) {
  const waHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    `Hello ${brand.name}, I want to book a car.`,
  )}`;

  return (
    <section className="relative overflow-hidden">
      <div className="relative min-h-[300px] sm:min-h-[360px]">
        <Image src={image} alt={imageAlt} fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-[#0b1628]/80" />
        <Container className="relative z-10 flex min-h-[300px] flex-col items-center justify-center gap-5 px-4 py-12 text-center sm:min-h-[360px] sm:gap-6 sm:py-14">
          <div className="min-w-0">
            <h2 className="font-heading text-2xl font-bold text-white sm:text-4xl md:text-5xl">{title}</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-white/80 sm:text-base">{text}</p>
          </div>
          <div className="flex w-full max-w-md flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-primary transition hover:brightness-105"
            >
              Book on WhatsApp
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
            <a
              href={`tel:${brand.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold !text-white backdrop-blur transition hover:bg-white/15"
            >
              Call Now · {formatPhoneDisplay()}
            </a>
          </div>
          <div className="mt-1 flex flex-wrap justify-center gap-3 text-[11px] font-semibold uppercase tracking-wider text-white/70 sm:mt-2 sm:gap-5 sm:text-xs">
            {["Safe", "Comfortable", "Professional", "Reliable"].map((item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-accent/50 text-accent">
                  <span className="material-symbols-outlined text-[14px]">check</span>
                </span>
                {item}
              </span>
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}
