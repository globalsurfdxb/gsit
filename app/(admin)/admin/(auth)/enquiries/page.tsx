"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Inbox,
  Minus,
  RefreshCw,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import AdminLoader from "@/app/components/admin/common/AdminLoader";
import { formDefinition } from "@/app/lib/form-registry";
import {
  FORM_CATEGORIES,
  FORM_SUBMISSION_STATUSES,
  type FormCategory,
  type FormSubmissionStatus,
} from "@/app/types/formSubmission";

type RecentEnquiry = {
  _id: string;
  formKey: string;
  category: FormCategory;
  status: FormSubmissionStatus;
  submittedAt: string;
  contact?: { name?: string; email?: string; company?: string };
};

type DashboardSummary = {
  total: number;
  previousTotal: number;
  statuses: Partial<Record<FormSubmissionStatus, number>>;
  categories: Partial<Record<FormCategory, number>>;
  topPages: { pageUrl: string; count: number }[];
  timeline: { date: string; count: number }[];
  topProducts: { name: string; count: number }[];
  topForms: { formKey: string; count: number }[];
  recent: RecentEnquiry[];
};

type Bucket = { key: string; count: number; label: string; longLabel: string };
type Range = { start: string; end: string };
type Preset = "today" | "7" | "30" | "90" | "365" | "custom";

const categoryLabels: Record<FormCategory, string> = {
  general_enquiry: "General enquiry",
  product_enquiry: "Product enquiry",
  callback_request: "Callback request",
  demo_request: "Demo request",
  consultation_request: "Consultation request",
  job_application: "Job application",
};

const statusLabels: Record<FormSubmissionStatus, string> = {
  new: "New",
  in_progress: "In progress",
  contacted: "Contacted",
  closed: "Closed",
};

// Chart colours, validated for colour-blind separation (dataviz palette slots 1–5).
// Text never uses these: a coloured swatch sits beside text in the normal ink.
const SERIES = "#257de0";
const statusColors: Record<FormSubmissionStatus, string> = {
  new: "#257de0",
  in_progress: "#f47230",
  contacted: "#00b894",
  closed: "#f2a600",
};
// Fixed per category, so a category keeps its colour whatever the counts are.
const categoryColors: Record<FormCategory, string> = {
  product_enquiry: "#257de0",
  callback_request: "#f47230",
  consultation_request: "#00b894",
  demo_request: "#f2a600",
  general_enquiry: "#ee7fac",
  job_application: "#8a6fdf",
};

// Status pills reuse the submissions page's styling, so both screens match.
const statusPillStyles: Record<FormSubmissionStatus, string> = {
  new: "bg-amber-50 text-amber-800 ring-amber-200",
  in_progress: "bg-sky-50 text-sky-800 ring-sky-200",
  contacted: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  closed: "bg-slate-100 text-slate-700 ring-slate-200",
};

const PRESETS: { key: Preset; label: string }[] = [
  { key: "today", label: "Today" },
  { key: "7", label: "7 days" },
  { key: "30", label: "30 days" },
  { key: "90", label: "90 days" },
  { key: "365", label: "12 months" },
  { key: "custom", label: "Custom" },
];

const emptySummary: DashboardSummary = {
  total: 0,
  previousTotal: 0,
  statuses: {},
  categories: {},
  topPages: [],
  timeline: [],
  topProducts: [],
  topForms: [],
  recent: [],
};

const DAY_MS = 86400000;

/** YYYY-MM-DD for the admin's own calendar day. */
function localDateValue(date: Date) {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function rangeForPreset(preset: Exclude<Preset, "custom">): Range {
  const end = new Date();
  const start = new Date(end);
  if (preset !== "today") start.setDate(end.getDate() - (Number(preset) - 1));
  return { start: localDateValue(start), end: localDateValue(end) };
}

function daysInRange(range: Range) {
  return Math.round((Date.parse(`${range.end}T00:00:00Z`) - Date.parse(`${range.start}T00:00:00Z`)) / DAY_MS) + 1;
}

function shortDate(value: string, withYear = false) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  });
}

function makeBuckets(range: Range, values: DashboardSummary["timeline"], monthly: boolean) {
  const counts = new Map(values.map((item) => [item.date, item.count]));
  const start = new Date(`${range.start}T00:00:00.000Z`);
  const end = new Date(`${range.end}T00:00:00.000Z`);
  const buckets: Bucket[] = [];
  if (monthly) {
    const cursor = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1));
    const last = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 1));
    while (cursor <= last) {
      const key = cursor.toISOString().slice(0, 7);
      buckets.push({
        key,
        count: counts.get(key) ?? 0,
        label: cursor.toLocaleDateString(undefined, { month: "short", timeZone: "UTC" }),
        longLabel: cursor.toLocaleDateString(undefined, { month: "long", year: "numeric", timeZone: "UTC" }),
      });
      cursor.setUTCMonth(cursor.getUTCMonth() + 1);
    }
  } else {
    const cursor = new Date(start);
    while (cursor <= end) {
      const key = cursor.toISOString().slice(0, 10);
      buckets.push({
        key,
        count: counts.get(key) ?? 0,
        label: shortDate(key),
        longLabel: new Date(`${key}T00:00:00Z`).toLocaleDateString(undefined, {
          weekday: "short", day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
        }),
      });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
  }
  return buckets;
}

/** A rounded top value and evenly spaced ticks (0, 5, 10, 15...) for the y-axis. */
function niceScale(max: number) {
  if (max <= 4) return { top: Math.max(max, 1), ticks: Array.from({ length: Math.max(max, 1) + 1 }, (_, i) => i) };
  const rough = max / 4;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map((n) => n * power).find((n) => n >= rough) ?? rough;
  const top = Math.ceil(max / step) * step;
  return { top, ticks: Array.from({ length: top / step + 1 }, (_, i) => i * step) };
}

function percent(part: number, whole: number) {
  return whole > 0 ? Math.round((part / whole) * 100) : 0;
}

function pagePath(value: string) {
  try {
    return new URL(value).pathname;
  } catch {
    return value;
  }
}

function timeAgo(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return "";
  const minutes = Math.round((Date.now() - date.valueOf()) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} d ago`;
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short" });
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export default function EnquiriesDashboardPage() {
  const [summary, setSummary] = useState<DashboardSummary>(emptySummary);
  const [loaded, setLoaded] = useState(false);
  const [refreshing, setRefreshing] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const [preset, setPreset] = useState<Preset>("30");
  const [range, setRange] = useState<Range>(() => rangeForPreset("30"));
  const [customStart, setCustomStart] = useState(range.start);
  const [customEnd, setCustomEnd] = useState(range.end);
  const [rangeError, setRangeError] = useState("");

  const days = daysInRange(range);
  const monthly = days > 92;

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const query = new URLSearchParams({ start: range.start, end: range.end, bucket: monthly ? "month" : "day" });
        const response = await fetch(`/api/admin/form-submissions/summary?${query.toString()}`);
        const result = await response.json();
        if (!response.ok) throw new Error(result.message ?? "Could not load the dashboard");
        if (active) {
          setSummary({ ...emptySummary, ...result });
          setError("");
        }
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : "Could not load the dashboard");
      } finally {
        if (active) {
          setLoaded(true);
          setRefreshing(false);
        }
      }
    };
    void load();
    return () => { active = false; };
  }, [range, monthly, reload]);

  const buckets = useMemo(() => makeBuckets(range, summary.timeline, monthly), [range, summary.timeline, monthly]);
  const busiest = buckets.reduce<Bucket | null>(
    (best, item) => (item.count > 0 && (!best || item.count > best.count) ? item : best),
    null,
  );

  const choosePreset = (key: Preset) => {
    setPreset(key);
    setRangeError("");
    if (key === "custom") return;
    const next = rangeForPreset(key);
    setCustomStart(next.start);
    setCustomEnd(next.end);
    setRefreshing(true);
    setRange(next);
  };

  const applyCustomRange = () => {
    if (!customStart || !customEnd || customStart > customEnd) {
      setRangeError("Choose a start date on or before the end date.");
      return;
    }
    setRangeError("");
    setRefreshing(true);
    setRange({ start: customStart, end: customEnd });
  };

  const awaiting = summary.statuses.new ?? 0;
  const handled = summary.total - awaiting;
  const periodName = days === 1 ? "the previous day" : `the previous ${days} days`;

  return (
    <div className="flex flex-col gap-6 pb-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Enquiry dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            {days === 1 ? shortDate(range.start, true) : `${shortDate(range.start, true)} – ${shortDate(range.end, true)}`}
          </p>
        </div>
        <Link
          href="/admin/form-submissions"
          className="inline-flex items-center gap-2 rounded-lg bg-[#114A9F] px-3 py-2 text-sm font-medium text-white hover:bg-[#0b3c83]"
        >
          View submissions <ArrowRight className="h-4 w-4" />
        </Link>
      </header>

      {/* One filter row; it scopes every figure below. */}
      <section aria-label="Date range" className="flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Date range" className="inline-flex flex-wrap rounded-lg border border-gray-200 bg-white p-1">
          {PRESETS.map((item) => (
            <button
              key={item.key}
              type="button"
              aria-pressed={preset === item.key}
              onClick={() => choosePreset(item.key)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                preset === item.key ? "bg-[#114A9F] text-white" : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
        {preset === "custom" && (
          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="range-from">From</label>
            <input
              id="range-from"
              type="date"
              value={customStart}
              max={customEnd || undefined}
              onChange={(event) => setCustomStart(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800"
            />
            <span className="text-sm text-gray-400">to</span>
            <label className="sr-only" htmlFor="range-to">To</label>
            <input
              id="range-to"
              type="date"
              value={customEnd}
              min={customStart || undefined}
              max={localDateValue(new Date())}
              onChange={(event) => setCustomEnd(event.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-800"
            />
            <button
              type="button"
              onClick={applyCustomRange}
              className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <CalendarDays className="h-4 w-4" /> Apply
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={() => { setRefreshing(true); setReload((current) => current + 1); }}
          aria-label="Refresh"
          title="Refresh"
          className="ml-auto inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <RefreshCw className={`h-4 w-4 ${refreshing && loaded ? "animate-spin" : ""}`} /> Refresh
        </button>
        {rangeError && <p role="alert" className="w-full text-sm text-red-600">{rangeError}</p>}
      </section>

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {!loaded ? <AdminLoader /> : (
        // While new numbers load, the old ones stay in place, faded.
        <div className={`flex flex-col gap-5 transition-opacity ${refreshing ? "opacity-60" : ""}`} aria-busy={refreshing}>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key figures">
            <StatTile
              icon={Inbox}
              tone="bg-blue-50 text-[#114A9F]"
              label="Enquiries"
              value={summary.total.toLocaleString()}
              footer={<Delta current={summary.total} previous={summary.previousTotal} periodName={periodName} />}
            />
            <StatTile
              icon={Clock3}
              tone="bg-amber-50 text-amber-700"
              label="Awaiting reply"
              value={awaiting.toLocaleString()}
              footer={summary.total > 0 ? `${percent(awaiting, summary.total)}% are still new` : "Nothing waiting"}
            />
            <StatTile
              icon={CheckCircle2}
              tone="bg-emerald-50 text-emerald-700"
              label="Picked up"
              value={`${percent(handled, summary.total)}%`}
              footer={`${handled.toLocaleString()} of ${summary.total.toLocaleString()} moved past "New"`}
            />
            <StatTile
              icon={TrendingUp}
              tone="bg-violet-50 text-violet-700"
              label={monthly ? "Average per month" : "Average per day"}
              value={(summary.total / Math.max(monthly ? buckets.length : days, 1)).toLocaleString(undefined, { maximumFractionDigits: 1 })}
              footer={busiest ? `Busiest: ${busiest.longLabel} (${busiest.count})` : "No enquiries yet"}
            />
          </section>

          <section className="grid gap-5 lg:grid-cols-3">
            <Card
              className="lg:col-span-2"
              title="Enquiries over time"
              subtitle={`Saved enquiries per ${monthly ? "month" : "day"}`}
            >
              <AreaChart buckets={buckets} />
              <details className="mt-3 text-sm">
                <summary className="cursor-pointer text-xs font-medium text-[#114A9F]">View as table</summary>
                <div className="mt-2 max-h-64 overflow-y-auto rounded-lg border border-gray-100">
                  <table className="w-full text-left text-sm">
                    <thead className="sticky top-0 bg-gray-50 text-xs text-gray-500">
                      <tr><th className="px-3 py-2 font-medium">{monthly ? "Month" : "Date"}</th><th className="px-3 py-2 text-right font-medium">Enquiries</th></tr>
                    </thead>
                    <tbody className="tabular-nums">
                      {buckets.map((item) => (
                        <tr key={item.key} className="border-t border-gray-100">
                          <td className="px-3 py-1.5 text-gray-700">{item.longLabel}</td>
                          <td className="px-3 py-1.5 text-right text-gray-900">{item.count}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </details>
            </Card>
            <Card title="Follow-up status" subtitle="Where this period's enquiries are now">
              <Donut
                empty="No enquiries in this range."
                centerLabel="enquiries"
                slices={FORM_SUBMISSION_STATUSES.map((status) => ({
                  key: status,
                  label: statusLabels[status],
                  count: summary.statuses[status] ?? 0,
                  color: statusColors[status],
                }))}
              />
            </Card>
          </section>

          <section className="grid gap-5 lg:grid-cols-3">
            <Card
              className="lg:col-span-2"
              title="Recent enquiries"
              subtitle="The latest enquiries in this range"
              action={<Link href="/admin/form-submissions" className="text-xs font-medium text-[#114A9F] hover:underline">See all</Link>}
            >
              <RecentList items={summary.recent} />
            </Card>
            <Card title="By type" subtitle="What visitors asked for">
              <Donut
                empty="No enquiries in this range."
                centerLabel="enquiries"
                slices={FORM_CATEGORIES
                  .map((category) => ({
                    key: category,
                    label: categoryLabels[category],
                    count: summary.categories[category] ?? 0,
                    color: categoryColors[category],
                  }))
                  .sort((a, b) => b.count - a.count)}
              />
            </Card>
          </section>

          <section className="grid gap-5 lg:grid-cols-3">
            <Card title="Top forms" subtitle="Forms that brought the most enquiries">
              <RankedList
                empty="No enquiries in this range."
                total={summary.total}
                rows={summary.topForms.map((item) => ({
                  key: item.formKey,
                  label: formDefinition(item.formKey).title,
                  href: `/admin/form-submissions?formKey=${encodeURIComponent(item.formKey)}`,
                  internal: true,
                  count: item.count,
                }))}
              />
            </Card>
            <Card title="Top products" subtitle="Products named most often">
              <RankedList
                empty="No product names in this range."
                rows={summary.topProducts.map((item) => ({ key: item.name, label: item.name, count: item.count }))}
              />
            </Card>
            <Card title="Top pages" subtitle="Pages that sent the most enquiries">
              <RankedList
                empty="No page data in this range."
                total={summary.total}
                rows={summary.topPages.map((item) => ({
                  key: item.pageUrl,
                  label: pagePath(item.pageUrl),
                  href: item.pageUrl,
                  count: item.count,
                }))}
              />
            </Card>
          </section>
        </div>
      )}
    </div>
  );
}

function Card({
  title,
  subtitle,
  action,
  className = "",
  children,
}: {
  title: string;
  subtitle: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-gray-900">{title}</h2>
          <p className="mt-0.5 text-xs text-gray-500">{subtitle}</p>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function StatTile({
  icon: Icon,
  tone,
  label,
  value,
  footer,
}: {
  icon: LucideIcon;
  tone: string;
  label: string;
  value: string;
  footer: ReactNode;
}) {
  return (
    <article className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl ${tone}`} aria-hidden>
          <Icon className="h-[18px] w-[18px]" />
        </span>
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 tabular-nums">{value}</p>
      <div className="mt-2 text-xs text-gray-500">{footer}</div>
    </article>
  );
}

function Delta({ current, previous, periodName }: { current: number; previous: number; periodName: string }) {
  if (previous === 0) {
    return <span>{current > 0 ? `None in ${periodName}` : `None in ${periodName} either`}</span>;
  }
  const change = Math.round(((current - previous) / previous) * 100);
  if (change === 0) {
    return <span className="inline-flex items-center gap-1"><Minus className="h-3.5 w-3.5" aria-hidden /> Same as {periodName}</span>;
  }
  const up = change > 0;
  const Icon = up ? ArrowUpRight : ArrowDownRight;
  return (
    <span className="inline-flex flex-wrap items-center gap-1">
      <span className={`inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 font-medium ${up ? "bg-green-50 text-[#006c10]" : "bg-red-50 text-red-700"}`}>
        <Icon className="h-3.5 w-3.5" aria-hidden />
        {up ? "+" : "−"}{Math.abs(change)}%
      </span>
      vs {periodName} ({previous.toLocaleString()})
    </span>
  );
}

/** Smoothed area chart with a crosshair and tooltip on hover or keyboard focus. */
function AreaChart({ buckets }: { buckets: Bucket[] }) {
  const [active, setActive] = useState<number | null>(null);
  const { top, ticks } = niceScale(Math.max(0, ...buckets.map((item) => item.count)));
  const labelEvery = Math.max(1, Math.ceil(buckets.length / 8));
  const n = buckets.length;
  // Each point sits in the middle of its hover column, so the two always line up.
  const points = buckets.map((item, index) => ({ x: ((index + 0.5) / n) * 100, y: 100 - (item.count / top) * 100 }));

  const line = points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`;
    const prev = points[index - 1];
    const midX = (prev.x + point.x) / 2;
    return `${path} C ${midX} ${prev.y}, ${midX} ${point.y}, ${point.x} ${point.y}`;
  }, "");
  const area = points.length ? `${line} L ${points[points.length - 1].x} 100 L ${points[0].x} 100 Z` : "";
  const hovered = active === null ? null : { bucket: buckets[active], point: points[active] };
  const showDots = n <= 31;

  return (
    <div className="mt-5 flex gap-3">
      <div className="relative h-60 w-8 shrink-0 text-right text-[11px] tabular-nums text-gray-500" aria-hidden>
        {ticks.map((tick) => (
          <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ bottom: `${(tick / top) * 100}%` }}>
            {tick.toLocaleString()}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="relative h-60">
          {ticks.map((tick) => (
            <div
              key={tick}
              aria-hidden
              className={`absolute inset-x-0 h-px ${tick === 0 ? "bg-[#c2c2c2]" : "bg-[#eeeeee]"}`}
              style={{ bottom: `${(tick / top) * 100}%` }}
            />
          ))}
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="enquiry-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={SERIES} stopOpacity="0.28" />
                <stop offset="100%" stopColor={SERIES} stopOpacity="0.02" />
              </linearGradient>
            </defs>
            <path d={area} fill="url(#enquiry-area)" />
            <path d={line} fill="none" stroke={SERIES} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {/* Dots are HTML, so they stay round while the SVG stretches. */}
          {showDots && points.map((point, index) => buckets[index].count > 0 && (
            <span
              key={buckets[index].key}
              aria-hidden
              className="pointer-events-none absolute h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-white"
              style={{ left: `${point.x}%`, bottom: `${100 - point.y}%`, backgroundColor: SERIES }}
            />
          ))}
          {hovered && (
            <>
              <div aria-hidden className="pointer-events-none absolute inset-y-0 w-px bg-gray-300" style={{ left: `${hovered.point.x}%` }} />
              <span
                aria-hidden
                className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-white shadow"
                style={{ left: `${hovered.point.x}%`, bottom: `${100 - hovered.point.y}%`, backgroundColor: SERIES }}
              />
              <div
                role="status"
                className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg border border-black/10 bg-white px-3 py-2 shadow-md"
                style={{
                  left: `min(max(${hovered.point.x}%, 4.5rem), calc(100% - 4.5rem))`,
                  bottom: `calc(${Math.min(100 - hovered.point.y, 78)}% + 12px)`,
                }}
              >
                <p className="text-base font-semibold text-gray-900">{hovered.bucket.count.toLocaleString()}</p>
                <p className="whitespace-nowrap text-xs text-gray-500">{hovered.bucket.longLabel}</p>
              </div>
            </>
          )}
          <div className="absolute inset-0 flex" role="list" aria-label="Enquiries per period">
            {buckets.map((item, index) => (
              <button
                key={item.key}
                type="button"
                role="listitem"
                aria-label={`${item.longLabel}: ${item.count} ${item.count === 1 ? "enquiry" : "enquiries"}`}
                onPointerEnter={() => setActive(index)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                className="h-full min-w-0 flex-1 cursor-default outline-none focus-visible:bg-blue-50/60"
              />
            ))}
          </div>
        </div>
        <div className="mt-2 flex text-[11px] text-gray-500" aria-hidden>
          {buckets.map((item, index) => (
            <span key={item.key} className="min-w-0 flex-1 overflow-visible whitespace-nowrap text-center">
              {index % labelEvery === 0 ? item.label : ""}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

type Slice = { key: string; label: string; count: number; color: string };

/** Donut with the total in the middle; hovering a slice or legend row focuses it. */
function Donut({ slices, empty, centerLabel }: { slices: Slice[]; empty: string; centerLabel: string }) {
  const [active, setActive] = useState<string | null>(null);
  const total = slices.reduce((sum, slice) => sum + slice.count, 0);
  if (total === 0) {
    return <p className="mt-5 rounded-lg bg-gray-50 p-4 text-sm text-gray-500">{empty}</p>;
  }

  // Circumference 100, so each slice's length is its percentage.
  const RADIUS = 15.9155;
  const visible = slices.filter((slice) => slice.count > 0);
  const gap = visible.length > 1 ? 1.2 : 0;
  const arcs = visible.map((slice, index) => {
    const length = (slice.count / total) * 100;
    // Each slice starts where the ones before it end.
    const start = visible.slice(0, index).reduce((sum, item) => sum + (item.count / total) * 100, 0);
    return { ...slice, dash: Math.max(length - gap, 0.4), start };
  });
  const focused = slices.find((slice) => slice.key === active) ?? null;

  return (
    <div className="mt-4 flex flex-1 flex-col items-center gap-5 sm:flex-row lg:flex-col xl:flex-row">
      <div className="relative h-40 w-40 shrink-0">
        <svg
          viewBox="0 0 42 42"
          className="h-full w-full -rotate-90"
          role="img"
          aria-label={slices.map((slice) => `${slice.label}: ${slice.count} (${percent(slice.count, total)}%)`).join(", ")}
        >
          <circle cx="21" cy="21" r={RADIUS} fill="none" stroke="#f1f3f6" strokeWidth="5" />
          {arcs.map((arc) => (
            <circle
              key={arc.key}
              cx="21"
              cy="21"
              r={RADIUS}
              fill="none"
              stroke={arc.color}
              strokeWidth={active === arc.key ? 6.5 : 5}
              strokeDasharray={`${arc.dash} ${100 - arc.dash}`}
              strokeDashoffset={-arc.start}
              className="cursor-pointer transition-all duration-200"
              style={{ opacity: active && active !== arc.key ? 0.3 : 1 }}
              onPointerEnter={() => setActive(arc.key)}
              onPointerLeave={() => setActive(null)}
            >
              <title>{`${arc.label}: ${arc.count} (${percent(arc.count, total)}%)`}</title>
            </circle>
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-2xl font-semibold tabular-nums text-gray-900">
            {(focused ? focused.count : total).toLocaleString()}
          </span>
          <span className="max-w-24 truncate text-[11px] text-gray-500">
            {focused ? `${percent(focused.count, total)}% · ${focused.label}` : centerLabel}
          </span>
        </div>
      </div>
      <ul className="grid w-full min-w-0 gap-1">
        {slices.map((slice) => (
          <li
            key={slice.key}
            onPointerEnter={() => setActive(slice.key)}
            onPointerLeave={() => setActive(null)}
            className={`flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors ${
              active === slice.key ? "bg-gray-50" : ""
            }`}
          >
            <span className="inline-flex min-w-0 items-center gap-2 text-gray-700">
              <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: slice.color }} />
              <span className="truncate">{slice.label}</span>
            </span>
            <span className="shrink-0 tabular-nums text-gray-900">
              {slice.count.toLocaleString()} <span className="text-xs text-gray-500">{percent(slice.count, total)}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RecentList({ items }: { items: RecentEnquiry[] }) {
  if (items.length === 0) {
    return <p className="mt-5 rounded-lg bg-gray-50 p-4 text-sm text-gray-500">No enquiries in this range.</p>;
  }
  return (
    <ul className="mt-3 divide-y divide-gray-100">
      {items.map((item) => {
        const name = item.contact?.name || item.contact?.email || "Name not provided";
        const query = new URLSearchParams({ open: item._id });
        const searchValue = item.contact?.email || item.contact?.name;
        if (searchValue) query.set("q", searchValue);
        return (
          <li key={item._id}>
            <Link
              href={`/admin/form-submissions?${query.toString()}`}
              className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-gray-50"
            >
              <span
                aria-hidden
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white"
                style={{ backgroundColor: categoryColors[item.category] ?? SERIES }}
              >
                {initials(item.contact?.name || item.contact?.email || "")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-gray-900">{name}</span>
                <span className="block truncate text-xs text-gray-500">
                  {formDefinition(item.formKey).title}
                  {item.contact?.company ? ` · ${item.contact.company}` : ""}
                </span>
              </span>
              <span className="hidden shrink-0 text-xs text-gray-500 sm:block">{timeAgo(item.submittedAt)}</span>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${statusPillStyles[item.status]}`}>
                {statusLabels[item.status]}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Numbered top-N list: rank, name, count and share of all enquiries. */
function RankedList({
  rows,
  empty,
  total,
}: {
  rows: { key: string; label: string; count: number; href?: string; internal?: boolean }[];
  empty: string;
  total?: number;
}) {
  if (rows.every((row) => row.count === 0)) {
    return <p className="mt-5 rounded-lg bg-gray-50 p-4 text-sm text-gray-500">{empty}</p>;
  }
  return (
    <ol className="mt-3 grid gap-1">
      {rows.map((row, index) => (
        <li key={row.key} className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-gray-50">
          <span
            aria-hidden
            className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold ${
              index === 0 ? "bg-[#114A9F] text-white" : "bg-gray-100 text-gray-600"
            }`}
          >
            {index + 1}
          </span>
          <span className="min-w-0 flex-1">
            {row.href ? (
              row.internal ? (
                <Link href={row.href} title={row.label} className="block truncate text-sm text-gray-800 hover:text-[#114A9F] hover:underline">
                  {row.label}
                </Link>
              ) : (
                <a href={row.href} target="_blank" rel="noreferrer" title={row.href} className="block truncate text-sm text-gray-800 hover:text-[#114A9F] hover:underline">
                  {row.label}
                </a>
              )
            ) : (
              <span className="block truncate text-sm text-gray-800" title={row.label}>{row.label}</span>
            )}
          </span>
          <span className="shrink-0 text-sm font-semibold tabular-nums text-gray-900">{row.count.toLocaleString()}</span>
          {total ? (
            <span className="w-10 shrink-0 text-right text-xs tabular-nums text-gray-500">{percent(row.count, total)}%</span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
