import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine 8800";

const DATASHEET = { text: "Download the CloudEngine 8800 datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-8800-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-8800/index.html
export const cloudengine8800: LogitechProductData = {
  slug: "cloudengine-8800",
  seo: { title: "Huawei CloudEngine 8800 in Dubai | Switches | GS IT", description: "CloudEngine 8800 from GS IT, a Huawei partner in Dubai. Data centre switches for spine and aggregation, with ports from 10GE to 400GE." },
  name: "Huawei CloudEngine 8800",
  image: `${IMG}/data-centre-switches.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/data-centre-switches.webp`, alt: "Huawei CloudEngine 8800" },
    ],
    badge: huaweiBadge,
    tag: "Huawei data centre switch",
    heading: "CloudEngine\n 8800",
    highlightLast: 1,
    description: "Data centre switches for spine and aggregation, with ports from 10GE to 400GE.",
    pills: ["Up to 400GE", "VXLAN and BGP EVPN"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine 8800" },
      { label: "Role", value: "Data centre spine and aggregation" },
      { label: "Example model", value: "CE8855H: 32 x 100GE, 8 x 400GE" },
      { label: "Virtualisation", value: "VXLAN, BGP EVPN" },
      { label: "Reliability", value: "M-LAG" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "400GE ready", text: "CE8855H combines 32 x 100GE and 8 x 400GE" },
      { label: "100GE density", text: "CE8850-64CQ offers 64 x 100GE" },
      { label: "Fabric features", text: "VXLAN with BGP EVPN" },
      { label: "One family", text: "works with CloudEngine 16800, 6800 and 5800" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine 8800 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "400GE ready", description: "CE8855H combines 32 x 100GE and 8 x 400GE." },
      { icon: swIcons.bolt, title: "100GE density", description: "CE8850-64CQ offers 64 x 100GE." },
      { icon: swIcons.lock, title: "Fabric features", description: "VXLAN with BGP EVPN." },
      { icon: swIcons.chart, title: "One family", description: "Works with CloudEngine 16800, 6800 and 5800." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the 8800\n fits best",
    highlightLast: 2,
    paragraphs: ["The CloudEngine 8800 sits at the spine or aggregation layer of a data centre, connecting leaf switches to the core at 100GE and 400GE. It runs the same fabric features as the rest of the CloudEngine data centre family.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "400GE", label: "ports" },
      { value: "64 x 100GE", label: "on CE8850-64CQ", dark: true },
      { value: "VXLAN", label: "with BGP EVPN" },
      { value: "M-LAG", label: "dual-homing" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine 8800\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Example models",
          open: true,
          rows: [
            { label: "CE8855H", value: "32 x 100GE, 8 x 400GE" },
            { label: "CE8850-64CQ", value: "64 x 100GE" },
          ],
        },
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Virtualisation", value: "VXLAN, BGP EVPN" },
            { label: "Reliability", value: "M-LAG" },
            { label: "Family", value: "CloudEngine 16800, 6800, 5800" },
          ],
        },
      ],
      [
        {
          title: "Models",
          open: true,
          rows: [
            { label: "CE8855H-32CQ8DQ", value: "32 x 100GE + 8 x 400GE, 16 Tbps" },
            { label: "CE8875-24BQ8DQ", value: "24 x 200GE + 8 x 400GE, 16 Tbps" },
            { label: "CE8865-4C", value: "4 flexible card slots, 16 Tbps" },
            { label: "CE8850-64CQ-EI", value: "64 x 100GE, 12.8 Tbps" },
          ],
        },
        {
          title: "Data centre features",
          open: true,
          rows: [
            { label: "Overlay", value: "VXLAN routing and bridging, BGP EVPN" },
            { label: "Lossless Ethernet", value: "PFC, ETS, DCBX" },
            { label: "O&M", value: "Telemetry, NetStream, ERSPAN" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine 8800\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine 8800 for?", answer: "Server rooms and data centres building a leaf-spine fabric. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine 8800 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine 8800, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the 8800 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S16700", text: "14.4 Tbps per slot · M-LAG", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s16700") },
      { title: "CloudEngine S5735I-H-V2", text: "DIN rail mount · -40°C to +75°C", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735i-h-v2") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-8800"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine 8800",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
