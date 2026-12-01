import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S12700H";

const DATASHEET = { text: "Download the CloudEngine S12700H datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s12700h-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-s12700h/index.html
export const cloudengineS12700h: LogitechProductData = {
  slug: "cloudengine-s12700h",
  seo: { title: "Huawei CloudEngine S12700H in Dubai | Switches | GS IT", description: "CloudEngine S12700H from GS IT, a Huawei partner in Dubai. Modular core switches for high-end campus networks, with redundant control boards, power and fans." },
  name: "Huawei CloudEngine S12700H",
  image: `${IMG}/campus-core-switches.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/campus-core-switches.webp`, alt: "Huawei CloudEngine S12700H" },
    ],
    badge: huaweiBadge,
    tag: "Huawei modular campus core",
    heading: "CloudEngine\n S12700H",
    highlightLast: 1,
    description: "Modular core switches for high-end campus networks, with redundant control boards, power and fans.",
    pills: ["4 or 8 slots", "GE to 100GE"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S12700H" },
      { label: "Role", value: "Campus core" },
      { label: "Chassis", value: "4 or 8 line-card slots" },
      { label: "Port speeds", value: "GE to 100GE" },
      { label: "Redundancy", value: "Control boards, power, fans" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Two chassis sizes", text: "4 or 8 line-card slots" },
      { label: "Port speeds", text: "line cards from GE to 100GE" },
      { label: "Fully redundant", text: "control boards, power and fans" },
      { label: "Wi-Fi 7 era", text: "built for high-quality 10 Gbps campuses" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S12700H brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "Two chassis sizes", description: "4 or 8 line-card slots." },
      { icon: swIcons.bolt, title: "Port speeds", description: "Line cards from GE to 100GE." },
      { icon: swIcons.lock, title: "Fully redundant", description: "Control boards, power and fans." },
      { icon: swIcons.chart, title: "Wi-Fi 7 era", description: "Built for high-quality 10 Gbps campuses." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S12700H\n fits best",
    highlightLast: 2,
    paragraphs: ["The S12700H is a modular campus core for networks that need high port counts and no single point of failure. Line cards, control boards, power and fans can all be replaced without a new chassis.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "8", label: "line-card slots (max)" },
      { value: "100GE", label: "top port speed", dark: true },
      { value: "N+1", label: "power and fans" },
      { value: "2", label: "chassis sizes" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S12700H\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Platform",
          open: true,
          rows: [
            { label: "Chassis", value: "4 or 8 line-card slots" },
            { label: "Port speeds", value: "GE to 100GE line cards" },
            { label: "Redundancy", value: "Control boards, power modules and fans" },
          ],
        },
        {
          title: "Chassis (S12700H-4 / S12700H-8)",
          open: true,
          rows: [
            { label: "Line card slots", value: "4 / 8" },
            { label: "MPU slots", value: "2 / 2" },
            { label: "SFU slots", value: "2 / 2" },
            { label: "CMU slots", value: "2 / 2" },
            { label: "Power modules", value: "4 / 4" },
            { label: "Fan modules", value: "2 / 2" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Port speeds", value: "GE, 10GE, 25GE, 40GE and 100GE line cards" },
            { label: "Reliability", value: "M-LAG, CSS, VRRP, BFD for BGP/IS-IS/OSPF/static routes" },
            { label: "Security", value: "MACsec, NAC, secure boot, DoS and flood protection" },
            { label: "Interoperability", value: "VBST (PVST/PVST+/RPVST), LNP, VCMP" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S12700H\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S12700H for?", answer: "Campus cores that need high port counts and full redundancy. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S12700H a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S12700H, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S12700H in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S6780-H", text: "Up to 16 x 400GE · MACsec on all ports", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6780-h") },
      { title: "CloudEngine S12700E", text: "Built-in Wi-Fi control · Modular chassis", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s12700e") },
      { title: "CloudEngine S16700", text: "14.4 Tbps per slot · M-LAG", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s16700") },
      { title: "CloudEngine S5735I-H-V2", text: "DIN rail mount · -40°C to +75°C", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735i-h-v2") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s12700h"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S12700H",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
