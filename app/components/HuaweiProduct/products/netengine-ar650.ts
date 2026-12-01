import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { RT_IMG as IMG, rtHref, rtCrumbs, rtHeroButtons, rtQuals, rtIcons, rtEnquiry, rtFootNote } from "./routers-shared";

const NAME = "NetEngine AR650 series";

const DATASHEET = { text: "Download the NetEngine AR650 series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-network-routers/huawei-netengine-ar650-datasheet.pdf" };

// Generated from huawei-network-routers/netengine-ar650/index.html
export const netengineAr650: LogitechProductData = {
  slug: "netengine-ar650",
  seo: { title: "Huawei NetEngine AR650 series in Dubai | Routers | GS IT", description: "NetEngine AR650 series from GS IT, a Huawei partner in Dubai. Fan-free gateways for small enterprises: routing, switching, security, LTE and Wi-Fi." },
  name: "Huawei NetEngine AR650 series",
  image: `${IMG}/desktop-router.webp`,
  quals: rtQuals,
  heroData: {
    crumbs: rtCrumbs(NAME),
    gallery: [
      { src: `${IMG}/desktop-router.webp`, alt: "Huawei NetEngine AR650 series" },
    ],
    badge: huaweiBadge,
    tag: "Huawei small business gateway",
    heading: "NetEngine\n AR650 series",
    highlightLast: 2,
    description: "Fan-free gateways for small enterprises, with routing, switching, security, LTE and Wi-Fi in one box.",
    pills: ["Up to 2 Gbps with Boost", "Fan-free"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "NetEngine AR650" },
      { label: "Role", value: "Small enterprise gateway" },
      { label: "Forwarding", value: "1 Gbps (2 Gbps with Boost licence)" },
      { label: "Options", value: "LTE and Wi-Fi models" },
      { label: "IPsec", value: "2 Gbps (IMIX)" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "1 to 2 Gbps forwarding", text: "2 Gbps with the Boost licence" },
      { label: "Strong VPN", text: "2 Gbps IPsec for site-to-site links" },
      { label: "All in one", text: "routing, switching, security, LTE and Wi-Fi" },
      { label: "Fan-free", text: "silent in the office" },
    ],
    buttons: rtHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Routing, VPN and more\n in one box",
    highlightLast: 3,
    subhead: "What the NetEngine AR650 series brings to your network, and what GS IT adds around it.",
    data: [
      { icon: rtIcons.link, title: "1 to 2 Gbps forwarding", description: "2 Gbps with the Boost licence." },
      { icon: rtIcons.bolt, title: "Strong VPN", description: "2 Gbps IPsec for site-to-site links." },
      { icon: rtIcons.wave, title: "All in one", description: "Routing, switching, security, LTE and Wi-Fi." },
      { icon: rtIcons.lock, title: "Fan-free", description: "Silent in the office." },
      { icon: rtIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: rtIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AR650 series\n fits best",
    highlightLast: 2,
    paragraphs: ["The AR650 steps up from the AR610 for small enterprises that need more throughput. It handles faster internet links and more VPN traffic, up to 2 Gbps IPsec, in the same quiet, fan-free format.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "1 to 2 Gbps", label: "forwarding (Boost licence)" },
      { value: "2 Gbps", label: "IPsec (IMIX)", dark: true },
      { value: "8 x GE", label: "LAN ports" },
      { value: "Fan-free", label: "design" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "NetEngine AR650 series\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Functions", value: "Routing, switching, security, LTE, Wi-Fi" },
            { label: "Cooling", value: "Fan-free" },
          ],
        },
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Forwarding (NAT + ACL + QoS)", value: "1 Gbps; 2 Gbps with Boost licence" },
            { label: "IPsec", value: "2 Gbps (IMIX), 3.7 Gbps (1400 bytes)" },
          ],
        },
      ],
      [
        {
          title: "Models and ports",
          open: true,
          rows: [
            { label: "Models", value: "AR651, AR651W, AR651W-8P, AR657W, AR651EW" },
            { label: "WAN", value: "2 x GE combo; AR651EW 2 x 10GE SFP+ + 2 x GE" },
            { label: "LAN", value: "8 x GE (switchable to WAN)" },
            { label: "PoE", value: "AR651W-8P: PoE+ out, 100 W total" },
            { label: "Wi-Fi", value: "Wi-Fi 5 or Wi-Fi 6 on W models" },
            { label: "5G", value: "Via RU-201 uplink unit" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "NetEngine AR650 series\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the NetEngine AR650 series for?", answer: "Small enterprises and busy SOHO sites. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the NetEngine AR650 series a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing routers?", answer: "Yes, from Huawei or another brand. We map your routing, NAT and VPN settings to the new router and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the NetEngine AR650 series, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AR650 series in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "NetEngine AR610 series", text: "Fan-free · LTE and Wi-Fi models", image: `${IMG}/small-office-router.webp`, href: rtHref("netengine-ar610") },
      { title: "NetEngine AR5710-S", text: "10GE WAN · Wi-Fi 7 models", image: `${IMG}/desktop-router.webp`, href: rtHref("netengine-ar5710-s") },
      { title: "NetEngine AR5710-H", text: "Up to 1 Gbps SD-WAN · 5G models", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar5710-h") },
    ],
  },
  enquiryTabs: rtEnquiry({
    page: rtHref("netengine-ar650"),
    product: NAME,
    heading: "Get a quote\n for the NetEngine AR650 series",
    highlightLast: 5,
    models: [],
  }),
  footNote: rtFootNote,
};
