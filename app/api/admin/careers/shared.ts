import { CAREER_STATUSES, type CareerStatus } from "@/app/models/Career";

export type CareerPayload = {
  title: string;
  slug: string;
  jobType: string;
  location: string;
  description: string;
  summary: string;
  responsibilities: string[];
  note: string;
  status: CareerStatus;
  order: number;
  seo: Record<string, unknown>;
};

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** Validates a create/update body. Returns an error message string when invalid. */
export function parseCareer(body: unknown): CareerPayload | string {
  if (!body || typeof body !== "object") return "Invalid request";
  const b = body as Record<string, unknown>;

  const title = text(b.title);
  if (!title) return "Job title is required";

  const slug = slugify(text(b.slug) || title);
  if (!slug) return "Slug is required";

  const status = CAREER_STATUSES.includes(b.status as CareerStatus) ? (b.status as CareerStatus) : "draft";

  const responsibilities = Array.isArray(b.responsibilities)
    ? b.responsibilities
        .map((item) => (typeof item === "string" ? item : (item as { value?: unknown })?.value))
        .map(text)
        .filter(Boolean)
    : [];

  const order = Number(b.order);

  return {
    title,
    slug,
    jobType: text(b.jobType),
    location: text(b.location),
    description: text(b.description),
    summary: text(b.summary),
    responsibilities,
    note: text(b.note),
    status,
    order: Number.isFinite(order) ? order : 0,
    seo: b.seo && typeof b.seo === "object" ? (b.seo as Record<string, unknown>) : {},
  };
}

/** Mongo duplicate-key error (unique slug). */
export function isDuplicateKey(error: unknown) {
  return typeof error === "object" && error !== null && (error as { code?: number }).code === 11000;
}
