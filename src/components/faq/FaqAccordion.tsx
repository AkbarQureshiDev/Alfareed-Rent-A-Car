"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

type FaqCategory = { slug: string; label: string };
type FaqEntry = { question: string; answer: string; category: string };

type FaqAccordionProps = {
  categories: FaqCategory[];
  faqs: FaqEntry[];
};

/**
 * SEO-friendly Smart FAQ experience:
 * - ALL FAQ answers remain rendered in the initial DOM HTML via native <details>/<summary>
 *   (no unmounting non-active categories), ensuring full search-engine crawlability.
 * - Live search works across every category.
 * - Full keyboard navigation & accessible ARIA labeling.
 */
export function FaqAccordion({ categories, faqs }: FaqAccordionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [expandAll, setExpandAll] = useState(false);

  const normalizedSearch = search.trim().toLowerCase();

  const matchCount = useMemo(() => {
    return faqs.filter((item) => {
      const catOk = activeCategory === "all" || item.category === activeCategory;
      if (!catOk) return false;
      if (!normalizedSearch) return true;
      return `${item.question} ${item.answer}`.toLowerCase().includes(normalizedSearch);
    }).length;
  }, [activeCategory, faqs, normalizedSearch]);

  const categoryLabels = useMemo(
    () => Object.fromEntries(categories.map((c) => [c.slug, c.label])),
    [categories],
  );

  return (
    <div className="min-w-0">
      {/* Live search bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative block flex-1">
          <span className="sr-only">Search frequently asked questions</span>
          <span
            className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-primary/40"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions (e.g. fuel, M-Tag, airport delay, CNIC, wedding)..."
            className="w-full rounded-xl border border-primary/15 bg-[#f8fafc] py-3 pl-11 pr-4 text-sm text-primary outline-none transition focus:border-secondary focus:bg-white focus:ring-2 focus:ring-secondary/20"
          />
        </label>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExpandAll((prev) => !prev)}
            className="shrink-0 rounded-xl border border-primary/15 bg-white px-3.5 py-2.5 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary"
          >
            {expandAll ? "Collapse All" : "Expand All"}
          </button>
        </div>
      </div>

      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="FAQ categories"
        className="-mx-1 mt-4 overflow-x-auto overscroll-x-contain px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex w-max min-w-full items-center gap-1 rounded-2xl border border-primary/8 bg-[#f7f8fa] p-1.5 sm:w-auto sm:flex-wrap sm:rounded-full">
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={cn(
              "shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition sm:px-4 sm:text-sm",
              activeCategory === "all"
                ? "bg-secondary !text-white shadow-[0_8px_18px_rgba(0,115,255,0.28)]"
                : "bg-transparent text-primary/65 hover:bg-white hover:text-primary",
            )}
          >
            All ({faqs.length})
          </button>
          {categories.map((category) => {
            const active = category.slug === activeCategory;
            const count = faqs.filter((f) => f.category === category.slug).length;
            return (
              <button
                key={category.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category.slug)}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold tracking-wide transition sm:px-4 sm:text-sm",
                  active
                    ? "bg-secondary !text-white shadow-[0_8px_18px_rgba(0,115,255,0.28)]"
                    : "bg-transparent text-primary/65 hover:bg-white hover:text-primary",
                )}
              >
                {category.label} ({count})
              </button>
            );
          })}
        </div>
      </div>

      <p aria-live="polite" className="mt-4 text-xs text-muted">
        Showing <strong className="text-primary">{matchCount}</strong>{" "}
        {matchCount === 1 ? "question" : "questions"}
        {normalizedSearch ? (
          <>
            {" "}
            matching &ldquo;{search}&rdquo;{" "}
            <button
              type="button"
              onClick={() => setSearch("")}
              className="font-semibold text-secondary hover:underline"
            >
              Clear search
            </button>
          </>
        ) : null}
      </p>

      {/* Semantic <details>/<summary>: ALL items stay in initial HTML for SEO crawlers */}
      <div className="mt-3 space-y-3">
        {faqs.map((item, index) => {
          const catOk = activeCategory === "all" || item.category === activeCategory;
          const searchOk =
            !normalizedSearch ||
            `${item.question} ${item.answer}`.toLowerCase().includes(normalizedSearch);
          const visible = catOk && searchOk;

          return (
            <details
              key={item.question}
              open={expandAll || (visible && index === 0 && !normalizedSearch && activeCategory === "all")}
              hidden={!visible}
              className="group overflow-hidden rounded-2xl border border-primary/10 bg-white transition open:border-secondary/40 open:shadow-[0_12px_28px_rgba(14,28,46,0.08)]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 text-left marker:content-none sm:gap-4 sm:p-5 [&::-webkit-details-marker]:hidden">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#e8f1ff] text-xs font-bold text-secondary group-open:bg-secondary group-open:!text-white sm:h-9 sm:w-9">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
                    {categoryLabels[item.category] ?? item.category}
                  </span>
                  <span className="mt-0.5 block font-heading text-sm font-semibold text-primary sm:text-base">
                    {item.question}
                  </span>
                </span>
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface text-lg font-light leading-none text-primary/50 transition duration-200 group-open:rotate-45 group-open:bg-secondary group-open:!text-white"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <div className="border-t border-primary/6 px-4 pb-5 pt-4 text-sm leading-relaxed text-muted sm:px-5 sm:pb-6 sm:pl-[4.25rem]">
                {item.answer}
              </div>
            </details>
          );
        })}
      </div>

      {matchCount === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-primary/20 bg-[#f8fafc] p-8 text-center">
          <p className="font-heading text-base font-semibold text-primary">
            No matching questions found.
          </p>
          <p className="mt-1 text-sm text-muted">
            Try another keyword or clear your search to browse all rental categories.
          </p>
        </div>
      ) : null}
    </div>
  );
}
