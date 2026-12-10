"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { Check, ChevronLeft, ChevronRight, Copy, Download, ExternalLink, FileText, Mail, Paperclip, Phone, RefreshCw, Search, Trash2, X } from "lucide-react";
import AdminLoader from "@/app/components/admin/common/AdminLoader";
import {
  FORM_CATEGORIES,
  FORM_KEY_CATEGORIES,
  FORM_NOTE_MAX_LENGTH,
  FORM_SUBMISSION_STATUSES,
  type FormCategory,
  type FormKey,
  type FormSubmission,
  type FormSubmissionStatus,
} from "@/app/types/formSubmission";
import { describeSubmission, formDefinition, pagePath } from "@/app/lib/form-registry";

type SubmissionRow = Omit<FormSubmission, "submittedAt" | "updatedAt" | "notes"> & {
  _id: string;
  submittedAt: string;
  notes?: { text: string; createdAt: string | Date }[];
};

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

const statusControlStyles: Record<FormSubmissionStatus, string> = {
  new: "border-amber-200 bg-amber-50 text-amber-800",
  in_progress: "border-sky-200 bg-sky-50 text-sky-800",
  contacted: "border-emerald-200 bg-emerald-50 text-emerald-800",
  closed: "border-slate-200 bg-slate-50 text-slate-700",
};

const categoryBadgeStyles: Record<FormCategory, string> = {
  general_enquiry: "bg-slate-50 text-slate-700 ring-slate-200",
  product_enquiry: "bg-blue-50 text-blue-700 ring-blue-200",
  callback_request: "bg-amber-50 text-amber-800 ring-amber-200",
  demo_request: "bg-violet-50 text-violet-700 ring-violet-200",
  consultation_request: "bg-teal-50 text-teal-800 ring-teal-200",
  job_application: "bg-rose-50 text-rose-700 ring-rose-200",
};

const RANGE_PRESETS = [
  { value: "", label: "Any time" },
  { value: "today", label: "Today" },
  { value: "7", label: "Last 7 days" },
  { value: "30", label: "Last 30 days" },
  { value: "custom", label: "Custom dates" },
] as const;

/** Forms grouped by category, for the Form filter. */
const formsByCategory = FORM_CATEGORIES.map((category) => ({
  category,
  forms: (Object.keys(FORM_KEY_CATEGORIES) as FormKey[])
    .filter((key) => FORM_KEY_CATEGORIES[key] === category)
    .map((key) => ({ key, title: formDefinition(key).title }))
    .sort((a, b) => a.title.localeCompare(b.title)),
}));

function dayValue(date: Date) {
  return date.toISOString().slice(0, 10);
}

function rangeFor(preset: string, customFrom: string, customTo: string) {
  if (preset === "custom") return { from: customFrom, to: customTo };
  if (!preset) return { from: "", to: "" };
  const end = new Date();
  const start = new Date(end);
  if (preset !== "today") start.setDate(end.getDate() - (Number(preset) - 1));
  return { from: dayValue(start), to: dayValue(end) };
}

function displaySize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function displayDate(value: string | Date) {
  const date = new Date(value);
  return Number.isNaN(date.valueOf()) ? "—" : date.toLocaleString();
}

function receivedLabel(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.valueOf())) return "—";
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).valueOf();
  const days = Math.round((startOfDay(new Date()) - startOfDay(date)) / 86_400_000);
  const time = date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });
  if (days === 0) return `Today, ${time}`;
  if (days === 1) return `Yesterday, ${time}`;
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

function initials(name: string) {
  const parts = name.trim().split(/[\s@.]+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return (parts[0][0] + (parts.length > 1 && !name.includes("@") ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function PanelSection({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        {hint && <span className="text-xs text-gray-400">{hint}</span>}
      </div>
      {children}
    </section>
  );
}

export default function FormSubmissionsPage() {
  const [rows, setRows] = useState<SubmissionRow[]>([]);
  const [category, setCategory] = useState("");
  const [formKey, setFormKey] = useState("");
  const [status, setStatus] = useState("");
  const [rangePreset, setRangePreset] = useState("");
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [categoryCounts, setCategoryCounts] = useState<Partial<Record<FormCategory, number>>>({});
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [savingId, setSavingId] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [deleting, setDeleting] = useState(false);
  const [deleteMessage, setDeleteMessage] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  // Kept apart from selectedId so the panel keeps its content while it slides closed.
  const [panelOpen, setPanelOpen] = useState(false);
  const [copiedContact, setCopiedContact] = useState("");
  const [copyError, setCopyError] = useState<{ field: string; message: string } | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [savingNote, setSavingNote] = useState(false);
  const [noteError, setNoteError] = useState("");

  // A submission to open once it is in the list (from the dashboard's links).
  const [pendingOpenId, setPendingOpenId] = useState("");

  // Links from the dashboard: ?formKey=…, ?q=… and ?open=<id>. Read after mount so
  // the server render and the first client render match.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const linkedForm = params.get("formKey");
    // The URL is read once after mount; reading it during render would make the
    // server and client renders differ.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (linkedForm && linkedForm in FORM_KEY_CATEGORIES) setFormKey(linkedForm);
    const linkedSearch = params.get("q")?.trim();
    if (linkedSearch) {
      setSearchInput(linkedSearch);
      setSearch(linkedSearch);
    }
    const linkedId = params.get("open");
    if (linkedId) setPendingOpenId(linkedId);
  }, []);

  // Search waits until typing pauses, so each keystroke doesn't hit the API.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSearch(searchInput.trim());
      setCurrentPage(1);
    }, 350);
    return () => window.clearTimeout(timer);
  }, [searchInput]);

  const range = useMemo(() => rangeFor(rangePreset, customFrom, customTo), [rangePreset, customFrom, customTo]);

  const filterQuery = useMemo(() => {
    const query = new URLSearchParams();
    if (category) query.set("category", category);
    if (formKey) query.set("formKey", formKey);
    if (status) query.set("status", status);
    if (range.from) query.set("from", range.from);
    if (range.to) query.set("to", range.to);
    if (search) query.set("q", search);
    return query;
  }, [category, formKey, range.from, range.to, search, status]);

  const fetchRows = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const query = new URLSearchParams(filterQuery);
      query.set("page", String(currentPage));
      query.set("limit", String(pageSize));
      const response = await fetch(`/api/admin/form-submissions?${query.toString()}`);
      const result = await response.json();
      if (!response.ok) throw new Error(result.message ?? "Could not load submissions");
      setRows(result.data ?? []);
      setTotal(result.total ?? 0);
      setCategoryCounts(result.categoryCounts ?? {});
      const nextTotalPages = result.totalPages ?? 1;
      setTotalPages(nextTotalPages);
      if (currentPage > nextTotalPages) setCurrentPage(nextTotalPages);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load submissions");
      setRows([]);
    } finally {
      setLoading(false);
    }
  }, [currentPage, filterQuery, pageSize]);

  useEffect(() => {
    void fetchRows();
  }, [fetchRows, reloadKey]);

  const displayedRows = rows;

  const selectedSubmission = displayedRows.find((row) => row._id === selectedId) ?? null;
  const selectedView = selectedSubmission ? describeSubmission(selectedSubmission) : null;
  const allCount = Object.values(categoryCounts).reduce((sum, count) => sum + (count ?? 0), 0);

  const resetPaging = () => {
    setCurrentPage(1);
    setSelectedIds([]);
  };

  const chooseCategory = (next: string) => {
    setCategory(next);
    if (formKey && next && FORM_KEY_CATEGORIES[formKey as FormKey] !== next) setFormKey("");
    resetPaging();
  };

  const updateRow = (id: string, changes: Partial<SubmissionRow>) => {
    setRows((current) => current.map((row) => row._id === id ? { ...row, ...changes } : row));
  };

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
      updateRow(id, { status: nextStatus as FormSubmissionStatus });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not update status");
    } finally {
      setSavingId("");
    }
  };

  const addNote = async () => {
    if (!selectedSubmission) return;
    const text = noteDraft.trim();
    if (!text) {
      setNoteError("Write a note before saving it.");
      return;
    }
    setSavingNote(true);
    setNoteError("");
    try {
      const response = await fetch(`/api/admin/form-submissions/${selectedSubmission._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ note: text }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message ?? "Could not save the note");
      updateRow(selectedSubmission._id, { notes: result.data?.notes ?? [] });
      setNoteDraft("");
    } catch (cause) {
      setNoteError(cause instanceof Error ? cause.message : "Could not save the note");
    } finally {
      setSavingNote(false);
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
      : current.filter((selected) => selected !== id));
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

  const openSubmission = (id: string) => {
    setSelectedId(id);
    setPanelOpen(true);
    setNoteDraft("");
    setNoteError("");
  };

  useEffect(() => {
    if (!pendingOpenId || loading) return;
    if (rows.some((row) => row._id === pendingOpenId)) {
      // Opening the panel is a direct response to the link, done once.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedId(pendingOpenId);
      setPanelOpen(true);
      setPendingOpenId("");
    }
  }, [pendingOpenId, loading, rows]);

  const hasFilters = Boolean(category || formKey || status || rangePreset || search);
  const inputClass = "rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900";

  return (
    <div className="flex flex-col gap-5 pb-10">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Form submissions</h1>
          <p className="mt-1 max-w-3xl text-sm text-gray-500">
            Review enquiries, see what each visitor asked for, and update their follow-up status.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a
            href={`/api/admin/form-submissions/export?${filterQuery.toString()}`}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            title={formKey ? "Download these submissions with this form's own columns" : "Download these submissions"}
          >
            <Download className="h-4 w-4" /> Export CSV
          </a>
          <button
            type="button"
            onClick={() => setReloadKey((value) => value + 1)}
            className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <RefreshCw className="h-4 w-4" /> Refresh
          </button>
        </div>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-0.5" role="group" aria-label="Category">
        {[{ value: "", label: "All", count: allCount }, ...FORM_CATEGORIES.map((value) => ({
          value,
          label: categoryLabels[value],
          count: categoryCounts[value] ?? 0,
        }))].map((tab) => (
          <button
            key={tab.value || "all"}
            type="button"
            aria-pressed={category === tab.value}
            onClick={() => chooseCategory(tab.value)}
            className={`shrink-0 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              category === tab.value
                ? "border-primary bg-primary font-medium text-white"
                : "border-gray-200 bg-white text-gray-600 hover:border-primary hover:text-primary"
            }`}
          >
            {tab.label}
            <span className="ml-1.5 opacity-70">{tab.count}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
        <label className="flex items-center gap-2 text-sm text-gray-600">
          Form
          <select value={formKey} onChange={(event) => { setFormKey(event.target.value); resetPaging(); }} className={inputClass}>
            <option value="">All forms</option>
            {formsByCategory
              .filter((group) => !category || group.category === category)
              .map((group) => (
                <optgroup key={group.category} label={categoryLabels[group.category]}>
                  {group.forms.map((form) => <option key={form.key} value={form.key}>{form.title}</option>)}
                </optgroup>
              ))}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-600">
          Status
          <select value={status} onChange={(event) => { setStatus(event.target.value); resetPaging(); }} className={inputClass}>
            <option value="">All statuses</option>
            {FORM_SUBMISSION_STATUSES.map((value) => <option key={value} value={value}>{statusLabels[value]}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm text-gray-600">
          Received
          <select value={rangePreset} onChange={(event) => { setRangePreset(event.target.value); resetPaging(); }} className={inputClass}>
            {RANGE_PRESETS.map((preset) => <option key={preset.value} value={preset.value}>{preset.label}</option>)}
          </select>
        </label>
        {rangePreset === "custom" && (
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <input type="date" aria-label="From date" value={customFrom} max={customTo || undefined} onChange={(event) => { setCustomFrom(event.target.value); resetPaging(); }} className={inputClass} />
            <span>to</span>
            <input type="date" aria-label="To date" value={customTo} min={customFrom || undefined} onChange={(event) => { setCustomTo(event.target.value); resetPaging(); }} className={inputClass} />
          </div>
        )}
        <label className="relative flex min-w-60 flex-1 items-center">
          <Search className="pointer-events-none absolute left-3 h-4 w-4 text-gray-400" />
          <input
            type="search"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Search name, email, company or phone"
            aria-label="Search submissions"
            className={`${inputClass} w-full pl-9`}
          />
        </label>
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setCategory("");
              setFormKey("");
              setStatus("");
              setRangePreset("");
              setSearchInput("");
              setSearch("");
              resetPaging();
            }}
            className="text-sm font-medium text-primary hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {selectedIds.length > 0 && (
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

      {loading ? <AdminLoader /> : displayedRows.length === 0 ? (
        <div className="rounded-xl bg-white px-6 py-12 text-center shadow-sm">
          <h2 className="font-medium text-gray-900">No submissions found</h2>
          <p className="mt-1 text-sm text-gray-500">
            {hasFilters ? "Try another filter, or clear the filters." : "New public form submissions will appear here."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
          <table className="w-full min-w-245 text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label="Select submissions on this page"
                    checked={displayedRows.length > 0 && displayedRows.every((row) => selectedIds.includes(row._id))}
                    disabled={displayedRows.length === 0}
                    onChange={(event) => togglePageSelection(event.target.checked)}
                    className="h-4 w-4 rounded border-gray-300 accent-slate-700 disabled:opacity-40"
                  />
                </th>
                <th className="px-4 py-3">Contact</th>
                <th className="px-4 py-3">Form</th>
                <th className="px-4 py-3">Key details</th>
                <th className="px-4 py-3">Received</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {displayedRows.map((row) => {
                const view = describeSubmission(row);
                return (
                  <tr
                    key={row._id}
                    onClick={(event) => {
                      if ((event.target as HTMLElement).closest("a, button, input, select")) return;
                      openSubmission(row._id);
                    }}
                    className="cursor-pointer border-t border-gray-100 align-top hover:bg-gray-50/70"
                  >
                    <td className="px-4 py-4">
                      <input
                        type="checkbox"
                        aria-label={`Select submission from ${row.contact.name || row.contact.email || row.pageUrl}`}
                        checked={selectedIds.includes(row._id)}
                        onChange={(event) => toggleRowSelection(row._id, event.target.checked)}
                        className="mt-1 h-4 w-4 rounded border-gray-300 accent-slate-700 disabled:opacity-40"
                      />
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-gray-900">{row.contact.name || "Name not provided"}</p>
                      {row.contact.company && <p className="mt-0.5 text-gray-500">{row.contact.company}</p>}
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
                      {copyError?.field.startsWith(`${row._id}:`) && <p role="alert" className="mt-1 text-xs text-red-600">{copyError.message}</p>}
                    </td>
                    <td className="max-w-65 px-4 py-4">
                      <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${categoryBadgeStyles[row.category]}`}>{categoryLabels[row.category]}</span>
                      <p className="mt-2 font-medium text-gray-900">{view.title}</p>
                      {view.variant && (
                        <span className="mt-1 inline-flex rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
                          Type: {view.variant.title}
                        </span>
                      )}
                      <a href={row.pageUrl} target="_blank" rel="noreferrer" title={row.pageUrl} className="mt-1 block break-all text-xs text-[#114A9F] hover:underline">
                        {pagePath(row.pageUrl)}
                      </a>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex max-w-95 flex-wrap gap-1.5">
                        {view.summary.map((item) => (
                          <span key={item.key} className="rounded-md border border-slate-200 bg-[#f5f7fa] px-2 py-0.5 text-[13px] text-gray-900">
                            <span className="mr-1 text-gray-500">{item.label}</span>{item.value}
                          </span>
                        ))}
                        {(row.attachments?.length ?? 0) > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-[#f5f7fa] px-2 py-0.5 text-[13px] text-gray-900">
                            <Paperclip className="h-3.5 w-3.5 text-gray-500" />
                            {row.attachments!.length} file{row.attachments!.length === 1 ? "" : "s"}
                          </span>
                        )}
                        {view.summary.length === 0 && !(row.attachments?.length) && (
                          <span className="text-gray-400">{view.message ? "Message only" : "—"}</span>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-gray-600" title={displayDate(row.submittedAt)}>{receivedLabel(row.submittedAt)}</td>
                    <td className="px-4 py-4">
                      <select
                        value={row.status}
                        disabled={savingId === row._id}
                        onChange={(event) => void updateStatus(row._id, event.target.value)}
                        aria-label={`Update status for ${row.contact.name || row.contact.email}`}
                        className={`rounded-lg border px-2 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-70 ${statusControlStyles[row.status]}`}
                      >
                        {FORM_SUBMISSION_STATUSES.map((value) => <option key={value} value={value}>{statusLabels[value]}</option>)}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {!loading && (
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

      {/* Details slide in from the right, so the list stays visible behind them. */}
      <SheetPrimitive.Root open={panelOpen && selectedSubmission !== null} onOpenChange={setPanelOpen}>
        <SheetPrimitive.Portal>
          <SheetPrimitive.Overlay className="fixed inset-0 z-50 bg-black/30 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          <SheetPrimitive.Content
            className="fixed inset-y-0 right-0 z-50 flex h-full w-full flex-col bg-white shadow-xl duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-xl"
          >
          {selectedSubmission && selectedView && (
            <>
              <div className="flex items-start justify-between gap-4 border-b border-gray-100 bg-white px-6 py-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span aria-hidden className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#114A9F] text-sm font-semibold text-white">
                    {initials(selectedSubmission.contact.name || selectedSubmission.contact.email)}
                  </span>
                  <div className="min-w-0">
                    <SheetPrimitive.Title className="truncate text-base font-semibold text-gray-900">
                      {selectedSubmission.contact.name || "Submission details"}
                    </SheetPrimitive.Title>
                    <SheetPrimitive.Description className="mt-0.5 truncate text-sm text-gray-500">
                      {selectedSubmission.contact.company ? `${selectedSubmission.contact.company} · ` : ""}
                      <span title={displayDate(selectedSubmission.submittedAt)}>Received {receivedLabel(selectedSubmission.submittedAt)}</span>
                    </SheetPrimitive.Description>
                  </div>
                </div>
                <SheetPrimitive.Close className="rounded-full p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600">
                  <X className="h-5 w-5" />
                  <span className="sr-only">Close</span>
                </SheetPrimitive.Close>
              </div>

              {/* The scroll area holds a plain block, so sections keep their full height
                  instead of being squeezed (which clipped the status cell before). */}
              <div className="flex-1 overflow-y-auto bg-slate-50">
                <div className="flex flex-col gap-4 px-6 py-5">
                  {/* Which form this came from, kept apart from the visitor's answers. */}
                  <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                    <div className="grid grid-cols-2 divide-x divide-slate-100">
                      <div className="p-4">
                        <p className="text-xs font-medium text-gray-500">Category</p>
                        <span className={`mt-1.5 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${categoryBadgeStyles[selectedSubmission.category]}`}>
                          {categoryLabels[selectedSubmission.category]}
                        </span>
                      </div>
                      <div className="p-4">
                        <label htmlFor="panel-status" className="text-xs font-medium text-gray-500">Status</label>
                        <select
                          id="panel-status"
                          value={selectedSubmission.status}
                          disabled={savingId === selectedSubmission._id}
                          onChange={(event) => void updateStatus(selectedSubmission._id, event.target.value)}
                          className={`mt-1 block w-full rounded-lg border px-2.5 py-1.5 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-70 ${statusControlStyles[selectedSubmission.status]}`}
                        >
                          {FORM_SUBMISSION_STATUSES.map((value) => <option key={value} value={value}>{statusLabels[value]}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="border-t border-slate-100 p-4">
                      <p className="text-xs font-medium text-gray-500">Form</p>
                      <p className="mt-1 text-sm font-semibold text-gray-900">{selectedView.title}</p>
                      {selectedView.variant && (
                        <p className="mt-2 text-xs text-gray-500">
                          <span className="mr-1.5 inline-flex rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 font-medium text-amber-800">
                            Type: {selectedView.variant.title}
                          </span>
                          {selectedView.variant.options.length > 1 && `One of ${selectedView.variant.options.join(", ")}`}
                        </p>
                      )}
                    </div>
                    <div className="border-t border-slate-100 p-4">
                      <p className="text-xs font-medium text-gray-500">Submitted from</p>
                      <a
                        href={selectedSubmission.pageUrl}
                        target="_blank"
                        rel="noreferrer"
                        title={selectedSubmission.pageUrl}
                        className="mt-1 inline-flex max-w-full items-center gap-1 text-sm text-[#114A9F] hover:underline"
                      >
                        <span className="truncate">{pagePath(selectedSubmission.pageUrl)}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </div>
                  </section>

                  {selectedView.summary.length > 0 && (
                    <PanelSection title="What they asked for">
                      <dl className="grid gap-2 sm:grid-cols-2">
                        {selectedView.summary.map((item) => (
                          <div key={item.key} className="rounded-lg bg-[#f2f7ff] p-3">
                            <dt className="text-xs font-medium text-gray-500">{item.label}</dt>
                            <dd className="mt-1 whitespace-pre-wrap wrap-break-word text-[15px] font-semibold text-gray-900">{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </PanelSection>
                  )}

                  {selectedView.message && (
                    <PanelSection title={selectedView.message.label}>
                      <p className="whitespace-pre-wrap wrap-break-word rounded-lg border-l-[3px] border-l-primary bg-slate-50 px-3 py-2.5 text-sm leading-relaxed text-gray-900">
                        {selectedView.message.value}
                      </p>
                    </PanelSection>
                  )}

                  {selectedView.details.length > 0 && (
                    <PanelSection title="Other details">
                      <dl className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
                        {selectedView.details.map((item) => (
                          <div key={item.key}>
                            <dt className="text-xs font-medium text-gray-500">{item.label}</dt>
                            <dd className="mt-0.5 whitespace-pre-wrap wrap-break-word text-sm text-gray-900">{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </PanelSection>
                  )}

                  {(selectedSubmission.attachments?.length ?? 0) > 0 && (
                    <PanelSection title={`Files (${selectedSubmission.attachments!.length})`}>
                      <ul className="grid gap-2">
                        {selectedSubmission.attachments!.map((file, index) => (
                          <li key={`${file.path}-${index}`} className="flex items-center gap-3 rounded-lg border border-slate-200 p-3">
                            <span aria-hidden className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#114A9F]">
                              <FileText className="h-5 w-5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-medium text-gray-900" title={file.name}>{file.name}</p>
                              <p className="truncate text-xs text-gray-500">{file.label} · {displaySize(file.size)}</p>
                            </div>
                            <a
                              href={file.url || `/api/admin/form-submissions/${selectedSubmission._id}/attachments/${index}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-[#114A9F] hover:bg-gray-50"
                            >
                              <Paperclip className="h-4 w-4" /> Open
                            </a>
                          </li>
                        ))}
                      </ul>
                    </PanelSection>
                  )}

                  <PanelSection title="Contact">
                    <dl className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
                      {([
                        ["Name", selectedSubmission.contact.name, ""],
                        ["Company", selectedSubmission.contact.company, ""],
                        ["Email", selectedSubmission.contact.email, "email"],
                        ["Phone", selectedSubmission.contact.phone, "phone"],
                      ] as const).filter(([, value]) => value).map(([label, value, kind]) => (
                        <div key={label} className="min-w-0">
                          <dt className="text-xs font-medium text-gray-500">{label}</dt>
                          <dd className="mt-0.5 flex items-center gap-1 text-sm text-gray-900">
                            {kind ? (
                              <>
                                <a
                                  href={kind === "email" ? `mailto:${value}` : `tel:${value.replace(/\s+/g, "")}`}
                                  className="inline-flex min-w-0 items-center gap-1.5 text-[#114A9F] hover:underline"
                                >
                                  {kind === "email" ? <Mail className="h-3.5 w-3.5 shrink-0" /> : <Phone className="h-3.5 w-3.5 shrink-0" />}
                                  <span className="break-all">{value}</span>
                                </a>
                                <button
                                  type="button"
                                  onClick={() => void copyContactValue(selectedSubmission._id, kind, value)}
                                  aria-label={kind === "email" ? "Copy email address" : "Copy phone number"}
                                  title={copiedContact === `${selectedSubmission._id}:${kind}` ? "Copied" : "Copy"}
                                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-900"
                                >
                                  {copiedContact === `${selectedSubmission._id}:${kind}` ? <Check className="h-3.5 w-3.5 text-green-700" /> : <Copy className="h-3.5 w-3.5" />}
                                </button>
                              </>
                            ) : (
                              <span className="wrap-break-word">{value}</span>
                            )}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    {copyError?.field.startsWith(`${selectedSubmission._id}:`) && <p role="alert" className="mt-2 text-xs text-red-600">{copyError.message}</p>}
                  </PanelSection>

                  <PanelSection title="Team notes" hint="Only visible to admins">
                    {(selectedSubmission.notes?.length ?? 0) === 0 ? (
                      <p className="mb-3 text-sm text-gray-500">No notes yet.</p>
                    ) : (
                      <ol className="mb-4 grid gap-3 border-l-2 border-slate-100 pl-4">
                        {selectedSubmission.notes!.map((note, index) => (
                          <li key={index} className="relative">
                            <span aria-hidden className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#114A9F]" />
                            <p className="whitespace-pre-wrap wrap-break-word text-sm text-gray-900">{note.text}</p>
                            <p className="mt-0.5 text-xs text-gray-500">{displayDate(note.createdAt)}</p>
                          </li>
                        ))}
                      </ol>
                    )}
                    <textarea
                      value={noteDraft}
                      onChange={(event) => { setNoteDraft(event.target.value); setNoteError(""); }}
                      rows={2}
                      maxLength={FORM_NOTE_MAX_LENGTH}
                      placeholder="For example: Called, sending the quote tomorrow"
                      aria-label="New note"
                      className="w-full resize-y rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-[#114A9F] focus:outline-none focus:ring-2 focus:ring-[#114A9F]/15"
                    />
                    {noteError && <p role="alert" className="mt-1 text-xs text-red-600">{noteError}</p>}
                    <div className="mt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => void addNote()}
                        disabled={savingNote || !noteDraft.trim()}
                        className="rounded-lg bg-[#114A9F] px-3.5 py-2 text-sm font-medium text-white hover:bg-[#0b3c83] disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {savingNote ? "Saving…" : "Add note"}
                      </button>
                    </div>
                  </PanelSection>

                  {selectedView.technical.length > 0 && (
                    <details className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                      <summary className="cursor-pointer text-sm text-gray-500">Technical fields ({selectedView.technical.length})</summary>
                      <dl className="mt-2 grid gap-1">
                        {selectedView.technical.map((item) => (
                          <div key={item.key} className="flex flex-wrap gap-2 text-xs">
                            <dt className="font-medium text-gray-500">{item.key}</dt>
                            <dd className="break-all text-gray-700">{item.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </details>
                  )}
                </div>
              </div>
            </>
          )}
          </SheetPrimitive.Content>
        </SheetPrimitive.Portal>
      </SheetPrimitive.Root>
    </div>
  );
}
