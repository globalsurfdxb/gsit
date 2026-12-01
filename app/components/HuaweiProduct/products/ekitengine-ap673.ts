import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine AP673";

const DATASHEET = { text: "Download the eKitEngine AP673 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-ekitengine-ap673-datasheet.pdf" };

// Generated from huawei-ekit/ekitengine-ap673/index.html
export const ekitengineAp673: LogitechProductData = {
  slug: "ekitengine-ap673",
  seo: { title: "Huawei eKitEngine AP673 in Dubai | SME networking | GS IT", description: "eKitEngine AP673 from GS IT, a Huawei partner in Dubai. Tri-radio Wi-Fi 7 access point with 13.66 Gbps and a 5GE uplink, for crowded floors and lobbies." },
  name: "Huawei eKitEngine AP673",
  image: `${IMG}/ekitengine-ap673.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-ap673.webp`, alt: "Huawei eKitEngine AP673" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit tri-radio Wi-Fi 7 access point",
    heading: "eKitEngine\n AP673",
    highlightLast: 1,
    description: "Tri-radio Wi-Fi 7 access point with 13.66 Gbps device rate and a 5GE uplink, for crowded floors, lobbies and lecture rooms.",
    pills: ["Tri-radio Wi-Fi 7", "5GE uplink"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Model", value: "eKitEngine AP673" },
      { label: "Standard", value: "Wi-Fi 7, tri-radio" },
      { label: "Device rate", value: "13.66 Gbps" },
      { label: "Ports", value: "1 x 5GE, 1 x GE, 1 x USB" },
      { label: "Users", value: "300 recommended, 1,024 max" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "Three radios", text: "2.4, 5 and 6 GHz for more clean spectrum" },
      { label: "320 MHz channels", text: "on the 6 GHz radio" },
      { label: "5GE uplink", text: "room for the full Wi-Fi 7 speed" },
      { label: "Smart antenna", text: "40 m optimal coverage" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine AP673 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "Three radios", description: "2.4, 5 and 6 GHz for more clean spectrum." },
      { icon: ekIcons.bolt, title: "320 MHz channels", description: "On the 6 GHz radio." },
      { icon: ekIcons.link, title: "5GE uplink", description: "Room for the full Wi-Fi 7 speed." },
      { icon: ekIcons.segments, title: "Smart antenna", description: "40 m optimal coverage." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AP673\n fits best",
    highlightLast: 2,
    paragraphs: ["The AP673 is eKit's high-density access point. Its 6 GHz radio adds clean spectrum for the newest devices, which keeps busy lobbies, open-plan floors and lecture rooms responsive.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "13.66 Gbps", label: "device rate" },
      { value: "300", label: "recommended users", dark: true },
      { value: "5GE", label: "uplink" },
      { value: "40 m", label: "optimal coverage" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine AP673\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Radio",
          open: true,
          rows: [
            { label: "Standards", value: "2.4 GHz b/g/n/ax/be; 5 GHz a/n/ac/ax/be; 6 GHz a/ax/be" },
            { label: "Channel width", value: "40 MHz (2.4), 80 MHz (5), 320 MHz (6 GHz)" },
            { label: "Device rate", value: "13.66 Gbps" },
            { label: "Transmit power", value: "26 dBm" },
          ],
        },
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Ports", value: "1 x 100M to 5GE, 1 x GE, 1 x USB" },
            { label: "Mounting", value: "Wall, ceiling or junction box" },
            { label: "Antenna", value: "Smart antenna" },
          ],
        },
      ],
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Recommended users", value: "300" },
            { label: "Maximum users", value: "1,024" },
            { label: "Optimal coverage", value: "40 m" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine AP673\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine AP673 for?", answer: "Busy open-plan floors, hotel lobbies, lecture rooms and event spaces. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine AP673 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine AP673, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Does 6 GHz work in the UAE?", answer: "Use of the 6 GHz band depends on local regulations and your devices. We confirm the current position and configure the radios to suit during the survey." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AP673 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine AP371", text: "Entry Wi-Fi 7 · Smart antenna", image: `${IMG}/ekitengine-ap371.webp`, href: ekHref("ekitengine-ap371") },
      { title: "eKitEngine AP572", text: "Wi-Fi 7 · 2.5GE uplink", image: `${IMG}/ekitengine-ap572.webp`, href: ekHref("ekitengine-ap572") },
      { title: "eKitEngine AP771", text: "Outdoor Wi-Fi 7 · 130 m coverage", image: `${IMG}/ekitengine-ap771.webp`, href: ekHref("ekitengine-ap771") },
      { title: "eKitEngine AP772 and AP772E", text: "Outdoor Wi-Fi 7 · Up to 250 m", image: `${IMG}/ekitengine-ap772.webp`, href: ekHref("ekitengine-ap772") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-ap673"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine AP673",
    highlightLast: 4,
    models: [],
  }),
  footNote: ekFootNote,
};
