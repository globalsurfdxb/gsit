import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S5755-H";

const DATASHEET = { text: "Download the CloudEngine S5755-H datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s5755-h-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-s5755-h/index.html
export const cloudengineS5755H: LogitechProductData = {
  slug: "cloudengine-s5755-h",
  seo: { title: "Huawei CloudEngine S5755-H in Dubai | Switches | GS IT", description: "CloudEngine S5755-H from GS IT, a Huawei partner in Dubai. High-end Wi-Fi 7 access switches with multi-rate ports up to 10G, 90 W PoE and MACsec." },
  name: "Huawei CloudEngine S5755-H",
  image: `${IMG}/multi-gig-access-switch.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/multi-gig-access-switch.webp`, alt: "Huawei CloudEngine S5755-H" },
    ],
    badge: huaweiBadge,
    tag: "Huawei Wi-Fi 7 access switch",
    heading: "CloudEngine\n S5755-H",
    highlightLast: 1,
    description: "High-end access switches for the Wi-Fi 7 era, with multi-rate ports up to 10G, 90 W PoE and MACsec on every port.",
    pills: ["MACsec on every port", "Wi-Fi 7 ready"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S5755-H" },
      { label: "Role", value: "High-end access" },
      { label: "Ports (multi-GE)", value: "24 or 48 x 100M to 10G" },
      { label: "Uplinks", value: "4 x 25GE, 2 x 100GE" },
      { label: "PoE", value: "Up to 90 W per port" },
      { label: "Versions", value: "GE, 2.5GE, multi-GE" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Multi-rate access", text: "100M to 10G on multi-GE models" },
      { label: "90 W PoE", text: "for Wi-Fi 7 access points and other high-power devices" },
      { label: "MACsec", text: "encryption on every port" },
      { label: "Three versions", text: "Gigabit, 2.5GE and multi-GE models" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S5755-H brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "Multi-rate access", description: "100M to 10G on multi-GE models." },
      { icon: swIcons.bolt, title: "90 W PoE", description: "For Wi-Fi 7 access points and other high-power devices." },
      { icon: swIcons.lock, title: "MACsec", description: "Encryption on every port." },
      { icon: swIcons.chart, title: "Three versions", description: "Gigabit, 2.5GE and multi-GE models." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S5755-H\n fits best",
    highlightLast: 2,
    paragraphs: ["The S5755-H is Huawei's high-end access switch for Wi-Fi 7 campuses. Multi-GE ports and 90 W PoE feed the fastest access points, and MACsec encrypts traffic on every port for sites with strict security requirements.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "10G", label: "access ports" },
      { value: "90 W", label: "PoE per port", dark: true },
      { value: "100GE", label: "uplinks" },
      { value: "MACsec", label: "on all ports" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S5755-H\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports and performance",
          open: true,
          rows: [
            { label: "Access ports (multi-GE models)", value: "24 or 48 x 100M to 10G" },
            { label: "Uplink ports", value: "4 x 25GE, 2 x 100GE" },
            { label: "PoE", value: "Up to 90 W per port" },
            { label: "Versions", value: "GE, 2.5GE and multi-GE" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Encryption", value: "MACsec on all ports" },
            { label: "Virtualisation", value: "VXLAN" },
            { label: "Management", value: "iMaster NCE-Campus" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S5755-H\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S5755-H for?", answer: "Campuses rolling out Wi-Fi 7, and sites that need encryption at the access layer. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S5755-H a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S5755-H, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S5755-H in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S5735-S-V2", text: "Enhanced Layer 3 · 90 W PoE on U models", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735-s-v2") },
      { title: "CloudEngine S5732-H-V2", text: "10G multi-GE · 90 W PoE", image: `${IMG}/multi-gig-access-switch.webp`, href: swHref("cloudengine-s5732-h-v2") },
      { title: "CloudEngine S6730-H-V2", text: "48 x 25GE · 6 x 100GE", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6730-h-v2") },
      { title: "CloudEngine S6750-H", text: "8 x 100GE uplinks · Redundant fans", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6750-h") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s5755-h"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S5755-H",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
