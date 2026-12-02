"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, CalendarDays, RefreshCw, TrendingUp } from "lucide-react";
import AdminLoader from "@/app/components/admin/common/AdminLoader";
import { FORM_CATEGORIES, type FormCategory, type FormSubmissionStatus } from "@/app/types/formSubmission";

type DashboardRecent = {
  _id: string;
  category: FormCategory;
  formKey: string;
  pageUrl: string;
  contact: { name?: string; email?: string };
  status: FormSubmissionStatus;
  submittedAt: string;
};

type DashboardSummary = {
  total: number;
  statuses: Partial<Record<FormSubmissionStatus, number>>;
  categories: Partial<Record<FormCategory, number>>;
  topPages: { pageUrl: string; count: number }[];
  timeline: { date: string; count: number }[];
  topProducts: { name: string; count: number }[];
  recent: DashboardRecent[];
};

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

const statusBadgeStyles: Record<FormSubmissionStatus, string> = {
  new: "bg-amber-50 text-amber-800",
  in_progress: "bg-sky-50 text-sky-800",
  contacted: "bg-emerald-50 text-emerald-800",
  closed: "bg-slate-100 text-slate-700",
};

const emptySummary: DashboardSummary = {
  total: 0,
  statuses: {},
  categories: {},
  topPages: [],
  timeline: [],
  topProducts: [],
  recent: [],
};

function dateInputValue(date: Date) {
  return date.toISOString().slice(0, 10);
}

function rangeForPreset(preset: string) {
  const end = new Date();
  const start = new Date(end);
  if (preset === "today") start.setDate(end.getDate());
  else if (preset === "week") start.setDate(end.getDate() - 6);
  else if (preset === "month") start.setDate(end.getDate() - 29);
  else start.setFullYear(end.getFullYear() - 1);
  return { start: dateInputValue(start), end: dateInputValue(end) };
}

function makeChartBuckets(startValue: string, endValue: string, values: DashboardSummary["timeline"], monthly: boolean) {
  const counts = new Map(values.map((item) => [item.date, item.count]));
  const start = new Date(`${startValue}T00:00:00.000Z`);
  const end = new Date(`${endValue}T00:00:00.000Z`);
  const buckets: { date: string; count: number; label: string }[] = [];
  if (monthly) {
    const cursor = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), 1));
    const last = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), 1));
    while (cursor <= last) {
      const key = cursor.toISOString().slice(0, 7);
      buckets.push({ date: key, count: counts.get(key) ?? 0, label: cursor.toLocaleDateString(undefined, { month: "short", year: "2-digit", timeZone: "UTC" }) });
      cursor.setUTCMonth(cursor.getUTCMonth() + 1);
    }
  } else {
    const cursor = new Date(start);
    while (cursor <= end) {
      const key = cursor.toISOString().slice(0, 10);
      buckets.push({ date: key, count: counts.get(key) ?? 0, label: cursor.toLocaleDateString(undefined, { day: "numeric", month: "short", timeZone: "UTC" }) });
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
  }
  return buckets;
}

function dateLabel(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "—" : date.toLocaleString();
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reload, setReload] = useState(0);
  const initialRange = rangeForPreset("week");
  const [rangeStart, setRangeStart] = useState(initialRange.start);
  const [rangeEnd, setRangeEnd] = useState(initialRange.end);
  const [appliedRange, setAppliedRange] = useState(initialRange);
  const [rangeError, setRangeError] = useState("");
  const monthly = new Date(`${appliedRange.end}T00:00:00Z`).valueOf() - new Date(`${appliedRange.start}T00:00:00Z`).valueOf() > 90 * 86400000;

  useEffect(() => {
    let active = true;
    const loadSummary = async () => {
      try {
        const query = new URLSearchParams({ start: appliedRange.start, end: appliedRange.end, bucket: monthly ? "month" : "day" });
        const response = await fetch(`/api/admin/form-submissions/summary?${query.toString()}`);
        const result = await response.json();
        if (!response.ok) throw new Error(result.message ?? "Could not load enquiry dashboard");
        if (active) {
          setSummary({ ...emptySummary, ...result });
          setError("");
        }
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : "Could not load enquiry dashboard");
      } finally {
        if (active) setLoading(false);
      }
    };
    void loadSummary();
    return () => { active = false; };
  }, [appliedRange, monthly, reload]);

  const maxCategoryCount = Math.max(1, ...FORM_CATEGORIES.map((category) => summary.categories[category] ?? 0));
  const maxPageCount = Math.max(1, ...summary.topPages.map((page) => page.count));
  const maxProductCount = Math.max(1, ...summary.topProducts.map((product) => product.count));
  const chartBuckets = useMemo(() => makeChartBuckets(appliedRange.start, appliedRange.end, summary.timeline, monthly), [appliedRange, summary.timeline, monthly]);
  const maxChartCount = Math.max(1, ...chartBuckets.map((item) => item.count));

  const choosePreset = (preset: string) => {
    const nextRange = rangeForPreset(preset);
    setRangeStart(nextRange.start);
    setRangeEnd(nextRange.end);
    setLoading(true);
    setAppliedRange(nextRange);
    setRangeError("");
  };

  const applyCustomRange = () => {
    if (!rangeStart || !rangeEnd || rangeStart > rangeEnd) {
      setRangeError("Choose a valid start and end date.");
      return;
    }
    setRangeError("");
    setLoading(true);
    setAppliedRange({ start: rangeStart, end: rangeEnd });
  };

  return (
    <div className="flex flex-col gap-6 pb-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Enquiry dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">A summary of saved enquiries and where they came from.</p>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => { setLoading(true); setReload((current) => current + 1); }}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
          <Link href="/admin/form-submissions" className="inline-flex items-center gap-2 rounded-lg bg-[#114A9F] px-3 py-2 text-sm font-medium text-white hover:bg-[#0b3c83]">
            View submissions <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <section className="rounded-xl bg-white p-5 shadow-sm" aria-label="Filter enquiry dashboard by date">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold text-gray-900">Enquiry activity</h2>
            <p className="mt-1 text-xs text-gray-500">Showing {new Date(`${appliedRange.start}T00:00:00Z`).toLocaleDateString()} – {new Date(`${appliedRange.end}T00:00:00Z`).toLocaleDateString()}</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Quick date ranges">
            {[["today", "Today"], ["week", "Last 7 days"], ["month", "Last 30 days"], ["year", "Last 12 months"]].map(([key, label]) => {
              const range = rangeForPreset(key);
              const active = appliedRange.start === range.start && appliedRange.end === range.end;
              return <button key={key} type="button" onClick={() => choosePreset(key)} className={`rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-[#114A9F] text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}>{label}</button>;
            })}
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-end gap-3 border-t border-gray-100 pt-4">
          <label className="grid gap-1 text-xs font-medium text-gray-500">From<input type="date" value={rangeStart} max={rangeEnd || undefined} onChange={(event) => setRangeStart(event.target.value)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800" /></label>
          <label className="grid gap-1 text-xs font-medium text-gray-500">To<input type="date" value={rangeEnd} min={rangeStart || undefined} max={dateInputValue(new Date())} onChange={(event) => setRangeEnd(event.target.value)} className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800" /></label>
          <button type="button" onClick={applyCustomRange} className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"><CalendarDays className="h-4 w-4" /> Apply dates</button>
          {rangeError && <p role="alert" className="text-sm text-red-600">{rangeError}</p>}
        </div>
        <div className="mt-6">
          {chartBuckets.length === 0 || summary.total === 0 ? <div className="flex h-44 items-center justify-center rounded-lg bg-gray-50 text-sm text-gray-500">No enquiries in this date range.</div> : (
            <div className="flex h-44 items-end gap-1.5 overflow-x-auto px-1 pb-7" role="img" aria-label={`Enquiry counts by ${monthly ? "month" : "day"}`}>
              {chartBuckets.map((item) => <div key={item.date} title={`${item.label}: ${item.count} enquiries`} className="group relative flex h-full min-w-2 flex-1 items-end justify-center">
                <div className="w-full max-w-10 rounded-t bg-blue-500 transition-colors group-hover:bg-blue-700" style={{ height: `${Math.max(item.count ? 8 : 0, (item.count / maxChartCount) * 100)}%` }} />
                {(chartBuckets.length <= 14 || monthly || chartBuckets.indexOf(item) % 5 === 0) && <span className="absolute -bottom-6 whitespace-nowrap text-[10px] text-gray-500">{item.label}</span>}
              </div>)}
            </div>
          )}
          <div className="mt-2 flex items-center gap-2 text-xs text-gray-500"><TrendingUp className="h-3.5 w-3.5 text-blue-600" /> {summary.total.toLocaleString()} enquiries in this range</div>
        </div>
      </section>

      {loading ? <AdminLoader /> : (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5" aria-label="Submission totals by status">
            <MetricCard title="All submissions" value={summary.total} accent="bg-blue-600" />
            <MetricCard title="New" value={summary.statuses.new ?? 0} accent="bg-amber-500" />
            <MetricCard title="In progress" value={summary.statuses.in_progress ?? 0} accent="bg-indigo-500" />
            <MetricCard title="Contacted" value={summary.statuses.contacted ?? 0} accent="bg-cyan-600" />
            <MetricCard title="Closed" value={summary.statuses.closed ?? 0} accent="bg-emerald-600" />
          </section>

          <section className="grid gap-5 xl:grid-cols-3">
            <div className="rounded-xl bg-white p-5 shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-gray-900">By category</h2>
                  <p className="mt-1 text-xs text-gray-500">Submission purpose</p>
                </div>
                <Link href="/admin/form-submissions" className="text-sm font-medium text-[#114A9F] hover:underline">Open list</Link>
              </div>
              <div className="grid gap-4">
                {FORM_CATEGORIES.map((category) => {
                  const count = summary.categories[category] ?? 0;
                  return (
                    <div key={category}>
                      <div className="mb-1.5 flex items-center justify-between text-sm">
                        <span className="text-gray-700">{categoryLabels[category]}</span>
                        <span className="font-medium text-gray-900">{count}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div className="h-full rounded-full bg-[#114A9F]" style={{ width: `${(count / maxCategoryCount) * 100}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <div className="mb-5">
                <h2 className="font-semibold text-gray-900">Top enquired products</h2>
                <p className="mt-1 text-xs text-gray-500">Most requested products in this date range</p>
              </div>
              {summary.topProducts.length === 0 ? <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">No product names found in this range.</p> : <div className="grid gap-4">{summary.topProducts.map((product) => <div key={product.name}>
                <div className="mb-1.5 flex items-center justify-between gap-3 text-sm"><span className="truncate text-gray-700" title={product.name}>{product.name}</span><span className="shrink-0 font-medium text-gray-900">{product.count}</span></div>
                <div className="h-2 overflow-hidden rounded-full bg-gray-100"><div className="h-full rounded-full bg-emerald-500" style={{ width: `${(product.count / maxProductCount) * 100}%` }} /></div>
              </div>)}</div>}
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm">
              <div className="mb-5">
                <h2 className="font-semibold text-gray-900">Top source pages</h2>
                <p className="mt-1 text-xs text-gray-500">Pages with the most saved submissions</p>
              </div>
              {summary.topPages.length === 0 ? (
                <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">No page data yet.</p>
              ) : (
                <div className="grid gap-4">
                  {summary.topPages.map((item) => (
                    <div key={item.pageUrl}>
                      <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                        <a href={item.pageUrl} target="_blank" rel="noreferrer" title={item.pageUrl} className="truncate text-[#114A9F] hover:underline">
                          {pagePath(item.pageUrl)}
                        </a>
                        <span className="shrink-0 font-medium text-gray-900">{item.count}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                        <div className="h-full rounded-full bg-violet-500" style={{ width: `${(item.count / maxPageCount) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          <section className="overflow-hidden rounded-xl bg-white shadow-sm">
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <div>
                <h2 className="font-semibold text-gray-900">Recent submissions</h2>
                <p className="mt-1 text-xs text-gray-500">Latest 8 saved forms</p>
              </div>
              <Link href="/admin/form-submissions" className="text-sm font-medium text-[#114A9F] hover:underline">View all</Link>
            </div>
            {summary.recent.length === 0 ? (
              <p className="border-t border-gray-100 px-5 py-8 text-center text-sm text-gray-500">No submissions yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left text-sm">
                  <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                    <tr>
                      <th className="px-5 py-3">Contact</th>
                      <th className="px-5 py-3">Category</th>
                      <th className="px-5 py-3">Page</th>
                      <th className="px-5 py-3">Submitted</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.recent.map((item) => (
                      <tr key={item._id} className="border-t border-gray-100">
                        <td className="px-5 py-3">
                          <p className="font-medium text-gray-900">{item.contact?.name || "Name not provided"}</p>
                          <p className="text-xs text-gray-500">{item.contact?.email}</p>
                        </td>
                        <td className="px-5 py-3 text-gray-700">{categoryLabels[item.category]}</td>
                        <td className="max-w-64 truncate px-5 py-3 text-gray-600" title={item.pageUrl}>{pagePath(item.pageUrl)}</td>
                        <td className="whitespace-nowrap px-5 py-3 text-gray-600">{dateLabel(item.submittedAt)}</td>
                        <td className="px-5 py-3">
                          <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusBadgeStyles[item.status]}`}>{statusLabels[item.status]}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}

function MetricCard({ title, value, accent }: { title: string; value: number; accent: string }) {
  return (
    <article className="relative overflow-hidden rounded-xl bg-white p-5 shadow-sm">
      <span className={`absolute inset-y-0 left-0 w-1 ${accent}`} />
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">{value.toLocaleString()}</p>
    </article>
  );
}
