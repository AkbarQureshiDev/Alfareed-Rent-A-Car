"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { HorizontalBarChart, LineTrendChart } from "@/components/seo-dashboard/SeoCharts";
import { SerpPreviewTool } from "@/components/seo-dashboard/SerpPreviewTool";
import {
  INITIAL_CITATIONS,
  INITIAL_SEO_TASKS,
  KEYWORD_TARGET_MAP,
  SITE_INVENTORY_STATS,
  VERIFIED_TECHNICAL_CHECKS,
} from "@/data/seo-dashboard-seed";
import {
  downloadCsv,
  parseBacklinksCsv,
  parseGa4Csv,
  parseGbpCsv,
  parseGscCsv,
} from "@/lib/seo-csv";
import type {
  BacklinkRow,
  DashboardFilters,
  DatePreset,
  Ga4ConversionRow,
  GbpMetricRow,
  GscRow,
  GscSitemapStatus,
  SeoSnapshotPayload,
  SeoTaskItem,
} from "@/lib/seo-dashboard-types";

const STORAGE_KEY = "alfareed_seo_dashboard_v1";

type TabId =
  | "overview"
  | "keywords"
  | "serp"
  | "technical"
  | "local"
  | "conversions"
  | "tasks"
  | "data";

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: "overview", label: "Overview", icon: "dashboard" },
  { id: "keywords", label: "Keywords & Pages", icon: "search" },
  { id: "serp", label: "SERP Preview", icon: "preview" },
  { id: "technical", label: "Indexing & Tech", icon: "verified" },
  { id: "local", label: "Local & Backlinks", icon: "location_on" },
  { id: "conversions", label: "Conversions", icon: "conversion_path" },
  { id: "tasks", label: "Tasks", icon: "task_alt" },
  { id: "data", label: "Data & APIs", icon: "upload_file" },
];

const LOCATION_OPTIONS = [
  "All",
  "Islamabad",
  "Rawalpindi",
  "Islamabad Airport",
  "Lahore",
  "Karachi",
  "Northern Areas",
  "Pakistan",
] as const;

const DATE_PRESETS: { id: DatePreset; label: string }[] = [
  { id: "all", label: "All Time" },
  { id: "7d", label: "7 Days" },
  { id: "28d", label: "28 Days" },
  { id: "90d", label: "90 Days" },
  { id: "custom", label: "Custom" },
];

const COMMERCIAL_TERM_RE =
  /\b(rent|rental|hire|price|prices|rate|rates|cost|book|booking|airport|wedding|baraat|corporate|monthly|weekly|daily|driver|chauffeur|with driver|prado|fortuner|civic|corolla|hiace|coaster|mercedes|audi|lexus|land cruiser)\b/i;

type StoredState = {
  gscRows: GscRow[];
  gscSitemaps?: GscSitemapStatus[];
  ga4Rows: Ga4ConversionRow[];
  gbpRows: GbpMetricRow[];
  backlinkRows: BacklinkRow[];
  tasks: SeoTaskItem[];
  lastImportedAt: string;
};

function matchesDate(dateStr: string, filters: DashboardFilters): boolean {
  if (!dateStr || filters.preset === "all") return true;
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return true;

  if (filters.preset === "custom") {
    if (filters.dateFrom && dateStr < filters.dateFrom) return false;
    if (filters.dateTo && dateStr > filters.dateTo) return false;
    return true;
  }

  const days = filters.preset === "7d" ? 7 : filters.preset === "28d" ? 28 : 90;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return d >= cutoff;
}

function fmt(n: number) {
  return n.toLocaleString("en-PK");
}

export function SeoDashboardClient() {
  const [tab, setTab] = useState<TabId>("overview");
  const [hydrated, setHydrated] = useState(false);

  const [gscRows, setGscRows] = useState<GscRow[]>([]);
  const [gscSitemaps, setGscSitemaps] = useState<GscSitemapStatus[]>([]);
  const [ga4Rows, setGa4Rows] = useState<Ga4ConversionRow[]>([]);
  const [gbpRows, setGbpRows] = useState<GbpMetricRow[]>([]);
  const [backlinkRows, setBacklinkRows] = useState<BacklinkRow[]>([]);
  const [tasks, setTasks] = useState<SeoTaskItem[]>(INITIAL_SEO_TASKS);
  const [lastImportedAt, setLastImportedAt] = useState("");
  const [feedback, setFeedback] = useState<{ type: "ok" | "error"; text: string } | null>(null);

  const [filters, setFilters] = useState<DashboardFilters>({
    preset: "all",
    dateFrom: "",
    dateTo: "",
    keyword: "",
    url: "",
    location: "All",
    country: "All",
  });

  // New task form
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskCategory, setNewTaskCategory] = useState<SeoTaskItem["category"]>("Technical");
  const [newTaskPriority, setNewTaskPriority] = useState<SeoTaskItem["priority"]>("High");
  const [newTaskUrl, setNewTaskUrl] = useState("/");
  const [newTaskDue, setNewTaskDue] = useState("");
  const [taskStatusFilter, setTaskStatusFilter] = useState<"All" | SeoTaskItem["status"]>("All");
  const [techStatusFilter, setTechStatusFilter] = useState<"All" | "Pass" | "Needs Action" | "Verify Live">("All");
  const [gscSort, setGscSort] = useState<{ key: "clicks" | "impressions" | "ctr" | "position"; dir: "asc" | "desc" }>({
    key: "clicks",
    dir: "desc",
  });

  function toggleGscSort(key: "clicks" | "impressions" | "ctr" | "position") {
    setGscSort((prev) =>
      prev.key === key ? { key, dir: prev.dir === "desc" ? "asc" : "desc" } : { key, dir: key === "position" ? "asc" : "desc" },
    );
  }

  // Load persisted client-side imports & tasks asynchronously to avoid cascading sync renders
  useEffect(() => {
    let cancelled = false;
    Promise.resolve().then(() => {
      if (cancelled) return;
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<StoredState>;
          if (Array.isArray(parsed.gscRows)) setGscRows(parsed.gscRows);
          if (Array.isArray(parsed.gscSitemaps)) setGscSitemaps(parsed.gscSitemaps);
          if (Array.isArray(parsed.ga4Rows)) setGa4Rows(parsed.ga4Rows);
          if (Array.isArray(parsed.gbpRows)) setGbpRows(parsed.gbpRows);
          if (Array.isArray(parsed.backlinkRows)) setBacklinkRows(parsed.backlinkRows);
          if (Array.isArray(parsed.tasks) && parsed.tasks.length > 0) setTasks(parsed.tasks);
          if (parsed.lastImportedAt) setLastImportedAt(parsed.lastImportedAt);
        }
      } catch {
        // Ignore corrupt storage
      } finally {
        if (!cancelled) setHydrated(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Save changes locally
  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredState = {
        gscRows,
        gscSitemaps,
        ga4Rows,
        gbpRows,
        backlinkRows,
        tasks,
        lastImportedAt,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Storage full
    }
  }, [backlinkRows, ga4Rows, gbpRows, gscRows, gscSitemaps, hydrated, lastImportedAt, tasks]);

  const kwFilter = filters.keyword.trim().toLowerCase();
  const urlFilter = filters.url.trim().toLowerCase();

  const countryOptions = useMemo(() => {
    const codes = new Set<string>();
    for (const r of gscRows) {
      if (r.country) codes.add(r.country.toUpperCase());
    }
    return ["All", ...Array.from(codes).sort()];
  }, [gscRows]);

  // Filtered datasets
  const filteredGsc = useMemo(
    () =>
      gscRows.filter((row) => {
        if (!matchesDate(row.date, filters)) return false;
        if (filters.location !== "All" && row.location !== filters.location) return false;
        if (filters.country !== "All" && (row.country ?? "").toUpperCase() !== filters.country) {
          return false;
        }
        if (kwFilter && !row.query.toLowerCase().includes(kwFilter)) return false;
        if (urlFilter && !row.page.toLowerCase().includes(urlFilter)) return false;
        return true;
      }),
    [filters, gscRows, kwFilter, urlFilter],
  );

  const filteredGa4 = useMemo(
    () =>
      ga4Rows.filter((row) => {
        if (!matchesDate(row.date, filters)) return false;
        if (filters.location !== "All" && row.location !== filters.location) return false;
        if (urlFilter && !row.page.toLowerCase().includes(urlFilter)) return false;
        return true;
      }),
    [filters, ga4Rows, urlFilter],
  );

  const filteredGbp = useMemo(
    () =>
      gbpRows.filter((row) => {
        if (!matchesDate(row.date, filters)) return false;
        if (filters.location !== "All" && row.location !== filters.location) return false;
        return true;
      }),
    [filters, gbpRows],
  );

  const filteredBacklinks = useMemo(
    () =>
      backlinkRows.filter((row) => {
        if (urlFilter && !`${row.targetUrl} ${row.sourceUrl}`.toLowerCase().includes(urlFilter)) {
          return false;
        }
        if (kwFilter && !row.anchorText.toLowerCase().includes(kwFilter)) return false;
        return true;
      }),
    [backlinkRows, kwFilter, urlFilter],
  );

  const filteredTargets = useMemo(
    () =>
      KEYWORD_TARGET_MAP.filter((row) => {
        if (filters.location !== "All" && row.location !== filters.location) return false;
        if (kwFilter && !row.primaryKeyword.toLowerCase().includes(kwFilter)) return false;
        if (urlFilter && !row.url.toLowerCase().includes(urlFilter)) return false;
        return true;
      }),
    [filters.location, kwFilter, urlFilter],
  );

  // KPI Aggregates (real imported data ONLY — null/empty when not imported!)
  const gscSummary = useMemo(() => {
    if (filteredGsc.length === 0) return null;
    const clicks = filteredGsc.reduce((sum, r) => sum + r.clicks, 0);
    const impressions = filteredGsc.reduce((sum, r) => sum + r.impressions, 0);
    const ctr = impressions > 0 ? (clicks / impressions) * 100 : 0;
    const validPos = filteredGsc.filter((r) => r.position > 0);
    const position =
      validPos.length > 0
        ? validPos.reduce((sum, r) => sum + r.position, 0) / validPos.length
        : 0;
    return { clicks, impressions, ctr, position };
  }, [filteredGsc]);

  const ga4Summary = useMemo(() => {
    if (filteredGa4.length === 0) return null;
    return {
      sessions: filteredGa4.reduce((s, r) => s + r.sessions, 0),
      whatsappClicks: filteredGa4.reduce((s, r) => s + r.whatsappClicks, 0),
      phoneClicks: filteredGa4.reduce((s, r) => s + r.phoneClicks, 0),
      bookingConversions: filteredGa4.reduce((s, r) => s + r.bookingConversions, 0),
    };
  }, [filteredGa4]);

  const gbpSummary = useMemo(() => {
    if (filteredGbp.length === 0) return null;
    const latest = filteredGbp[filteredGbp.length - 1];
    return {
      views: filteredGbp.reduce((s, r) => s + r.views, 0),
      calls: filteredGbp.reduce((s, r) => s + r.calls, 0),
      websiteClicks: filteredGbp.reduce((s, r) => s + r.websiteClicks, 0),
      directionRequests: filteredGbp.reduce((s, r) => s + r.directionRequests, 0),
      reviewsCount: latest?.reviewsCount ?? 0,
      averageRating: latest?.averageRating ?? 0,
    };
  }, [filteredGbp]);

  // Charts data
  const gscTrend = useMemo(() => {
    const map = new Map<string, { clicks: number; impressions: number }>();
    for (const r of filteredGsc) {
      const key = r.date || "Aggregate";
      const cur = map.get(key) ?? { clicks: 0, impressions: 0 };
      cur.clicks += r.clicks;
      cur.impressions += r.impressions;
      map.set(key, cur);
    }
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-30)
      .map(([label, v]) => ({ label, primary: v.clicks, secondary: v.impressions }));
  }, [filteredGsc]);

  const topPagesBars = useMemo(() => {
    const map = new Map<string, { clicks: number; impr: number }>();
    for (const r of filteredGsc) {
      const key = r.page || "/";
      const cur = map.get(key) ?? { clicks: 0, impr: 0 };
      cur.clicks += r.clicks;
      cur.impr += r.impressions;
      map.set(key, cur);
    }
    return Array.from(map.entries())
      .sort((a, b) => b[1].clicks - a[1].clicks)
      .slice(0, 6)
      .map(([label, v]) => ({ label, value: v.clicks, hint: `${fmt(v.impr)} impr` }));
  }, [filteredGsc]);

  const gscOpportunities = useMemo(() => {
    const byPage = new Map<string, { clicks: number; impr: number; posSum: number; posCount: number }>();
    const byQuery = new Map<string, { page: string; clicks: number; impr: number; posSum: number; posCount: number }>();

    for (const r of filteredGsc) {
      const pKey = r.page || "/";
      const p = byPage.get(pKey) ?? { clicks: 0, impr: 0, posSum: 0, posCount: 0 };
      p.clicks += r.clicks;
      p.impr += r.impressions;
      if (r.position > 0) {
        p.posSum += r.position;
        p.posCount += 1;
      }
      byPage.set(pKey, p);

      if (r.query) {
        const qKey = `${r.query}|||${pKey}`;
        const q = byQuery.get(qKey) ?? { page: pKey, clicks: 0, impr: 0, posSum: 0, posCount: 0 };
        q.clicks += r.clicks;
        q.impr += r.impressions;
        if (r.position > 0) {
          q.posSum += r.position;
          q.posCount += 1;
        }
        byQuery.set(qKey, q);
      }
    }

    const lowCtrPages = Array.from(byPage.entries())
      .map(([page, v]) => ({
        page,
        clicks: v.clicks,
        impressions: v.impr,
        ctr: v.impr > 0 ? (v.clicks / v.impr) * 100 : 0,
        position: v.posCount > 0 ? v.posSum / v.posCount : 0,
      }))
      .filter((p) => p.impressions >= 100 && p.ctr < 3)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 10);

    const strikingDistance = Array.from(byQuery.entries())
      .map(([k, v]) => ({
        query: k.split("|||")[0],
        page: v.page,
        clicks: v.clicks,
        impressions: v.impr,
        ctr: v.impr > 0 ? (v.clicks / v.impr) * 100 : 0,
        position: v.posCount > 0 ? v.posSum / v.posCount : 0,
      }))
      .filter((q) => q.position >= 5 && q.position <= 20)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 15);

    const commercialQueries = Array.from(byQuery.entries())
      .map(([k, v]) => ({
        query: k.split("|||")[0],
        page: v.page,
        clicks: v.clicks,
        impressions: v.impr,
        ctr: v.impr > 0 ? (v.clicks / v.impr) * 100 : 0,
        position: v.posCount > 0 ? v.posSum / v.posCount : 0,
      }))
      .filter((q) => COMMERCIAL_TERM_RE.test(q.query) && q.impressions >= 20)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 15);

    // Growing vs Declining pages (compares earlier half vs recent half of dated rows)
    const dates = Array.from(new Set(filteredGsc.map((r) => r.date).filter(Boolean))).sort();
    let growingPages: Array<{ page: string; prevClicks: number; currClicks: number; delta: number }> = [];
    let decliningPages: Array<{ page: string; prevClicks: number; currClicks: number; delta: number }> = [];
    if (dates.length >= 2) {
      const midIdx = Math.floor(dates.length / 2);
      const splitDate = dates[midIdx];
      const deltaMap = new Map<string, { prev: number; curr: number }>();
      for (const r of filteredGsc) {
        if (!r.date) continue;
        const pKey = r.page || "/";
        const cur = deltaMap.get(pKey) ?? { prev: 0, curr: 0 };
        if (r.date < splitDate) cur.prev += r.clicks;
        else cur.curr += r.clicks;
        deltaMap.set(pKey, cur);
      }
      const changes = Array.from(deltaMap.entries()).map(([page, v]) => ({
        page,
        prevClicks: v.prev,
        currClicks: v.curr,
        delta: v.curr - v.prev,
      }));
      growingPages = changes.filter((c) => c.delta > 0).sort((a, b) => b.delta - a.delta).slice(0, 8);
      decliningPages = changes.filter((c) => c.delta < 0).sort((a, b) => a.delta - b.delta).slice(0, 8);
    }

    return { lowCtrPages, strikingDistance, commercialQueries, growingPages, decliningPages, hasTrendDates: dates.length >= 2 };
  }, [filteredGsc]);

  const conversionTrend = useMemo(() => {
    const map = new Map<string, { wa: number; ph: number; bk: number }>();
    for (const r of filteredGa4) {
      const key = r.date || "Aggregate";
      const cur = map.get(key) ?? { wa: 0, ph: 0, bk: 0 };
      cur.wa += r.whatsappClicks;
      cur.ph += r.phoneClicks;
      cur.bk += r.bookingConversions;
      map.set(key, cur);
    }
    return Array.from(map.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-30)
      .map(([label, v]) => ({ label, primary: v.wa + v.ph + v.bk, secondary: v.wa }));
  }, [filteredGa4]);

  const passCount = VERIFIED_TECHNICAL_CHECKS.filter((c) => c.status === "Pass").length;
  const healthPct = Math.round((passCount / VERIFIED_TECHNICAL_CHECKS.length) * 100);

  const visibleTechChecks = useMemo(
    () =>
      VERIFIED_TECHNICAL_CHECKS.filter((c) => {
        if (techStatusFilter !== "All" && c.status !== techStatusFilter) return false;
        if (urlFilter && !`${c.target} ${c.item}`.toLowerCase().includes(urlFilter)) return false;
        return true;
      }),
    [techStatusFilter, urlFilter],
  );

  const sortedGsc = useMemo(() => {
    const mult = gscSort.dir === "desc" ? -1 : 1;
    return [...filteredGsc].sort((a, b) => (a[gscSort.key] - b[gscSort.key]) * mult);
  }, [filteredGsc, gscSort]);

  const visibleTasks = useMemo(
    () =>
      tasks.filter((t) => {
        if (taskStatusFilter !== "All" && t.status !== taskStatusFilter) return false;
        if (kwFilter && !t.title.toLowerCase().includes(kwFilter)) return false;
        if (urlFilter && !t.targetUrl.toLowerCase().includes(urlFilter)) return false;
        return true;
      }),
    [kwFilter, taskStatusFilter, tasks, urlFilter],
  );

  async function handleFileImport(
    kind: "gsc" | "ga4" | "gbp" | "backlinks" | "snapshot",
    file: File | undefined,
  ) {
    if (!file) return;
    try {
      const text = await file.text();
      const stamp = new Date().toLocaleString("en-PK");

      if (kind === "snapshot") {
        const json = JSON.parse(text) as SeoSnapshotPayload;
        let count = 0;
        if (Array.isArray(json.gscRows)) {
          setGscRows(json.gscRows);
          count += json.gscRows.length;
        }
        if (Array.isArray(json.gscSitemaps)) {
          setGscSitemaps(json.gscSitemaps);
          count += json.gscSitemaps.length;
        }
        if (Array.isArray(json.ga4Rows)) {
          setGa4Rows(json.ga4Rows);
          count += json.ga4Rows.length;
        }
        if (Array.isArray(json.gbpRows)) {
          setGbpRows(json.gbpRows);
          count += json.gbpRows.length;
        }
        if (Array.isArray(json.backlinkRows)) {
          setBacklinkRows(json.backlinkRows);
          count += json.backlinkRows.length;
        }
        setLastImportedAt(json.generatedAt ?? stamp);
        setFeedback({ type: "ok", text: `Imported JSON snapshot (${count} total rows).` });
        return;
      }

      if (kind === "gsc") {
        const rows = parseGscCsv(text);
        if (rows.length === 0) throw new Error("No valid GSC columns found (need Clicks / Impressions).");
        setGscRows(rows);
        setLastImportedAt(stamp);
        setFeedback({ type: "ok", text: `Imported ${rows.length} Search Console rows.` });
      } else if (kind === "ga4") {
        const rows = parseGa4Csv(text);
        if (rows.length === 0) throw new Error("No valid GA4 columns found (Sessions / WhatsApp / Phone / Bookings).");
        setGa4Rows(rows);
        setLastImportedAt(stamp);
        setFeedback({ type: "ok", text: `Imported ${rows.length} GA4 conversion rows.` });
      } else if (kind === "gbp") {
        const rows = parseGbpCsv(text);
        if (rows.length === 0) throw new Error("No valid GBP columns found (Views / Calls / Website Clicks).");
        setGbpRows(rows);
        setLastImportedAt(stamp);
        setFeedback({ type: "ok", text: `Imported ${rows.length} Google Business Profile rows.` });
      } else if (kind === "backlinks") {
        const rows = parseBacklinksCsv(text);
        if (rows.length === 0) throw new Error("No valid backlink column found (need Source URL).");
        setBacklinkRows(rows);
        setLastImportedAt(stamp);
        setFeedback({ type: "ok", text: `Imported ${rows.length} backlink rows.` });
      }
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Could not parse uploaded file.",
      });
    }
  }

  function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const item: SeoTaskItem = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      category: newTaskCategory,
      priority: newTaskPriority,
      status: "Todo",
      owner: "Team",
      targetUrl: newTaskUrl.trim() || "/",
      dueDate: newTaskDue || "",
    };
    setTasks((prev) => [item, ...prev]);
    setNewTaskTitle("");
    setNewTaskDue("");
  }

  function cycleTaskStatus(id: string) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id !== id
          ? t
          : {
              ...t,
              status: t.status === "Todo" ? "In Progress" : t.status === "In Progress" ? "Done" : "Todo",
            },
      ),
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function clearAllImportedData() {
    setGscRows([]);
    setGscSitemaps([]);
    setGa4Rows([]);
    setGbpRows([]);
    setBacklinkRows([]);
    setLastImportedAt("");
    setFeedback({ type: "ok", text: "Cleared imported analytics data from this browser." });
  }

  return (
    <div className="min-h-screen bg-[#f4f6f9] pb-16">
      {/* Top Bar */}
      <header className="bg-[#0b1628] text-white">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-4 px-4 py-6 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FFE500] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black">
                Internal · NoIndex
              </span>
              <span className="text-xs text-white/65">
                {lastImportedAt ? `Last import: ${lastImportedAt}` : "No analytics imported yet — verified site data shown"}
              </span>
            </div>
            <h1 className="mt-2 font-heading text-2xl font-bold sm:text-3xl">
              Al Fareed Rental Car — SEO Analytics Dashboard
            </h1>
            <p className="mt-1 text-xs text-white/75 sm:text-sm">
              Zero fabricated metrics. Import official GSC, GA4, GBP &amp; backlink CSVs or load a
              JSON snapshot from <code className="rounded bg-white/10 px-1.5 py-0.5">scripts/seo-sync/</code>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTab("data")}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFE500] px-4 py-2.5 text-xs font-bold text-black transition hover:brightness-95 sm:text-sm"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                upload_file
              </span>
              Import CSV / JSON
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/10 sm:text-sm"
            >
              View Live Site
            </Link>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          aria-label="SEO dashboard sections"
          className="border-t border-white/10 bg-[#08111f]"
        >
          <div className="mx-auto flex w-full max-w-[1320px] gap-1 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6 lg:px-8">
            {TABS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? "bg-[#0073FF] text-white"
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="material-symbols-outlined text-[17px]" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-[1320px] px-4 pt-6 sm:px-6 lg:px-8">
        {feedback ? (
          <div
            role="status"
            className={`mb-5 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm ${
              feedback.type === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            <span>{feedback.text}</span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="text-xs font-bold underline"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        {/* Global Interactive Filters */}
        <section
          aria-label="Global dashboard filters"
          className="mb-6 rounded-2xl border border-primary/10 bg-white p-4 shadow-sm"
        >
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-muted">
                Date Range
              </span>
              <select
                value={filters.preset}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, preset: e.target.value as DatePreset }))
                }
                className="w-full rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2 text-sm text-primary outline-none focus:border-secondary"
              >
                {DATE_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-muted">
                Keyword Filter
              </span>
              <input
                type="search"
                value={filters.keyword}
                onChange={(e) => setFilters((prev) => ({ ...prev, keyword: e.target.value }))}
                placeholder="e.g. prado, airport"
                className="w-full rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2 text-sm text-primary outline-none focus:border-secondary"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-muted">
                URL / Path Filter
              </span>
              <input
                type="search"
                value={filters.url}
                onChange={(e) => setFilters((prev) => ({ ...prev, url: e.target.value }))}
                placeholder="e.g. /cars/ or /services/"
                className="w-full rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2 text-sm text-primary outline-none focus:border-secondary"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-muted">
                Location Filter
              </span>
              <select
                value={filters.location}
                onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))}
                className="w-full rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2 text-sm text-primary outline-none focus:border-secondary"
              >
                {LOCATION_OPTIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-muted">
                Country Filter
              </span>
              <select
                value={filters.country}
                onChange={(e) => setFilters((prev) => ({ ...prev, country: e.target.value }))}
                className="w-full rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2 text-sm text-primary outline-none focus:border-secondary"
              >
                {countryOptions.map((code) => (
                  <option key={code} value={code}>
                    {code === "All" ? "All Countries" : code}
                  </option>
                ))}
              </select>
            </label>

            <div className="flex items-end gap-2">
              <button
                type="button"
                onClick={() =>
                  setFilters({
                    preset: "all",
                    dateFrom: "",
                    dateTo: "",
                    keyword: "",
                    url: "",
                    location: "All",
                    country: "All",
                  })
                }
                className="w-full rounded-lg border border-primary/15 bg-white px-3 py-2 text-xs font-semibold text-primary transition hover:border-secondary hover:text-secondary sm:text-sm"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {filters.preset === "custom" ? (
            <div className="mt-3 grid gap-3 sm:grid-cols-2 md:max-w-md">
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-muted">
                  From Date
                </span>
                <input
                  type="date"
                  value={filters.dateFrom}
                  onChange={(e) => setFilters((prev) => ({ ...prev, dateFrom: e.target.value }))}
                  className="w-full rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2 text-sm text-primary"
                />
              </label>
              <label className="block">
                <span className="mb-1 block text-[10px] font-semibold uppercase tracking-wider text-muted">
                  To Date
                </span>
                <input
                  type="date"
                  value={filters.dateTo}
                  onChange={(e) => setFilters((prev) => ({ ...prev, dateTo: e.target.value }))}
                  className="w-full rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2 text-sm text-primary"
                />
              </label>
            </div>
          ) : null}
        </section>

        {/* OVERVIEW TAB */}
        {tab === "overview" ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  label: "Organic Clicks",
                  value: gscSummary ? fmt(gscSummary.clicks) : "—",
                  sub: gscSummary ? `${filteredGsc.length} GSC rows` : "Import GSC CSV",
                },
                {
                  label: "Impressions",
                  value: gscSummary ? fmt(gscSummary.impressions) : "—",
                  sub: gscSummary ? "Filtered GSC view" : "Import GSC CSV",
                },
                {
                  label: "Average CTR",
                  value: gscSummary ? `${gscSummary.ctr.toFixed(2)}%` : "—",
                  sub: gscSummary ? "Clicks ÷ Impressions" : "Import GSC CSV",
                },
                {
                  label: "Average Position",
                  value: gscSummary ? gscSummary.position.toFixed(1) : "—",
                  sub: gscSummary ? "Mean query rank" : "Import GSC CSV",
                },
                {
                  label: "WhatsApp Clicks",
                  value: ga4Summary ? fmt(ga4Summary.whatsappClicks) : "—",
                  sub: ga4Summary ? "GA4 event import" : "Import GA4 CSV",
                },
                {
                  label: "Phone Clicks",
                  value: ga4Summary ? fmt(ga4Summary.phoneClicks) : "—",
                  sub: ga4Summary ? "GA4 call events" : "Import GA4 CSV",
                },
                {
                  label: "Booking Conversions",
                  value: ga4Summary ? fmt(ga4Summary.bookingConversions) : "—",
                  sub: ga4Summary ? `${fmt(ga4Summary.sessions)} sessions` : "Import GA4 CSV",
                },
                {
                  label: "Technical SEO Health",
                  value: `${healthPct}%`,
                  sub: `${passCount}/${VERIFIED_TECHNICAL_CHECKS.length} verified checks passed`,
                },
              ].map((card) => (
                <div key={card.label} className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    {card.label}
                  </p>
                  <p className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-muted">{card.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <LineTrendChart
                title="Organic Clicks & Impressions Trend"
                subtitle="From imported Google Search Console rows"
                data={gscTrend}
                primaryLabel="Clicks"
                secondaryLabel="Impressions"
                emptyText="No GSC data imported yet. Open Data & APIs to upload your Search Console CSV export."
              />
              <HorizontalBarChart
                title="Top Landing Pages by Clicks"
                subtitle="Filtered by current keyword, URL & location controls"
                data={topPagesBars}
                emptyText="Import a GSC Pages or Queries+Pages CSV to populate live landing page performance."
                onSelectLabel={(page) => {
                  setFilters((prev) => ({ ...prev, url: page }));
                  setTab("keywords");
                }}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl bg-[#0b1628] p-5 text-white">
                <p className="text-xs uppercase tracking-wider text-white/60">Verified Fleet Models</p>
                <p className="mt-1 font-heading text-3xl font-bold text-[#FFE500]">
                  {SITE_INVENTORY_STATS.totalVehicles}
                </p>
                <p className="mt-1 text-xs text-white/70">Live from src/data/cars.ts</p>
              </div>
              <div className="rounded-2xl bg-[#0b1628] p-5 text-white">
                <p className="text-xs uppercase tracking-wider text-white/60">Served Locations</p>
                <p className="mt-1 font-heading text-3xl font-bold text-[#FFE500]">
                  {SITE_INVENTORY_STATS.totalLocations}
                </p>
                <p className="mt-1 text-xs text-white/70">
                  {SITE_INVENTORY_STATS.primaryCities} major · {SITE_INVENTORY_STATS.touristDestinations} tourist · {SITE_INVENTORY_STATS.localAreas} local
                </p>
              </div>
              <div className="rounded-2xl bg-[#0b1628] p-5 text-white">
                <p className="text-xs uppercase tracking-wider text-white/60">Service &amp; Blog Pages</p>
                <p className="mt-1 font-heading text-3xl font-bold text-[#FFE500]">
                  {SITE_INVENTORY_STATS.totalServices + SITE_INVENTORY_STATS.totalBlogPosts}
                </p>
                <p className="mt-1 text-xs text-white/70">
                  {SITE_INVENTORY_STATS.totalServices} services · {SITE_INVENTORY_STATS.totalBlogPosts} blog posts
                </p>
              </div>
              <div className="rounded-2xl bg-[#0b1628] p-5 text-white">
                <p className="text-xs uppercase tracking-wider text-white/60">Est. Sitemap URLs</p>
                <p className="mt-1 font-heading text-3xl font-bold text-[#FFE500]">
                  {SITE_INVENTORY_STATS.estimatedIndexableUrls}
                </p>
                <p className="mt-1 text-xs text-white/70">Excludes /seo-dashboard, /terms, /privacy</p>
              </div>
            </div>
          </div>
        ) : null}

        {/* KEYWORDS & LANDING PAGES TAB */}
        {tab === "keywords" ? (
          <div className="space-y-6">
            <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-lg font-bold text-primary">
                    Search Console Performance ({filteredGsc.length} rows)
                  </h2>
                  <p className="text-xs text-muted">
                    Authorized GSC API/CSV data only (standard 2–3 day Google reporting lag; never fabricated).
                  </p>
                </div>
                <button
                  type="button"
                  disabled={filteredGsc.length === 0}
                  onClick={() =>
                    downloadCsv(
                      "alfareed-gsc-filtered.csv",
                      ["Date", "Query", "Page", "Location", "Clicks", "Impressions", "CTR %", "Position"],
                      filteredGsc.map((r) => [
                        r.date,
                        r.query,
                        r.page,
                        r.location,
                        r.clicks,
                        r.impressions,
                        r.ctr,
                        r.position,
                      ]),
                    )
                  }
                  className="rounded-lg bg-secondary px-4 py-2 text-xs font-semibold !text-white disabled:opacity-40"
                >
                  Export Filtered CSV
                </button>
              </div>

              {filteredGsc.length === 0 ? (
                <div className="mt-4 rounded-xl border border-dashed border-primary/15 bg-[#f8fafc] p-8 text-center text-sm text-muted">
                  No GSC rows loaded. Import a Search Console CSV in{" "}
                  <button
                    type="button"
                    onClick={() => setTab("data")}
                    className="font-semibold text-secondary underline"
                  >
                    Data &amp; APIs
                  </button>
                  .
                </div>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-[#f8fafc] text-muted">
                      <tr>
                        <th className="px-3 py-2.5">Query</th>
                        <th className="px-3 py-2.5">Landing Page</th>
                        <th className="px-3 py-2.5">Location</th>
                        <th className="px-3 py-2.5 text-right">
                          <button type="button" onClick={() => toggleGscSort("clicks")} className="font-semibold hover:text-secondary">
                            Clicks {gscSort.key === "clicks" ? (gscSort.dir === "desc" ? "↓" : "↑") : ""}
                          </button>
                        </th>
                        <th className="px-3 py-2.5 text-right">
                          <button type="button" onClick={() => toggleGscSort("impressions")} className="font-semibold hover:text-secondary">
                            Impressions {gscSort.key === "impressions" ? (gscSort.dir === "desc" ? "↓" : "↑") : ""}
                          </button>
                        </th>
                        <th className="px-3 py-2.5 text-right">
                          <button type="button" onClick={() => toggleGscSort("ctr")} className="font-semibold hover:text-secondary">
                            CTR {gscSort.key === "ctr" ? (gscSort.dir === "desc" ? "↓" : "↑") : ""}
                          </button>
                        </th>
                        <th className="px-3 py-2.5 text-right">
                          <button type="button" onClick={() => toggleGscSort("position")} className="font-semibold hover:text-secondary">
                            Avg Pos {gscSort.key === "position" ? (gscSort.dir === "desc" ? "↓" : "↑") : ""}
                          </button>
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-primary/8">
                      {sortedGsc.slice(0, 100).map((r, idx) => (
                        <tr key={`${r.query}-${r.page}-${idx}`} className="hover:bg-[#f8fafc]">
                          <td className="px-3 py-2.5 font-medium text-primary">
                            <button
                              type="button"
                              onClick={() => setFilters((prev) => ({ ...prev, keyword: r.query }))}
                              className="text-left hover:text-secondary hover:underline"
                              title="Click to filter by keyword"
                            >
                              {r.query || "—"}
                            </button>
                          </td>
                          <td className="px-3 py-2.5 text-secondary">
                            <button
                              type="button"
                              onClick={() => setFilters((prev) => ({ ...prev, url: r.page }))}
                              className="text-left hover:underline"
                              title="Click to filter by URL"
                            >
                              {r.page || "—"}
                            </button>
                          </td>
                          <td className="px-3 py-2.5 text-muted">{r.location}</td>
                          <td className="px-3 py-2.5 text-right font-semibold">{fmt(r.clicks)}</td>
                          <td className="px-3 py-2.5 text-right">{fmt(r.impressions)}</td>
                          <td className="px-3 py-2.5 text-right">{r.ctr.toFixed(2)}%</td>
                          <td className="px-3 py-2.5 text-right">{r.position.toFixed(1)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Opportunity Analysis Panels — computed strictly from real imported GSC rows */}
            {filteredGsc.length > 0 ? (
              <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
                  <h3 className="font-heading text-base font-bold text-primary">
                    High-Impression, Low-CTR Pages ({gscOpportunities.lowCtrPages.length})
                  </h3>
                  <p className="text-xs text-muted">Pages with 100+ impressions and CTR under 3% — prioritize title/meta improvements.</p>
                  {gscOpportunities.lowCtrPages.length === 0 ? (
                    <p className="mt-3 text-xs text-muted">No matching pages in the current filter window.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-primary/8 text-xs">
                      {gscOpportunities.lowCtrPages.map((p) => (
                        <li key={p.page} className="flex items-center justify-between gap-2 py-2">
                          <span className="truncate font-medium text-secondary">{p.page}</span>
                          <span className="shrink-0 text-muted">
                            {fmt(p.impressions)} impr · {p.ctr.toFixed(2)}% CTR · pos {p.position.toFixed(1)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
                  <h3 className="font-heading text-base font-bold text-primary">
                    Keywords Ranking Positions 5–20 ({gscOpportunities.strikingDistance.length})
                  </h3>
                  <p className="text-xs text-muted">Striking-distance terms where internal links and on-page polish drive quick lifts.</p>
                  {gscOpportunities.strikingDistance.length === 0 ? (
                    <p className="mt-3 text-xs text-muted">No queries currently in positions 5–20.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-primary/8 text-xs">
                      {gscOpportunities.strikingDistance.map((q) => (
                        <li key={`${q.query}-${q.page}`} className="flex items-center justify-between gap-2 py-2">
                          <span className="truncate font-medium text-primary">{q.query}</span>
                          <span className="shrink-0 text-muted">
                            pos {q.position.toFixed(1)} · {fmt(q.impressions)} impr · {fmt(q.clicks)} clicks
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
                  <h3 className="font-heading text-base font-bold text-primary">
                    Growing &amp; Declining Pages
                  </h3>
                  <p className="text-xs text-muted">Compares earlier vs. recent half of dated GSC rows in the active filter range.</p>
                  {!gscOpportunities.hasTrendDates ? (
                    <p className="mt-3 text-xs text-muted">Import a dated GSC export (at least 2 days) to compute click trends.</p>
                  ) : (
                    <div className="mt-3 grid gap-4 sm:grid-cols-2 text-xs">
                      <div>
                        <p className="font-semibold text-emerald-700">Growing</p>
                        <ul className="mt-1.5 space-y-1">
                          {gscOpportunities.growingPages.length === 0 ? (
                            <li className="text-muted">None</li>
                          ) : (
                            gscOpportunities.growingPages.map((p) => (
                              <li key={`up-${p.page}`} className="flex justify-between gap-2">
                                <span className="truncate text-primary">{p.page}</span>
                                <span className="font-semibold text-emerald-700">+{p.delta}</span>
                              </li>
                            ))
                          )}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-red-700">Declining</p>
                        <ul className="mt-1.5 space-y-1">
                          {gscOpportunities.decliningPages.length === 0 ? (
                            <li className="text-muted">None</li>
                          ) : (
                            gscOpportunities.decliningPages.map((p) => (
                              <li key={`dn-${p.page}`} className="flex justify-between gap-2">
                                <span className="truncate text-primary">{p.page}</span>
                                <span className="font-semibold text-red-700">{p.delta}</span>
                              </li>
                            ))
                          )}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
                  <h3 className="font-heading text-base font-bold text-primary">
                    Commercial Keyword Opportunities ({gscOpportunities.commercialQueries.length})
                  </h3>
                  <p className="text-xs text-muted">High-intent booking, rate, airport, wedding, corporate &amp; vehicle queries (20+ impr).</p>
                  {gscOpportunities.commercialQueries.length === 0 ? (
                    <p className="mt-3 text-xs text-muted">No matching commercial queries found.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-primary/8 text-xs">
                      {gscOpportunities.commercialQueries.map((q) => (
                        <li key={`comm-${q.query}-${q.page}`} className="flex items-center justify-between gap-2 py-2">
                          <span className="truncate font-medium text-primary">{q.query}</span>
                          <span className="shrink-0 text-muted">
                            {fmt(q.impressions)} impr · {q.ctr.toFixed(1)}% CTR · pos {q.position.toFixed(1)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ) : null}

            {/* Authorized GSC Sitemaps API Status */}
            {gscSitemaps.length > 0 ? (
              <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
                <h3 className="font-heading text-base font-bold text-primary">
                  GSC Sitemap &amp; Indexing Status ({gscSitemaps.length})
                </h3>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                    <thead className="bg-[#f8fafc] text-muted">
                      <tr>
                        <th className="px-3 py-2">Sitemap Path</th>
                        <th className="px-3 py-2 text-right">Submitted</th>
                        <th className="px-3 py-2 text-right">Indexed</th>
                        <th className="px-3 py-2 text-right">Warnings</th>
                        <th className="px-3 py-2 text-right">Errors</th>
                        <th className="px-3 py-2">Last Downloaded</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-primary/8">
                      {gscSitemaps.map((sm) => (
                        <tr key={sm.path}>
                          <td className="px-3 py-2 font-medium text-secondary">{sm.path}</td>
                          <td className="px-3 py-2 text-right">{fmt(sm.submittedUrls)}</td>
                          <td className="px-3 py-2 text-right">{fmt(sm.indexedUrls)}</td>
                          <td className="px-3 py-2 text-right">{sm.warnings}</td>
                          <td className="px-3 py-2 text-right">{sm.errors}</td>
                          <td className="px-3 py-2 text-muted">{sm.lastDownloaded ? sm.lastDownloaded.slice(0, 10) : "Pending"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : null}

            <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-lg font-bold text-primary">
                    Approved Keyword-to-URL Target Map ({filteredTargets.length})
                  </h2>
                  <p className="text-xs text-muted">Sourced from keyword-url-map.csv — one primary keyword per URL.</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    downloadCsv(
                      "alfareed-keyword-target-map.csv",
                      ["Cluster", "Primary Keyword", "Target URL", "Intent", "Priority", "Location"],
                      filteredTargets.map((r) => [
                        r.cluster,
                        r.primaryKeyword,
                        r.url,
                        r.intent,
                        r.priority,
                        r.location,
                      ]),
                    )
                  }
                  className="rounded-lg border border-primary/15 px-4 py-2 text-xs font-semibold text-primary hover:border-secondary hover:text-secondary"
                >
                  Export Map CSV
                </button>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                  <thead className="bg-[#f8fafc] text-muted">
                    <tr>
                      <th className="px-3 py-2.5">Cluster</th>
                      <th className="px-3 py-2.5">Primary Keyword</th>
                      <th className="px-3 py-2.5">Target URL</th>
                      <th className="px-3 py-2.5">Intent</th>
                      <th className="px-3 py-2.5">Location</th>
                      <th className="px-3 py-2.5 text-right">Priority</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary/8">
                    {filteredTargets.map((row) => (
                      <tr key={row.cluster} className="hover:bg-[#f8fafc]">
                        <td className="px-3 py-2.5 font-semibold text-muted">{row.cluster}</td>
                        <td className="px-3 py-2.5 font-medium text-primary">{row.primaryKeyword}</td>
                        <td className="px-3 py-2.5">
                          <Link href={row.url} className="text-secondary hover:underline">
                            {row.url}
                          </Link>
                        </td>
                        <td className="px-3 py-2.5 text-muted">{row.intent}</td>
                        <td className="px-3 py-2.5 text-muted">{row.location}</td>
                        <td className="px-3 py-2.5 text-right font-bold">{row.priority}/10</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : null}

        {/* SERP PREVIEW TAB */}
        {tab === "serp" ? <SerpPreviewTool /> : null}

        {/* INDEXING & TECHNICAL SEO TAB */}
        {tab === "technical" ? (
          <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-heading text-lg font-bold text-primary">
                  Verified Indexing &amp; Technical SEO Health ({healthPct}% Passed)
                </h2>
                <p className="text-xs text-muted">
                  Real checks from inspecting this Next.js codebase on Dec 26, 2026.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  downloadCsv(
                    "alfareed-technical-seo-audit.csv",
                    ["Area", "Item", "Target", "Status", "Severity", "Details"],
                    visibleTechChecks.map((c) => [
                      c.area,
                      c.item,
                      c.target,
                      c.status,
                      c.severity,
                      c.details,
                    ]),
                  )
                }
                className="rounded-lg bg-secondary px-4 py-2 text-xs font-semibold !text-white"
              >
                Export Audit CSV
              </button>
            </div>
            {/* Health Progress Bar & Interactive Status Filters */}
            <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-500"
                style={{ width: `${healthPct}%` }}
              />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {(["All", "Pass", "Needs Action", "Verify Live"] as const).map((status) => {
                const count =
                  status === "All"
                    ? VERIFIED_TECHNICAL_CHECKS.length
                    : VERIFIED_TECHNICAL_CHECKS.filter((c) => c.status === status).length;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setTechStatusFilter(status)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                      techStatusFilter === status
                        ? "bg-secondary !text-white"
                        : "bg-[#f3f4f6] text-primary hover:bg-[#e5e7eb]"
                    }`}
                  >
                    {status} ({count})
                  </button>
                );
              })}
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#f8fafc] text-muted">
                  <tr>
                    <th className="px-3 py-2.5">Area</th>
                    <th className="px-3 py-2.5">Check</th>
                    <th className="px-3 py-2.5">Status</th>
                    <th className="px-3 py-2.5">Severity</th>
                    <th className="px-3 py-2.5">Verified Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/8">
                  {visibleTechChecks.map((check) => (
                    <tr key={check.id} className="hover:bg-[#f8fafc]">
                      <td className="px-3 py-3 font-medium text-muted">{check.area}</td>
                      <td className="px-3 py-3">
                        <p className="font-semibold text-primary">{check.item}</p>
                        <p className="text-[11px] text-secondary">{check.target}</p>
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            check.status === "Pass"
                              ? "bg-emerald-50 text-emerald-700"
                              : check.status === "Needs Action"
                                ? "bg-amber-50 text-amber-800"
                                : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {check.status}
                        </span>
                      </td>
                      <td className="px-3 py-3 text-xs font-semibold text-primary/80">
                        {check.severity}
                      </td>
                      <td className="px-3 py-3 text-xs text-muted">{check.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {/* LOCAL SEO & BACKLINKS TAB */}
        {tab === "local" ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "GBP Views", val: gbpSummary ? fmt(gbpSummary.views) : "—" },
                { label: "GBP Calls", val: gbpSummary ? fmt(gbpSummary.calls) : "—" },
                { label: "GBP Website Clicks", val: gbpSummary ? fmt(gbpSummary.websiteClicks) : "—" },
                { label: "Direction Requests", val: gbpSummary ? fmt(gbpSummary.directionRequests) : "—" },
              ].map((card) => (
                <div key={card.label} className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    {card.label}
                  </p>
                  <p className="mt-2 font-heading text-2xl font-bold text-primary">{card.val}</p>
                  <p className="mt-1 text-xs text-muted">
                    {gbpSummary ? "From imported GBP CSV" : "Import GBP CSV in Data & APIs"}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-lg font-bold text-primary">
                    Local Citation Tracker ({INITIAL_CITATIONS.length} priority listings)
                  </h2>
                  <p className="text-xs text-muted">Synced with local-citation-list.csv.</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    downloadCsv(
                      "alfareed-citations.csv",
                      ["Directory", "Category", "Priority", "Status", "Live URL", "Notes"],
                      INITIAL_CITATIONS.map((c) => [
                        c.directory,
                        c.category,
                        c.priority,
                        c.status,
                        c.liveUrl,
                        c.notes,
                      ]),
                    )
                  }
                  className="rounded-lg border border-primary/15 px-4 py-2 text-xs font-semibold text-primary hover:border-secondary hover:text-secondary"
                >
                  Export Citations CSV
                </button>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full min-w-[660px] border-collapse text-left text-xs sm:text-sm">
                  <thead className="bg-[#f8fafc] text-muted">
                    <tr>
                      <th className="px-3 py-2.5">Directory</th>
                      <th className="px-3 py-2.5">Category</th>
                      <th className="px-3 py-2.5">Priority</th>
                      <th className="px-3 py-2.5">Status</th>
                      <th className="px-3 py-2.5">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary/8">
                    {INITIAL_CITATIONS.map((c) => (
                      <tr key={c.directory} className="hover:bg-[#f8fafc]">
                        <td className="px-3 py-2.5 font-semibold text-primary">
                          {c.liveUrl ? (
                            <a
                              href={c.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-secondary hover:underline"
                            >
                              {c.directory}
                            </a>
                          ) : (
                            c.directory
                          )}
                        </td>
                        <td className="px-3 py-2.5 text-muted">{c.category}</td>
                        <td className="px-3 py-2.5 font-medium">{c.priority}</td>
                        <td className="px-3 py-2.5 text-muted">{c.status}</td>
                        <td className="px-3 py-2.5 text-xs text-muted">{c.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading text-lg font-bold text-primary">
                    Backlink Tracker ({filteredBacklinks.length})
                  </h2>
                  <p className="text-xs text-muted">Import Ahrefs, Semrush, or GSC Links CSV.</p>
                </div>
                <button
                  type="button"
                  disabled={filteredBacklinks.length === 0}
                  onClick={() =>
                    downloadCsv(
                      "alfareed-backlinks.csv",
                      ["Source URL", "Target URL", "Anchor Text", "Authority", "Status", "First Seen"],
                      filteredBacklinks.map((b) => [
                        b.sourceUrl,
                        b.targetUrl,
                        b.anchorText,
                        b.authority ?? "",
                        b.status,
                        b.firstSeen,
                      ]),
                    )
                  }
                  className="rounded-lg bg-secondary px-4 py-2 text-xs font-semibold !text-white disabled:opacity-40"
                >
                  Export Backlinks CSV
                </button>
              </div>
              {filteredBacklinks.length === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-primary/15 bg-[#f8fafc] p-6 text-center text-sm text-muted">
                  No backlinks imported yet. Upload a backlink CSV inside Data &amp; APIs.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[660px] border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-[#f8fafc] text-muted">
                      <tr>
                        <th className="px-3 py-2.5">Source URL</th>
                        <th className="px-3 py-2.5">Target URL</th>
                        <th className="px-3 py-2.5">Anchor</th>
                        <th className="px-3 py-2.5">DR/DA</th>
                        <th className="px-3 py-2.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-primary/8">
                      {filteredBacklinks.map((b, i) => (
                        <tr key={`${b.sourceUrl}-${i}`}>
                          <td className="px-3 py-2.5 truncate max-w-[240px] text-secondary">{b.sourceUrl}</td>
                          <td className="px-3 py-2.5 text-primary">{b.targetUrl}</td>
                          <td className="px-3 py-2.5 text-muted">{b.anchorText || "—"}</td>
                          <td className="px-3 py-2.5">{b.authority ?? "—"}</td>
                          <td className="px-3 py-2.5 font-medium">{b.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : null}

        {/* CONVERSIONS TAB */}
        {tab === "conversions" ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: "Total Sessions", val: ga4Summary ? fmt(ga4Summary.sessions) : "—" },
                { label: "WhatsApp Clicks", val: ga4Summary ? fmt(ga4Summary.whatsappClicks) : "—" },
                { label: "Phone Call Clicks", val: ga4Summary ? fmt(ga4Summary.phoneClicks) : "—" },
                { label: "Booking Conversions", val: ga4Summary ? fmt(ga4Summary.bookingConversions) : "—" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                    {item.label}
                  </p>
                  <p className="mt-2 font-heading text-2xl font-bold text-primary">{item.val}</p>
                </div>
              ))}
            </div>

            <LineTrendChart
              title="Conversions Trend (WhatsApp + Phone + Bookings)"
              subtitle="Daily GA4 imported key events"
              data={conversionTrend}
              primaryLabel="Total Actions"
              secondaryLabel="WhatsApp Clicks"
              primaryColor="#059669"
              secondaryColor="#0073FF"
              emptyText="Import a GA4 conversions CSV export to see WhatsApp, phone, and booking trends."
            />

            <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="font-heading text-lg font-bold text-primary">
                  GA4 Conversions by Landing Page ({filteredGa4.length})
                </h2>
                <button
                  type="button"
                  disabled={filteredGa4.length === 0}
                  onClick={() =>
                    downloadCsv(
                      "alfareed-conversions.csv",
                      ["Date", "Page", "Location", "Sessions", "WhatsApp Clicks", "Phone Clicks", "Booking Conversions"],
                      filteredGa4.map((r) => [
                        r.date,
                        r.page,
                        r.location,
                        r.sessions,
                        r.whatsappClicks,
                        r.phoneClicks,
                        r.bookingConversions,
                      ]),
                    )
                  }
                  className="rounded-lg bg-secondary px-4 py-2 text-xs font-semibold !text-white disabled:opacity-40"
                >
                  Export CSV
                </button>
              </div>
              {filteredGa4.length === 0 ? (
                <p className="mt-4 rounded-xl border border-dashed border-primary/15 bg-[#f8fafc] p-6 text-center text-sm text-muted">
                  No conversion rows imported yet. Upload a GA4 CSV export in Data &amp; APIs.
                </p>
              ) : (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                    <thead className="bg-[#f8fafc] text-muted">
                      <tr>
                        <th className="px-3 py-2.5">Date</th>
                        <th className="px-3 py-2.5">Page</th>
                        <th className="px-3 py-2.5">Location</th>
                        <th className="px-3 py-2.5 text-right">Sessions</th>
                        <th className="px-3 py-2.5 text-right">WhatsApp</th>
                        <th className="px-3 py-2.5 text-right">Phone</th>
                        <th className="px-3 py-2.5 text-right">Bookings</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-primary/8">
                      {filteredGa4.slice(0, 100).map((r, i) => (
                        <tr key={`${r.page}-${r.date}-${i}`}>
                          <td className="px-3 py-2.5 text-muted">{r.date || "—"}</td>
                          <td className="px-3 py-2.5 text-secondary">{r.page}</td>
                          <td className="px-3 py-2.5 text-muted">{r.location}</td>
                          <td className="px-3 py-2.5 text-right">{fmt(r.sessions)}</td>
                          <td className="px-3 py-2.5 text-right font-semibold">{fmt(r.whatsappClicks)}</td>
                          <td className="px-3 py-2.5 text-right">{fmt(r.phoneClicks)}</td>
                          <td className="px-3 py-2.5 text-right font-bold">{fmt(r.bookingConversions)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : null}

        {/* TASKS TAB */}
        {tab === "tasks" ? (
          <div className="space-y-6">
            <form
              onSubmit={addTask}
              className="grid gap-3 rounded-2xl border border-primary/10 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-6"
            >
              <input
                type="text"
                required
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                placeholder="Add new SEO task..."
                className="rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2.5 text-sm outline-none focus:border-secondary lg:col-span-2"
              />
              <select
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value as SeoTaskItem["category"])}
                className="rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2.5 text-sm"
              >
                {["Technical", "Content", "Local SEO", "Conversions", "Backlinks"].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as SeoTaskItem["priority"])}
                className="rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2.5 text-sm"
              >
                {["Critical", "High", "Medium", "Low"].map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={newTaskUrl}
                onChange={(e) => setNewTaskUrl(e.target.value)}
                placeholder="/target-url/"
                className="rounded-lg border border-primary/15 bg-[#f8fafc] px-3 py-2.5 text-sm"
              />
              <div className="flex gap-2">
                <input
                  type="date"
                  value={newTaskDue}
                  onChange={(e) => setNewTaskDue(e.target.value)}
                  className="min-w-0 flex-1 rounded-lg border border-primary/15 bg-[#f8fafc] px-2 py-2.5 text-xs"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg bg-[#FFE500] px-4 py-2.5 text-xs font-bold text-black hover:brightness-95"
                >
                  Add
                </button>
              </div>
            </form>

            <div className="rounded-2xl border border-primary/10 bg-white p-5 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {(["All", "Todo", "In Progress", "Done"] as const).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setTaskStatusFilter(status)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                        taskStatusFilter === status
                          ? "bg-secondary !text-white"
                          : "bg-[#f3f4f6] text-primary hover:bg-[#e5e7eb]"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    downloadCsv(
                      "alfareed-seo-tasks.csv",
                      ["Title", "Category", "Priority", "Status", "Owner", "Target URL", "Due Date"],
                      visibleTasks.map((t) => [
                        t.title,
                        t.category,
                        t.priority,
                        t.status,
                        t.owner,
                        t.targetUrl,
                        t.dueDate,
                      ]),
                    )
                  }
                  className="rounded-lg border border-primary/15 px-4 py-2 text-xs font-semibold text-primary hover:border-secondary hover:text-secondary"
                >
                  Export Tasks CSV
                </button>
              </div>

              <ul className="mt-4 divide-y divide-primary/8">
                {visibleTasks.map((task) => (
                  <li key={task.id} className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => cycleTaskStatus(task.id)}
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
                            task.status === "Done"
                              ? "bg-emerald-50 text-emerald-700"
                              : task.status === "In Progress"
                                ? "bg-blue-50 text-blue-700"
                                : "bg-amber-50 text-amber-800"
                          }`}
                          title="Click to cycle status"
                        >
                          {task.status}
                        </button>
                        <span className="text-[11px] font-semibold text-muted">
                          {task.category} · {task.priority}
                        </span>
                        {task.dueDate ? (
                          <span className="text-[11px] text-muted">Due {task.dueDate}</span>
                        ) : null}
                      </div>
                      <p
                        className={`mt-1 text-sm font-semibold ${
                          task.status === "Done" ? "line-through text-muted" : "text-primary"
                        }`}
                      >
                        {task.title}
                      </p>
                      <p className="text-xs text-secondary">{task.targetUrl}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteTask(task.id)}
                      className="self-start rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 hover:bg-red-50 sm:self-center"
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : null}

        {/* DATA IMPORT & API INTEGRATION TAB */}
        {tab === "data" ? (
          <div className="space-y-6">
            <div className="rounded-2xl border-2 border-secondary/30 bg-white p-5 shadow-sm">
              <h2 className="font-heading text-lg font-bold text-primary">
                Manual CSV &amp; Snapshot Import (Stored Locally in Your Browser)
              </h2>
              <p className="mt-1 text-sm text-muted">
                No API keys or secrets are ever bundled into frontend code. Import official exports
                directly, or load the <code className="rounded bg-[#f3f4f6] px-1">seo-snapshot.json</code>{" "}
                file generated by the server-side sync script in{" "}
                <code className="rounded bg-[#f3f4f6] px-1">scripts/seo-sync/</code>.
              </p>

              <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    kind: "gsc" as const,
                    title: "Google Search Console CSV",
                    desc: "Columns: Date, Query, Page, Clicks, Impressions, CTR, Position",
                    accept: ".csv",
                    count: `${gscRows.length} loaded`,
                    templateName: "template-gsc.csv",
                    templateHeaders: ["Date", "Query", "Page", "Location", "Clicks", "Impressions", "CTR", "Position"],
                  },
                  {
                    kind: "ga4" as const,
                    title: "GA4 Conversions CSV",
                    desc: "Columns: Date, Page, Location, Sessions, WhatsApp Clicks, Phone Clicks, Booking Conversions",
                    accept: ".csv",
                    count: `${ga4Rows.length} loaded`,
                    templateName: "template-ga4-conversions.csv",
                    templateHeaders: ["Date", "Page", "Location", "Sessions", "WhatsApp Clicks", "Phone Clicks", "Booking Conversions"],
                  },
                  {
                    kind: "gbp" as const,
                    title: "GBP Insights CSV",
                    desc: "Columns: Date, Location, Views, Calls, Website Clicks, Direction Requests, Reviews Count, Average Rating",
                    accept: ".csv",
                    count: `${gbpRows.length} loaded`,
                    templateName: "template-gbp.csv",
                    templateHeaders: ["Date", "Location", "Views", "Calls", "Website Clicks", "Direction Requests", "Reviews Count", "Average Rating"],
                  },
                  {
                    kind: "backlinks" as const,
                    title: "Backlinks CSV",
                    desc: "Columns: Source URL, Target URL, Anchor Text, Authority, Status, First Seen",
                    accept: ".csv",
                    count: `${backlinkRows.length} loaded`,
                    templateName: "template-backlinks.csv",
                    templateHeaders: ["Source URL", "Target URL", "Anchor Text", "Authority", "Status", "First Seen"],
                  },
                  {
                    kind: "snapshot" as const,
                    title: "API Sync JSON Snapshot",
                    desc: "Load seo-snapshot.json produced by scripts/seo-sync/sync-seo-data.mjs",
                    accept: ".json",
                    count: lastImportedAt ? `Synced ${lastImportedAt}` : "Not loaded",
                    templateName: "",
                    templateHeaders: [],
                  },
                ].map((box) => (
                  <div
                    key={box.kind}
                    className="flex flex-col rounded-xl border border-primary/10 bg-[#f8fafc] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-heading text-sm font-bold text-primary">{box.title}</h3>
                      <span className="shrink-0 rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-secondary ring-1 ring-secondary/20">
                        {box.count}
                      </span>
                    </div>
                    <p className="mt-1.5 flex-1 text-xs text-muted">{box.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <label className="cursor-pointer rounded-lg bg-secondary px-3 py-2 text-xs font-semibold !text-white transition hover:brightness-95">
                        Upload {box.accept.toUpperCase()}
                        <input
                          type="file"
                          accept={box.accept}
                          className="sr-only"
                          onChange={(e) => {
                            void handleFileImport(box.kind, e.target.files?.[0]);
                            e.currentTarget.value = "";
                          }}
                        />
                      </label>
                      {box.templateName ? (
                        <button
                          type="button"
                          onClick={() => downloadCsv(box.templateName, box.templateHeaders, [])}
                          className="rounded-lg border border-primary/15 bg-white px-3 py-2 text-xs font-semibold text-primary hover:border-secondary hover:text-secondary"
                        >
                          Blank Template
                        </button>
                      ) : null}
                    </div>
                  </div>
                ))}

                <div className="flex flex-col justify-between rounded-xl border border-red-200 bg-red-50/50 p-4">
                  <div>
                    <h3 className="font-heading text-sm font-bold text-red-900">Clear Local Data</h3>
                    <p className="mt-1.5 text-xs text-red-800/80">
                      Removes imported GSC, GA4, GBP, and backlink rows from this browser only. Your
                      SEO tasks remain untouched.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={clearAllImportedData}
                    className="mt-4 w-fit rounded-lg border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                  >
                    Clear Imported Metrics
                  </button>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0b1628] p-6 text-white">
              <h2 className="font-heading text-lg font-bold text-[#FFE500]">
                Secure API Integration Architecture (GSC · GA4 · GBP)
              </h2>
              <p className="mt-2 max-w-3xl text-sm text-white/80">
                Because this site builds with Next.js static export (<code>output: &quot;export&quot;</code>),
                credentials must <strong>never</strong> be placed in frontend code or{" "}
                <code>NEXT_PUBLIC_*</code> variables. Use the included server-side script{" "}
                <code>scripts/seo-sync/sync-seo-data.mjs</code> locally or inside a scheduled CI job
                to pull authorized data and generate <code>seo-snapshot.json</code>.
              </p>
              <ul className="mt-4 grid gap-3 text-xs text-white/80 sm:grid-cols-3">
                <li className="rounded-xl bg-white/10 p-3.5">
                  <p className="font-bold text-white">Google Search Console API</p>
                  <p className="mt-1">Uses <code>GSC_SITE_URL</code> + authorized OAuth/Service Account token (server env only).</p>
                </li>
                <li className="rounded-xl bg-white/10 p-3.5">
                  <p className="font-bold text-white">GA4 Data API</p>
                  <p className="mt-1">Uses <code>GA4_PROPERTY_ID</code> to pull sessions, WhatsApp clicks, phone clicks &amp; bookings.</p>
                </li>
                <li className="rounded-xl bg-white/10 p-3.5">
                  <p className="font-bold text-white">Google Business Profile API</p>
                  <p className="mt-1">Uses <code>GBP_LOCATION_ID</code> with approved Business Profile API access to sync calls &amp; views.</p>
                </li>
              </ul>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
