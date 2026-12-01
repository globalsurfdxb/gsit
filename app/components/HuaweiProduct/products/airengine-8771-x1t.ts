import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { WL_IMG as IMG, wlHref, wlCrumbs, wlHeroButtons, wlQuals, wlIcons, wlEnquiry, wlFootNote } from "./wlan-shared";

const NAME = "AirEngine 8771-X1T";

const DATASHEET = { text: "Download the AirEngine 8771-X1T datasheet (PDF)", href: "/assets/datasheets/huawei/wlan-solutions/huawei-airengine-8771-x1t-datasheet.pdf" };

// Generated from huawei-wlan-solutions/airengine-8771-x1t/index.html
export const airengine8771X1t: LogitechProductData = {
  slug: "airengine-8771-x1t",
  seo: { title: "Huawei AirEngine 8771-X1T in Dubai | Wireless | GS IT", description: "AirEngine 8771-X1T from GS IT, a Huawei partner in Dubai. Flagship tri-band Wi-Fi 7 with 12 spatial streams and up to 18.67 Gbps, for the densest spaces." },
  name: "Huawei AirEngine 8771-X1T",
  image: `${IMG}/ap-square.webp`,
  quals: wlQuals,
  heroData: {
    crumbs: wlCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ap-square.webp`, alt: "Huawei AirEngine 8771-X1T" },
    ],
    badge: huaweiBadge,
    tag: "Huawei flagship Wi-Fi 7 access point",
    heading: "AirEngine\n 8771-X1T",
    highlightLast: 1,
    description: "Flagship tri-band Wi-Fi 7 with 12 spatial streams and up to 18.67 Gbps, for the highest-density spaces.",
    pills: ["18.67 Gbps", "12 spatial streams"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Model", value: "AirEngine 8771-X1T" },
      { label: "Standard", value: "Wi-Fi 7" },
      { label: "Max rate", value: "18.67 Gbps" },
      { label: "MIMO", value: "4x4 on 2.4, 5 and 6 GHz" },
      { label: "Ports", value: "2 x 10GE, 1 x 10GE SFP+" },
      { label: "Users", value: "Up to 1,536" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "12 spatial streams", text: "4x4 on each of three bands" },
      { label: "18.67 Gbps", text: "maximum device rate" },
      { label: "320 MHz channels", text: "on the 6 GHz band" },
      { label: "10GE uplinks", text: "2 x 10GE electrical and 1 x 10GE SFP+" },
    ],
    buttons: wlHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Wi-Fi that keeps up\n when every seat is taken",
    highlightLast: 5,
    subhead: "What the AirEngine 8771-X1T brings to your network, and what GS IT adds around it.",
    data: [
      { icon: wlIcons.wave, title: "12 spatial streams", description: "4x4 on each of three bands." },
      { icon: wlIcons.bolt, title: "18.67 Gbps", description: "Maximum device rate." },
      { icon: wlIcons.link, title: "320 MHz channels", description: "On the 6 GHz band." },
      { icon: wlIcons.segments, title: "10GE uplinks", description: "2 x 10GE electrical and 1 x 10GE SFP+." },
      { icon: wlIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: wlIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the 8771-X1T\n fits best",
    highlightLast: 2,
    paragraphs: ["The 8771-X1T is Huawei's flagship Wi-Fi 7 access point. It suits auditoriums, trading floors and exhibition halls where many devices need high throughput at the same time.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "18.67 Gbps", label: "max rate" },
      { value: "12", label: "spatial streams", dark: true },
      { value: "320 MHz", label: "6 GHz channels" },
      { value: "10GE", label: "uplinks" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AirEngine 8771-X1T\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Radio",
          open: true,
          rows: [
            { label: "Spatial streams", value: "4x4 at 2.4 GHz (40 MHz) + 4x4 at 5 GHz (160 MHz) + 4x4 at 6 GHz (320 MHz)" },
            { label: "Max rate", value: "18.67 Gbps" },
            { label: "Max users", value: "1,536" },
          ],
        },
      ],
      [
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Ports", value: "2 x 10GE Base-T, 1 x 10GE SFP+" },
            { label: "Ports", value: "2 x 10GE electrical, 1 x 10GE optical" },
            { label: "Power", value: "PoE 802.3bt with dual PoE hot backup; DC 43.2 to 57.6 V" },
            { label: "Dimensions", value: "50 x 220 x 220 mm" },
            { label: "Operating temperature", value: "-10°C to +50°C" },
            { label: "Antennas", value: "Dynamic-zoom smart antennas" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "AirEngine 8771-X1T\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the AirEngine 8771-X1T for?", answer: "Auditoriums, trading floors and other very high-density spaces. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the AirEngine 8771-X1T a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing Wi-Fi?", answer: "Yes, from Huawei or another brand. We survey the site, plan coverage for the new access points and swap them over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the AirEngine 8771-X1T, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the 8771-X1T in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "AirEngine 5776-26", text: "6.45 Gbps · 1,200 users", image: `${IMG}/ap-round.webp`, href: wlHref("airengine-5776-26") },
      { title: "AirEngine 6776-57T", text: "Tri-band with 6 GHz · 1,800 users", image: `${IMG}/ap-round.webp`, href: wlHref("airengine-6776-57t") },
      { title: "AirEngine 5776I outdoor series", text: "Outdoor Wi-Fi 7 · Mesh backhaul", image: `${IMG}/ap-outdoor.webp`, href: wlHref("airengine-5776i-outdoor") },
      { title: "AirEngine access controllers", text: "Central Wi-Fi control · Four models", image: `${IMG}/access-controller.webp`, href: wlHref("airengine-access-controllers") },
    ],
  },
  enquiryTabs: wlEnquiry({
    page: wlHref("airengine-8771-x1t"),
    product: NAME,
    heading: "Get a quote\n for the AirEngine 8771-X1T",
    highlightLast: 4,
    models: [],
  }),
  footNote: wlFootNote,
};
