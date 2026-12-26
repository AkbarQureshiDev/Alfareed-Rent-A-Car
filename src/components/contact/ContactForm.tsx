"use client";

import { useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { brand } from "@/lib/brand";
import { cn } from "@/lib/utils";

const INQUIRY_TYPES = [
  "General Inquiry",
  "Daily Rental",
  "Monthly Rental",
  "Airport Transfer",
  "Corporate",
  "Wedding / Event",
  "Tour Package",
];

type Status = "idle" | "submitting" | "sent";

type ContactFormProps = {
  variant?: "light" | "dark";
};

export function ContactForm({ variant = "dark" }: ContactFormProps) {
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);
  const dark = variant === "dark";

  const inputClasses = cn(
    "w-full rounded-lg border p-4 text-sm outline-none transition focus:ring-2",
    dark
      ? "border-white/15 bg-white/5 text-white placeholder:text-white/40 focus:border-secondary focus:ring-secondary/30"
      : "border-primary/10 bg-[#f3f4f5] text-primary focus:border-secondary focus:ring-secondary/40",
  );

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status !== "idle") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const inquiry = String(data.get("inquiry") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const text = [
      `Hello ${brand.name},`,
      "",
      "I would like to request a callback / booking.",
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Inquiry Type: ${inquiry}`,
      message ? `Message: ${message}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    setStatus("submitting");
    trackEvent(
      "form_submit",
      {
        form_name: "contact_form",
        inquiry_type: inquiry,
        cta_location: dark ? "contact_page_dark" : "contact_page_light",
      },
      { cooldownMs: 5000 },
    );
    window.open(
      `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );

    formRef.current?.reset();
    setStatus("sent");
    window.setTimeout(() => setStatus("idle"), 2500);
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={cn("mb-1.5 block text-xs font-semibold uppercase tracking-wide", dark ? "text-white/60" : "text-muted")}>
          Full Name
        </label>
        <input required name="name" type="text" autoComplete="name" placeholder="Your full name" className={inputClasses} />
      </div>
      <div>
        <label className={cn("mb-1.5 block text-xs font-semibold uppercase tracking-wide", dark ? "text-white/60" : "text-muted")}>
          Phone / WhatsApp Number
        </label>
        <input required name="phone" type="tel" autoComplete="tel" placeholder={brand.phone} className={inputClasses} />
      </div>
      <div>
        <label className={cn("mb-1.5 block text-xs font-semibold uppercase tracking-wide", dark ? "text-white/60" : "text-muted")}>
          Email Address
        </label>
        <input required name="email" type="email" autoComplete="email" placeholder="you@email.com" className={inputClasses} />
      </div>
      <div>
        <label className={cn("mb-1.5 block text-xs font-semibold uppercase tracking-wide", dark ? "text-white/60" : "text-muted")}>
          Inquiry Type
        </label>
        <select name="inquiry" defaultValue={INQUIRY_TYPES[0]} className={cn(inputClasses, "appearance-none")}>
          {INQUIRY_TYPES.map((option) => (
            <option key={option} value={option} className="text-primary">
              {option}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className={cn("mb-1.5 block text-xs font-semibold uppercase tracking-wide", dark ? "text-white/60" : "text-muted")}>
          Your Message
        </label>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about your trip..."
          className={cn(inputClasses, "resize-none")}
        />
      </div>
      <button
        type="submit"
        disabled={status !== "idle"}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-lg py-4 text-sm font-bold transition",
          status === "sent" ? "bg-emerald-500 !text-white" : "bg-secondary !text-white hover:brightness-110",
          status === "submitting" && "opacity-70",
        )}
      >
        {status === "sent" ? "Opening WhatsApp..." : status === "submitting" ? "Preparing..." : "Request Quote on WhatsApp"}
        <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
      </button>
      <p className={cn("text-center text-xs", dark ? "text-white/60" : "text-muted")}>
        24/7 dispatch · Instant reply on WhatsApp · No hidden charges
      </p>
    </form>
  );
}
