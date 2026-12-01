import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine AP572";

const DATASHEET = { text: "eKitEngine AP572 on Huawei's site", href: "https://ekit.huawei.com/ekit/front/ssr/en/product/1626951688153334151" };

// Generated from huawei-ekit/ekitengine-ap572/index.html
export const ekitengineAp572: LogitechProductData = {
  slug: "ekitengine-ap572",
  seo: { title: "Huawei eKitEngine AP572 in Dubai | SME networking | GS IT", description: "eKitEngine AP572 from GS IT, a Huawei partner in Dubai. Wi-Fi 7 access point with a 2.5GE uplink and 6.45 Gbps device rate, for busy offices and classrooms." },
  name: "Huawei eKitEngine AP572",
  image: `${IMG}/ekitengine-ap572.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-ap572.webp`, alt: "Huawei eKitEngine AP572" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit Wi-Fi 7 access point",
    heading: "eKitEngine\n AP572",
    highlightLast: 1,
    description: "Wi-Fi 7 access point with a 2.5GE uplink and 6.45 Gbps device rate, for busy offices, classrooms and meeting areas.",
    pills: ["Wi-Fi 7", "2.5GE uplink"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Model", value: "eKitEngine AP572" },
      { label: "Standard", value: "Wi-Fi 7" },
      { label: "Device rate", value: "6.45 Gbps" },
      { label: "Ports", value: "1 x 2.5GE, 1 x GE" },
      { label: "Users", value: "160 recommended, 1,024 max" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "6.45 Gbps", text: "4x4 on 5 GHz for busy rooms" },
      { label: "2.5GE uplink", text: "more than a Gigabit back to the switch" },
      { label: "Smart antenna", text: "30 m optimal coverage" },
      { label: "Flexible power", text: "PoE 802.3at/af or 12 V DC" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine AP572 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "6.45 Gbps", description: "4x4 on 5 GHz for busy rooms." },
      { icon: ekIcons.bolt, title: "2.5GE uplink", description: "More than a Gigabit back to the switch." },
      { icon: ekIcons.link, title: "Smart antenna", description: "30 m optimal coverage." },
      { icon: ekIcons.segments, title: "Flexible power", description: "PoE 802.3at/af or 12 V DC." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AP572\n fits best",
    highlightLast: 2,
    paragraphs: ["The AP572 is the everyday eKit access point for offices and classrooms where many people connect at once. Pair it with a 2.5GE switch such as the S310-24PN4X to get the full speed.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "6.45 Gbps", label: "device rate" },
      { value: "2.5GE", label: "uplink", dark: true },
      { value: "1,024", label: "max users" },
      { value: "30 m", label: "optimal coverage" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine AP572\n key specifications",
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
            { label: "2.4 GHz", value: "2x2 MIMO, up to 40 MHz" },
            { label: "5 GHz", value: "4x4 MIMO, up to 160 MHz" },
            { label: "Device rate", value: "6.45 Gbps" },
            { label: "Transmit power", value: "23 dBm (2.4 GHz), 26 dBm (5 GHz)" },
          ],
        },
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Ports", value: "1 x 2.5GE, 1 x GE" },
            { label: "Power", value: "PoE 802.3at/af or DC 12 V; 14.8 W max" },
            { label: "Dimensions", value: "220 mm diameter x 45 mm; 0.73 kg" },
            { label: "Mounting", value: "Wall, ceiling or junction box" },
            { label: "Operating temperature", value: "-10°C to +50°C" },
          ],
        },
      ],
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Recommended users", value: "160" },
            { label: "Maximum users", value: "1,024" },
            { label: "Optimal coverage", value: "30 m" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine AP572\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine AP572 for?", answer: "Offices, classrooms and meeting areas with many connected devices. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine AP572 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine AP572, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AP572 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine AP371", text: "Entry Wi-Fi 7 · Smart antenna", image: `${IMG}/ekitengine-ap371.webp`, href: ekHref("ekitengine-ap371") },
      { title: "eKitEngine AP673", text: "Tri-radio Wi-Fi 7 · 5GE uplink", image: `${IMG}/ekitengine-ap673.webp`, href: ekHref("ekitengine-ap673") },
      { title: "eKitEngine AP771", text: "Outdoor Wi-Fi 7 · 130 m coverage", image: `${IMG}/ekitengine-ap771.webp`, href: ekHref("ekitengine-ap771") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-ap572"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine AP572",
    highlightLast: 4,
    models: [],
  }),
  footNote: ekFootNote,
};
