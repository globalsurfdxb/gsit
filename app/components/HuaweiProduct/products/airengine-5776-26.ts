import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { WL_IMG as IMG, wlHref, wlCrumbs, wlHeroButtons, wlQuals, wlIcons, wlEnquiry, wlFootNote } from "./wlan-shared";

const NAME = "AirEngine 5776-26";

const DATASHEET = { text: "Download the AirEngine 5776-26 datasheet (PDF)", href: "/assets/datasheets/huawei/wlan-solutions/huawei-airengine-5776-26-datasheet.pdf" };

// Generated from huawei-wlan-solutions/airengine-5776-26/index.html
export const airengine577626: LogitechProductData = {
  slug: "airengine-5776-26",
  seo: { title: "Huawei AirEngine 5776-26 in Dubai | Wireless | GS IT", description: "AirEngine 5776-26 from GS IT, a Huawei partner in Dubai. Dual-band Wi-Fi 7 with six spatial streams and up to 6.45 Gbps, for offices, schools and stores." },
  name: "Huawei AirEngine 5776-26",
  image: `${IMG}/ap-round.webp`,
  quals: wlQuals,
  heroData: {
    crumbs: wlCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ap-round.webp`, alt: "Huawei AirEngine 5776-26" },
    ],
    badge: huaweiBadge,
    tag: "Huawei Wi-Fi 7 access point",
    heading: "AirEngine\n 5776-26",
    highlightLast: 1,
    description: "Dual-band Wi-Fi 7 with six spatial streams and up to 6.45 Gbps, for offices, schools and retail stores.",
    pills: ["6.45 Gbps", "1,200 users"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Models", value: "AirEngine 5776-26, 5776-26-T" },
      { label: "Standard", value: "Wi-Fi 7" },
      { label: "Max rate", value: "6.45 Gbps" },
      { label: "Radios", value: "2.4 GHz 2x2, 5 GHz 4x4" },
      { label: "Ports", value: "1 x 2.5GE, 1 x GE" },
      { label: "Users", value: "Up to 1,200" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "Six spatial streams", text: "2x2 at 2.4 GHz and 4x4 at 5 GHz" },
      { label: "6.45 Gbps", text: "maximum rate" },
      { label: "1,200 users", text: "600 per radio" },
      { label: "2.5GE uplink", text: "plus a GE port" },
    ],
    buttons: wlHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Wi-Fi that keeps up\n when every seat is taken",
    highlightLast: 5,
    subhead: "What the AirEngine 5776-26 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: wlIcons.wave, title: "Six spatial streams", description: "2x2 at 2.4 GHz and 4x4 at 5 GHz." },
      { icon: wlIcons.bolt, title: "6.45 Gbps", description: "Maximum rate." },
      { icon: wlIcons.link, title: "1,200 users", description: "600 per radio." },
      { icon: wlIcons.segments, title: "2.5GE uplink", description: "Plus a GE port." },
      { icon: wlIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: wlIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the 5776-26\n fits best",
    highlightLast: 2,
    paragraphs: ["The 5776-26 is the mainstream Wi-Fi 7 access point. Its 4x4 5 GHz radio handles busy offices and classrooms, and the 2.5GE uplink keeps the switch from becoming the bottleneck.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "6.45 Gbps", label: "max rate" },
      { value: "6", label: "spatial streams", dark: true },
      { value: "1,200", label: "users" },
      { value: "Φ220 mm", label: "compact round design" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AirEngine 5776-26\n key specifications",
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
            { label: "MIMO", value: "2.4 GHz 2x2, 5 GHz 4x4" },
            { label: "Max rate", value: "6.45 Gbps" },
            { label: "Max users", value: "1,200 (600 per radio)" },
          ],
        },
      ],
      [
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Ports", value: "1 x 2.5GE, 1 x GE electrical" },
            { label: "Dimensions", value: "Φ220 mm x 45 mm" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "AirEngine 5776-26\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the AirEngine 5776-26 for?", answer: "SMB workplaces, schools and retail stores. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the AirEngine 5776-26 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing Wi-Fi?", answer: "Yes, from Huawei or another brand. We survey the site, plan coverage for the new access points and swap them over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the AirEngine 5776-26, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the 5776-26 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "AirEngine 5773-21", text: "Wi-Fi 7 · 3.57 Gbps", image: `${IMG}/ap-square.webp`, href: wlHref("airengine-5773-21") },
      { title: "AirEngine 5773-21HW", text: "Wi-Fi 7 · 4 x GE wired ports", image: `${IMG}/ap-wallplate.webp`, href: wlHref("airengine-5773-21hw") },
      { title: "AirEngine 6776-57T", text: "Tri-band with 6 GHz · 1,800 users", image: `${IMG}/ap-round.webp`, href: wlHref("airengine-6776-57t") },
      { title: "AirEngine 8771-X1T", text: "18.67 Gbps · 12 spatial streams", image: `${IMG}/ap-square.webp`, href: wlHref("airengine-8771-x1t") },
    ],
  },
  enquiryTabs: wlEnquiry({
    page: wlHref("airengine-5776-26"),
    product: NAME,
    heading: "Get a quote\n for the AirEngine 5776-26",
    highlightLast: 4,
    models: [],
  }),
  footNote: wlFootNote,
};
