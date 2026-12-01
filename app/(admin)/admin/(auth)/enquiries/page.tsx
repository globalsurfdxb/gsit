"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";
import AdminLoader from "@/app/components/admin/common/AdminLoader";
import { FORM_CATEGORIES, FORM_SUBMISSION_STATUSES, type FormCategory, type FormSubmissionStatus } from "@/app/types/formSubmission";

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
  recent: [],
};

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

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/admin/form-submissions/summary");
      const result = await response.json();
      if (!response.ok) throw new Error(result.message ?? "Could not load enquiry dashboard");
      setSummary({ ...emptySummary, ...result });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load enquiry dashboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSummary();
  }, [fetchSummary, reload]);

  const maxCategoryCount = Math.max(1, ...FORM_CATEGORIES.map((category) => summary.categories[category] ?? 0));
  const maxPageCount = Math.max(1, ...summary.topPages.map((page) => page.count));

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
            onClick={() => setReload((current) => current + 1)}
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

      {loading ? <AdminLoader /> : (
        <>
          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5" aria-label="Submission totals by status">
            <MetricCard title="All submissions" value={summary.total} accent="bg-blue-600" />
            <MetricCard title="New" value={summary.statuses.new ?? 0} accent="bg-amber-500" />
            <MetricCard title="In progress" value={summary.statuses.in_progress ?? 0} accent="bg-indigo-500" />
            <MetricCard title="Contacted" value={summary.statuses.contacted ?? 0} accent="bg-cyan-600" />
            <MetricCard title="Closed" value={summary.statuses.closed ?? 0} accent="bg-emerald-600" />
          </section>

          <section className="grid gap-5 xl:grid-cols-2">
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
