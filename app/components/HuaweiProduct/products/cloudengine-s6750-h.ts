import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S6750-H";

const DATASHEET = { text: "Download the CloudEngine S6750-H datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s6750-h-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-s6750-h/index.html
export const cloudengineS6750H: LogitechProductData = {
  slug: "cloudengine-s6750-h",
  seo: { title: "Huawei CloudEngine S6750-H in Dubai | Switches | GS IT", description: "CloudEngine S6750-H from GS IT, a Huawei partner in Dubai. Switches for large campus aggregation, or the core of small and mid-size campuses." },
  name: "Huawei CloudEngine S6750-H",
  image: `${IMG}/aggregation-switch.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/aggregation-switch.webp`, alt: "Huawei CloudEngine S6750-H" },
    ],
    badge: huaweiBadge,
    tag: "Huawei core and aggregation switch",
    heading: "CloudEngine\n S6750-H",
    highlightLast: 1,
    description: "Core and aggregation switches for large campus aggregation, or the core of small and mid-size campuses.",
    pills: ["8 x 100GE uplinks", "Redundant fans"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S6750-H" },
      { label: "Role", value: "Core and aggregation" },
      { label: "Ports (25GE)", value: "48 x 25GE" },
      { label: "Uplinks", value: "8 x 100GE" },
      { label: "Versions", value: "10GE, 25GE, 100GE" },
      { label: "Cooling", value: "Five pluggable fans" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "25GE model", text: "48 x 25GE with 8 x 100GE" },
      { label: "Three versions", text: "10GE, 25GE and 100GE models" },
      { label: "Redundant cooling", text: "five pluggable, redundant fan modules" },
      { label: "Campus core", text: "fixed-form core for small and mid-size campuses" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S6750-H brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "25GE model", description: "48 x 25GE with 8 x 100GE." },
      { icon: swIcons.bolt, title: "Three versions", description: "10GE, 25GE and 100GE models." },
      { icon: swIcons.lock, title: "Redundant cooling", description: "Five pluggable, redundant fan modules." },
      { icon: swIcons.chart, title: "Campus core", description: "Fixed-form core for small and mid-size campuses." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S6750-H\n fits best",
    highlightLast: 2,
    paragraphs: ["The S6750-H gives large campuses a high-density aggregation layer, and gives smaller campuses a fixed core switch without the size and cost of a chassis.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "48 x 25GE", label: "ports (25GE model)" },
      { value: "8 x 100GE", label: "uplinks", dark: true },
      { value: "3", label: "port-speed versions" },
      { value: "5", label: "pluggable fans" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S6750-H\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports and performance",
          open: true,
          rows: [
            { label: "Downlink ports (25GE model)", value: "48 x 25GE" },
            { label: "Uplink ports", value: "8 x 100GE" },
            { label: "Versions", value: "10GE, 25GE, 100GE" },
          ],
        },
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Fans", value: "Five pluggable, redundant fan modules" },
          ],
        },
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Forwarding performance", value: "1,200 Mpps" },
            { label: "Switching capacity", value: "4 Tbps (8 Tbps hardware-ready)" },
          ],
        },
      ],
      [
        {
          title: "Models",
          open: true,
          rows: [
            { label: "S6750-H48X8C", value: "48 x 1/10GE SFP+, 8 x 40/100GE QSFP28" },
            { label: "S6750-H48Y8C", value: "48 x 1/10/25GE SFP28, 8 x 40/100GE QSFP28" },
          ],
        },
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Power", value: "1+1 power backup" },
            { label: "Virtualisation", value: "VXLAN, BGP EVPN" },
            { label: "Security", value: "MACsec on ports" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S6750-H\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S6750-H for?", answer: "Large campus aggregation, and the core of small and mid-size campuses. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S6750-H a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S6750-H, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S6750-H in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S5755-H", text: "MACsec on every port · Wi-Fi 7 ready", image: `${IMG}/multi-gig-access-switch.webp`, href: swHref("cloudengine-s5755-h") },
      { title: "CloudEngine S6730-H-V2", text: "48 x 25GE · 6 x 100GE", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6730-h-v2") },
      { title: "CloudEngine S6780-H", text: "Up to 16 x 400GE · MACsec on all ports", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6780-h") },
      { title: "CloudEngine S12700E", text: "Built-in Wi-Fi control · Modular chassis", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s12700e") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s6750-h"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S6750-H",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
