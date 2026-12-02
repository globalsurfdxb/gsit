// Content for the Yealink request pages: /get-a-quote-yealink and /yealink-product-demo.
// Both use the same layout and form (RequestPage, RequestForm); the form's mode sets which fields it shows.

import type { FormCategory, FormKey } from "@/app/types/formSubmission";
import { contactData } from "@/app/components/common/data";

// Models offered in both forms, by category
const categories: Record<string, string[]> = {
  "Video conferencing": [
    "MeetingBar A10", "MeetingBar A25", "MeetingBar A30", "MeetingBar A40", "MeetingBar A50",
    "MVC340", "MVC S40", "MVC S50", "MVC S60", "MVC640", "MVC860", "MVC S80", "MVC940", "MVC S90", "MVC S98",
    "MCore Teams Room Kit", "ZVC860", "ZVC S90", "SmartVision 40", "SmartVision 60", "SmartVision 80",
    "UVC30-Room", "UVC30 + CP900 kit", "UVC34", "UVC40 E2", "UVC85-BYOD", "UVC86",
    "MeetingBoard Pro", "MeetingBoard C BYOD", "DeskVision A24",
  ],
  "Touch consoles": ["CTP25", "MTouch Plus", "MTouch Plus-EXT", "MTouch Plus-MB", "CT200", "CT300"],
  "Wireless presentation": ["RoomCast E2", "WPP30", "PA20", "MB-Remote"],
  "Room scheduling": ["RoomPanel E2", "RoomPanel Plus E2", "RoomSensor", "RoomSensor Pro"],
  Headsets: ["BH78", "BH74", "BH70", "BH71", "ZenOffice32", "WH64 Workstation", "WH68 Workstation", "UH42", "UH44", "UH46", "YHS36 E2"],
  Speakerphones: ["SP96", "SP92", "CP900", "CP700"],
  "IP phones": [
    "SIP-T88V Pro", "SIP-T88W Pro", "SIP-T88W", "SIP-T87W", "SIP-T85W", "SIP-T77U", "SIP-T74W", "SIP-T74U",
    "SIP-T73W", "SIP-T73U", "SIP-T31W", "W79P Pro", "W59R Pro",
  ],
  Accessories: [
    "VCM36-W", "VCM35", "VCH51 Pro", "MVC-BYOD-Extender", "MShare E2", "USB2CAT5E-EXT",
    "EXP50", "EXP43", "BT41", "WF50", "EHS40", "YLPOE30", "RT30", "DD10K",
  ],
};

const contact = {
  phone: { text: contactData.phone, href: contactData.phoneHref },
  email: { text: contactData.email, href: contactData.emailHref },
  hours: "Monday to Friday, 8.30 am to 5.30 pm",
};

export interface RequestFormData {
  submission: { category: FormCategory; formKey: FormKey };
  needsLegend: string;
  needsHint: string;
  categoryLabel: string;
  categoryEmpty: string;
  productsLabel: string;
  productsHint: string;
  productsRequired: boolean; // quote: at least one product must be ticked
  quantities: boolean; // quote: a quantity box next to each ticked product
  productsError: string;
  choice: { name: string; label: string; options: string[]; default: string }; // chip group under the products
  rooms?: { label: string; placeholder: string }; // demo: optional number of rooms or users
  date?: { label: string; error: string }; // demo: preferred demo date, today or later
  detailsLegend: string;
  messageLabel: string;
  submitText: string;
  sendingText: string;
  invalidText: string;
  errorText: string;
  thankYouUrl: string;
  categories: Record<string, string[]>;
}

export interface RequestPageData {
  crumbs: { label: string; href?: string }[];
  tag: string;
  heading: string;
  highlightLast: number;
  description: string;
  contact: typeof contact;
  form: RequestFormData;
}

const shared = {
  categoryLabel: "Product category",
  categoryEmpty: "Choose a category",
  productsLabel: "Products in this category",
  productsError: "Tick at least one product.",
  detailsLegend: "Your details",
  messageLabel: "Anything else we should know?",
  sendingText: "Sending…",
  invalidText: "Please fill in the highlighted fields.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  thankYouUrl: "/thank-you",
  categories,
};

export const quotePage: RequestPageData = {
  crumbs: [{ label: "Yealink", href: "/yealink-partner-dubai" }, { label: "Get a quote" }],
  tag: "Yealink Gold Video Conferencing Partner",
  heading: "Get a quote for {{Yealink products}}",
  highlightLast: 2,
  description:
    "Choose a category, tick the products and quantities, and tell us how to reach you. We confirm everything before we send the quote.",
  contact,
  form: {
    ...shared,
    submission: { category: "product_enquiry", formKey: "yealink_quote_request" },
    needsLegend: "What do you need?",
    needsHint: "Choose a category to see its products.",
    productsHint: "Tick the products and enter quantities.",
    productsRequired: true,
    quantities: true,
    choice: { name: "installation", label: "Do you need installation?", options: ["Supply only", "Supply and installation", "Not sure"], default: "Not sure" },
    submitText: "Request quote",
  },
};

export const demoPage: RequestPageData = {
  crumbs: [{ label: "Yealink", href: "/yealink-partner-dubai" }, { label: "Product demo" }],
  tag: "Yealink Gold Video Conferencing Partner",
  heading: "Book a Yealink {{product demo}}",
  highlightLast: 2,
  description: "Choose a category and the products you want to see, then pick a date. We confirm the time before the demo.",
  contact,
  form: {
    ...shared,
    submission: { category: "demo_request", formKey: "yealink_demo_request" },
    needsLegend: "What would you like to see?",
    needsHint: "Choose a category to see its products.",
    productsHint: "Tick the products you want to see, or leave them blank if you are not sure yet.",
    productsRequired: false,
    quantities: false,
    choice: { name: "platform", label: "Meeting platform", options: ["Microsoft Teams", "Zoom", "Both", "Not sure"], default: "Not sure" },
    rooms: { label: "Number of rooms or users", placeholder: "Optional" },
    date: { label: "Preferred demo date", error: "Choose today or a later date." },
    submitText: "Request demo",
  },
};
