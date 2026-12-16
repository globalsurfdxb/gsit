import {
  FORM_CATEGORIES,
  FORM_KEY_CATEGORIES,
  FORM_SUBMISSION_STATUSES,
  mainCategory,
  storedCategories,
  type FormCategory,
} from "@/app/types/formSubmission";

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseDay(value: string | null) {
  if (!value || !DATE_PATTERN.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value ? date : null;
}

/** Category counts from a `$group` on category, with retired categories added to their main one. */
export function countByMainCategory(groups: { _id: string; count: number }[]) {
  const counts: Partial<Record<FormCategory, number>> = {};
  for (const { _id, count } of groups) {
    const main = mainCategory(_id);
    counts[main] = (counts[main] ?? 0) + count;
  }
  return counts;
}

/**
 * Builds the MongoDB filter for the admin submissions list and export from query params:
 * category, formKey, status, from/to (YYYY-MM-DD, inclusive, UTC) and q (contact search).
 * Unknown or malformed values are ignored rather than rejected.
 */
export function submissionFilterFromParams(params: URLSearchParams) {
  const filter: Record<string, unknown> = {};

  const category = params.get("category") ?? "";
  if (FORM_CATEGORIES.includes(category as (typeof FORM_CATEGORIES)[number])) {
    // Older records filed under a retired category (callback, consultation) count under their main one
    filter.category = { $in: storedCategories(category as (typeof FORM_CATEGORIES)[number]) };
  }

  const formKey = params.get("formKey") ?? "";
  if (Object.prototype.hasOwnProperty.call(FORM_KEY_CATEGORIES, formKey)) {
    filter.formKey = formKey;
  }

  const status = params.get("status") ?? "";
  if (FORM_SUBMISSION_STATUSES.includes(status as (typeof FORM_SUBMISSION_STATUSES)[number])) {
    filter.status = status;
  }

  const from = parseDay(params.get("from"));
  const to = parseDay(params.get("to"));
  if (from || to) {
    const range: Record<string, Date> = {};
    if (from) range.$gte = from;
    if (to) {
      const exclusiveEnd = new Date(to);
      exclusiveEnd.setUTCDate(exclusiveEnd.getUTCDate() + 1);
      range.$lt = exclusiveEnd;
    }
    filter.submittedAt = range;
  }

  const q = (params.get("q") ?? "").trim().slice(0, 100);
  if (q) {
    const pattern = new RegExp(escapeRegex(q), "i");
    filter.$or = [
      { "contact.name": pattern },
      { "contact.email": pattern },
      { "contact.phone": pattern },
      { "contact.company": pattern },
    ];
  }

  return filter;
}
