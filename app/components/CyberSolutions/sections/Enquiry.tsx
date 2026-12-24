import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { DARK } from "@/app/components/common/Sections/Solution/ui";
import type { CyberSolutionContent, CyberSolutionPage } from "../types";

// A page's data, with its JSON-LD (CyberSolutionPage) or without it (CyberSolutionContent, SEO in the page's own seo.ts)
type EnquiryPage = CyberSolutionContent & { jsonLd?: CyberSolutionPage["jsonLd"] };

// Page name for the form's product_page: the page's pageName when set, else the structured-data breadcrumb,
// e.g. "Endpoint Security", else the slug
const pageName = (page: EnquiryPage) => {
  if (page.pageName) return page.pageName;
  const crumbs = page.jsonLd?.find((b) => b["@type"] === "BreadcrumbList") as { itemListElement: { name: string }[] } | undefined;
  return crumbs?.itemListElement.at(-1)?.name ?? page.slug;
};

// Closing enquiry: the page's contact copy on the dark layout, one form type (no tab picker),
// and the page's own select (devices / mail platform) above the contact fields
export const enquiry = (page: EnquiryPage): EnquiryTabsData => {
  const c = page.contact;
  const sel = c.select;
  const selectField = sel && {
    name: sel.name,
    label: sel.label,
    type: "select" as const,
    show: ["consultation"],
    full: !c.fields?.length, // shares its row with a second select (e.g. hosting on the WAF page)
    ...(sel.empty ? { empty: sel.empty } : { noEmpty: true }),
    options: sel.options,
  };
  const first = sel?.options[0];
  const engineer = c.engineer ?? "security engineer";
  const tab = { value: "consultation", label: c.formTitle, title: c.formTitle, pickName: c.formTitle, doneName: "consultation" };
  const tabs = c.tabs?.map((t) => ({ ...t, pickName: t.label, doneName: t.label.toLowerCase() })) ?? [tab];
  const shared = {
    legend: c.tabs ? "What do you need?" : "",
    tabs,
    ...(c.tabs && c.noDefaultTab ? { noDefaultTab: true } : {}),
    fields: [...(selectField ? [selectField] : []), ...(c.fields ?? [])],
    initial: !sel || sel.empty || first === undefined ? undefined : { [sel.name]: typeof first === "string" ? first : first.value },
    formSub: c.formSub,
    ...(c.formSubAsParagraph && { formSubAsParagraph: true }),
    page: page.slug,
    formKey: "cyber_service_enquiry" as const,
    hidden: { product_page: pageName(page) },
    endpoint: "/api/lets-talk",
    submitText: c.submit,
    sendingText: "Sending…",
    smallText: `A GS IT ${engineer} will review your request and reply with next steps.`,
    errorText: "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thanks for your request.",
    engineer,
    againText: "Send another request",
  };
  // Photo layout: copy and numbered steps on a white fade over the photo, call / email links under them
  if (c.image || c.noImage) {
    return {
      ...shared,
      tag: c.tag,
      heading: c.heading,
      highlightLast: c.highlightLast ?? 0,
      intro: c.text,
      steps: c.steps ?? [],
      note: "",
      image: c.image,
      ...(c.imageAlt ? { imageAlt: c.imageAlt } : {}),
      ...(c.narrowForm ? { narrowForm: true, paragraphLabels: true } : {}),
      ...(c.noImage ? { noImage: true } : {}),
      contacts: c.contacts.map((x) => ({ text: x.text, href: x.href })),
      detailsTitle: "Your details",
      messageLabel: c.messageLabel ?? "Anything else we should know?",
      messagePlaceholder: c.messagePlaceholder ?? "",
    };
  }
  // Store layout: navy section with numbered steps, a line of links and an illustration (Sophos product pages)
  if (c.links || c.art) {
    return {
      tag: c.tag,
      heading: c.heading,
      highlightLast: 0,
      steps: c.steps?.map((x) => x.title) ?? [],
      note: c.note ?? "",
      dark: { sub: c.text, links: c.links, art: c.art },
      ...shared,
      detailsTitle: "Your details",
      messageLabel: c.messageLabel ?? "Anything else we should know?",
      messagePlaceholder: c.messagePlaceholder ?? "",
    };
  }
  return {
    tag: c.tag,
    heading: c.heading,
    highlightLast: 0,
    // Optional numbered lines under the text (e.g. what to share on the large home Wi-Fi page); a step without text is a plain line
    steps: c.steps?.map((x) => (x.text ? x : x.title)) ?? [],
    note: "",
    dark: {
      bg: DARK, // same navy gradient as the WhyLead card
      sub: c.text,
      // "Call us" + number -> "Call +971 …" (a bare email would get a capital first letter from the button)
      buttons: c.contacts.map((x) => ({ text: `${x.label.replace(/ us$/i, "")} ${x.text}`, href: x.href, icon: x.href.startsWith("tel:") ? "Phone" : "Mail" })),
    },
    ...shared,
    detailsTitle: "Your details",
    messageLabel: c.messageLabel ?? "Anything else we should know?",
    messagePlaceholder: c.messagePlaceholder ?? "",
  };
};

// The enquiry form that closes every page
export default function Enquiry({ page }: { page: EnquiryPage }) {
  return <EnquiryTabs data={enquiry(page)} id={page.contact.formId} />;
}
