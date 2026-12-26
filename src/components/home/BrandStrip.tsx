"use client";

import Image from "next/image";
import { Poppins } from "next/font/google";
import { Reveal } from "@/components/ui/Reveal";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
});

const brands = [
  { name: "Toyota", image: "/brands/toyota-logo.webp" },
  { name: "Honda", image: "/brands/honda-logo.webp" },
  { name: "Suzuki", image: "/brands/suzuki-logo.webp" },
  { name: "Kia", image: "/brands/kia-logo.webp" },
  { name: "Hyundai", image: "/brands/hyundai-logo.webp" },
  { name: "Mercedes", image: "/brands/mercedes-logo.webp" },
  { name: "Audi", image: "/brands/audi-logo.webp" },
  { name: "Lexus", image: "/brands/lexus-logo.webp" },
  { name: "Changan", image: "/brands/changan-logo.webp" },
  { name: "Haval", image: "/brands/haval-logo.webp" },
] as const;

function BrandItem({ name, image }: { name: string; image: string }) {
  return (
    <div className="mx-7 flex h-[90px] w-[170px] shrink-0 items-center justify-center sm:mx-10 sm:h-[110px] sm:w-[210px]">
      <span className="relative h-14 w-full sm:h-16 md:h-[72px]">
        <Image
          src={image}
          alt={`${name} logo`}
          fill
          loading="lazy"
          sizes="210px"
          className="object-contain transition-transform duration-300 hover:scale-105"
        />
      </span>
    </div>
  );
}

export function BrandStrip() {
  const loop = [...brands, ...brands];

  return (
    <section
      aria-label="Our premium car brands"
      className="relative overflow-hidden bg-white py-16 text-black sm:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <h2
              className={`${poppins.className} text-3xl font-semibold tracking-tight text-black sm:text-4xl lg:text-[42px]`}
            >
              Our premium car brands
            </h2>
          </div>
        </Reveal>
      </div>

      {/* Marquee Track with Edge Fade Masks */}
      <div className="relative mt-10 overflow-hidden py-2">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />

        <div className="marquee-track flex w-max items-center [animation-duration:65s]">
          {loop.map((item, index) => (
            <BrandItem
              key={`${item.name}-${index}`}
              name={item.name}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}