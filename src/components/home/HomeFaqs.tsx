"use client";

import { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { homeFaqs } from "@/data";
import { cn } from "@/lib/utils";

export function HomeFaqs() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      className={`font-[family-name:var(--font-poppins)] bg-white py-12 sm:py-16 lg:py-20`}
    >
      <Container className="max-w-[1200px]">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Heading + Dark Support Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <Reveal>
              <div className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#5C6066]">
                  Support
                </p>
                <h2 className="mt-2 text-3xl font-semibold leading-[1.1] tracking-tight text-[#111111] sm:text-4xl lg:text-[42px]">
                  Frequently
                  <br />
                  asked questions
                </h2>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className="group relative overflow-hidden rounded-3xl bg-[#111111] p-7 text-white shadow-[0_20px_40px_rgba(0,0,0,0.08)] sm:p-8">
                {/* Subtle interactive hover glow */}
                <div
                  className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/5 blur-2xl transition-transform duration-500 group-hover:scale-150"
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  {/* Headset Icon */}
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/10 transition-transform duration-300 group-hover:scale-105">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-white"
                      aria-hidden="true"
                    >
                      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                    </svg>
                  </div>

                  <h3 className="text-xl font-semibold tracking-tight text-white">
                    Can&apos;t find your answer?
                  </h3>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold !text-black transition-all duration-200 hover:bg-neutral-100 hover:shadow-md active:scale-[0.98]"
                    >
                      <span>Contact us now</span>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </Link>

                    <Link
                      href="/faq"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
                    >
                      <span>View All FAQs</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Accordion List */}
          <div className="lg:col-span-7">
            <div className="space-y-3.5">
              {homeFaqs.slice(0, 5).map((item, index) => {
                const open = openIndex === index;
                return (
                  <Reveal key={item.question} delay={Math.min(index, 4) * 50}>
                    <div
                      className={cn(
                        "group overflow-hidden rounded-2xl border transition-all duration-300 ease-out",
                        open
                          ? "border-neutral-200/80 bg-[#f5f5f5] shadow-[0_10px_30px_rgba(0,0,0,0.04)]"
                          : "border-transparent bg-[#f5f5f5] hover:border-neutral-200 hover:bg-[#efefef]",
                      )}
                    >
                      <button
                        type="button"
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                        onClick={() => setOpenIndex(open ? -1 : index)}
                        aria-expanded={open}
                      >
                        <span className="min-w-0 flex-1 text-base font-semibold leading-snug text-[#111111] sm:text-[17px]">
                          {item.question}
                        </span>

                        {/* Circular +/- Toggle Icon */}
                        <span
                          className={cn(
                            "flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-out",
                            open
                              ? "bg-[#111111] text-white"
                              : "bg-white text-[#111111] shadow-sm group-hover:scale-105",
                          )}
                          aria-hidden="true"
                        >
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M5 12h14" />
                            <path
                              d="M12 5v14"
                              className={cn(
                                "origin-center transition-all duration-300 ease-out",
                                open
                                  ? "rotate-90 scale-0 opacity-0"
                                  : "rotate-0 scale-100 opacity-100",
                              )}
                            />
                          </svg>
                        </span>
                      </button>

                      {/* Smooth Expandable Answer */}
                      <div
                        className={cn(
                          "grid transition-all duration-300 ease-out",
                          open
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 pb-6 pt-0 text-sm leading-relaxed text-neutral-600 sm:px-6 sm:text-[15px]">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}