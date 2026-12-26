"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { blogPosts, carModels, cities, services } from "@/data";

type SearchEntry = {
  label: string;
  href: string;
  type: "Vehicle" | "Service" | "Location" | "Guide";
  meta: string;
};

const QUICK_SUGGESTIONS = ["Corolla", "Fortuner", "Airport", "Islamabad", "Murree", "Wedding"];

export function NotFoundSearch() {
  const [query, setQuery] = useState("");

  const index = useMemo<SearchEntry[]>(
    () => [
      ...carModels.map((c) => ({
        label: c.name,
        href: `/cars/${c.slug}/`,
        type: "Vehicle" as const,
        meta: `${c.brand} · PKR ${c.priceDay.toLocaleString("en-PK")}/day`,
      })),
      ...services.map((s) => ({
        label: s.name,
        href: `/services/${s.slug}/`,
        type: "Service" as const,
        meta: "Chauffeur-driven rental service",
      })),
      ...cities.map((c) => ({
        label: `Rent a Car in ${c.name}`,
        href: `/rent-a-car/${c.slug}/`,
        type: "Location" as const,
        meta: c.type === "tourist" ? "Tour destination" : "City coverage",
      })),
      ...blogPosts.map((p) => ({
        label: p.title,
        href: `/blog/${p.slug}/`,
        type: "Guide" as const,
        meta: p.readTime,
      })),
    ],
    [],
  );

  const normalized = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!normalized) return [];
    return index
      .filter(
        (item) =>
          item.label.toLowerCase().includes(normalized) ||
          item.meta.toLowerCase().includes(normalized) ||
          item.type.toLowerCase().includes(normalized),
      )
      .slice(0, 8);
  }, [index, normalized]);

  return (
    <div className="mx-auto mt-8 w-full max-w-2xl text-left">
      <label htmlFor="not-found-search" className="sr-only">
        Search vehicles, services, locations, or travel guides
      </label>
      <div className="relative">
        <span
          className="material-symbols-outlined pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[22px] text-primary/45"
          aria-hidden="true"
        >
          search
        </span>
        <input
          id="not-found-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search cars (e.g. Fortuner), cities, or services..."
          autoComplete="off"
          className="w-full rounded-2xl border border-white/15 bg-white py-4 pl-12 pr-4 text-sm text-primary shadow-xl outline-none transition placeholder:text-primary/45 focus:border-accent focus:ring-2 focus:ring-accent sm:text-base"
        />
      </div>

      {/* Quick suggestions */}
      {!normalized ? (
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="text-white/60">Try:</span>
          {QUICK_SUGGESTIONS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1 font-medium text-white transition hover:border-accent hover:bg-accent hover:text-primary"
            >
              {term}
            </button>
          ))}
        </div>
      ) : results.length > 0 ? (
        <ul
          aria-label="Search results"
          className="mt-3 divide-y divide-primary/10 overflow-hidden rounded-2xl border border-primary/10 bg-white text-primary shadow-xl"
        >
          {results.map((item) => (
            <li key={`${item.type}-${item.href}`}>
              <Link
                href={item.href}
                className="flex items-center justify-between gap-4 px-4 py-3 transition hover:bg-surface"
              >
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-semibold text-primary">
                    {item.label}
                  </p>
                  <p className="truncate text-xs text-muted">{item.meta}</p>
                </div>
                <span className="shrink-0 rounded-full bg-secondary/10 px-2.5 py-0.5 text-[11px] font-semibold text-secondary">
                  {item.type}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center text-sm text-white/85 backdrop-blur">
          No exact match for &ldquo;{query.trim()}&rdquo;. Browse the sections below or{" "}
          <Link href="/sitemap/" className="font-semibold text-accent underline underline-offset-4">
            view our full sitemap
          </Link>
          .
        </div>
      )}
    </div>
  );
}
