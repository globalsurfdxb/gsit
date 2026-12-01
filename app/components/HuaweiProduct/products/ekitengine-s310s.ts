import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekModelLink, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine S310S series";

const DATASHEET = { text: "Download the eKitEngine S310S series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-ekitengine-s310s-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: ekModelLink(name),
});

// Generated from huawei-ekit/ekitengine-s310s/index.html
export const ekitengineS310s: LogitechProductData = {
  slug: "ekitengine-s310s",
  seo: { title: "Huawei eKitEngine S310S series in Dubai | GS IT", description: "eKitEngine S310S series from GS IT, a Huawei partner in Dubai. Managed PoE+ access switches with 2.5GE uplinks, including fanless 10-port models." },
  name: "Huawei eKitEngine S310S series",
  image: `${IMG}/ekitengine-s310s.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-s310s.webp`, alt: "Huawei eKitEngine S310S series" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit access switch",
    heading: "eKitEngine\n S310S series",
    highlightLast: 2,
    description: "Managed access switches with PoE+ and 2.5GE uplinks, including fanless 10-port models for quiet offices and shops.",
    pills: ["PoE+", "Fanless models"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Series", value: "eKitEngine S310S" },
      { label: "Role", value: "Access" },
      { label: "Top model", value: "S310S-24P4J: 24 x GE PoE+, 4 x 2.5GE SFP" },
      { label: "PoE budget", value: "Up to 400 W" },
      { label: "Management", value: "eKit app, web, CLI" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "PoE+ on every port", text: "powers access points, phones and cameras" },
      { label: "2.5GE and 10GE uplinks", text: "for Wi-Fi 7 era networks" },
      { label: "Fanless options", text: "10-port models for quiet spaces" },
      { label: "App managed", text: "configure and inspect from the HUAWEI eKit app" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "eKitEngine S310S series\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        columns: 2,
        models: [
          model("S310S-24P4J", "24-port PoE+ access switch.", ["24 x GE PoE+, 4 x 2.5GE SFP", "400 W PoE, 68 Gbps switching"]),
          model("S310S-10PN4JX", "Fanless 10-port switch with 2.5GE PoE+.", ["8 x GE (6 PoE+), 2 x 2.5GE PoE+", "2 x 10GE SFP+, 2 x 2.5GE SFP"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine S310S series brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "PoE+ on every port", description: "Powers access points, phones and cameras." },
      { icon: ekIcons.bolt, title: "2.5GE and 10GE uplinks", description: "For Wi-Fi 7 era networks." },
      { icon: ekIcons.link, title: "Fanless options", description: "10-port models for quiet spaces." },
      { icon: ekIcons.segments, title: "App managed", description: "Configure and inspect from the HUAWEI eKit app." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S310S series\n fits best",
    highlightLast: 2,
    paragraphs: ["The S310S series powers and connects the devices in a small office or shop: access points, IP phones and cameras. The fanless 10-port models sit quietly in a meeting room or retail space.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "400 W", label: "PoE budget (24-port)" },
      { value: "68 Gbps", label: "switching (S310S-24P4J)", dark: true },
      { value: "51 Mpps", label: "forwarding (S310S-24P4J)" },
      { value: "Fanless", label: "10-port models" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine S310S series\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "S310S-24P4J",
          open: true,
          rows: [
            { label: "Ports", value: "24 x GE PoE+, 4 x 2.5GE SFP" },
            { label: "PoE budget", value: "400 W" },
            { label: "Switching capacity", value: "68 Gbps" },
            { label: "Forwarding", value: "51 Mpps" },
          ],
        },
        {
          title: "S310S-10PN4JX",
          open: true,
          rows: [
            { label: "Ports", value: "8 x GE (PoE+ on 6), 2 x 2.5GE PoE+, 2 x 10GE SFP+, 2 x 2.5GE SFP" },
            { label: "Cooling", value: "Fanless, built-in AC power" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Redundancy", value: "STP, RSTP and uplink backup" },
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
    heading: "eKitEngine S310S series\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine S310S series for?", answer: "Small offices, shops and branches that need PoE+ for access points, phones and cameras. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine S310S series a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine S310S series, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S310S series in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine AP771", text: "Outdoor Wi-Fi 7 · 130 m coverage", image: `${IMG}/ekitengine-ap771.webp`, href: ekHref("ekitengine-ap771") },
      { title: "eKitEngine AP772 and AP772E", text: "Outdoor Wi-Fi 7 · Up to 250 m", image: `${IMG}/ekitengine-ap772.webp`, href: ekHref("ekitengine-ap772") },
      { title: "eKitEngine S310 series", text: "2.5GE PoE+ · 10GE uplinks", image: `${IMG}/ekitengine-s310.webp`, href: ekHref("ekitengine-s310") },
      { title: "eKitEngine S620 series", text: "10GE core · 25GE and 100GE", image: `${IMG}/ekitengine-s620.webp`, href: ekHref("ekitengine-s620") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-s310s"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine S310S series",
    highlightLast: 5,
    models: ["S310S-24P4J", "S310S-10PN4JX"],
  }),
  footNote: ekFootNote,
};
