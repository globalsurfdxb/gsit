import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { WL_IMG as IMG, wlHref, wlCrumbs, wlHeroButtons, wlQuals, wlIcons, wlEnquiry, wlFootNote } from "./wlan-shared";

const NAME = "AirEngine 5773-21";

const DATASHEET = { text: "Download the AirEngine 5773-21 datasheet (PDF)", href: "/assets/datasheets/huawei/wlan-solutions/huawei-airengine-5773-21-datasheet.pdf" };

// Generated from huawei-wlan-solutions/airengine-5773-21/index.html
export const airengine577321: LogitechProductData = {
  slug: "airengine-5773-21",
  seo: { title: "Huawei AirEngine 5773-21 in Dubai | Wireless | GS IT", description: "AirEngine 5773-21 from GS IT, a Huawei partner in Dubai. Dual-band Wi-Fi 7 access point for SME offices, clinics, shops and supermarkets, with BLE 5.4." },
  name: "Huawei AirEngine 5773-21",
  image: `${IMG}/ap-square.webp`,
  quals: wlQuals,
  heroData: {
    crumbs: wlCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ap-square.webp`, alt: "Huawei AirEngine 5773-21" },
    ],
    badge: huaweiBadge,
    tag: "Huawei Wi-Fi 7 access point",
    heading: "AirEngine\n 5773-21",
    highlightLast: 1,
    description: "Dual-band Wi-Fi 7 access point for SME offices, clinics, shops and supermarkets, with BLE 5.4 built in.",
    pills: ["Wi-Fi 7", "3.57 Gbps"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Model", value: "AirEngine 5773-21" },
      { label: "Standard", value: "Wi-Fi 7 (802.11be)" },
      { label: "Max rate", value: "3.57 Gbps" },
      { label: "Spatial streams", value: "2 + 2" },
      { label: "Ports", value: "1 x 2.5GE, 1 x GE" },
      { label: "Power", value: "802.3at/af PoE, or 12 V DC" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "Wi-Fi 7", text: "MLO, MRU and 4096-QAM for faster, steadier links" },
      { label: "Smart antennas", text: "dual-band co-planar antennas suppress interference" },
      { label: "2.5GE uplink", text: "plus a GE port" },
      { label: "IoT ready", text: "built-in BLE 5.4 and NearLink SLE 1.0" },
    ],
    buttons: wlHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Wi-Fi that keeps up\n when every seat is taken",
    highlightLast: 5,
    subhead: "What the AirEngine 5773-21 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: wlIcons.wave, title: "Wi-Fi 7", description: "MLO, MRU and 4096-QAM for faster, steadier links." },
      { icon: wlIcons.bolt, title: "Smart antennas", description: "Dual-band co-planar antennas suppress interference." },
      { icon: wlIcons.link, title: "2.5GE uplink", description: "Plus a GE port." },
      { icon: wlIcons.segments, title: "IoT ready", description: "Built-in BLE 5.4 and NearLink SLE 1.0." },
      { icon: wlIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: wlIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the 5773-21\n fits best",
    highlightLast: 2,
    paragraphs: ["The 5773-21 is the entry point to Wi-Fi 7. It gives small and mid-size offices, clinics and shops the newer standard's efficiency on standard PoE, without the cost of tri-radio models.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "3.57 Gbps", label: "max rate" },
      { value: "4", label: "spatial streams", dark: true },
      { value: "2.5GE", label: "uplink" },
      { value: "BLE 5.4", label: "built in" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AirEngine 5773-21\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Radio",
          open: true,
          rows: [
            { label: "Standard", value: "802.11be (Wi-Fi 7)" },
            { label: "Spatial streams", value: "2 + 2 (2.4 GHz + 5 GHz)" },
            { label: "Max rate", value: "3.57 Gbps" },
            { label: "Wi-Fi 7 features", value: "MLO, MRU, 4096-QAM" },
          ],
        },
      ],
      [
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Ports", value: "1 x 2.5GE, 1 x GE electrical" },
            { label: "Power", value: "802.3at/af PoE; 12 V DC ±10%" },
            { label: "IoT", value: "BLE 5.4, NearLink SLE 1.0" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "AirEngine 5773-21\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the AirEngine 5773-21 for?", answer: "SME workplaces, healthcare, shops and supermarkets. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the AirEngine 5773-21 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing Wi-Fi?", answer: "Yes, from Huawei or another brand. We survey the site, plan coverage for the new access points and swap them over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the AirEngine 5773-21, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the 5773-21 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "AirEngine 5773-21HW", text: "Wi-Fi 7 · 4 x GE wired ports", image: `${IMG}/ap-wallplate.webp`, href: wlHref("airengine-5773-21hw") },
      { title: "AirEngine 5776-26", text: "6.45 Gbps · 1,200 users", image: `${IMG}/ap-round.webp`, href: wlHref("airengine-5776-26") },
    ],
  },
  enquiryTabs: wlEnquiry({
    page: wlHref("airengine-5773-21"),
    product: NAME,
    heading: "Get a quote\n for the AirEngine 5773-21",
    highlightLast: 4,
    models: [],
  }),
  footNote: wlFootNote,
};
