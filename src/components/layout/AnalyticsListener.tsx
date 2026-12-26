"use client";

import { useEffect } from "react";
import { extractCtaLocation, trackEvent } from "@/lib/analytics";

/**
 * Delegated click listener capturing WhatsApp, Phone, and explicit booking CTA
 * clicks site-wide with automatic cooldown deduplication.
 */
export function AnalyticsListener() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest("a") as HTMLAnchorElement | null;
      if (anchor) {
        const href = anchor.getAttribute("href") ?? "";
        const ctaLocation = extractCtaLocation(anchor);
        const linkText = (anchor.textContent ?? anchor.getAttribute("aria-label") ?? "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 80);

        if (href.includes("wa.me/")) {
          const isVehiclePath = window.location.pathname.startsWith("/cars/");
          const vehicleSlug = isVehiclePath
            ? window.location.pathname.split("/").filter(Boolean)[1]
            : undefined;
          const isCityPath = window.location.pathname.startsWith("/rent-a-car/");
          const citySlug = isCityPath
            ? window.location.pathname.split("/").filter(Boolean)[1]
            : undefined;

          trackEvent("whatsapp_click", {
            cta_location: ctaLocation,
            link_text: linkText,
            vehicle_slug: vehicleSlug,
            city_slug: citySlug,
          });
          return;
        }

        if (href.startsWith("tel:")) {
          trackEvent("phone_click", {
            cta_location: ctaLocation,
            phone_number: href.replace(/^tel:/i, "").trim(),
            link_text: linkText,
          });
          return;
        }
      }

      const ctaEl = target.closest("[data-track-cta]") as HTMLElement | null;
      if (ctaEl) {
        trackEvent("booking_cta_click", {
          cta_location: extractCtaLocation(ctaEl),
          cta_label: ctaEl.getAttribute("data-track-cta") ?? "",
        });
      }
    }

    document.addEventListener("click", handleClick, { capture: true });
    return () => document.removeEventListener("click", handleClick, { capture: true });
  }, []);

  return null;
}
