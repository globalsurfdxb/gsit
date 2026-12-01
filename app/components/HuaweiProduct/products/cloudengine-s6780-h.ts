import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S6780-H";

const DATASHEET = { text: "Download the CloudEngine S6780-H datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s6780-h-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-s6780-h/index.html
export const cloudengineS6780H: LogitechProductData = {
  slug: "cloudengine-s6780-h",
  seo: { title: "Huawei CloudEngine S6780-H in Dubai | Switches | GS IT", description: "CloudEngine S6780-H from GS IT, a Huawei partner in Dubai. 2U core and aggregation switches with four card slots for 10GE, 25GE, 100GE and 400GE." },
  name: "Huawei CloudEngine S6780-H",
  image: `${IMG}/aggregation-switch.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/aggregation-switch.webp`, alt: "Huawei CloudEngine S6780-H" },
    ],
    badge: huaweiBadge,
    tag: "Huawei flexible-card core switch",
    heading: "CloudEngine\n S6780-H",
    highlightLast: 1,
    description: "2U core and aggregation switches with four flexible card slots, mixing 10GE, 25GE, 100GE and 400GE as the network grows.",
    pills: ["Up to 16 x 400GE", "MACsec on all ports"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S6780-H" },
      { label: "Model", value: "CloudEngine S6780-H4Z" },
      { label: "Role", value: "Core and aggregation" },
      { label: "Max ports", value: "64 x 100GE / 32 x 25GE, or 16 x 400GE" },
      { label: "Switching", value: "14.4 / 16 Tbps" },
      { label: "Forwarding", value: "2,400 Mpps" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Flexible cards", text: "4 half-width slots, 7 card types" },
      { label: "400GE ready", text: "up to 16 x 400GE optical ports" },
      { label: "End-to-end security", text: "MACsec on all ports" },
      { label: "Lower power", text: "CDR-free backplane cuts power use by 25%, per Huawei" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S6780-H brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "Flexible cards", description: "4 half-width slots, 7 card types." },
      { icon: swIcons.bolt, title: "400GE ready", description: "Up to 16 x 400GE optical ports." },
      { icon: swIcons.lock, title: "End-to-end security", description: "MACsec on all ports." },
      { icon: swIcons.chart, title: "Lower power", description: "CDR-free backplane cuts power use by 25%, per Huawei." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S6780-H\n fits best",
    highlightLast: 2,
    paragraphs: ["The S6780-H is a chassis-like core in 2U. Its flexible cards let you start with the ports you need today and add 100GE or 400GE later, without replacing the switch.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "16 x 400GE", label: "optical ports (max)" },
      { value: "16 Tbps", label: "switching capacity", dark: true },
      { value: "2,400 Mpps", label: "forwarding" },
      { value: "2U", label: "form factor" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S6780-H\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports and performance",
          open: true,
          rows: [
            { label: "Model", value: "CloudEngine S6780-H4Z" },
            { label: "Card slots", value: "4 half-width flexible cards, 7 card types" },
            { label: "Maximum ports", value: "64 x 100GE / 32 x 25GE, or 16 x 400GE optical" },
            { label: "Switching capacity", value: "14.4 / 16 Tbps" },
            { label: "Forwarding", value: "2,400 Mpps" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Encryption", value: "MACsec on all ports" },
            { label: "Architecture", value: "Orthogonal, CDR-free backplane" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S6780-H\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S6780-H for?", answer: "Campus cores and large aggregation layers that need room to grow to 100GE and 400GE. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S6780-H a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S6780-H, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S6780-H in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S6730-H-V2", text: "48 x 25GE · 6 x 100GE", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6730-h-v2") },
      { title: "CloudEngine S6750-H", text: "8 x 100GE uplinks · Redundant fans", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6750-h") },
      { title: "CloudEngine S12700E", text: "Built-in Wi-Fi control · Modular chassis", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s12700e") },
      { title: "CloudEngine S12700H", text: "4 or 8 slots · GE to 100GE", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s12700h") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s6780-h"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S6780-H",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
