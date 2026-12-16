import mongoose, { Schema } from "mongoose";
import type { FormAnswer, FormAttachment, FormContact, FormNote, FormSubmission as FormSubmissionType } from "@/app/types/formSubmission";
import {
  FORM_CATEGORIES,
  FORM_KEY_CATEGORIES,
  FORM_NOTE_MAX_LENGTH,
  FORM_SUBMISSION_STATUSES,
  LEGACY_FORM_CATEGORIES,
} from "@/app/types/formSubmission";

const FormContactSchema = new Schema<FormContact>(
  {
    name: { type: String, default: "", trim: true },
    email: { type: String, default: "", trim: true, lowercase: true },
    phone: { type: String, default: "", trim: true },
    company: { type: String, default: "", trim: true },
  },
  { _id: false },
);

const FormAnswerSchema = new Schema<FormAnswer>(
  {
    key: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    value: { type: Schema.Types.Mixed, required: true },
  },
  { _id: false },
);

const FormAttachmentSchema = new Schema<FormAttachment>(
  {
    field: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    size: { type: Number, required: true },
    type: { type: String, default: "", trim: true },
    path: { type: String, required: true, trim: true },
    url: { type: String, trim: true },
  },
  { _id: false },
);

const FormNoteSchema = new Schema<FormNote>(
  {
    text: { type: String, required: true, trim: true, maxlength: FORM_NOTE_MAX_LENGTH },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false },
);

const FormSubmissionSchema = new Schema<FormSubmissionType>(
  {
    category: {
      type: String,
      // Retired categories stay valid so older records keep theirs unchanged
      enum: [...FORM_CATEGORIES, ...Object.keys(LEGACY_FORM_CATEGORIES)],
      required: true,
      index: true,
    },
    formKey: {
      type: String,
      enum: Object.keys(FORM_KEY_CATEGORIES),
      required: true,
      trim: true,
      index: true,
    },
    pageUrl: { type: String, required: true, trim: true, index: true },
    contact: { type: FormContactSchema, default: () => ({}) },
    answers: { type: [FormAnswerSchema], default: [] },
    attachments: { type: [FormAttachmentSchema], default: [] },
    notes: { type: [FormNoteSchema], default: [] },
    status: {
      type: String,
      enum: FORM_SUBMISSION_STATUSES,
      default: "new",
      index: true,
    },
  },
  {
    timestamps: { createdAt: "submittedAt", updatedAt: "updatedAt" },
    minimize: false,
  },
);

FormSubmissionSchema.index({ submittedAt: -1 });
FormSubmissionSchema.index({ category: 1, submittedAt: -1 });

export default mongoose.models.FormSubmission ||
  mongoose.model<FormSubmissionType>("FormSubmission", FormSubmissionSchema);
