"use client";

import { useState } from "react";
import type { ServiceFaq } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

type ServiceFaqAccordionProps = {
  items: ServiceFaq[];
};

export function ServiceFaqAccordion({ items }: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <Reveal key={item.question} delay={Math.min(index, 6) * 60}>
            <div
              className={cn(
                "overflow-hidden rounded-2xl border bg-white transition-all duration-300",
                open
                  ? "border-secondary/40 shadow-[0_12px_28px_rgba(14,28,46,0.08)]"
                  : "border-primary/8 hover:border-secondary/25",
              )}
            >
              <button
                type="button"
                className="flex w-full items-center gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5"
                onClick={() => setOpenIndex(open ? -1 : index)}
                aria-expanded={open}
              >
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition",
                    open ? "bg-secondary !text-white" : "bg-[#fde8ea] text-secondary",
                  )}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 font-heading text-sm font-semibold text-primary sm:text-base">
                  {item.question}
                </span>
                <span
                  className={cn(
                    "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-lg font-light leading-none transition duration-300",
                    open ? "bg-secondary !text-white rotate-45" : "bg-surface text-primary/45",
                  )}
                  aria-hidden
                >
                  +
                </span>
              </button>
              <div
                className={cn(
                  "grid transition-all duration-300 ease-out",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="border-t border-primary/6 px-4 pb-5 pt-4 text-sm leading-relaxed text-muted sm:px-5 sm:pb-6 sm:pl-[4.25rem]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
