"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, Minus, RefreshCw } from "lucide-react";
import AdminLoader from "@/app/components/admin/common/AdminLoader";
import {
  FORM_CATEGORIES,
  FORM_SUBMISSION_STATUSES,
  type FormCategory,
  type FormSubmissionStatus,
} from "@/app/types/formSubmission";

type DashboardSummary = {
  total: number;
  previousTotal: number;
  statuses: Partial<Record<FormSubmissionStatus, number>>;
  categories: Partial<Record<FormCategory, number>>;
  topPages: { pageUrl: string; count: number }[];
  timeline: { date: string; count: number }[];
  topProducts: { name: string; count: number }[];
};

type Range = { start: string; end: string };
type Preset = "today" | "7" | "30" | "90" | "365" | "custom";

const categoryLabels: Record<FormCategory, string> = {
  general_enquiry: "General enquiry",
  product_enquiry: "Product enquiry",
  callback_request: "Callback request",
  demo_request: "Demo request",
  consultation_request: "Consultation request",
};

const statusLabels: Record<FormSubmissionStatus, string> = {
  new: "New",
  in_progress: "In progress",
  contacted: "Contacted",
  closed: "Closed",
};

// Chart colours (validated for colour-blind separation). Text never uses these;
// a light fill takes dark text inside it.
const SERIES = "#257de0";
const statusColors: Record<FormSubmissionStatus, { fill: string; ink: string }> = {
  new: { fill: "#257de0", ink: "#ffffff" },
  in_progress: { fill: "#f47230", ink: "#ffffff" },
  contacted: { fill: "#00b894", ink: "#ffffff" },
  closed: { fill: "#f2a600", ink: "#0b0b0b" },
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
  const buckets: { key: string; count: number; label: string; longLabel: string }[] = [];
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
  const busiest = buckets.reduce<(typeof buckets)[number] | null>(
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

  const handled = summary.total - (summary.statuses.new ?? 0);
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
        <div className={`flex flex-col gap-6 transition-opacity ${refreshing ? "opacity-60" : ""}`} aria-busy={refreshing}>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key figures">
            <StatTile
              label="Enquiries"
              value={summary.total.toLocaleString()}
              footer={<Delta current={summary.total} previous={summary.previousTotal} periodName={periodName} />}
            />
            <StatTile
              label="Awaiting reply"
              value={(summary.statuses.new ?? 0).toLocaleString()}
              footer={summary.total > 0
                ? `${percent(summary.statuses.new ?? 0, summary.total)}% of enquiries are still new`
                : "Nothing waiting"}
            />
            <StatTile
              label="Picked up"
              value={`${percent(handled, summary.total)}%`}
              footer={`${handled.toLocaleString()} of ${summary.total.toLocaleString()} moved past "New"`}
            />
            <StatTile
              label={monthly ? "Average per month" : "Average per day"}
              value={(summary.total / Math.max(monthly ? buckets.length : days, 1)).toLocaleString(undefined, { maximumFractionDigits: 1 })}
              footer={busiest ? `Busiest: ${busiest.longLabel} (${busiest.count})` : "No enquiries yet"}
            />
          </section>

          <section className="rounded-xl bg-white p-5 shadow-sm">
            <h2 className="font-semibold text-gray-900">Enquiries over time</h2>
            <p className="mt-1 text-xs text-gray-500">Saved enquiries per {monthly ? "month" : "day"}</p>
            <ColumnChart buckets={buckets} />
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
          </section>

          <section className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-gray-900">Follow-up status</h2>
              <p className="mt-1 text-xs text-gray-500">Where this period&apos;s enquiries are now</p>
              <StatusBar statuses={summary.statuses} total={summary.total} />
            </div>
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-gray-900">By type</h2>
              <p className="mt-1 text-xs text-gray-500">What visitors asked for</p>
              <RankedBars
                empty="No enquiries in this range."
                rows={FORM_CATEGORIES
                  .map((category) => ({ key: category, label: categoryLabels[category], count: summary.categories[category] ?? 0 }))
                  .sort((a, b) => b.count - a.count)}
              />
            </div>
          </section>

          <section className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-gray-900">Top products</h2>
              <p className="mt-1 text-xs text-gray-500">Products named most often in enquiries</p>
              <RankedBars
                empty="No product names in this range."
                rows={summary.topProducts.map((item) => ({ key: item.name, label: item.name, count: item.count }))}
              />
            </div>
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <h2 className="font-semibold text-gray-900">Top pages</h2>
              <p className="mt-1 text-xs text-gray-500">Pages that sent the most enquiries</p>
              <RankedBars
                empty="No page data in this range."
                rows={summary.topPages.map((item) => ({
                  key: item.pageUrl,
                  label: pagePath(item.pageUrl),
                  href: item.pageUrl,
                  count: item.count,
                }))}
              />
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

function StatTile({ label, value, footer }: { label: string; value: string; footer: ReactNode }) {
  return (
    <article className="rounded-xl bg-white p-5 shadow-sm">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">{value}</p>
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
    <span className="inline-flex items-center gap-1">
      <span className={`inline-flex items-center gap-0.5 font-medium ${up ? "text-[#006c10]" : "text-red-700"}`}>
        <Icon className="h-3.5 w-3.5" aria-hidden />
        {up ? "+" : "−"}{Math.abs(change)}%
      </span>
      vs {periodName} ({previous.toLocaleString()})
    </span>
  );
}

function ColumnChart({ buckets }: { buckets: { key: string; count: number; label: string; longLabel: string }[] }) {
  const [active, setActive] = useState<number | null>(null);
  const { top, ticks } = niceScale(Math.max(0, ...buckets.map((item) => item.count)));
  const labelEvery = Math.max(1, Math.ceil(buckets.length / 8));
  const hovered = active === null ? null : buckets[active];

  return (
    <div className="mt-5 flex gap-3">
      {/* y-axis ticks */}
      <div className="relative h-56 w-8 shrink-0 text-right text-[11px] tabular-nums text-gray-500" aria-hidden>
        {ticks.map((tick) => (
          <span key={tick} className="absolute right-0 -translate-y-1/2" style={{ bottom: `${(tick / top) * 100}%` }}>
            {tick.toLocaleString()}
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="relative h-56">
          {/* hairline gridlines; the zero line is the baseline */}
          {ticks.map((tick) => (
            <div
              key={tick}
              aria-hidden
              className={`absolute inset-x-0 h-px ${tick === 0 ? "bg-[#c2c2c2]" : "bg-[#e7e7e7]"}`}
              style={{ bottom: `${(tick / top) * 100}%` }}
            />
          ))}
          <div className="absolute inset-0 flex items-end gap-0.5" role="list" aria-label="Enquiries per period">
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
                className="group flex h-full min-w-0 flex-1 cursor-default items-end justify-center rounded-sm outline-none focus-visible:bg-blue-50"
              >
                <span
                  className="block w-full max-w-6 rounded-t-[4px] transition-opacity group-hover:opacity-80"
                  style={{
                    height: item.count ? `max(2px, ${(item.count / top) * 100}%)` : 0,
                    backgroundColor: SERIES,
                  }}
                />
              </button>
            ))}
          </div>
          {hovered && active !== null && (
            <div
              role="status"
              className="pointer-events-none absolute z-10 -translate-x-1/2 rounded-lg border border-black/10 bg-white px-3 py-2 shadow-md"
              style={{
                left: `${((active + 0.5) / buckets.length) * 100}%`,
                bottom: `calc(${(hovered.count / top) * 100}% + 8px)`,
              }}
            >
              <p className="text-base font-semibold text-gray-900">{hovered.count.toLocaleString()}</p>
              <p className="whitespace-nowrap text-xs text-gray-500">{hovered.longLabel}</p>
            </div>
          )}
        </div>
        {/* x-axis labels */}
        <div className="mt-2 flex gap-0.5 text-[11px] text-gray-500" aria-hidden>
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

function StatusBar({ statuses, total }: { statuses: DashboardSummary["statuses"]; total: number }) {
  if (total === 0) {
    return <p className="mt-5 rounded-lg bg-gray-50 p-4 text-sm text-gray-500">No enquiries in this range.</p>;
  }
  const parts = FORM_SUBMISSION_STATUSES.map((status) => ({ status, count: statuses[status] ?? 0 }));
  return (
    <div className="mt-5">
      <div
        className="flex h-7 gap-0.5"
        role="img"
        aria-label={parts.map((part) => `${statusLabels[part.status]}: ${part.count} (${percent(part.count, total)}%)`).join(", ")}
      >
        {parts.filter((part) => part.count > 0).map((part) => {
          const share = percent(part.count, total);
          return (
            <div
              key={part.status}
              title={`${statusLabels[part.status]}: ${part.count} (${share}%)`}
              className="flex items-center rounded-[4px] px-2 text-xs font-medium"
              style={{ width: `${(part.count / total) * 100}%`, backgroundColor: statusColors[part.status].fill, color: statusColors[part.status].ink }}
            >
              {/* The share is printed only where it fits; the legend always has it. */}
              {share >= 12 ? `${share}%` : ""}
            </div>
          );
        })}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
        {parts.map((part) => (
          <li key={part.status} className="flex items-center justify-between gap-3 text-sm">
            <span className="inline-flex items-center gap-2 text-gray-700">
              <span aria-hidden className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: statusColors[part.status].fill }} />
              {statusLabels[part.status]}
            </span>
            <span className="tabular-nums text-gray-900">
              {part.count.toLocaleString()} <span className="text-gray-500">· {percent(part.count, total)}%</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RankedBars({
  rows,
  empty,
}: {
  rows: { key: string; label: string; count: number; href?: string }[];
  empty: string;
}) {
  const max = Math.max(1, ...rows.map((row) => row.count));
  if (rows.every((row) => row.count === 0)) {
    return <p className="mt-5 rounded-lg bg-gray-50 p-4 text-sm text-gray-500">{empty}</p>;
  }
  return (
    <ul className="mt-5 grid gap-3.5">
      {rows.map((row) => (
        <li key={row.key}>
          {row.href ? (
            <a href={row.href} target="_blank" rel="noreferrer" title={row.href} className="block truncate text-sm text-[#114A9F] hover:underline">
              {row.label}
            </a>
          ) : (
            <p className="truncate text-sm text-gray-700" title={row.label}>{row.label}</p>
          )}
          {/* The value sits at the tip of its bar. */}
          <div className="mt-1.5 flex items-center gap-2">
            <div
              className="h-2.5 shrink-0 rounded-r-[4px]"
              style={{ width: row.count ? `max(2px, calc((100% - 3rem) * ${row.count / max}))` : 0, backgroundColor: SERIES }}
            />
            <span className="text-sm font-medium tabular-nums text-gray-900">{row.count.toLocaleString()}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
