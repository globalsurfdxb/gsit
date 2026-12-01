import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S6730-H-V2";

const DATASHEET = { text: "Download the CloudEngine S6730-H-V2 datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s6730-h-v2-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-s6730-h-v2/index.html
export const cloudengineS6730HV2: LogitechProductData = {
  slug: "cloudengine-s6730-h-v2",
  seo: { title: "Huawei CloudEngine S6730-H-V2 in Dubai | Switches | GS IT", description: "CloudEngine S6730-H-V2 from GS IT, a Huawei partner in Dubai. 25GE switches for campus aggregation and smaller cores, with 100GE uplinks and VXLAN." },
  name: "Huawei CloudEngine S6730-H-V2",
  image: `${IMG}/aggregation-switch.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/aggregation-switch.webp`, alt: "Huawei CloudEngine S6730-H-V2" },
    ],
    badge: huaweiBadge,
    tag: "Huawei aggregation and core switch",
    heading: "CloudEngine\n S6730-H-V2",
    highlightLast: 1,
    description: "25GE switches for campus aggregation and smaller cores, with 100GE uplinks and VXLAN.",
    pills: ["48 x 25GE", "6 x 100GE"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S6730-H-V2" },
      { label: "Role", value: "Aggregation and core" },
      { label: "Ports", value: "48 x 25GE SFP28" },
      { label: "Uplinks", value: "6 x 100GE QSFP28" },
      { label: "Switching", value: "3.6 / 4.8 Tbps" },
      { label: "Versions", value: "10GE, 25GE, PEN central" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "25GE density", text: "48 x 25GE SFP28 ports" },
      { label: "100GE uplinks", text: "6 x 100GE QSFP28" },
      { label: "VXLAN", text: "one physical network carrying several services" },
      { label: "Versions", text: "10GE, 25GE and PEN central models" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S6730-H-V2 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "25GE density", description: "48 x 25GE SFP28 ports." },
      { icon: swIcons.bolt, title: "100GE uplinks", description: "6 x 100GE QSFP28." },
      { icon: swIcons.lock, title: "VXLAN", description: "One physical network carrying several services." },
      { icon: swIcons.chart, title: "Versions", description: "10GE, 25GE and PEN central models." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S6730-H-V2\n fits best",
    highlightLast: 2,
    paragraphs: ["The S6730-H-V2 aggregates fast access switches and Wi-Fi 7 floors, or serves as the core of a small or mid-size campus. VXLAN lets one network carry office, IoT and guest traffic separately.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "48 x 25GE", label: "SFP28 ports" },
      { value: "6 x 100GE", label: "QSFP28 uplinks", dark: true },
      { value: "4.8 Tbps", label: "switching capacity" },
      { value: "VXLAN", label: "virtual networks" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S6730-H-V2\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports and performance",
          open: true,
          rows: [
            { label: "Downlink ports", value: "48 x 25GE SFP28" },
            { label: "Uplink ports", value: "6 x 100GE QSFP28" },
            { label: "Switching capacity", value: "3.6 / 4.8 Tbps" },
            { label: "Versions", value: "10GE, 25GE, PEN central" },
          ],
        },
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Virtualisation", value: "VXLAN" },
          ],
        },
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Forwarding (25GE model)", value: "980 Mpps" },
            { label: "Forwarding (48 x 10GE model)", value: "490 Mpps" },
          ],
        },
      ],
      [
        {
          title: "Models",
          open: true,
          rows: [
            { label: "S6730-H48Y6C-V2", value: "48 x 25GE SFP28, 6 x 100GE QSFP28" },
            { label: "S6730-H48X6C-V2", value: "48 x 1/10GE SFP+, 6 x 40/100GE QSFP28" },
          ],
        },
        {
          title: "More features",
          open: true,
          rows: [
            { label: "QoS", value: "Low-latency hardware queues for multicast" },
            { label: "Interoperability", value: "VBST, LNP, VCMP" },
            { label: "Deterministic IP", value: "Microsecond-level jitter (25GE models)" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S6730-H-V2\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S6730-H-V2 for?", answer: "Campus aggregation layers, and the core of small and mid-size sites. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S6730-H-V2 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S6730-H-V2, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S6730-H-V2 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S5732-H-V2", text: "10G multi-GE · 90 W PoE", image: `${IMG}/multi-gig-access-switch.webp`, href: swHref("cloudengine-s5732-h-v2") },
      { title: "CloudEngine S5755-H", text: "MACsec on every port · Wi-Fi 7 ready", image: `${IMG}/multi-gig-access-switch.webp`, href: swHref("cloudengine-s5755-h") },
      { title: "CloudEngine S6750-H", text: "8 x 100GE uplinks · Redundant fans", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6750-h") },
      { title: "CloudEngine S6780-H", text: "Up to 16 x 400GE · MACsec on all ports", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6780-h") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s6730-h-v2"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S6730-H-V2",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
