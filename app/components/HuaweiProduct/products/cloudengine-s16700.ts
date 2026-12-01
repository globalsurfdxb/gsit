import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swModelLink, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S16700";

const DATASHEET = { text: "Download the CloudEngine S16700 datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s16700-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: swModelLink(name),
});

// Generated from huawei-network-switches/cloudengine-s16700/index.html
export const cloudengineS16700: LogitechProductData = {
  slug: "cloudengine-s16700",
  seo: { title: "Huawei CloudEngine S16700 in Dubai | Switches | GS IT", description: "CloudEngine S16700 from GS IT, a Huawei partner in Dubai. Flagship core switches for high-quality 10 Gbps campus networks, sized for up to 100,000 devices." },
  name: "Huawei CloudEngine S16700",
  image: `${IMG}/campus-core-switches.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/campus-core-switches.webp`, alt: "Huawei CloudEngine S16700" },
    ],
    badge: huaweiBadge,
    tag: "Huawei flagship campus core",
    heading: "CloudEngine\n S16700",
    highlightLast: 1,
    description: "Flagship core switches for high-quality 10 Gbps campus networks, sized for up to 100,000 devices.",
    pills: ["14.4 Tbps per slot", "M-LAG"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S16700" },
      { label: "Models", value: "S16700-4, S16700-8" },
      { label: "Role", value: "Flagship campus core" },
      { label: "Per slot", value: "14.4 Tbps" },
      { label: "Scale", value: "Up to 100,000 terminals" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Bandwidth per slot", text: "14.4 Tbps" },
      { label: "Campus scale", text: "up to 100,000 terminals" },
      { label: "Hitless upgrades", text: "M-LAG keeps traffic flowing during upgrades" },
      { label: "Two chassis", text: "S16700-4 and S16700-8" },
    ],
    buttons: swHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "CloudEngine S16700\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        columns: 2,
        models: [
          model("S16700-4", "4-slot chassis", ["Flagship core in a smaller chassis"]),
          model("S16700-8", "8-slot chassis", ["Maximum capacity for the largest campuses"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S16700 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "Bandwidth per slot", description: "14.4 Tbps." },
      { icon: swIcons.bolt, title: "Campus scale", description: "Up to 100,000 terminals." },
      { icon: swIcons.lock, title: "Hitless upgrades", description: "M-LAG keeps traffic flowing during upgrades." },
      { icon: swIcons.chart, title: "Two chassis", description: "S16700-4 and S16700-8." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S16700\n fits best",
    highlightLast: 2,
    paragraphs: ["The S16700 is Huawei's flagship campus core, built for 10 Gbps campuses with tens of thousands of users. M-LAG lets you upgrade one core switch while the other carries traffic.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "14.4 Tbps", label: "per slot" },
      { value: "100,000", label: "terminals", dark: true },
      { value: "M-LAG", label: "dual-homing" },
      { value: "2", label: "chassis sizes" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S16700\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Platform",
          open: true,
          rows: [
            { label: "Models", value: "S16700-4, S16700-8" },
            { label: "Bandwidth per slot", value: "14.4 Tbps" },
            { label: "Scale", value: "Up to 100,000 terminals" },
            { label: "Reliability", value: "M-LAG" },
          ],
        },
        {
          title: "Platform (S16700-4 / S16700-8)",
          open: true,
          rows: [
            { label: "Switching capacity", value: "38.4 / 76.8 Tbps" },
            { label: "Forwarding performance", value: "14,400 / 28,800 Mpps" },
            { label: "Service card slots", value: "4 / 8" },
            { label: "MPU slots", value: "2 / 2" },
            { label: "SFU slots", value: "9 / 9" },
            { label: "Fan slots", value: "3 / 3" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "VXLAN", value: "L2 and L3 gateways, centralised and distributed, BGP-EVPN" },
            { label: "Reliability", value: "M-LAG, LACP, VRRP, BFD, Smart Link" },
            { label: "Interoperability", value: "VBST, LNP, VCMP" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S16700\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S16700 for?", answer: "Large campuses, universities and hospitals building a 10 Gbps network. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S16700 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S16700, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S16700 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S12700E", text: "Built-in Wi-Fi control · Modular chassis", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s12700e") },
      { title: "CloudEngine S12700H", text: "4 or 8 slots · GE to 100GE", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s12700h") },
      { title: "CloudEngine S5735I-H-V2", text: "DIN rail mount · -40°C to +75°C", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735i-h-v2") },
      { title: "CloudEngine 8800", text: "Up to 400GE · VXLAN and BGP EVPN", image: `${IMG}/data-centre-switches.webp`, href: swHref("cloudengine-8800") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s16700"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S16700",
    highlightLast: 4,
    models: ["S16700-4", "S16700-8"],
  }),
  footNote: swFootNote,
};
