import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type PromoBannerProps = {
  city?: string;
  title?: string;
  href?: string;
  imageSrc?: string;
};

export function PromoBanner({
  city = "Islamabad",
  title = "The Best Car Rental in Islamabad & Rawalpindi, One Click Away!",
  href = "/rent-a-car/islamabad",
  imageSrc = "/images/islamabad-rawalpindi-map.webp",
}: PromoBannerProps) {
  return (
    <section className="overflow-x-clip bg-white py-10 sm:py-14 lg:py-20">
      <Container>
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <Reveal>
            <div className="min-w-0">
              <h2 className="font-heading text-2xl font-bold tracking-tight text-primary sm:text-3xl md:text-4xl lg:text-[42px] lg:leading-[1.15]">
                {title}
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                Al Fareed is a trusted car rental service connecting you with chauffeur-driven
                vehicles across{" "}
                <Link href="/rent-a-car/islamabad" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  Islamabad
                </Link>
                ,{" "}
                <Link href="/rent-a-car/rawalpindi" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  Rawalpindi
                </Link>
                ,{" "}
                <Link href="/rent-a-car/lahore" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  Lahore
                </Link>
                ,{" "}
                <Link href="/rent-a-car/karachi" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  Karachi
                </Link>{" "}
                and more. With a wide fleet of economy cars, SUVs, luxury cars and vans, daily
                packages start from competitive local rates.
              </p>

              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Choose from{" "}
                <Link href="/categories/luxury" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  luxury cars
                </Link>
                ,{" "}
                <Link href="/cars/honda-civic-2025" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  Honda Civic
                </Link>
                ,{" "}
                <Link href="/cars/toyota-corolla" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  Toyota Corolla
                </Link>
                , SUVs like{" "}
                <Link href="/cars/toyota-fortuner" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  Toyota Fortuner &amp; Prado
                </Link>
                ,{" "}
                <Link href="/categories/group-travel" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  Hiace rental
                </Link>
                , and{" "}
                <Link href="/categories/economy" className="font-medium text-secondary underline decoration-secondary/40 underline-offset-2 hover:brightness-90">
                  economy cars
                </Link>
                . Daily, weekly and monthly rental plans are available.
              </p>

              <Link
                href={href}
                className="mt-7 inline-block border-b-2 border-secondary pb-0.5 text-sm font-semibold text-secondary transition hover:brightness-90"
              >
                Read More
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
                <Image
                  src={imageSrc}
                  alt={`Car rental coverage map for ${city} and Rawalpindi`}
                  fill
                  unoptimized
                  className="object-contain object-center"
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  priority
                />
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
