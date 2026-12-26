export type DatePreset = "all" | "7d" | "28d" | "90d" | "custom";

export type DashboardFilters = {
  preset: DatePreset;
  dateFrom: string;
  dateTo: string;
  keyword: string;
  url: string;
  location: string;
  country: string;
};

export type GscRow = {
  date: string; // YYYY-MM-DD (optional if aggregate export -> "")
  query: string;
  page: string;
  location: string; // inferred from query/page or explicit CSV column
  country?: string; // ISO-3166-1 alpha-3 (e.g. PAK, GBR, USA) from GSC API/CSV
  clicks: number;
  impressions: number;
  ctr: number; // 0-100 percentage
  position: number;
};

export type GscSitemapStatus = {
  path: string;
  lastSubmitted: string;
  lastDownloaded: string;
  warnings: number;
  errors: number;
  isPending: boolean;
  submittedUrls: number;
  indexedUrls: number;
};

export type Ga4ConversionRow = {
  date: string;
  page: string;
  location: string;
  sessions: number;
  whatsappClicks: number;
  phoneClicks: number;
  bookingConversions: number;
};

export type GbpMetricRow = {
  date: string;
  location: string;
  views: number;
  calls: number;
  websiteClicks: number;
  directionRequests: number;
  reviewsCount: number;
  averageRating: number;
};

export type BacklinkRow = {
  sourceUrl: string;
  targetUrl: string;
  anchorText: string;
  authority: number | null;
  status: "Live" | "Lost" | "Pending" | "NoFollow";
  firstSeen: string;
};

export type CitationRow = {
  directory: string;
  category: string;
  priority: "Critical" | "High" | "Medium" | "Low";
  status: string;
  liveUrl: string;
  notes: string;
};

export type KeywordTargetRow = {
  cluster: string;
  primaryKeyword: string;
  url: string;
  intent: string;
  priority: number;
  location: string;
};

export type TechnicalCheckRow = {
  id: string;
  area: "Indexing" | "Schema" | "NAP / Local" | "On-Page" | "Assets" | "Policy" | "Performance";
  item: string;
  target: string;
  status: "Pass" | "Needs Action" | "Verify Live";
  severity: "Critical" | "High" | "Medium" | "Low";
  details: string;
};

export type SeoTaskItem = {
  id: string;
  title: string;
  category: "Technical" | "Content" | "Local SEO" | "Conversions" | "Backlinks";
  priority: "Critical" | "High" | "Medium" | "Low";
  status: "Todo" | "In Progress" | "Done";
  owner: string;
  targetUrl: string;
  dueDate: string;
};

export type SeoSnapshotPayload = {
  generatedAt?: string;
  source?: string;
  gscRows?: GscRow[];
  gscSitemaps?: GscSitemapStatus[];
  ga4Rows?: Ga4ConversionRow[];
  gbpRows?: GbpMetricRow[];
  backlinkRows?: BacklinkRow[];
};
