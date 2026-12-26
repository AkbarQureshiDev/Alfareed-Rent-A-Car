"use client";

import { useState } from "react";

type SerpPreset = {
  label: string;
  path: string;
  title: string;
  description: string;
};

const PRESETS: SerpPreset[] = [
  {
    label: "Homepage",
    path: "/",
    title: "Chauffeur Car Rental Islamabad | Al Fareed Rental Car",
    description:
      "Book chauffeur-driven cars in Islamabad & Rawalpindi from PKR 4,000/day. 48 verified economy, sedan, SUV, luxury & van models with 24/7 WhatsApp booking.",
  },
  {
    label: "Islamabad City",
    path: "/rent-a-car/islamabad/",
    title: "Rent a Car in Islamabad with Driver | Al Fareed Rental Car",
    description:
      "Rent a car in Islamabad with a driver from PKR 4,000/day. Corolla, Prado, Fortuner, luxury & Hiace fleet across F-sectors, Blue Area, DHA & Bahria Town.",
  },
  {
    label: "Rawalpindi City",
    path: "/rent-a-car/rawalpindi/",
    title: "Rent a Car in Rawalpindi with Driver | Al Fareed Rental Car",
    description:
      "Book a car with driver in Rawalpindi from our British Homes head office. Economy to luxury & Hiace from PKR 4,000/day across Saddar, Cantt & Bahria Town.",
  },
  {
    label: "ISB Airport",
    path: "/rent-a-car/islamabad-airport/",
    title: "Islamabad Airport (ISB) Car Rental | Al Fareed Rental Car",
    description:
      "Arriving at Islamabad International Airport (ISB)? Pre-book a car with driver for direct rides to Islamabad, Rawalpindi, Murree, Abbottabad & northern areas.",
  },
  {
    label: "Toyota Prado",
    path: "/cars/toyota-prado/",
    title: "Toyota Prado Rental in Islamabad | Al Fareed Rental Car",
    description:
      "Rent Toyota Prado with driver from PKR 15,000/day. 7 seats, Automatic, Petrol. Islamabad, Rawalpindi & Pakistan.",
  },
  {
    label: "Wedding Service",
    path: "/services/wedding-car-rental/",
    title: "Wedding Car Rental Islamabad & Pindi | Al Fareed Rental Car",
    description:
      "Decorated wedding cars in Islamabad & Rawalpindi for Baraat, Walima & Nikkah. Mercedes, Maybach, Audi & Land Cruiser with chauffeurs.",
  },
];

function meterStatus(len: number, min: number, goodMax: number, hardMax: number) {
  if (len === 0) return { label: "Empty", cls: "bg-gray-200 text-gray-700", bar: "bg-gray-400" };
  if (len < min) return { label: "Too short", cls: "bg-amber-50 text-amber-800", bar: "bg-amber-500" };
  if (len <= goodMax) return { label: "Optimal", cls: "bg-emerald-50 text-emerald-700", bar: "bg-emerald-500" };
  if (len <= hardMax) return { label: "Slightly long", cls: "bg-amber-50 text-amber-800", bar: "bg-amber-500" };
  return { label: "Will truncate", cls: "bg-red-50 text-red-700", bar: "bg-red-500" };
}

export function SerpPreviewTool() {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0].label);
  const [path, setPath] = useState(PRESETS[0].path);
  const [title, setTitle] = useState(PRESETS[0].title);
  const [description, setDescription] = useState(PRESETS[0].description);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");

  function applyPreset(preset: SerpPreset) {
    setSelectedPreset(preset.label);
    setPath(preset.path);
    setTitle(preset.title);
    setDescription(preset.description);
  }

  const titleMeta = meterStatus(title.length, 30, 60, 65);
  const descMeta = meterStatus(description.length, 90, 155, 165);
  const breadcrumb = path
    .split("/")
    .filter(Boolean)
    .map((seg) => seg.replace(/-/g, " "));

  const hasCta = /\b(book|rent|call|whatsapp|quote|reserve|pre-book|browse)\b/i.test(description);
  const hasGeo = /\b(islamabad|rawalpindi|pakistan|isb|lahore|karachi|murree|hunza|skardu|twin cities)\b/i.test(
    `${title} ${description}`,
  );
  const hasPrice = /\b(pkr|4,000|15,000|from\s+pkr)\b/i.test(description);

  const previewTitle = title.length > 62 ? `${title.slice(0, 60).trimEnd()}…` : title;
  const previewDesc =
    description.length > 158 ? `${description.slice(0, 156).trimEnd()}…` : description;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-heading text-lg font-bold text-primary">
              Interactive Google SERP Preview &amp; Snippet Checker
            </h2>
            <p className="text-xs text-muted">
              Load a verified Al Fareed page or edit text live to check truncation, CTA, geo, and pricing signals.
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-primary/15 bg-[#f8fafc] p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setDevice("desktop")}
              className={`rounded-md px-3 py-1.5 transition ${
                device === "desktop" ? "bg-secondary !text-white" : "text-primary hover:bg-white"
              }`}
            >
              Desktop
            </button>
            <button
              type="button"
              onClick={() => setDevice("mobile")}
              className={`rounded-md px-3 py-1.5 transition ${
                device === "mobile" ? "bg-secondary !text-white" : "text-primary hover:bg-white"
              }`}
            >
              Mobile
            </button>
          </div>
        </div>

        {/* Presets */}
        <div className="mt-4 flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedPreset === preset.label
                  ? "bg-[#0b1628] text-[#FFE500]"
                  : "bg-[#f3f4f6] text-primary hover:bg-[#e5e7eb]"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Inputs */}
          <div className="space-y-4 lg:col-span-6">
            <label className="block">
              <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">
                URL Path
              </span>
              <input
                type="text"
                value={path}
                onChange={(e) => {
                  setSelectedPreset("");
                  setPath(e.target.value);
                }}
                className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
              />
            </label>

            <label className="block">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  SEO Title ({title.length} / 60 optimal)
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${titleMeta.cls}`}>
                  {titleMeta.label}
                </span>
              </div>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setSelectedPreset("");
                  setTitle(e.target.value);
                }}
                className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
              />
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full transition-all ${titleMeta.bar}`}
                  style={{ width: `${Math.min(100, Math.round((title.length / 70) * 100))}%` }}
                />
              </div>
            </label>

            <label className="block">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Meta Description ({description.length} / 155 optimal)
                </span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${descMeta.cls}`}>
                  {descMeta.label}
                </span>
              </div>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => {
                  setSelectedPreset("");
                  setDescription(e.target.value);
                }}
                className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] px-3.5 py-2.5 text-sm text-primary outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
              />
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full transition-all ${descMeta.bar}`}
                  style={{ width: `${Math.min(100, Math.round((description.length / 180) * 100))}%` }}
                />
              </div>
            </label>

            <ul className="grid gap-2 sm:grid-cols-3 text-xs">
              {[
                { label: "Geo Keyword", ok: hasGeo },
                { label: "Action CTA", ok: hasCta },
                { label: "Price Signal", ok: hasPrice },
              ].map((check) => (
                <li
                  key={check.label}
                  className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 font-semibold ${
                    check.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                      : "border-amber-200 bg-amber-50 text-amber-800"
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    {check.ok ? "check_circle" : "info"}
                  </span>
                  {check.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Live Google Preview */}
          <div className="flex flex-col justify-center rounded-2xl border border-primary/10 bg-[#f8fafc] p-5 lg:col-span-6">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
              Simulated Google {device === "desktop" ? "Desktop" : "Mobile"} Result
            </p>
            <div
              className={`rounded-xl border border-gray-200 bg-white p-4 shadow-sm ${
                device === "mobile" ? "max-w-[360px]" : "w-full"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0b1628] text-[10px] font-bold text-[#FFE500]">
                  AF
                </span>
                <div className="min-w-0 leading-tight">
                  <p className="truncate text-xs font-medium text-[#202124]">
                    Al Fareed Rental Car
                  </p>
                  <p className="truncate text-[11px] text-[#4d5156]">
                    https://alfareedrentalcar.com
                    {breadcrumb.length > 0 ? ` › ${breadcrumb.join(" › ")}` : ""}
                  </p>
                </div>
              </div>
              <p className="mt-2 font-sans text-[19px] leading-snug text-[#1a0dab] hover:underline">
                {previewTitle || "Untitled Page"}
              </p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-[#4d5156]">
                {previewDesc || "Add a meta description to preview your search snippet."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
