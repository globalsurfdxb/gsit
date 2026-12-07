"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Copy, Eye, Paperclip, RefreshCw, Trash2 } from "lucide-react";
import AdminLoader from "@/app/components/admin/common/AdminLoader";
import { FORM_CATEGORIES, FORM_SUBMISSION_STATUSES, type FormSubmission } from "@/app/types/formSubmission";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { demoSubmissions } from "./demoData";

type SubmissionRow = Omit<FormSubmission, "submittedAt" | "updatedAt"> & {
  _id: string;
  submittedAt: string;
};

const categoryLabels: Record<(typeof FORM_CATEGORIES)[number], string> = {
  general_enquiry: "General enquiry",
  product_enquiry: "Product enquiry",
  callback_request: "Callback request",
  demo_request: "Demo request",
  consultation_request: "Consultation request",
};

const statusLabels: Record<(typeof FORM_SUBMISSION_STATUSES)[number], string> = {
  new: "New",
  in_progress: "In progress",
  contacted: "Contacted",
  closed: "Closed",
};

const statusControlStyles: Record<(typeof FORM_SUBMISSION_STATUSES)[number], string> = {
  new: "border-amber-200 bg-amber-50 text-amber-800",
  in_progress: "border-sky-200 bg-sky-50 text-sky-800",
  contacted: "border-emerald-200 bg-emerald-50 text-emerald-800",
  closed: "border-slate-200 bg-slate-50 text-slate-700",
};

const categoryBadgeStyles: Record<(typeof FORM_CATEGORIES)[number], string> = {
  general_enquiry: "bg-slate-50 text-slate-700 ring-slate-200",
  product_enquiry: "bg-blue-50 text-blue-700 ring-blue-200",
  callback_request: "bg-amber-50 text-amber-800 ring-amber-200",
  demo_request: "bg-violet-50 text-violet-700 ring-violet-200",
  consultation_request: "bg-teal-50 text-teal-800 ring-teal-200",
};

function displayAnswer(value: unknown) {
  if (Array.isArray(value)) return value.join(", ");
  if (value === null || value === undefined || value === "") return "—";
  return String(value);
}

function displaySize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function displayDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "—" : date.toLocaleString();
}

export default function FormSubmissionsPage() {
  const [rows, setRows] = useState<SubmissionRow[]>([]);
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [previewSamples, setPreviewSamples] = useState(false);
  const [savingId, setSavingId] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleting, setDeleting] = useState(false);
  const [deleteMessage, setDeleteMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedSubmission, setSelectedSubmission] = useState<SubmissionRow | null>(null);
  const [copiedContact, setCopiedContact] = useState("");
  const [copyError, setCopyError] = useState<{ field: string; message: string } | null>(null);

  const fetchRows = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams({ page: String(currentPage), limit: String(pageSize) });
      if (category) query.set("category", category);
      if (status) query.set("status", status);
      const response = await fetch(`/api/admin/form-submissions?${query.toString()}`);
      const result = await response.json();
      if (!response.ok) throw new Error(result.message ?? "Could not load submissions");
      setRows(result.data ?? []);
      setTotal(result.total ?? 0);
      const nextTotalPages = result.totalPages ?? 1;
      setTotalPages(nextTotalPages);
      if (currentPage > nextTotalPages) setCurrentPage(nextTotalPages);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load submissions");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [category, currentPage, pageSize, status]);

  useEffect(() => {
    void fetchRows();
  }, [fetchRows, reloadKey]);

  const displayedRows = useMemo(
    () => previewSamples
      ? demoSubmissions.filter((row) => (!category || row.category === category) && (!status || row.status === status))
      : rows,
    [category, previewSamples, rows, status],
  );

  const updateStatus = async (id: string, nextStatus: string) => {
    setSavingId(id);
    try {
      const response = await fetch(`/api/admin/form-submissions/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message ?? "Could not update status");
      setRows((current) => current.map((row) => row._id === id ? { ...row, status: nextStatus as SubmissionRow["status"] } : row));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update status");
    } finally {
      setSavingId("");
    }
  };

  const copyContactValue = async (id: string, kind: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedContact(`${id}:${kind}`);
      setCopyError(null);
      window.setTimeout(() => setCopiedContact(""), 1600);
    } catch {
      setCopyError({ field: `${id}:${kind}`, message: "Clipboard access is unavailable." });
    }
  };

  const togglePageSelection = (checked: boolean) => {
    const pageIds = displayedRows.map((row) => row._id);
    setSelectedIds((current) => checked
      ? Array.from(new Set([...current, ...pageIds]))
      : current.filter((id) => !pageIds.includes(id)));
  };

  const toggleRowSelection = (id: string, checked: boolean) => {
    setSelectedIds((current) => checked
      ? current.includes(id) ? current : [...current, id]
      : current.filter((selectedId) => selectedId !== id));
  };

  const deleteSelected = async () => {
    if (selectedIds.length === 0 || deleting) return;
    const confirmed = window.confirm(
      `Permanently delete ${selectedIds.length} selected submission(s)? Only continue if these are test records. This cannot be undone.`,
    );
    if (!confirmed) return;

    setDeleting(true);
    setError("");
    setDeleteMessage("");
    try {
      const response = await fetch("/api/admin/form-submissions/bulk-delete", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message ?? "Could not delete selected submissions");
      setSelectedIds([]);
      setDeleteMessage(`Deleted ${result.deletedCount} selected submission(s).`);
      setReloadKey((value) => value + 1);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not delete selected submissions");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 pb-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Form submissions</h1>
          <p className="mt-1 max-w-3xl text-sm text-gray-500">
            Review enquiries, see which page they came from, and update their follow-up status.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setPreviewSamples((current) => !current);
              setSelectedIds([]);
            }}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            {previewSamples ? "Show live submissions" : "Preview 5 sample submissions"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPreviewSamples(false);
              setReloadKey((value) => value + 1);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
        </div>
      </header>

      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
        <label className="flex items-center gap-2 text-sm text-gray-600">
          Category
          <select value={category} onChange={(event) => { setCategory(event.target.value); setCurrentPage(1); setPreviewSamples(false); setSelectedIds([]); }} className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900">
            <option value="">All categories</option>
            {FORM_CATEGORIES.map((value) => <option key={value} value={value}>{categoryLabels[value]}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-600">
          Status
          <select value={status} onChange={(event) => { setStatus(event.target.value); setCurrentPage(1); setPreviewSamples(false); setSelectedIds([]); }} className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900">
            <option value="">All statuses</option>
            {FORM_SUBMISSION_STATUSES.map((value) => <option key={value} value={value}>{statusLabels[value]}</option>)}
          </select>
        </label>
        {previewSamples && <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">Sample preview — not saved in the database</span>}
      </div>

      {!previewSamples && selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-100 bg-rose-50/60 px-4 py-3">
          <div>
            <p className="text-sm font-medium text-slate-800">{selectedIds.length} submission(s) selected</p>
            <p className="mt-0.5 text-xs text-slate-600">Temporary cleanup: select test records only. Deletion is permanent.</p>
          </div>
          <button
            type="button"
            onClick={() => void deleteSelected()}
            disabled={deleting}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm font-medium text-rose-800 hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Trash2 className="h-4 w-4" />
            {deleting ? "Deleting…" : `Delete selected test data (${selectedIds.length})`}
          </button>
        </div>
      )}

      {deleteMessage && <p role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{deleteMessage}</p>}
      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      {loading && !previewSamples ? <AdminLoader /> : displayedRows.length === 0 ? (
        <div className="rounded-xl bg-white px-6 py-12 text-center shadow-sm">
          <h2 className="font-medium text-gray-900">No submissions found</h2>
          <p className="mt-1 text-sm text-gray-500">New public form submissions will appear here.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
          <table className="w-full min-w-[950px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Select submissions on this page"
                    checked={!previewSamples && displayedRows.length > 0 && displayedRows.every((row) => selectedIds.includes(row._id))}
                    disabled={previewSamples || displayedRows.length === 0}
                    onChange={(event) => togglePageSelection(event.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 accent-slate-700 disabled:opacity-40"
                  />
                </th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Category / Form</th>
                <th className="px-4 py-3">Submitted from</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Answers</th>
              </tr>
            </thead>
            <tbody>
              {displayedRows.map((row) => (
                <tr key={row._id} className="border-t border-gray-100 align-top hover:bg-gray-50/70">
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      aria-label={`Select submission from ${row.contact.name || row.contact.email || row.pageUrl}`}
                      checked={!previewSamples && selectedIds.includes(row._id)}
                      disabled={previewSamples}
                      onChange={(event) => toggleRowSelection(row._id, event.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-gray-300 accent-slate-700 disabled:opacity-40"
                    />
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-gray-900">{row.contact.name || "Name not provided"}</p>
                    {row.contact.email && (
                      <div className="mt-0.5 flex items-center gap-1.5">
                        <a className="break-all text-[#114A9F] hover:underline" href={`mailto:${row.contact.email}`}>{row.contact.email}</a>
                        <button
                          type="button"
                          onClick={() => void copyContactValue(row._id, "email", row.contact.email)}
                          aria-label="Copy email address"
                          title={copiedContact === `${row._id}:email` ? "Copied" : "Copy email"}
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                        >
                          {copiedContact === `${row._id}:email` ? <Check className="h-3.5 w-3.5 text-green-700" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    )}
                    {row.contact.phone && (
                      <div className="mt-0.5 flex items-center gap-1.5">
                        <span className="text-gray-500">{row.contact.phone}</span>
                        <button
                          type="button"
                          onClick={() => void copyContactValue(row._id, "phone", row.contact.phone)}
                          aria-label="Copy phone number"
                          title={copiedContact === `${row._id}:phone` ? "Copied" : "Copy phone"}
                          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                        >
                          {copiedContact === `${row._id}:phone` ? <Check className="h-3.5 w-3.5 text-green-700" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      </div>
                    )}
                    {row.contact.company && <p className="mt-0.5 text-gray-500">{row.contact.company}</p>}
                    {copyError?.field.startsWith(`${row._id}:`) && <p role="alert" className="mt-1 text-xs text-red-600">{copyError.message}</p>}
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${categoryBadgeStyles[row.category]}`}>{categoryLabels[row.category]}</span>
                    <p className="mt-2 text-xs text-gray-500">{row.formKey.replaceAll("_", " ")}</p>
                  </td>
                  <td className="max-w-xs px-4 py-4">
                    <a href={row.pageUrl} target="_blank" rel="noreferrer" title={row.pageUrl} className="break-all text-[#114A9F] hover:underline">
                      {new URL(row.pageUrl).pathname}
                    </a>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-gray-600">{displayDate(row.submittedAt)}</td>
                  <td className="px-4 py-4">
                    <select
                      value={row.status}
                      disabled={previewSamples || savingId === row._id}
                      onChange={(event) => void updateStatus(row._id, event.target.value)}
                      aria-label={`Update status for ${row.contact.name || row.contact.email}`}
                      className={`rounded-lg border px-2 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-70 ${statusControlStyles[row.status]}`}
                    >
                      {FORM_SUBMISSION_STATUSES.map((value) => <option key={value} value={value}>{statusLabels[value]}</option>)}
                    </select>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={() => setSelectedSubmission(row)}
                      className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[#114A9F] hover:underline"
                    >
                      <Eye className="h-4 w-4" />
                      View {row.answers.length} answer{row.answers.length === 1 ? "" : "s"}
                    </button>
                    {(row.attachments?.length ?? 0) > 0 && (
                      <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-gray-500">
                        <Paperclip className="h-3.5 w-3.5" />
                        {row.attachments!.length} file{row.attachments!.length === 1 ? "" : "s"}
                      </p>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {!previewSamples && !loading && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white px-4 py-3 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
            <span>
              {total === 0
                ? "Showing 0 submissions"
                : `Showing ${(currentPage - 1) * pageSize + 1}–${Math.min(currentPage * pageSize, total)} of ${total}`}
            </span>
            <label className="flex items-center gap-2">
              Rows per page
              <select
                value={pageSize}
                onChange={(event) => { setPageSize(Number(event.target.value)); setCurrentPage(1); }}
                className="rounded-md border border-gray-200 bg-white px-2 py-1.5 text-sm text-gray-700"
                aria-label="Rows per page"
              >
                {[10, 20, 50].map((value) => <option key={value} value={value}>{value}</option>)}
              </select>
            </label>
          </div>
          <nav className="flex items-center gap-2" aria-label="Submission pages">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={currentPage <= 1}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> Previous
            </button>
            <span className="min-w-20 text-center text-sm text-gray-600">Page {currentPage} of {totalPages}</span>
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
              disabled={currentPage >= totalPages}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        </div>
      )}

      <Dialog open={selectedSubmission !== null} onOpenChange={(open) => !open && setSelectedSubmission(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-2xl">
          {selectedSubmission && (
            <>
              <DialogHeader className="pr-8">
                <DialogTitle>Submission answers</DialogTitle>
                <DialogDescription>
                  {categoryLabels[selectedSubmission.category]} · {selectedSubmission.formKey.replaceAll("_", " ")}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-4 grid gap-5">
                <section className="rounded-lg bg-gray-50 p-4">
                  <h3 className="text-sm font-semibold text-gray-900">Submitted from</h3>
                  <a href={selectedSubmission.pageUrl} target="_blank" rel="noreferrer" className="mt-1 block break-all text-sm text-[#114A9F] hover:underline">
                    {selectedSubmission.pageUrl}
                  </a>
                </section>

                <section className="rounded-xl bg-[#f2f7ff] p-4">
                  <h3 className="mb-2 text-sm font-semibold text-gray-900">Contact</h3>
                  <dl className="grid gap-2 sm:grid-cols-2">
                    {[
                      ["Name", selectedSubmission.contact.name],
                      ["Company", selectedSubmission.contact.company],
                      ["Email", selectedSubmission.contact.email],
                      ["Phone", selectedSubmission.contact.phone],
                    ].filter(([, value]) => value).map(([label, value]) => (
                      <div key={label} className="rounded-lg border border-blue-100 bg-white p-3">
                        <dt className="text-xs font-medium text-gray-500">{label}</dt>
                        <dd className="mt-1 break-words text-sm text-gray-900">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </section>

                <section className="rounded-xl bg-[#f5f7fa] p-4">
                  <h3 className="mb-2 text-sm font-semibold text-gray-900">Form answers</h3>
                  {selectedSubmission.answers.length === 0 ? (
                    <p className="rounded-lg bg-gray-50 p-4 text-sm text-gray-500">No additional answers were submitted.</p>
                  ) : (
                    <dl className="grid gap-2">
                      {selectedSubmission.answers.map((answer, index) => (
                        <div key={`${answer.key}-${index}`} className="rounded-lg border border-slate-200 bg-white p-3">
                          <dt className="text-xs font-medium text-gray-500">{answer.label || answer.key}</dt>
                          <dd className="mt-1 whitespace-pre-wrap break-words text-sm text-gray-900">{displayAnswer(answer.value)}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </section>

                {(selectedSubmission.attachments?.length ?? 0) > 0 && (
                  <section className="rounded-xl bg-[#f5f7fa] p-4">
                    <h3 className="mb-2 text-sm font-semibold text-gray-900">Attachments</h3>
                    <ul className="grid gap-2">
                      {selectedSubmission.attachments!.map((file, index) => (
                        <li key={`${file.path}-${index}`} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-3">
                          <div className="min-w-0">
                            <p className="text-xs font-medium text-gray-500">{file.label}</p>
                            <p className="mt-1 break-all text-sm text-gray-900">{file.name}</p>
                            <p className="text-xs text-gray-500">{displaySize(file.size)}</p>
                          </div>
                          {previewSamples ? (
                            <span className="shrink-0 text-xs text-gray-400">Sample</span>
                          ) : (
                            <a
                              href={`/api/admin/form-submissions/${selectedSubmission._id}/attachments/${index}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-[#114A9F] hover:bg-gray-50"
                            >
                              <Paperclip className="h-4 w-4" /> Open file
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 text-xs text-gray-500">Files are stored privately in Dropbox; each link works for a few hours.</p>
                  </section>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
