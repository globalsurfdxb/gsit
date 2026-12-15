"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { toast } from "sonner";
import { ArrowLeft, ExternalLink, Plus, Trash2 } from "lucide-react";
import AdminCustomButton from "@/app/components/common/AdminCustomButton";
import AdminPageActions from "@/app/components/common/AdminPageActions";
import SeoFields from "@/app/components/common/SeoFields";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SeoFormValues } from "@/app/types/seo";
import ReorderableList from "../services/ReorderableList";
import SortableCard from "../services/SortableCard";
import { detailData } from "@/app/components/Careers/data";
import { CAREER_STATUS_LABELS, type CareerStatus } from "./types";

// The same text the job page shows when the Note is left empty.
export const DEFAULT_NOTE = detailData.defaultNote;

// What each status means on the website, shown under the Status field and in the header.
const STATUS_HELP: Record<CareerStatus, string> = {
  published: "listed on the careers page and open for applications",
  closed: "not listed; its page stays up with a “role closed” notice and no application form",
  draft: "not shown on the website",
};

const defaultSeo: SeoFormValues = {
  metaTitle: "",
  metaDescription: "",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  twitterTitle: "",
  twitterDescription: "",
  twitterImage: "",
  schema: "",
};

export type CareerFormValues = {
  title: string;
  slug: string;
  jobType: string;
  location: string;
  description: string;
  summary: string;
  // Wrapped in objects so react-hook-form's useFieldArray can track each row.
  responsibilities: { value: string }[];
  note: string;
  status: CareerStatus;
  order: number;
  seo: SeoFormValues;
};

export type CareerRecord = Omit<CareerFormValues, "responsibilities" | "seo"> & {
  _id: string;
  responsibilities: string[];
  seo?: Partial<SeoFormValues>;
};

export const emptyCareer: CareerFormValues = {
  title: "",
  slug: "",
  jobType: "",
  location: "",
  description: "",
  summary: "",
  responsibilities: [{ value: "" }],
  note: DEFAULT_NOTE,
  status: "draft",
  order: 0,
  seo: defaultSeo,
};

export const toFormValues = (career: CareerRecord): CareerFormValues => ({
  title: career.title ?? "",
  slug: career.slug ?? "",
  jobType: career.jobType ?? "",
  location: career.location ?? "",
  description: career.description ?? "",
  summary: career.summary ?? "",
  responsibilities: career.responsibilities?.length
    ? career.responsibilities.map((value) => ({ value }))
    : [{ value: "" }],
  note: career.note ?? "",
  status: career.status ?? "draft",
  order: career.order ?? 0,
  seo: { ...defaultSeo, ...career.seo },
});

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

interface CareerFormProps {
  /** Omit when creating a new job. */
  id?: string;
  initialValues?: CareerFormValues;
}

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm">
    <h2 className="text-sm font-semibold text-gray-900">{title}</h2>
    {children}
  </div>
);

const CareerForm = ({ id, initialValues = emptyCareer }: CareerFormProps) => {
  const router = useRouter();
  const isEdit = Boolean(id);
  const [saving, setSaving] = useState<"save" | "publish" | null>(null);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CareerFormValues>({ defaultValues: initialValues });

  useEffect(() => {
    reset(initialValues);
  }, [initialValues, reset]);

  const { fields, append, remove, move } = useFieldArray({ control, name: "responsibilities" });

  // Keep the slug following the title until the admin edits the slug by hand
  // (new jobs only; an existing job's slug never changes on its own).
  const [slugTouched, setSlugTouched] = useState(isEdit);

  // Status as last saved, so the header and Publish button don't change while the
  // dropdown is being edited.
  const [savedStatus, setSavedStatus] = useState<CareerStatus>(initialValues.status);
  // Slug as last saved, for the "View on website" link.
  const [savedSlug, setSavedSlug] = useState(initialValues.slug);

  const save = async (values: CareerFormValues, action: "save" | "publish") => {
    setSaving(action);
    const status: CareerStatus = action === "publish" ? "published" : values.status;
    try {
      const body = {
        ...values,
        status,
        responsibilities: values.responsibilities.map((item) => item.value),
      };
      const response = await fetch(isEdit ? `/api/admin/careers/${id}` : "/api/admin/careers", {
        method: isEdit ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await response.json();
      if (!response.ok) {
        toast.error(data.message ?? "Failed to save job");
        return;
      }
      toast.success(action === "publish" ? "Job published" : (data.message ?? "Job saved"));
      if (isEdit) {
        setValue("status", status);
        setSavedStatus(status);
        if (data.data?.slug) {
          setValue("slug", data.data.slug);
          setSavedSlug(data.data.slug);
        }
      } else {
        router.push(`/admin/careers/${data.data._id}`);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to save job");
    } finally {
      setSaving(null);
    }
  };

  return (
    <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-6 pb-10">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/careers"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100"
          aria-label="Back to careers"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-lg font-semibold text-gray-900">{isEdit ? "Edit job" : "New job"}</h1>
          <p className="text-sm text-gray-500">
            {isEdit ? (
              <>
                Status: <span className="font-medium">{CAREER_STATUS_LABELS[savedStatus]}</span>
                {` — ${STATUS_HELP[savedStatus]}`}
                {savedStatus !== "draft" && savedSlug && (
                  <a
                    href={`/careers/${savedSlug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 inline-flex items-center gap-1 font-medium text-[#114A9F] hover:underline"
                  >
                    View on website
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </>
            ) : (
              "Save as a draft first, or publish straight away."
            )}
          </p>
        </div>
      </div>

      <AdminPageActions>
        <AdminCustomButton
          type="button"
          dark={false}
          bgButton="bg-gray-100"
          className="!text-gray-700"
          loading={saving === "save"}
          disabled={saving !== null}
          onClick={handleSubmit((values) => save(values, "save"))}
        >
          Save
        </AdminCustomButton>
        {savedStatus !== "published" && (
          <AdminCustomButton
            type="button"
            className="text-white"
            loading={saving === "publish"}
            disabled={saving !== null}
            onClick={handleSubmit((values) => save(values, "publish"))}
          >
            Publish
          </AdminCustomButton>
        )}
      </AdminPageActions>

      <Section title="Basic info">
        <div className="flex flex-col gap-1.5">
          <Label className="font-bold">Job title *</Label>
          <Input placeholder="IT Sales Executive" {...register("title", {
              required: "Job title is required",
              onChange: (e) => {
                if (!slugTouched) setValue("slug", slugify(e.target.value));
              },
            })} />
          {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label className="font-bold">Slug</Label>
          <Input
            placeholder="it-sales-executive"
            className="font-mono text-xs"
            {...register("slug", {
              onChange: (e) => {
                setSlugTouched(true);
                setValue("slug", slugify(e.target.value));
              },
            })}
          />
          <p className="text-xs text-gray-400">
            Used in the job&apos;s web address (/careers/slug). Filled in from the title. Changing it later breaks
            links already shared.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="font-bold">Job type</Label>
            <Input placeholder="Full-time, Permanent" {...register("jobType")} />
            <p className="text-xs text-gray-400">Separate with commas. The first part is shown on the careers list.</p>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="font-bold">Location</Label>
            <Input placeholder="SIT Tower, Dubai Silicon Oasis" {...register("location")} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <Label className="font-bold">Status</Label>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    {(Object.keys(CAREER_STATUS_LABELS) as CareerStatus[]).map((key) => (
                      <SelectItem key={key} value={key}>
                        {CAREER_STATUS_LABELS[key]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <p className="text-xs text-gray-400">
              Published: {STATUS_HELP.published}. Closed: {STATUS_HELP.closed}. Draft: {STATUS_HELP.draft}.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <Label className="font-bold">Display order</Label>
            <Input type="number" {...register("order", { valueAsNumber: true })} />
            <p className="text-xs text-gray-400">Lower numbers are listed first.</p>
          </div>
        </div>
      </Section>

      <Section title="Job description">
        <p className="-mt-2 text-xs text-gray-400">
          1–2 sentences. Shown on the careers list card and at the top of the job page, and used as the search
          result description when Meta Description is empty.
        </p>
        <Textarea
          rows={3}
          placeholder="We are looking for an experienced IT sales professional in Dubai..."
          {...register("description")}
        />
      </Section>

      <Section title="About the role (job summary)">
        <p className="-mt-2 text-xs text-gray-400">Shown on the job page under the heading “About the role”.</p>
        <Textarea
          rows={5}
          placeholder="We are looking for dynamic and target-driven IT Sales professionals to join our team..."
          {...register("summary")}
        />
      </Section>

      <Section title="Key responsibilities">
        <p className="-mt-2 text-xs text-gray-400">One point per row. Drag the handle to reorder.</p>
        <ReorderableList
          itemIds={fields.map((field) => field.id)}
          onReorder={(from, to) => move(from, to)}
          className="flex flex-col gap-2"
        >
          {fields.map((field, index) => (
            <SortableCard key={field.id} id={field.id} active={fields.length > 1} className="relative">
              <div className="flex items-start gap-2 pl-9">
                <Textarea
                  rows={1}
                  className="min-h-9"
                  placeholder={`Responsibility ${index + 1}`}
                  {...register(`responsibilities.${index}.value` as const)}
                />
                <button
                  type="button"
                  onClick={() => remove(index)}
                  disabled={fields.length === 1}
                  aria-label="Remove responsibility"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-600 disabled:pointer-events-none disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </SortableCard>
          ))}
        </ReorderableList>
        <button
          type="button"
          onClick={() => append({ value: "" })}
          className="flex w-fit items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[#114A9F] transition-colors hover:bg-[#114A9F]/5"
        >
          <Plus className="h-4 w-4" />
          Add responsibility
        </button>
      </Section>

      <Section title="Note">
        <Input placeholder={DEFAULT_NOTE} {...register("note")} />
        <p className="-mt-2 text-xs text-gray-400">
          Shown in a box at the end of the job description. Left empty, the default note (shown greyed out in the field) is used.
        </p>
      </Section>

      <div className="flex flex-col gap-6 rounded-xl border-2 border-dashed border-[#114A9F]/30 bg-white p-5">
        <SeoFields control={control} register={register} errors={errors} />
      </div>
    </form>
  );
};

export default CareerForm;
