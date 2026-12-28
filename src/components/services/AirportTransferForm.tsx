"use client";

import { brand } from "@/lib/brand";

export function AirportTransferForm() {
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const airport = String(data.get("airport") ?? "").trim();
    const drop = String(data.get("drop") ?? "").trim();
    const date = String(data.get("date") ?? "").trim();
    const time = String(data.get("time") ?? "").trim();
    const vehicle = String(data.get("vehicle") ?? "").trim();
    const passengers = String(data.get("passengers") ?? "").trim();

    const message = [
      `Hello ${brand.name},`,
      "",
      "I want to book an Airport Transfer:",
      "",
      `Pickup Airport: ${airport || "Not selected"}`,
      `Drop Location: ${drop || "Not selected"}`,
      `Date: ${date || "Not selected"}`,
      `Time: ${time || "Not selected"}`,
      `Vehicle: ${vehicle || "Not selected"}`,
      `Passengers: ${passengers || "Not selected"}`,
      "",
      "Please confirm availability. Thank you!",
    ].join("\n");

    window.open(
      `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
      <div>
        <label className="mb-1 block text-xs font-medium text-white/70">Pickup Airport</label>
        <select
          name="airport"
          required
          className="w-full rounded-xl border border-white/15 bg-white/95 px-3 py-3 text-sm text-primary outline-none"
        >
          <option value="Islamabad Intl (ISB)">Islamabad Intl (ISB)</option>
          <option value="Islamabad City">Islamabad City</option>
          <option value="Rawalpindi City">Rawalpindi City</option>
          <option value="Karachi Intl (KHI)">Karachi Intl (KHI)</option>
          <option value="Sialkot Intl (SKT)">Sialkot Intl (SKT)</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-white/70">Drop Location</label>
        <input
          name="drop"
          required
          type="text"
          placeholder="Islamabad / Rawalpindi hotel or address"
          className="w-full rounded-xl border border-white/15 bg-white/95 px-3 py-3 text-sm text-primary outline-none"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-white/70">Date</label>
          <input
            name="date"
            required
            type="date"
            className="w-full rounded-xl border border-white/15 bg-white/95 px-3 py-3 text-sm text-primary outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-white/70">Time</label>
          <input
            name="time"
            required
            type="time"
            className="w-full rounded-xl border border-white/15 bg-white/95 px-3 py-3 text-sm text-primary outline-none"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-xs font-medium text-white/70">Vehicle</label>
          <select
            name="vehicle"
            className="w-full rounded-xl border border-white/15 bg-white/95 px-3 py-3 text-sm text-primary outline-none"
          >
            <option value="Executive Sedan">Executive Sedan</option>
            <option value="Luxury SUV">Luxury SUV</option>
            <option value="Al Fareed Fleet">Al Fareed Fleet</option>
            <option value="Van / Hiace">Van / Hiace</option>
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-white/70">Passengers</label>
          <select
            name="passengers"
            className="w-full rounded-xl border border-white/15 bg-white/95 px-3 py-3 text-sm text-primary outline-none"
          >
            <option value="1–3">1–3</option>
            <option value="4–5">4–5</option>
            <option value="6–10">6–10</option>
            <option value="10+">10+</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="mt-2 w-full rounded-xl bg-accent py-3.5 text-sm font-semibold text-primary transition hover:brightness-95"
      >
        Check Availability on WhatsApp
      </button>
    </form>
  );
}
