import { cache } from "react";
import { connectDB } from "@/lib/db/connect";
import Career from "@/app/models/Career";

// Public reads of the jobs managed on the admin Careers page. "Published" jobs are
// listed and take applications. "Closed" jobs are not listed, but their page stays
// up with a "role closed" notice (so old links still work). Drafts stay in the admin.

export interface PublicCareer {
  title: string;
  slug: string;
  jobType: string;
  location: string;
  description: string;
  summary: string;
  responsibilities: string[];
  note: string;
  /** True for a closed job: page shown, no application form. */
  closed: boolean;
  seo: Record<string, string | undefined>;
  createdAt: string;
  updatedAt: string;
}

type CareerDoc = Omit<PublicCareer, "createdAt" | "updatedAt" | "seo" | "closed"> & {
  status?: string;
  seo?: Record<string, unknown>;
  createdAt?: Date;
  updatedAt?: Date;
};

const FIELDS = "title slug jobType location description summary responsibilities note status seo createdAt updatedAt";

function toPublic(doc: CareerDoc): PublicCareer {
  const seo: Record<string, string | undefined> = {};
  for (const [key, value] of Object.entries(doc.seo ?? {})) {
    if (typeof value === "string" && value.trim()) seo[key] = value.trim();
  }
  return {
    title: doc.title,
    slug: doc.slug,
    jobType: doc.jobType ?? "",
    location: doc.location ?? "",
    description: doc.description ?? "",
    summary: doc.summary ?? "",
    responsibilities: doc.responsibilities ?? [],
    note: doc.note ?? "",
    closed: doc.status === "closed",
    seo,
    createdAt: (doc.createdAt ?? new Date()).toISOString(),
    updatedAt: (doc.updatedAt ?? doc.createdAt ?? new Date()).toISOString(),
  };
}

/** Published jobs in the admin's order. */
export const getPublishedCareers = cache(async (): Promise<PublicCareer[]> => {
  await connectDB();
  const docs = await Career.find({ status: "published" })
    .select(FIELDS)
    .sort({ order: 1, createdAt: -1 })
    .lean<CareerDoc[]>();
  return docs.map(toPublic);
});

/** One job for its page: published or closed (check `closed`); null when missing or a draft. */
export const getCareerPage = cache(async (slug: string): Promise<PublicCareer | null> => {
  await connectDB();
  const doc = await Career.findOne({ slug, status: { $in: ["published", "closed"] } })
    .select(FIELDS)
    .lean<CareerDoc>();
  return doc ? toPublic(doc) : null;
});

/** "Full-time, Permanent" -> ["Full-time", "Permanent"] */
export const jobTypeParts = (jobType: string) =>
  jobType.split(",").map((part) => part.trim()).filter(Boolean);
