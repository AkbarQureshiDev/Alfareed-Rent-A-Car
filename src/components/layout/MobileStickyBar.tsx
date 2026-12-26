"use client";

import { FaWhatsapp } from "react-icons/fa";
import { brand, formatPhoneDisplay } from "@/lib/brand";

/**
 * Sticky thumb-zone action bar shown only on mobile screens (< md).
 * Gives instant one-tap Call and WhatsApp booking access from every landing page.
 */
export function MobileStickyBar() {
  const waHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    `Hello ${brand.name}, I would like to book a chauffeur-driven car.`,
  )}`;

  return (
    <div
      role="region"
      aria-label="Quick booking actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/10 bg-white/95 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-8px_24px_rgba(11,22,40,0.12)] backdrop-blur md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
        <a
          href={`tel:${brand.phoneE164}`}
          data-cta-location="mobile_sticky_bar"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-primary/15 bg-primary px-3 text-sm font-bold !text-white transition active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            call
          </span>
          <span>Call {formatPhoneDisplay()}</span>
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          data-cta-location="mobile_sticky_bar"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 text-sm font-bold !text-white transition active:scale-[0.98]"
        >
          <FaWhatsapp className="h-[18px] w-[18px]" aria-hidden="true" />
          <span>WhatsApp Quote</span>
        </a>
      </div>
    </div>
  );
}
