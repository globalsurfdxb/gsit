import mongoose, { Schema } from "mongoose";
import { FORM_KEY_CATEGORIES } from "@/app/types/formSubmission";

/**
 * Who gets an email when a website form is submitted.
 * The default group (isDefault: true) receives every form not listed in another group.
 * A form belongs to at most one group; the admin API keeps it that way.
 */
export interface MailGroupDoc {
  name: string;
  isDefault: boolean;
  enabled: boolean;
  to: string[];
  cc: string[];
  bcc: string[];
  formKeys: string[];
  createdAt: Date;
  updatedAt: Date;
}

const MailGroupSchema = new Schema<MailGroupDoc>(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    isDefault: { type: Boolean, default: false, index: true },
    enabled: { type: Boolean, default: true },
    to: { type: [String], default: [] },
    cc: { type: [String], default: [] },
    bcc: { type: [String], default: [] },
    formKeys: {
      type: [{ type: String, enum: Object.keys(FORM_KEY_CATEGORIES) }],
      default: [],
      index: true,
    },
  },
  { timestamps: true },
);

export default (mongoose.models.MailGroup as mongoose.Model<MailGroupDoc>) ||
  mongoose.model<MailGroupDoc>("MailGroup", MailGroupSchema);
