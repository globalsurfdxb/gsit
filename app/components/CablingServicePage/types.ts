import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

export interface ServiceItem {
  image: string;
  imageAlt: string;
  kind: string;
  title: string;
  description: string;
  list?: string[];
  includes?: string;
  cta?: string;
}

export interface WhyReason {
  icon: string;
  title: string;
  description: string;
  /** Optional: a phrase inside `description` rendered as a link. */
  link?: { text: string; href: string };
  /** Optional: several linked phrases inside `description`. */
  links?: { text: string; href: string }[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  image?: string;
  companyLogo: string;
  companyName: string;
  logoWidth: number;
}

export interface ServicesSectionData {
  header: SectionHeaderData;
  services: ServiceItem[];
  /** Optional: card CTAs (to #request) as buttons, so no address shows on hover. Off by default. */
  hideUrl?: boolean;
}

export interface AttentionSectionData {
  header: SectionHeaderData;
  items: string[][];
  /** hideUrl: same-page "#…" target as a button, no address on hover (optional, off by default) */
  button: { text: string; href: string; hideUrl?: boolean };
}

export interface RackComparisonSectionData {
  header: SectionHeaderData;
  before: string[];
  after: string[];
}

export interface LiveWorkSectionData {
  header: SectionHeaderData;
  rules: string[];
}

export interface RepairProcessSectionData {
  header: SectionHeaderData;
  steps: string[][];
  tables: {
    title: string;
    subtitle: string;
    rows: string[][];
    widenFirstFix?: boolean;
  }[];
  closing: {
    title: string;
    description: string;
    buttonText: string;
    buttonHref: string;
    /** Optional: same-page "#…" target as a button, no address on hover. Off by default. */
    buttonHideUrl?: boolean;
  };
}

export interface PricingSectionData {
  header: SectionHeaderData;
  factors: string[][];
  /** hideUrl: same-page "#…" target as a button, no address on hover (optional, off by default) */
  button: { text: string; href: string; hideUrl?: boolean };
}

export interface WhyChooseSectionData {
  header: SectionHeaderData;
  reasons: WhyReason[];
  testimonials: TestimonialItem[];
  metrics?: { value: string; label: string }[];
  /** Optional: tag for each reviewer's name; "p" keeps names out of the heading outline. Defaults to "h3". */
  nameTag?: "h3" | "p";
}

export interface RelatedServicesSectionData {
  header: SectionHeaderData;
  services: string[][];
  intro: {
    beforeLink: string;
    linkText: string;
    linkHref: string;
    afterLink: string;
  };
}

export interface ContactSectionData {
  image: string;
  mobileImage?: string; // phones: own crop for the banner above the copy (defaults to image)
  imageAlt: string;
  tag: string;
  heading: string;
  highlightLast?: number;
  description: string;
  steps: string[][];
  phone: string;
  phoneHref: string;
  formTitle: string;
  /** Optional: omit to show no line under the form title. */
  formSubtitle?: string;
  /** Optional: small label shown above the phone button, e.g. "Prefer to call?". */
  callLabel?: string;
  messageLabel: string;
  messagePlaceholder: string;
  uploadLabel: string;
  submitText: string;
  /** No longer used: the form now posts to /api/form-submissions. */
  submitHref?: string;
  formFields?: { label: string; type: "text" | "tel" | "email" }[];
  uploadButtonText?: string;
  emptyFileText?: string;
}
