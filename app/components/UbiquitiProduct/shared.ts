import { portfolioData } from "@/app/components/common/data";
import type { QualItem } from "@/app/components/common/Sections/Quals";
import type { RelatedDataType } from "@/app/components/common/Sections/RelatedProducts";
import { enquiryHref as enq, type EnquiryTabsData, type EnquiryField } from "@/app/components/common/Sections/enquiry";

// Content shared by the Ubiquiti UniFi product pages: Wi-Fi (/store/wifi-access-points/ubiquiti/*) and
// into /assets/images/ubiquiti/<wifi|switches> and /assets/datasheets/ubiquiti/<wifi|switches> by scripts/ubiquiti-pack.py.

export type Kind = "wifi" | "switch";

export const STORE = "/store/wifi-access-points/ubiquiti";
export const CATEGORY = "/ubiquiti-scalable-wi-fi";

export const KINDS: Record<Kind, { store: string; category?: string; section: string }> = {
  wifi: { store: STORE, category: CATEGORY, section: "WiFi & Access Points" },
  switch: { store: "/store/network-switches/ubiquiti", category: "/ubiquiti-switches", section: "Network Switches" },
};

export const crumbs = (model: string, kind: Kind = "wifi") => [
  { label: "GS IT Store", href: "" },
  { label: KINDS[kind].section },
  { label: "Ubiquiti", ...(KINDS[kind].category && { href: KINDS[kind].category }) },
  { label: model },
];

interface RelatedItem {
  slug: string; // e.g. "u6-mesh"
  model: string; // model name in the enquiry form, e.g. "U6 Mesh"
  title: string;
  text?: string;
  image: string;
}

// Related cards link to the product page when it exists (its slug is in `live`); otherwise they open the quote form
export const related = (
  head: Pick<RelatedDataType, "tag" | "heading" | "highlightLast" | "subhead">,
  items: RelatedItem[],
  live: Set<string>,
  kind: Kind = "wifi",
): RelatedDataType => ({
  ...head,
  linkLabel: items.every((i) => live.has(i.slug)) ? "View product" : "Enquire",
  columns: items.length === 3 ? 3 : 4,
  items: items.map((i) => ({
    title: i.title,
    text: i.text,
    image: i.image,
    href: live.has(i.slug) ? `${KINDS[kind].store}/${i.slug}` : enq("quote", { model: i.model, src: `Related: ${i.title}` }),
  })),
});

export const quals: QualItem[] = [
  { icon: "ShieldCheck", title: "Authorized Ubiquiti Partner" },
  { icon: "RefreshCw", title: "Warranty Claim Handling" },
  { icon: "Clock", title: "Licence & Warranty Tracking" },
  { icon: "Wrench", title: "Maintenance Contracts" },
];

export const footNote = "Ubiquiti, UniFi and the Ubiquiti logo are trademarks of Ubiquiti Inc.";

// ---------- Quote forms ----------

interface FormCopy {
  steps: string[];
  tabs: EnquiryTabsData["tabs"];
  fields: EnquiryField[];
  messagePlaceholder: string;
  engineer: string; // who replies: "A GS IT {engineer} will review..."
  linkFields?: string[]; // fields a button link can fill, e.g. the partner page's product area
}

// Product pages pass their model and name (preselected model, hidden product field); category pages pass neither
interface PageBits {
  model?: string;
  name?: string;
  page: string;
  heading: string;
  highlightLast: number;
  note?: string;
}

const unifiEnquiry = (c: FormCopy, p: PageBits): EnquiryTabsData => ({
  tag: "Get started",
  heading: p.heading,
  highlightLast: p.highlightLast,
  steps: c.steps,
  note: p.note ?? "Clicked Enquire on an option? The form is already filled in with your choice.",
  glance: {
    strong: "Authorized Ubiquiti Partner",
    text: ` · ${Number(portfolioData.clients).toLocaleString("en-US")}+ UAE clients · ${portfolioData.years}+ years. Supply, installation and support from one accountable team.`,
  },
  legend: "What do you need?",
  tabs: c.tabs,
  fields: c.fields,
  ...(p.model && { initial: { model: p.model } }),
  ...(c.linkFields && { linkFields: c.linkFields }),
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: c.messagePlaceholder,
  page: p.page,
  ...(p.name && { hidden: { product_page: p.name } }),
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: `A GS IT ${c.engineer} will review your request and reply with next steps.`,
  errorText: "Sorry, your request did not send. Please try again, or call us.",
  doneTitle: "Thank you. Your request is in.",
  engineer: c.engineer,
  againText: "Send another request",
});

const consoleField: EnquiryField = {
  name: "unifi_console",
  label: "UniFi console on site?",
  type: "select",
  show: ["quote", "replace"],
  empty: "Not sure",
  options: ["Yes, a UniFi Cloud Gateway", "Yes, a CloudKey or self-hosted", "No", "Planning one"],
};
const scopeField: EnquiryField = {
  name: "scope",
  label: "What should GS IT handle?",
  type: "select",
  show: ["quote", "replace"],
  options: ["Supply, installation and configuration", "Supply and installation", "Supply only"],
};
const amcFields: EnquiryField[] = [
  { name: "devices", label: "UniFi devices to cover", type: "number", show: ["amc"], placeholder: "e.g. 20" },
  {
    name: "current_support",
    label: "Current support",
    type: "select",
    show: ["amc"],
    options: ["None", "Manufacturer warranty only", "Another provider", "In-house IT"],
  },
];
const amcTab = { value: "amc", label: "Support & AMC", title: "Ask about UniFi support and AMC", pickName: "Support & AMC", doneName: "support and AMC" };

// "UniFi Wi-Fi quote" form, used on the Ubiquiti Wi-Fi product and category pages
export const wifiEnquiry = (p: PageBits) =>
  unifiEnquiry(
    {
      steps: [
        "Tell us your floors, users, coverage areas and current Wi-Fi.",
        "We plan access point models and placement, PoE and support.",
        "You get a proposal with the design, bill of materials, timeline and quote.",
      ],
      tabs: [
        { value: "quote", label: "New access points", title: "Request a UniFi Wi-Fi quote", pickName: "New access points", doneName: "UniFi Wi-Fi quote", modelField: "model" },
        { value: "replace", label: "Upgrade existing Wi-Fi", title: "Plan your Wi-Fi upgrade", pickName: "Wi-Fi upgrade", doneName: "Wi-Fi upgrade", modelField: "model" },
        amcTab,
        { value: "expert", label: "Talk to an expert", title: "Talk to a wireless expert", pickName: "Talk to an expert", doneName: "expert consultation" },
      ],
      fields: [
        {
          name: "model",
          label: "UniFi access point model",
          type: "select",
          show: ["quote", "replace"],
          full: true,
          empty: "Not sure, help me choose",
          groups: [
            { label: "Enterprise", options: ["E7", "E7 Campus Outdoor", "E7 Campus Indoor", "E7 Audience", "E7 Audience Indoor"] },
            {
              label: "Flagship",
              options: ["U7 Pro XGS", "U7 Pro XG", "U7 Pro Max", "U7 Pro", "U7 Long-Range", "U7 Lite", "U6 Enterprise", "U6 Pro", "U6 Long-Range", "U6+", "AC Pro", "AC Long-Range"],
            },
            { label: "Wall", options: ["U7 Pro Wall", "U7 In-Wall", "U6 In-Wall", "U6 Extender", "In-Wall HD"] },
            { label: "Outdoor", options: ["U7 Pro Outdoor", "U7 Outdoor", "U6 Mesh", "AC Mesh Pro", "AC Mesh", "Swiss Army Knife Ultra"] },
            { label: "Mega Capacity", options: ["WiFi BaseStation XG"] },
            { label: "Bridging", options: ["UBB"] },
          ],
        },
        {
          name: "current_setup",
          label: "Current access points",
          type: "select",
          show: ["replace"],
          options: ["Older UniFi access points", "Cisco or Meraki", "HPE Aruba", "Fortinet", "Ruckus", "Other brand", "Not sure"],
        },
        { name: "units", label: "Number of access points", type: "number", show: ["quote", "replace"], placeholder: "1" },
        {
          name: "coverage",
          label: "Coverage area",
          type: "select",
          show: ["quote", "replace"],
          empty: "Not sure",
          options: ["Indoor offices", "Indoor, high density", "Outdoor", "Hotel rooms or residences", "Warehouse or industrial", "Link between buildings", "A mix"],
        },
        consoleField,
        { name: "sites", label: "Number of floors or buildings", type: "number", show: ["quote", "replace", "amc"], placeholder: "1" },
        scopeField,
        ...amcFields,
      ],
      messagePlaceholder: "Floor area, users, PoE switches in place, timeline",
      engineer: "wireless engineer",
    },
    p,
  );

// "UniFi switch quote" form, used on the Ubiquiti switch product pages
export const switchEnquiry = (p: PageBits) =>
  unifiEnquiry(
    {
      steps: [
        "Tell us your devices, PoE loads, racks and current network.",
        "We size the switches, uplinks, PoE budget and support.",
        "You get a proposal with the design, bill of materials, timeline and quote.",
      ],
      tabs: [
        { value: "quote", label: "New switches", title: "Request a UniFi switch quote", pickName: "New switches", doneName: "switch quote", modelField: "model" },
        { value: "replace", label: "Replace existing switches", title: "Plan your switch replacement", pickName: "Switch replacement", doneName: "switch replacement", modelField: "model" },
        amcTab,
        { value: "expert", label: "Talk to an expert", title: "Talk to a network engineer", pickName: "Talk to an expert", doneName: "expert consultation" },
      ],
      fields: [
        {
          name: "model",
          label: "UniFi switch model",
          type: "select",
          show: ["quote", "replace"],
          full: true,
          empty: "Not sure, help me choose",
          groups: [
            { label: "Enterprise Series", options: ["Enterprise 8 PoE", "Enterprise 24 PoE", "Enterprise 48 PoE"] },
            {
              label: "Professional Series",
              options: [
                "Pro XG Aggregation",
                "Pro XG 48 PoE",
                "Pro XG 24 PoE",
                "Pro XG 24",
                "Pro XG 10 PoE",
                "Pro HD 24 PoE",
                "Pro Max 48 PoE",
                "Pro Max 24 PoE",
                "Pro Max 48",
                "Pro Max 24",
                "Pro 48 PoE",
                "Pro 24 PoE",
                "Hi-Capacity Aggregation",
              ],
            },
            { label: "Value Series", options: ["Aggregation", "Standard 48 PoE", "Standard 24 PoE"] },
            { label: "Compact Series", options: ["Lite 16 PoE", "Lite 8 PoE", "Flex 2.5G PoE", "Flex 2.5G", "Flex 10 GbE", "Flex", "Flex Mini"] },
          ],
        },
        {
          name: "current_setup",
          label: "Current switches",
          type: "select",
          show: ["replace"],
          options: ["Older UniFi switches", "Cisco", "HPE Aruba", "Netgear", "TP-Link", "Other brand", "Not sure"],
        },
        { name: "units", label: "Number of switches", type: "number", show: ["quote", "replace"], placeholder: "1" },
        {
          name: "power",
          label: "PoE needs",
          type: "select",
          show: ["quote", "replace"],
          empty: "Not sure",
          options: ["No PoE needed", "PoE+ for phones and access points", "PoE++ for cameras and WiFi 7 access points", "High-power PoE+++"],
        },
        consoleField,
        { name: "sites", label: "Number of sites or racks", type: "number", show: ["quote", "replace", "amc"], placeholder: "1" },
        scopeField,
        ...amcFields,
      ],
      messagePlaceholder: "Device list, rack space, cabling, timeline",
      engineer: "network engineer",
    },
    p,
  );

// "UniFi quote" form on the Ubiquiti partner page: product area instead of a model, so any UniFi range can be asked about
export const partnerEnquiry = (p: PageBits) =>
  unifiEnquiry(
    {
      steps: [
        "Tell us your sites, users and the UniFi products you need.",
        "Our engineers visit the site and size the right models.",
        "You get a written proposal with the design, bill of materials, timeline and quote.",
      ],
      tabs: [
        { value: "quote", label: "New UniFi project", title: "Request a UniFi quote", pickName: "New UniFi project", doneName: "UniFi quote" },
        { value: "replace", label: "Upgrade existing network", title: "Plan your network upgrade", pickName: "Network upgrade", doneName: "network upgrade" },
        amcTab,
        { value: "expert", label: "Talk to an expert", title: "Talk to a GS IT engineer", pickName: "Talk to an expert", doneName: "expert consultation" },
      ],
      fields: [
        {
          name: "product_area",
          label: "Product area",
          type: "select",
          show: ["quote", "replace"],
          full: true,
          empty: "Not sure yet",
          options: [
            "Wi-Fi & access points",
            "Switching",
            "Cloud Gateways & CloudKeys",
            "Camera security (UniFi Protect)",
            "Door access (UniFi Access)",
            "Managed VoIP (UniFi Talk)",
            "A complete UniFi site",
          ],
        },
        {
          name: "current_setup",
          label: "Current network",
          type: "select",
          show: ["replace"],
          options: ["Older UniFi", "Cisco or Meraki", "HPE Aruba", "Fortinet", "Other brand", "Not sure"],
        },
        {
          name: "users",
          label: "Users at the site",
          type: "select",
          show: ["quote", "replace"],
          options: ["Up to 25", "26 to 100", "101 to 500", "501 to 2,000", "Over 2,000"],
        },
        { name: "sites", label: "Number of sites", type: "number", show: ["quote", "replace", "amc"], placeholder: "1" },
        scopeField,
        ...amcFields,
      ],
      linkFields: ["product_area"],
      messagePlaceholder: "Products, quantities, current setup, timeline",
      engineer: "engineer",
    },
    p,
  );
