import mongoose, { Schema } from "mongoose";

export interface RateLimitDocument {
  key: string;
  count: number;
  resetAt: Date;
}

// One counter per key (for example "form:<ip>"). MongoDB deletes it on its own
// shortly after resetAt, so the collection stays small.
const RateLimitSchema = new Schema<RateLimitDocument>(
  {
    key: { type: String, required: true, unique: true },
    count: { type: Number, required: true, default: 0 },
    resetAt: { type: Date, required: true, expires: 0 },
  },
  { versionKey: false },
);

export default (mongoose.models.RateLimit as mongoose.Model<RateLimitDocument>) ||
  mongoose.model<RateLimitDocument>("RateLimit", RateLimitSchema);
