import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine AP771";

const DATASHEET = { text: "Download the eKitEngine AP771 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-ekitengine-ap771-datasheet.pdf" };

// Generated from huawei-ekit/ekitengine-ap771/index.html
export const ekitengineAp771: LogitechProductData = {
  slug: "ekitengine-ap771",
  seo: { title: "Huawei eKitEngine AP771 in Dubai | SME networking | GS IT", description: "eKitEngine AP771 from GS IT, a Huawei partner in Dubai. Outdoor Wi-Fi 7 access point with 130 m optimal coverage, for courtyards, pool areas and car parks." },
  name: "Huawei eKitEngine AP771",
  image: `${IMG}/ekitengine-ap771.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-ap771.webp`, alt: "Huawei eKitEngine AP771" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit outdoor Wi-Fi 7 access point",
    heading: "eKitEngine\n AP771",
    highlightLast: 1,
    description: "Outdoor Wi-Fi 7 access point with 130 m optimal coverage and a -30°C to +60°C operating range, for courtyards, pool areas and car parks.",
    pills: ["Outdoor Wi-Fi 7", "130 m coverage"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Model", value: "eKitEngine AP771" },
      { label: "Standard", value: "Wi-Fi 7, outdoor" },
      { label: "Device rate", value: "3.57 Gbps" },
      { label: "Port", value: "1 x 2.5GE, PoE in" },
      { label: "Users", value: "130 recommended, 256 max" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "Built for outside", text: "-30°C to +60°C operating range" },
      { label: "Long reach", text: "130 m optimal coverage, omnidirectional antenna" },
      { label: "One cable", text: "2.5GE data and PoE power" },
      { label: "Wall or pole", text: "flexible mounting" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine AP771 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "Built for outside", description: "-30°C to +60°C operating range." },
      { icon: ekIcons.bolt, title: "Long reach", description: "130 m optimal coverage, omnidirectional antenna." },
      { icon: ekIcons.link, title: "One cable", description: "2.5GE data and PoE power." },
      { icon: ekIcons.segments, title: "Wall or pole", description: "Flexible mounting." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AP771\n fits best",
    highlightLast: 2,
    paragraphs: ["The AP771 extends Wi-Fi to the places guests and staff use outdoors in the UAE: pool decks, courtyards, terraces and car parks. A single PoE cable carries both data and power.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "130 m", label: "optimal coverage" },
      { value: "3.57 Gbps", label: "device rate", dark: true },
      { value: "28 dBm", label: "transmit power" },
      { value: "-30 to 60°C", label: "operating range" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine AP771\n key specifications",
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
            { label: "Transmit power", value: "28 dBm" },
            { label: "Antenna", value: "Omnidirectional" },
          ],
        },
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Port", value: "1 x 2.5GE (100M/1G/2.5G)" },
            { label: "Power", value: "PoE 802.3at/af" },
            { label: "Dimensions", value: "270 x 196 x 51 mm; 1.14 kg" },
            { label: "Mounting", value: "Wall or pole" },
            { label: "Operating temperature", value: "-30°C to +60°C" },
          ],
        },
      ],
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Recommended users", value: "130" },
            { label: "Maximum users", value: "256" },
            { label: "Optimal coverage", value: "130 m" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine AP771\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine AP771 for?", answer: "Hotels, schools, residential compounds and offices that need Wi-Fi outdoors. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine AP771 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine AP771, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AP771 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine AP572", text: "Wi-Fi 7 · 2.5GE uplink", image: `${IMG}/ekitengine-ap572.webp`, href: ekHref("ekitengine-ap572") },
      { title: "eKitEngine AP673", text: "Tri-radio Wi-Fi 7 · 5GE uplink", image: `${IMG}/ekitengine-ap673.webp`, href: ekHref("ekitengine-ap673") },
      { title: "eKitEngine AP772 and AP772E", text: "Outdoor Wi-Fi 7 · Up to 250 m", image: `${IMG}/ekitengine-ap772.webp`, href: ekHref("ekitengine-ap772") },
      { title: "eKitEngine S310S series", text: "PoE+ · Fanless models", image: `${IMG}/ekitengine-s310s.webp`, href: ekHref("ekitengine-s310s") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-ap771"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine AP771",
    highlightLast: 4,
    models: [],
  }),
  footNote: ekFootNote,
};
