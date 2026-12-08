// Client-safe copy of the statuses (the model file imports mongoose).
export type CareerStatus = "draft" | "published" | "closed";

export const CAREER_STATUS_LABELS: Record<CareerStatus, string> = {
  draft: "Draft",
  published: "Published",
  closed: "Closed",
};

export const CAREER_STATUS_STYLES: Record<CareerStatus, string> = {
  draft: "bg-gray-100 text-gray-600",
  published: "bg-green-50 text-green-700",
  closed: "bg-red-50 text-red-600",
};
