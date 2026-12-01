import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekModelLink, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine S310 series";

const DATASHEET = { text: "Download the eKitEngine S310 series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-ekitengine-s310-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: ekModelLink(name),
});

// Generated from huawei-ekit/ekitengine-s310/index.html
export const ekitengineS310: LogitechProductData = {
  slug: "ekitengine-s310",
  seo: { title: "Huawei eKitEngine S310 series in Dubai | GS IT", description: "eKitEngine S310 series from GS IT, a Huawei partner in Dubai. Managed access switches with 10GE uplinks and stacking, including a 24 x 2.5GE PoE+ model." },
  name: "Huawei eKitEngine S310 series",
  image: `${IMG}/ekitengine-s310.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-s310.webp`, alt: "Huawei eKitEngine S310 series" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit 2.5GE access switch",
    heading: "eKitEngine\n S310 series",
    highlightLast: 2,
    description: "Managed access switches with 10GE uplinks and stacking, including the S310-24PN4X with 24 x 2.5GE PoE+ ports for Wi-Fi 7.",
    pills: ["2.5GE PoE+", "10GE uplinks"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Series", value: "eKitEngine S310" },
      { label: "Role", value: "Access" },
      { label: "Top model", value: "S310-24PN4X: 24 x 2.5GE PoE+, 4 x 10GE SFP+" },
      { label: "PoE budget", value: "400 W (S310-24PN4X)" },
      { label: "Stacking", value: "Up to 4 switches" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "2.5GE to every access point", text: "full speed for Wi-Fi 7 over existing cabling" },
      { label: "10GE uplinks", text: "4 x SFP+ on every model" },
      { label: "iStack", text: "up to 4 switches managed as one" },
      { label: "Smart upgrade", text: "firmware upgrades through Huawei HOUP" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "eKitEngine S310 series\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("S310-24PN4X", "2.5GE PoE+ switch for Wi-Fi 7.", ["24 x 2.5GE PoE+, 4 x 10GE SFP+", "400 W PoE, 200 Gbps switching"]),
          model("S310-24P4X", "Gigabit PoE+ switch.", ["24 x GE PoE+, 4 x 10GE SFP+", "128 Gbps switching"]),
          model("S310-24ST4X", "Fibre access switch.", ["24 x GE SFP (8 combo), 4 x 10GE SFP+", "128 Gbps switching"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine S310 series brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "2.5GE to every access point", description: "Full speed for Wi-Fi 7 over existing cabling." },
      { icon: ekIcons.bolt, title: "10GE uplinks", description: "4 x SFP+ on every model." },
      { icon: ekIcons.link, title: "IStack", description: "Up to 4 switches managed as one." },
      { icon: ekIcons.segments, title: "Smart upgrade", description: "Firmware upgrades through Huawei HOUP." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S310 series\n fits best",
    highlightLast: 2,
    paragraphs: ["The S310 series is the access layer for an eKit Wi-Fi 7 network. The S310-24PN4X gives every access point a 2.5GE PoE+ port, while GE and fibre models cover desks and longer runs.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "200 Gbps", label: "switching (S310-24PN4X)" },
      { value: "144 Mpps", label: "forwarding", dark: true },
      { value: "400 W", label: "PoE budget" },
      { value: "4", label: "switches per stack" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine S310 series\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "S310-24PN4X",
          open: true,
          rows: [
            { label: "Ports", value: "24 x 2.5GE PoE+, 4 x 10GE SFP+" },
            { label: "PoE budget", value: "400 W" },
            { label: "Switching capacity", value: "200 Gbps" },
            { label: "Forwarding", value: "144 Mpps" },
          ],
        },
        {
          title: "Other models",
          open: true,
          rows: [
            { label: "S310-24T4X", value: "24 x GE, 4 x 10GE SFP+; 128 Gbps" },
            { label: "S310-24P4X", value: "24 x GE PoE+, 4 x 10GE SFP+; 128 Gbps" },
            { label: "S310-24ST4X", value: "24 x GE SFP, 4 x 10GE SFP+; 128 Gbps" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Stacking", value: "iStack, up to 4 switches" },
            { label: "Uplink backup", value: "Smart Link" },
            { label: "Upgrades", value: "HOUP smart upgrade" },
            { label: "Management", value: "HUAWEI eKit app, web, CLI" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine S310 series\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine S310 series for?", answer: "Offices, schools and hotels building a Wi-Fi 7 network on eKit. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine S310 series a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine S310 series, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S310 series in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine AP772 and AP772E", text: "Outdoor Wi-Fi 7 · Up to 250 m", image: `${IMG}/ekitengine-ap772.webp`, href: ekHref("ekitengine-ap772") },
      { title: "eKitEngine S310S series", text: "PoE+ · Fanless models", image: `${IMG}/ekitengine-s310s.webp`, href: ekHref("ekitengine-s310s") },
      { title: "eKitEngine S620 series", text: "10GE core · 25GE and 100GE", image: `${IMG}/ekitengine-s620.webp`, href: ekHref("ekitengine-s620") },
      { title: "eKitEngine AR180 series", text: "Wi-Fi 7 router · Fanless", image: `${IMG}/ekitengine-ar180.webp`, href: ekHref("ekitengine-ar180") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-s310"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine S310 series",
    highlightLast: 5,
    models: ["S310-24PN4X", "S310-24P4X", "S310-24ST4X"],
  }),
  footNote: ekFootNote,
};
