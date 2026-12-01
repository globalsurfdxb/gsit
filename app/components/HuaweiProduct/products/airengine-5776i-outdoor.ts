import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { WL_IMG as IMG, wlHref, wlCrumbs, wlHeroButtons, wlQuals, wlIcons, wlEnquiry, wlFootNote } from "./wlan-shared";

const NAME = "AirEngine 5776I outdoor series";

const DATASHEET = { text: "Download the AirEngine 5776I outdoor series datasheet (PDF)", href: "/assets/datasheets/huawei/wlan-solutions/huawei-airengine-5776i-outdoor-datasheet.pdf" };

// Generated from huawei-wlan-solutions/airengine-5776i-outdoor/index.html
export const airengine5776iOutdoor: LogitechProductData = {
  slug: "airengine-5776i-outdoor",
  seo: { title: "Huawei AirEngine 5776I outdoor series in Dubai | GS IT", description: "AirEngine 5776I outdoor series from GS IT, a Huawei partner in Dubai. Outdoor Wi-Fi 7 for courtyards, campus grounds, hotel pools and yards, with wireless mesh." },
  name: "Huawei AirEngine 5776I outdoor series",
  image: `${IMG}/ap-outdoor.webp`,
  quals: wlQuals,
  heroData: {
    crumbs: wlCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ap-outdoor.webp`, alt: "Huawei AirEngine 5776I outdoor series" },
    ],
    badge: huaweiBadge,
    tag: "Huawei outdoor Wi-Fi 7 access point",
    heading: "AirEngine\n 5776I outdoor series",
    highlightLast: 3,
    description: "Outdoor Wi-Fi 7 for courtyards, campus grounds, hotel pools and yards, with wireless mesh between access points.",
    pills: ["Outdoor Wi-Fi 7", "Mesh backhaul"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "AirEngine 5776I" },
      { label: "Models", value: "5776I-X6H, 5776I-X6EH, 5776I-X7H" },
      { label: "Standard", value: "Wi-Fi 7" },
      { label: "Radios", value: "Dual-radio" },
      { label: "Backhaul", value: "Wired or wireless mesh" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Built for outdoors", text: "weatherproof Wi-Fi 7 for open areas" },
      { label: "Mesh backhaul", text: "links access points wirelessly where cables cannot reach" },
      { label: "Three models", text: "5776I-X6H, X6EH and X7H" },
      { label: "Same management", text: "runs with your indoor AirEngine network" },
    ],
    buttons: wlHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Wi-Fi that keeps up\n when every seat is taken",
    highlightLast: 5,
    subhead: "What the AirEngine 5776I outdoor series brings to your network, and what GS IT adds around it.",
    data: [
      { icon: wlIcons.wave, title: "Built for outdoors", description: "Weatherproof Wi-Fi 7 for open areas." },
      { icon: wlIcons.bolt, title: "Mesh backhaul", description: "Links access points wirelessly where cables cannot reach." },
      { icon: wlIcons.link, title: "Three models", description: "5776I-X6H, X6EH and X7H." },
      { icon: wlIcons.segments, title: "Same management", description: "Runs with your indoor AirEngine network." },
      { icon: wlIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: wlIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the 5776I outdoor series\n fits best",
    highlightLast: 2,
    paragraphs: ["The 5776I series extends Wi-Fi 7 beyond the building. Mesh backhaul links access points over the air, so pools, courtyards and yards get coverage without trenching new cable.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "Wi-Fi 7", label: "outdoors" },
      { value: "Mesh", label: "wireless backhaul", dark: true },
      { value: "3", label: "models" },
      { value: "Dual-radio", label: "design" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AirEngine 5776I outdoor series\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Series",
          open: true,
          rows: [
            { label: "Models", value: "AirEngine 5776I-X6H, 5776I-X6EH, 5776I-X7H" },
            { label: "Standard", value: "Wi-Fi 7" },
            { label: "Radios", value: "Dual-radio" },
            { label: "Backhaul", value: "Wired, or wireless mesh" },
          ],
        },
        {
          title: "Models",
          open: true,
          rows: [
            { label: "5776I-X6H", value: "Built-in directional antennas, 6.45 Gbps" },
            { label: "5776I-X7H", value: "Built-in omnidirectional antennas, 6.45 Gbps" },
            { label: "5776I-X6EH", value: "External antennas, 7.20 Gbps" },
          ],
        },
      ],
      [
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Spatial streams", value: "2.4 GHz 2x2, 5 GHz 4x4" },
            { label: "Max users", value: "1,200" },
            { label: "Uplinks", value: "1 x 10GE optical, 1 x 2.5GE electrical (PoE in)" },
            { label: "Power", value: "PoE 802.3bt/at/af or DC 43.2 to 57.6 V" },
            { label: "Protection", value: "IP68, 6 kA/6 kV surge protection" },
            { label: "Operating temperature", value: "-40°C to +70°C" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "AirEngine 5776I outdoor series\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the AirEngine 5776I outdoor series for?", answer: "Hotels, campuses, ports and outdoor venues. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the AirEngine 5776I outdoor series a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing Wi-Fi?", answer: "Yes, from Huawei or another brand. We survey the site, plan coverage for the new access points and swap them over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the AirEngine 5776I outdoor series, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the 5776I outdoor series in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "AirEngine 6776-57T", text: "Tri-band with 6 GHz · 1,800 users", image: `${IMG}/ap-round.webp`, href: wlHref("airengine-6776-57t") },
      { title: "AirEngine 8771-X1T", text: "18.67 Gbps · 12 spatial streams", image: `${IMG}/ap-square.webp`, href: wlHref("airengine-8771-x1t") },
      { title: "AirEngine access controllers", text: "Central Wi-Fi control · Four models", image: `${IMG}/access-controller.webp`, href: wlHref("airengine-access-controllers") },
    ],
  },
  enquiryTabs: wlEnquiry({
    page: wlHref("airengine-5776i-outdoor"),
    product: NAME,
    heading: "Get a quote\n for the AirEngine 5776I outdoor series",
    highlightLast: 6,
    models: [],
  }),
  footNote: wlFootNote,
};
