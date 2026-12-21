import type { EnquiryTabsData, EnquiryField } from "@/app/components/common/Sections/enquiry";
import { contactData } from "@/app/components/common/data";

// OneScreen quote form (handoff "Request a OneScreen quote"), shared by the category and partner pages.
// Tabs: Quote, Live demo, LED wall subscription, Support or warranty. Each field shows on the tabs in `show`.

const ALL = ["quote", "demo", "subscription", "support"];
const LED = ["LED All-in-One", "LED Digital Poster", "LED Foldable", "LED Modular"];

const fields: EnquiryField[] = [
  {
    name: "model",
    label: "OneScreen model",
    type: "select",
    show: ALL,
    full: true,
    empty: "Not sure, help me choose",
    groups: [
      // LED wall subscription lists LED models only
      { label: "Interactive touchscreens", options: ["Touchscreen TL7", "Touchscreen Core", "Wandr"].map((label) => ({ label, hideIn: ["subscription"] })) },
      { label: "LED video walls", options: LED },
    ],
  },
  { name: "version", label: "Version", type: "select", show: ["quote", "demo"], empty: "Not sure yet", options: ["Education", "Business", "Standard", "Medical"] },
  {
    name: "size",
    label: "Size",
    type: "select",
    show: ["quote", "subscription"],
    empty: "Not sure yet",
    groups: [
      { label: "Touchscreen TL7", options: ["55″", "65″", "75″", "86″", "98″", "105″"].map((s) => ({ label: s, value: `TL7 ${s}`, hideIn: ["subscription"] })) },
      { label: "Touchscreen Core", options: ["65″", "75″", "86″", "98″"].map((s) => ({ label: s, value: `Core ${s}`, hideIn: ["subscription"] })) },
      { label: "Wandr", options: [{ label: "32″", value: "Wandr 32″", hideIn: ["subscription"] }] },
      { label: "LED All-in-One", options: ["136″", "163″", "189″", "217″"].map((s) => ({ label: s, value: `All-in-One ${s}` })) },
      { label: "LED Digital Poster", options: [{ label: "70.5″", value: "Digital Poster 70.5″" }] },
      { label: "LED Foldable", options: ["110″", "138″"].map((s) => ({ label: s, value: `Foldable ${s}` })) },
      { label: "LED Modular", options: [{ label: "Custom size, built to the wall", value: "Modular, custom size" }] },
    ],
  },
  { name: "quantity", label: "Quantity", type: "number", show: ["quote", "subscription"], placeholder: "1" },
  {
    name: "space",
    label: "Where will it go?",
    type: "select",
    show: ["quote", "demo"],
    empty: "Select",
    options: ["Classroom", "Meeting room", "Reception or lobby", "Hall or auditorium", "Events and roadshows", "Clinic or care area", "Other"],
  },
  { name: "installation", label: "Installation", type: "select", show: ["quote"], empty: "Not sure yet", options: ["Wall mount", "Mobile stand or cart", "Freestanding", "Supply only"] },
  { name: "pricing", label: "Pricing to compare", type: "select", show: ["subscription"], empty: "Not sure yet", options: ["Subscription only", "Subscription and outright purchase"] },
  { name: "demo_date", label: "Preferred demo date", type: "date", show: ["demo"] },
  { name: "attendees", label: "People attending", type: "select", show: ["demo"], empty: "Select", options: ["1 to 3", "4 to 10", "More than 10"] },
  {
    name: "support_type",
    label: "What do you need help with?",
    type: "select",
    show: ["support"],
    empty: "Select",
    options: ["Hardware fault", "Software or apps", "Warranty claim", "Software subscription renewal", "Warranty extension", "Other"],
  },
  { name: "serial_numbers", label: "Serial number(s)", type: "text", show: ["support"] },
  { name: "purchase_date", label: "Purchase date", type: "month", show: ["support"] },
  {
    name: "emirate",
    label: "Emirate",
    type: "select",
    show: ALL,
    empty: "Select",
    options: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain"],
  },
];

type PageCopy = Pick<EnquiryTabsData, "tag" | "heading" | "highlightLast" | "page"> & Partial<Pick<EnquiryTabsData, "intro" | "image" | "imageAlt">>;

export const onescreenEnquiry = (copy: PageCopy): EnquiryTabsData => ({
  ...copy,
  steps: [
    "Tell us the rooms or venue and how the screens will be used.",
    "Our team visits the site and can arrange a live demonstration.",
    "You approve a written proposal before any order is placed.",
  ],
  // Background-photo layout shows phone and email as links; the plain layout shows the handoff's line instead
  ...(copy.image
    ? {
        contacts: [
          { text: contactData.phone, href: contactData.phoneHref },
          { text: contactData.email, href: contactData.emailHref },
        ],
      }
    : {}),
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "Quote", title: "Request a OneScreen quote", pickName: "Quote", doneName: "quote", modelField: "model" },
    { value: "demo", label: "Live demo", title: "Book a OneScreen live demo", pickName: "Live demo", doneName: "demo", modelField: "model" },
    { value: "subscription", label: "LED wall subscription", title: "Ask about an LED wall subscription", pickName: "LED wall subscription", doneName: "subscription", modelField: "model" },
    { value: "support", label: "Support or warranty", title: "Get OneScreen support", pickName: "Support or warranty", doneName: "support", modelField: "model" },
  ],
  fields,
  linkFields: ["model"],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Room sizes, timelines, current screens or the fault you are seeing",
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/lets-talk",
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT AV specialist will review your request and reply with next steps.",
  errorText: "Sorry, your request did not send. Please try again, or call {phone}.",
  doneTitle: "Thank you. Your request is in.",
  engineer: "AV specialist",
  againText: "Send another request",
});
