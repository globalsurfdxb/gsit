import mongoose, { Schema } from "mongoose";

export const CAREER_STATUSES = ["draft", "published", "closed"] as const;
export type CareerStatus = (typeof CAREER_STATUSES)[number];

// A job opening, managed from the admin Careers page. Only "published" jobs are
// meant for the website; "draft" and "closed" stay inside the admin.
const CareerSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    jobType: { type: String, default: "" },
    location: { type: String, default: "" },
    description: { type: String, default: "" },
    summary: { type: String, default: "" },
    responsibilities: { type: [String], default: [] },
    note: { type: String, default: "" },
    status: { type: String, enum: CAREER_STATUSES, default: "draft", index: true },
    order: { type: Number, default: 0 },
    seo: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true },
);

export default mongoose.models.Career || mongoose.model("Career", CareerSchema);
