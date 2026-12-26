import Image from "next/image";
import { Poppins } from "next/font/google";
import { FaWhatsapp } from "react-icons/fa";
import { Reveal } from "@/components/ui/Reveal";
import { brand } from "@/lib/brand";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export function HomeCta() {
  const waHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    `Hello ${brand.name}, I want to book a car.`,
  )}`;

  return (
    <section
      className={`${poppins.className} overflow-hidden bg-white px-4 pt-6 sm:px-6 lg:px-8`}
    >
      <div className="relative mx-auto mb-[20px] h-[400px] w-full max-w-[1300px] overflow-hidden rounded-[12px] border border-black/10 shadow-2xl">
        <Image
          src="/images/hero-islamabad.webp"
          alt="Book your Al Fareed car today"
          fill
          className="object-cover"
          sizes="(max-width: 1340px) 100vw, 1300px"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1628]/85 via-[#0b1628]/65 to-[#0b1628]/45" />

        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <Reveal>
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[42px]">
                Book Your Car Today!
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-white/95 drop-shadow-sm sm:text-base">
                Tell us your route on WhatsApp and we will confirm the right vehicle within minutes.
              </p>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta-location="home_cta_banner"
                className="mt-7 inline-flex items-center gap-3 rounded-[6px] bg-[#111111] px-9 py-4 text-base font-bold !text-white shadow-xl transition duration-200 hover:-translate-y-0.5 hover:bg-black"
              >
                <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
                Book on WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}