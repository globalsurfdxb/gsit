import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine AP371";

const DATASHEET = { text: "Download the eKitEngine AP371 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-ekitengine-ap371-datasheet.pdf" };

// Generated from huawei-ekit/ekitengine-ap371/index.html
export const ekitengineAp371: LogitechProductData = {
  slug: "ekitengine-ap371",
  seo: { title: "Huawei eKitEngine AP371 in Dubai | SME networking | GS IT", description: "eKitEngine AP371 from GS IT, a Huawei partner in Dubai. Entry Wi-Fi 7 access point with smart antennas, for small offices, shops and hotel rooms." },
  name: "Huawei eKitEngine AP371",
  image: `${IMG}/ekitengine-ap371.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-ap371.webp`, alt: "Huawei eKitEngine AP371" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit Wi-Fi 7 access point",
    heading: "eKitEngine\n AP371",
    highlightLast: 1,
    description: "Entry Wi-Fi 7 access point with smart antennas, for small offices, shops and hotel rooms.",
    pills: ["Entry Wi-Fi 7", "Smart antenna"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Model", value: "eKitEngine AP371" },
      { label: "Standard", value: "Wi-Fi 7" },
      { label: "Device rate", value: "3.57 Gbps" },
      { label: "Radios", value: "Dual-radio" },
      { label: "Users", value: "150 recommended, 256 max" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "Wi-Fi 7", text: "faster, more stable connections for current laptops and phones" },
      { label: "Smart antenna", text: "focuses signal on connected devices" },
      { label: "Small spaces", text: "18 m optimal coverage for rooms and small offices" },
      { label: "App setup", text: "added and managed from the HUAWEI eKit app" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine AP371 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "Wi-Fi 7", description: "Faster, more stable connections for current laptops and phones." },
      { icon: ekIcons.bolt, title: "Smart antenna", description: "Focuses signal on connected devices." },
      { icon: ekIcons.link, title: "Small spaces", description: "18 m optimal coverage for rooms and small offices." },
      { icon: ekIcons.segments, title: "App setup", description: "Added and managed from the HUAWEI eKit app." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AP371\n fits best",
    highlightLast: 2,
    paragraphs: ["The AP371 brings Wi-Fi 7 to small spaces on an SME budget: a small office, a shop floor or a hotel room. It is the simplest way to start an eKit Wi-Fi network.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "3.57 Gbps", label: "device rate" },
      { value: "150", label: "recommended users", dark: true },
      { value: "18 m", label: "optimal coverage" },
      { value: "23 dBm", label: "transmit power" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine AP371\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Radio",
          open: true,
          rows: [
            { label: "Standard", value: "Wi-Fi 7" },
            { label: "Radios", value: "Dual-radio" },
            { label: "Device rate", value: "3.57 Gbps" },
            { label: "Transmit power", value: "23 dBm" },
          ],
        },
      ],
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Recommended users", value: "150" },
            { label: "Maximum users", value: "256" },
            { label: "Optimal coverage", value: "18 m" },
            { label: "Antenna", value: "Smart antenna" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine AP371\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine AP371 for?", answer: "Small offices, shops, clinics and hotel rooms that need dependable Wi-Fi 7. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine AP371 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine AP371, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AP371 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine AP572", text: "Wi-Fi 7 · 2.5GE uplink", image: `${IMG}/ekitengine-ap572.webp`, href: ekHref("ekitengine-ap572") },
      { title: "eKitEngine AP673", text: "Tri-radio Wi-Fi 7 · 5GE uplink", image: `${IMG}/ekitengine-ap673.webp`, href: ekHref("ekitengine-ap673") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-ap371"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine AP371",
    highlightLast: 4,
    models: [],
  }),
  footNote: ekFootNote,
};
