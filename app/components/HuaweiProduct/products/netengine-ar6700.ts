import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { RT_IMG as IMG, rtHref, rtCrumbs, rtHeroButtons, rtQuals, rtIcons, rtEnquiry, rtFootNote } from "./routers-shared";

const NAME = "NetEngine AR6700";

const DATASHEET = { text: "Download the NetEngine AR6710-L datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-network-routers/huawei-netengine-ar6710-l-datasheet.pdf" };

// Generated from huawei-network-routers/netengine-ar6700/index.html
export const netengineAr6700: LogitechProductData = {
  slug: "netengine-ar6700",
  seo: { title: "Huawei NetEngine AR6700 in Dubai | Routers | GS IT", description: "NetEngine AR6700 from GS IT, a Huawei partner in Dubai. SD-WAN routers for head offices and mid-size campus egress, with built-in Wi-Fi control." },
  name: "Huawei NetEngine AR6700",
  image: `${IMG}/rack-router.webp`,
  quals: rtQuals,
  heroData: {
    crumbs: rtCrumbs(NAME),
    gallery: [
      { src: `${IMG}/rack-router.webp`, alt: "Huawei NetEngine AR6700" },
    ],
    badge: huaweiBadge,
    tag: "Huawei head office router",
    heading: "NetEngine\n AR6700",
    highlightLast: 1,
    description: "SD-WAN routers for head offices and mid-size campus egress, with built-in Wi-Fi control.",
    pills: ["Up to 13 Gbps", "Controls 512 APs"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "NetEngine AR6700" },
      { label: "Role", value: "Head office router" },
      { label: "Forwarding", value: "2 to 13 Gbps" },
      { label: "WAN", value: "Up to 2 x 25GE, 4 x 10GE" },
      { label: "Wi-Fi control", value: "Up to 512 APs" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Up to 13 Gbps", text: "forwarding on the top model" },
      { label: "25GE WAN", text: "up to 2 x 25GE and 4 x 10GE" },
      { label: "Wi-Fi control", text: "manages up to 512 access points" },
      { label: "Modules", text: "5G and switch modules" },
    ],
    buttons: rtHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Routing, VPN and more\n in one box",
    highlightLast: 3,
    subhead: "What the NetEngine AR6700 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: rtIcons.link, title: "Up to 13 Gbps", description: "Forwarding on the top model." },
      { icon: rtIcons.bolt, title: "25GE WAN", description: "Up to 2 x 25GE and 4 x 10GE." },
      { icon: rtIcons.wave, title: "Wi-Fi control", description: "Manages up to 512 access points." },
      { icon: rtIcons.lock, title: "Modules", description: "5G and switch modules." },
      { icon: rtIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: rtIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AR6700\n fits best",
    highlightLast: 2,
    paragraphs: ["The AR6700 is the hub of a multi-site network. It terminates branch VPNs, steers traffic across head office links and controls the head office Wi-Fi, so one box covers routing and wireless control.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "13 Gbps", label: "forwarding (max)" },
      { value: "25GE", label: "WAN ports", dark: true },
      { value: "512", label: "APs controlled" },
      { value: "5G", label: "module option" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "NetEngine AR6700\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Forwarding", value: "2 to 13 Gbps (by model)" },
          ],
        },
        {
          title: "Ports and options",
          open: true,
          rows: [
            { label: "WAN", value: "Up to 2 x 25GE and 4 x 10GE" },
            { label: "Wi-Fi control", value: "Up to 512 access points" },
            { label: "Modules", value: "5G, switch modules" },
          ],
        },
      ],
      [
        {
          title: "Models",
          open: true,
          rows: [
            { label: "AR6710-L26T2X4", value: "3.2 Gbps; 2 x 10GE + 2 x GE WAN, 24 x GE LAN" },
            { label: "AR6710-L50T2X4", value: "3.2 Gbps; 2 x 10GE + 2 x GE WAN, 48 x GE LAN" },
            { label: "AR6710-L14T2X4", value: "4 Gbps; 2 x 10GE + 2 x GE WAN" },
            { label: "AR6710-H4T4X2Y7", value: "13 Gbps; 2 x 25GE + 4 x 10GE + 4 x GE WAN" },
          ],
        },
        {
          title: "Wi-Fi control",
          open: true,
          rows: [
            { label: "Free", value: "32 APs" },
            { label: "With licences", value: "Up to 128 (L models) or 512 (H model)" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "NetEngine AR6700\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the NetEngine AR6700 for?", answer: "Head offices and mid-size campus internet edges. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the NetEngine AR6700 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing routers?", answer: "Yes, from Huawei or another brand. We map your routing, NAT and VPN settings to the new router and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the NetEngine AR6700, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AR6700 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "NetEngine AR5710-H", text: "Up to 1 Gbps SD-WAN · 5G models", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar5710-h") },
      { title: "NetEngine AR6100", text: "2 Gbps forwarding · 5G uplink", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar6100") },
      { title: "NetEngine AR8000", text: "25 to 30 Gbps · Controls 1,024 APs", image: `${IMG}/modular-router.webp`, href: rtHref("netengine-ar8000") },
    ],
  },
  enquiryTabs: rtEnquiry({
    page: rtHref("netengine-ar6700"),
    product: NAME,
    heading: "Get a quote\n for the NetEngine AR6700",
    highlightLast: 4,
    models: [],
  }),
  footNote: rtFootNote,
};
