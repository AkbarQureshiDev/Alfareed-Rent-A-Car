import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

const CARDS = [
  {
    title: "For Pakistan Residents",
    image: "/images/docs-pakistan-resident.webp",
    imageAlt: "Pakistan resident showing CNIC for car rental",
    items: [
      {
        text: "Valid CNIC",
        note: "A valid Pakistani National Identity Card is required.",
      },
      {
        text: "Reference Verification",
        note: "A verifiable reference from a government employee or an established business owner is required.",
      },
    ],
  },
  {
    title: "For International Visitors",
    image: "/images/docs-international-visitor.webp",
    imageAlt: "International visitor with passport for car rental",
    items: [
      {
        text: "Valid Passport or Home Country ID",
        note: "Provide a valid passport or an accepted national identity document.",
      },
      {
        text: "Valid Driving License",
        note: "A valid driving license from your home country may be required for verification purposes.",
      },
      {
        text: "Reference or Verification Details",
        note: "Additional verification may be required, depending on the rental terms.",
      },
    ],
  },
] as const;

function CheckIcon() {
  return (
    <span className="mt-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#f97316]">
      <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 text-white" fill="none" aria-hidden="true">
        <path
          d="M3.5 8.2 6.4 11l6.1-6.5"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function DocumentsRequired() {
  return (
    <section className="bg-[#f7f8fa] py-10 sm:py-14 lg:py-20">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-secondary">Requirements</p>
            <h2 className="mt-2 font-heading text-xl font-bold leading-tight tracking-tight text-primary sm:text-3xl lg:text-[36px]">
              Documents Required for Car Rental in Pakistan
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
              Keep these documents ready before you rent a car in Islamabad or Rawalpindi for a smooth booking.
            </p>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-2 lg:gap-6">
          {CARDS.map((card, index) => (
            <Reveal key={card.title} delay={index * 80}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.06)]">
                <div className="border-b border-[#eef0f3] bg-white px-4 py-3 text-center sm:px-5 sm:py-3.5">
                  <h3 className="text-sm font-semibold text-primary sm:text-[15px]">{card.title}</h3>
                  <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">
                    Required Documents
                  </p>
                </div>

                <div className="flex flex-1 flex-col gap-4 p-4 sm:flex-row sm:items-stretch sm:gap-5 sm:p-5">
                  <div className="relative mx-auto aspect-[3/4] w-full max-w-[240px] shrink-0 overflow-hidden rounded-xl bg-[#f3f4f6] sm:mx-0 sm:h-auto sm:max-w-none sm:w-[220px] lg:w-[260px]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      unoptimized
                      className="object-cover object-center"
                      sizes="260px"
                    />
                  </div>

                  <ul className="flex min-w-0 flex-1 flex-col justify-center gap-3.5">
                    {card.items.map((item) => (
                      <li key={item.text} className="flex items-start gap-2.5">
                        <CheckIcon />
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold leading-snug text-primary">
                            {item.text}
                          </span>
                          <span className="mt-0.5 block text-[11px] leading-relaxed text-muted">
                            {item.note}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
