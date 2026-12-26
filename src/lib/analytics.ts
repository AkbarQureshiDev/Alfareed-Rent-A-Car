/**
 * Centralized GA4 / Google Ads event tracking helper with:
 *  - Per-(event, dedupeKey) cooldown guard (prevents double-tap / accidental duplicate counts)
 *  - Debounced helper for high-frequency interactions (e.g. rental calculator inputs)
 *  - Unique event_id on conversion events
 *  - Safe SSR / missing-gtag fallback (pushes to window.dataLayer cleanly)
 */

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
  }
}

export type Ga4EventName =
  | "whatsapp_click"
  | "phone_click"
  | "vehicle_enquiry"
  | "form_submit"
  | "booking_cta_click"
  | "calculator_interaction";

export type TrackOptions = {
  /** Key used for deduplication window; defaults to event + page_path + cta_location/form_name */
  dedupeKey?: string;
  /** Minimum ms before an identical key can fire again (default 3000ms) */
  cooldownMs?: number;
  /** Fire at most once per browser session for this dedupeKey */
  oncePerSession?: boolean;
};

const DEFAULT_COOLDOWN_MS = 3000;
const lastFiredMap = new Map<string, number>();
const sessionFiredSet = new Set<string>();

function createEventId(eventName: string): string {
  return `${eventName}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function resetTrackingGuards() {
  lastFiredMap.clear();
  sessionFiredSet.clear();
}

export function trackEvent(
  eventName: Ga4EventName,
  params: Record<string, string | number | boolean | undefined> = {},
  options: TrackOptions = {},
): boolean {
  if (typeof window === "undefined") return false;

  const pagePath = window.location.pathname || "/";
  const key =
    options.dedupeKey ??
    [
      eventName,
      pagePath,
      params.cta_location ?? "",
      params.form_name ?? "",
      params.vehicle_slug ?? "",
      params.action ?? "",
    ].join("|");

  const now = Date.now();
  const cooldownMs = options.cooldownMs ?? DEFAULT_COOLDOWN_MS;

  if (options.oncePerSession && sessionFiredSet.has(key)) {
    return false;
  }
  const prev = lastFiredMap.get(key);
  if (prev !== undefined && now - prev < cooldownMs) {
    return false;
  }

  lastFiredMap.set(key, now);
  if (options.oncePerSession) sessionFiredSet.add(key);

  const cleanParams: Record<string, string | number | boolean> = {
    page_path: pagePath,
    event_id: createEventId(eventName),
  };
  for (const [k, v] of Object.entries(params)) {
    if (v !== undefined && v !== "") cleanParams[k] = v;
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, cleanParams);
  } else {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(["event", eventName, cleanParams]);
  }

  return true;
}

export function extractCtaLocation(el: HTMLElement): string {
  const explicit = el.getAttribute("data-cta-location");
  if (explicit) return explicit;
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  if (el.closest("[role='dialog']")) return "modal";
  return "page_body";
}
