"use client";

import { useRef } from "react";
import Link from "next/link";
import { Poppins } from "next/font/google";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { brand } from "@/lib/brand";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const GOOGLE_REVIEWS = [
  {
    name: "Ahmed Khan",
    designation: "Business Executive",
    date: "12 July 2026",
    initials: "AK",
    rating: 5,
    text: "Excellent service from Al Fareed. Booked a Fortuner for Murree and the car was spotless, delivered on time, and the WhatsApp support was very helpful throughout.",
  },
  {
    name: "Sara Malik",
    designation: "Frequent Traveler",
    date: "3 July 2026",
    initials: "SM",
    rating: 5,
    text: "Rented a Corolla for Islamabad airport pickup. Smooth booking, fair pricing, and the driver was professional. Highly recommend for family trips.",
  },
  {
    name: "Usman Raza",
    designation: "Startup Founder",
    date: "28 June 2026",
    initials: "UR",
    rating: 5,
    text: "Best car rental experience in Islamabad. Monthly rental for our office was easy to arrange and the cars were always well maintained.",
  },
];

function GoogleMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, index) => (
        <span
          key={index}
          className="material-symbols-outlined text-[18px] text-accent"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          {index < count ? "star" : "star_border"}
        </span>
      ))}
    </div>
  );
}

export function HomeReviews() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = scrollRef.current.clientWidth * 0.85;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      className={`${poppins.className} bg-white py-16 sm:py-20 lg:py-24`}
    >
      <Container className="max-w-[1200px]">
        <Reveal>
          <div className="mb-10 flex flex-col gap-6 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-surface px-3.5 py-1 text-xs font-medium text-primary/70">
                <GoogleMark className="h-3.5 w-3.5" />
                What they say
              </span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-primary sm:text-4xl lg:text-[42px]">
                Words from our members
              </h2>
            </div>

            {/* Arrow Navigation Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Previous review"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-primary transition hover:bg-primary hover:text-white hover:border-primary"
              >
                <span className="material-symbols-outlined text-[20px]">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Next review"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-200 bg-white text-primary transition hover:bg-primary hover:text-white hover:border-primary"
              >
                <span className="material-symbols-outlined text-[20px]">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Horizontal Scrollable Cards */}
        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GOOGLE_REVIEWS.map((review, index) => (
            <Reveal
              key={review.name}
              delay={index * 100}
              className="w-[88%] shrink-0 snap-start sm:w-[420px] lg:w-[480px]"
            >
              <article className="flex h-full min-h-[280px] flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-accent sm:p-8">
                {/* Top: Name, Designation & Google Mark */}
                <div className="flex items-start justify-between gap-4 border-b border-neutral-100 pb-5">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#141517] text-sm font-semibold text-white">
                      {review.initials}
                    </div>
                    <div>
                      <h4 className="text-base font-semibold text-primary">
                        {review.name}
                      </h4>
                      <p className="text-xs text-muted">
                        {review.designation} · {review.date}
                      </p>
                    </div>
                  </div>
                  <GoogleMark className="h-5 w-5 shrink-0" />
                </div>

                {/* Bottom: Stars & Review Text */}
                <div className="pt-6">
                  <div className="mb-3">
                    <Stars count={review.rating} />
                  </div>

                  <p className="text-sm leading-relaxed text-muted sm:text-base">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Bottom Footer Row: Rating Summary + CTAs */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-neutral-100 pt-6 sm:flex-row">
          <div className="flex items-center gap-3 text-sm text-muted">
            <GoogleMark className="h-5 w-5" />
            <span className="font-semibold text-primary">4.9</span>
            <span>Excellent · 895 reviews</span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/reviews"
              className="text-sm font-medium text-muted underline-offset-4 transition hover:text-primary hover:underline"
            >
              Read all reviews
            </Link>
            <a
              href={brand.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full bg-primary px-5 py-2 text-sm font-medium !text-white transition hover:bg-primary/90"
            >
              Write a review
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}