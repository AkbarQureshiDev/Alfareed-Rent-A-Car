import type {
  BacklinkRow,
  Ga4ConversionRow,
  GbpMetricRow,
  GscRow,
} from "@/lib/seo-dashboard-types";

/**
 * RFC-4180 compliant CSV parser (handles BOM, quoted commas, escaped quotes, CRLF/LF).
 */
export function parseCsv(text: string): string[][] {
  const clean = text.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let current: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      current.push(field.trim());
      field = "";
    } else if (ch === "\r" && next === "\n") {
      current.push(field.trim());
      if (current.some((cell) => cell !== "")) rows.push(current);
      current = [];
      field = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      current.push(field.trim());
      if (current.some((cell) => cell !== "")) rows.push(current);
      current = [];
      field = "";
    } else {
      field += ch;
    }
  }

  current.push(field.trim());
  if (current.some((cell) => cell !== "")) rows.push(current);
  return rows;
}

function normalizeHeader(h: string): string {
  return h.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function num(value: string | undefined): number {
  if (!value) return 0;
  const parsed = Number(value.replace(/[%,$,\s]/g, ""));
  return Number.isFinite(parsed) ? parsed : 0;
}

export function inferLocation(text: string): string {
  const lower = text.toLowerCase();
  if (lower.includes("airport") || lower.includes("isb")) return "Islamabad Airport";
  if (lower.includes("rawalpindi") || lower.includes("pindi") || lower.includes("saddar")) return "Rawalpindi";
  if (lower.includes("islamabad") || lower.includes("dha") || lower.includes("blue-area") || lower.includes("f-6") || lower.includes("f-7") || lower.includes("f-8")) {
    return "Islamabad";
  }
  if (lower.includes("lahore")) return "Lahore";
  if (lower.includes("karachi")) return "Karachi";
  if (
    lower.includes("murree") ||
    lower.includes("naran") ||
    lower.includes("hunza") ||
    lower.includes("skardu") ||
    lower.includes("swat")
  ) {
    return "Northern Areas";
  }
  return "Pakistan";
}

function normalizePath(url: string): string {
  if (!url) return "/";
  try {
    if (url.startsWith("http://") || url.startsWith("https://")) {
      const parsed = new URL(url);
      return parsed.pathname || "/";
    }
  } catch {
    // keep raw string
  }
  return url.startsWith("/") ? url : `/${url}`;
}

function findCol(headers: string[], candidates: string[]): number {
  const norm = headers.map(normalizeHeader);
  for (const cand of candidates) {
    const idx = norm.indexOf(normalizeHeader(cand));
    if (idx !== -1) return idx;
  }
  return -1;
}

export function parseGscCsv(text: string): GscRow[] {
  const rows = parseCsv(text);
  if (rows.length < 2) return [];
  const headers = rows[0];

  const iDate = findCol(headers, ["date", "day"]);
  const iQuery = findCol(headers, ["query", "topqueries", "keyword", "searchquery"]);
  const iPage = findCol(headers, ["page", "toppages", "landingpage", "url"]);
  const iLoc = findCol(headers, ["location", "city"]);
  const iCountry = findCol(headers, ["country", "countrycode"]);
  const iClicks = findCol(headers, ["clicks"]);
  const iImpr = findCol(headers, ["impressions"]);
  const iCtr = findCol(headers, ["ctr"]);
  const iPos = findCol(headers, ["position", "avgposition", "averageposition"]);

  if (iClicks === -1 && iImpr === -1) return [];

  return rows.slice(1).map((r) => {
    const query = iQuery !== -1 ? r[iQuery] ?? "" : "";
    const page = iPage !== -1 ? normalizePath(r[iPage] ?? "") : "";
    const clicks = num(r[iClicks]);
    const impressions = num(r[iImpr]);
    const rawCtr = iCtr !== -1 ? r[iCtr] ?? "" : "";
    let ctr = num(rawCtr);
    if (!rawCtr && impressions > 0) {
      ctr = (clicks / impressions) * 100;
    } else if (rawCtr && !rawCtr.includes("%") && ctr > 0 && ctr <= 1) {
      ctr = ctr * 100;
    }
    const position = iPos !== -1 ? num(r[iPos]) : 0;
    const country = iCountry !== -1 && r[iCountry] ? r[iCountry].toUpperCase() : "";
    const loc = iLoc !== -1 && r[iLoc] ? r[iLoc] : inferLocation(`${query} ${page}`);

    return {
      date: iDate !== -1 ? r[iDate] ?? "" : "",
      query,
      page,
      location: loc,
      ...(country ? { country } : {}),
      clicks,
      impressions,
      ctr: Number(ctr.toFixed(2)),
      position: Number(position.toFixed(2)),
    };
  });
}

export function parseGa4Csv(text: string): Ga4ConversionRow[] {
  const rows = parseCsv(text);
  if (rows.length < 2) return [];
  const headers = rows[0];

  const iDate = findCol(headers, ["date", "day"]);
  const iPage = findCol(headers, ["page", "landingpage", "pagepath", "url"]);
  const iLoc = findCol(headers, ["location", "city"]);
  const iSess = findCol(headers, ["sessions", "users"]);
  const iWa = findCol(headers, ["whatsappclicks", "whatsapp", "whatsappconversions"]);
  const iPh = findCol(headers, ["phoneclicks", "phone", "callclicks", "calls"]);
  const iBook = findCol(headers, ["bookingconversions", "bookings", "conversions", "keyevents"]);

  if (iSess === -1 && iWa === -1 && iPh === -1 && iBook === -1) return [];

  return rows.slice(1).map((r) => {
    const page = iPage !== -1 ? normalizePath(r[iPage] ?? "") : "/";
    const loc = iLoc !== -1 && r[iLoc] ? r[iLoc] : inferLocation(page);
    return {
      date: iDate !== -1 ? r[iDate] ?? "" : "",
      page,
      location: loc,
      sessions: num(r[iSess]),
      whatsappClicks: num(r[iWa]),
      phoneClicks: num(r[iPh]),
      bookingConversions: num(r[iBook]),
    };
  });
}

export function parseGbpCsv(text: string): GbpMetricRow[] {
  const rows = parseCsv(text);
  if (rows.length < 2) return [];
  const headers = rows[0];

  const iDate = findCol(headers, ["date", "month"]);
  const iLoc = findCol(headers, ["location", "city", "profile"]);
  const iViews = findCol(headers, ["views", "impressions", "profileviews", "searches"]);
  const iCalls = findCol(headers, ["calls", "callclicks"]);
  const iWeb = findCol(headers, ["websiteclicks", "website"]);
  const iDir = findCol(headers, ["directionrequests", "directions"]);
  const iRev = findCol(headers, ["reviewscount", "reviews", "totalreviews"]);
  const iRate = findCol(headers, ["averagerating", "rating"]);

  if (iViews === -1 && iCalls === -1 && iWeb === -1 && iDir === -1) return [];

  return rows.slice(1).map((r) => ({
    date: iDate !== -1 ? r[iDate] ?? "" : "",
    location: iLoc !== -1 && r[iLoc] ? r[iLoc] : "Rawalpindi",
    views: num(r[iViews]),
    calls: num(r[iCalls]),
    websiteClicks: num(r[iWeb]),
    directionRequests: num(r[iDir]),
    reviewsCount: num(r[iRev]),
    averageRating: num(r[iRate]),
  }));
}

export function parseBacklinksCsv(text: string): BacklinkRow[] {
  const rows = parseCsv(text);
  if (rows.length < 2) return [];
  const headers = rows[0];

  const iSrc = findCol(headers, ["sourceurl", "source", "referringpage", "fromurl"]);
  const iTgt = findCol(headers, ["targeturl", "target", "page", "tourl"]);
  const iAnc = findCol(headers, ["anchortext", "anchor"]);
  const iAuth = findCol(headers, ["authority", "dr", "da", "domainrating"]);
  const iStat = findCol(headers, ["status", "linktype"]);
  const iSeen = findCol(headers, ["firstseen", "date", "discovered"]);

  if (iSrc === -1) return [];

  return rows.slice(1).map((r) => {
    const rawStatus = (iStat !== -1 ? r[iStat] ?? "" : "").toLowerCase();
    const status: BacklinkRow["status"] = rawStatus.includes("lost")
      ? "Lost"
      : rawStatus.includes("pending")
        ? "Pending"
        : rawStatus.includes("nofollow")
          ? "NoFollow"
          : "Live";

    const rawAuth = iAuth !== -1 ? r[iAuth] ?? "" : "";
    return {
      sourceUrl: r[iSrc] ?? "",
      targetUrl: iTgt !== -1 ? r[iTgt] ?? "/" : "/",
      anchorText: iAnc !== -1 ? r[iAnc] ?? "" : "",
      authority: rawAuth ? num(rawAuth) : null,
      status,
      firstSeen: iSeen !== -1 ? r[iSeen] ?? "" : "",
    };
  });
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? "");
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function toCsv(headers: string[], rows: unknown[][]): string {
  return [
    headers.map(escapeCsvCell).join(","),
    ...rows.map((row) => row.map(escapeCsvCell).join(",")),
  ].join("\r\n");
}

export function downloadCsv(filename: string, headers: string[], rows: unknown[][]) {
  const csv = toCsv(headers, rows);
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
