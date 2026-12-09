import mongoose, { Schema } from "mongoose";

const ServiceSchema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    seo: { type: Schema.Types.Mixed, default: {} },
    // When true, the page renders all sections inside one white card so the
    // usual gap between sections is removed (seamless, single-card layout).
    seamless: { type: Boolean, default: false },
    // When false the public page returns 404 but the content is kept, so an
    // admin can hide a page (e.g. a duplicate of a static page) and restore it
    // later. Documents created before this field existed have no value and
    // are treated as published.
    published: { type: Boolean, default: true },
    sections: { type: [Schema.Types.Mixed], default: [] },
  },
  { timestamps: true },
);

export default mongoose.models.Service ||
  mongoose.model("Service", ServiceSchema);
