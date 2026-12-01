import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { WL_IMG as IMG, wlHref, wlCrumbs, wlHeroButtons, wlQuals, wlIcons, wlEnquiry, wlFootNote } from "./wlan-shared";

const NAME = "AirEngine 6776-57T";

const DATASHEET = { text: "Download the AirEngine 6776-57T datasheet (PDF)", href: "/assets/datasheets/huawei/wlan-solutions/huawei-airengine-6776-57t-datasheet.pdf" };

// Generated from huawei-wlan-solutions/airengine-6776-57t/index.html
export const airengine677657t: LogitechProductData = {
  slug: "airengine-6776-57t",
  seo: { title: "Huawei AirEngine 6776-57T in Dubai | Wireless | GS IT", description: "AirEngine 6776-57T from GS IT, a Huawei partner in Dubai. Tri-band Wi-Fi 7 with eight spatial streams and up to 13.66 Gbps, for densely populated spaces." },
  name: "Huawei AirEngine 6776-57T",
  image: `${IMG}/ap-round.webp`,
  quals: wlQuals,
  heroData: {
    crumbs: wlCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ap-round.webp`, alt: "Huawei AirEngine 6776-57T" },
    ],
    badge: huaweiBadge,
    tag: "Huawei tri-band Wi-Fi 7 access point",
    heading: "AirEngine\n 6776-57T",
    highlightLast: 1,
    description: "Tri-band Wi-Fi 7 with eight spatial streams and up to 13.66 Gbps, for densely populated spaces.",
    pills: ["Tri-band with 6 GHz", "1,800 users"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Model", value: "AirEngine 6776-57T" },
      { label: "Standard", value: "Wi-Fi 7" },
      { label: "Max rate", value: "13.66 Gbps" },
      { label: "MIMO", value: "2.4 GHz 2x2, 5 GHz 2x2, 6 GHz 4x4" },
      { label: "Ports", value: "1 x 5GE, 1 x GE" },
      { label: "Users", value: "Up to 1,800" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "Three bands", text: "2.4, 5 and 6 GHz with 8 spatial streams" },
      { label: "13.66 Gbps", text: "maximum rate" },
      { label: "1,800 users", text: "600 per radio" },
      { label: "5GE uplink", text: "plus a GE port" },
    ],
    buttons: wlHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Wi-Fi that keeps up\n when every seat is taken",
    highlightLast: 5,
    subhead: "What the AirEngine 6776-57T brings to your network, and what GS IT adds around it.",
    data: [
      { icon: wlIcons.wave, title: "Three bands", description: "2.4, 5 and 6 GHz with 8 spatial streams." },
      { icon: wlIcons.bolt, title: "13.66 Gbps", description: "Maximum rate." },
      { icon: wlIcons.link, title: "1,800 users", description: "600 per radio." },
      { icon: wlIcons.segments, title: "5GE uplink", description: "Plus a GE port." },
      { icon: wlIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: wlIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the 6776-57T\n fits best",
    highlightLast: 2,
    paragraphs: ["The 6776-57T adds the 6 GHz band, which brings more clean spectrum to crowded floors. It suits lecture halls, open-plan offices and meeting areas where hundreds of devices connect at once.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "13.66 Gbps", label: "max rate" },
      { value: "8", label: "spatial streams", dark: true },
      { value: "1,800", label: "users" },
      { value: "6 GHz", label: "4x4 radio" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AirEngine 6776-57T\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Radio",
          open: true,
          rows: [
            { label: "Standard", value: "802.11a/b/g/n/ac/ax/be" },
            { label: "MIMO", value: "2.4 GHz 2x2, 5 GHz 2x2, 6 GHz 4x4" },
            { label: "Max rate", value: "13.66 Gbps" },
            { label: "Max users", value: "1,800 (600 per radio)" },
            { label: "Antennas", value: "Built-in smart antennas" },
          ],
        },
      ],
      [
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Ports", value: "1 x 5GE, 1 x GE electrical" },
            { label: "Power", value: "802.3at/af PoE; 12 V DC ±10%" },
            { label: "Dimensions", value: "Φ220 mm x 45 mm" },
            { label: "Operating temperature", value: "-10°C to +50°C" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "AirEngine 6776-57T\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the AirEngine 6776-57T for?", answer: "Dense offices, lecture halls and meeting areas. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the AirEngine 6776-57T a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing Wi-Fi?", answer: "Yes, from Huawei or another brand. We survey the site, plan coverage for the new access points and swap them over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the AirEngine 6776-57T, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the 6776-57T in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "AirEngine 5773-21HW", text: "Wi-Fi 7 · 4 x GE wired ports", image: `${IMG}/ap-wallplate.webp`, href: wlHref("airengine-5773-21hw") },
      { title: "AirEngine 5776-26", text: "6.45 Gbps · 1,200 users", image: `${IMG}/ap-round.webp`, href: wlHref("airengine-5776-26") },
      { title: "AirEngine 8771-X1T", text: "18.67 Gbps · 12 spatial streams", image: `${IMG}/ap-square.webp`, href: wlHref("airengine-8771-x1t") },
      { title: "AirEngine 5776I outdoor series", text: "Outdoor Wi-Fi 7 · Mesh backhaul", image: `${IMG}/ap-outdoor.webp`, href: wlHref("airengine-5776i-outdoor") },
    ],
  },
  enquiryTabs: wlEnquiry({
    page: wlHref("airengine-6776-57t"),
    product: NAME,
    heading: "Get a quote\n for the AirEngine 6776-57T",
    highlightLast: 4,
    models: [],
  }),
  footNote: wlFootNote,
};
