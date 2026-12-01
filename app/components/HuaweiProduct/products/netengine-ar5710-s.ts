import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { RT_IMG as IMG, rtHref, rtCrumbs, rtHeroButtons, rtQuals, rtIcons, rtEnquiry, rtModelLink, rtFootNote } from "./routers-shared";

const NAME = "NetEngine AR5710-S";

const DATASHEET = { text: "Download the NetEngine AR5710-S datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-network-routers/huawei-netengine-ar5710-s-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: rtModelLink(name),
});

// Generated from huawei-network-routers/netengine-ar5710-s/index.html
export const netengineAr5710S: LogitechProductData = {
  slug: "netengine-ar5710-s",
  seo: { title: "Huawei NetEngine AR5710-S in Dubai | Routers | GS IT", description: "NetEngine AR5710-S from GS IT, a Huawei partner in Dubai. Fixed routers for small and mid-size branches, with 10GE WAN and PoE++, LTE and Wi-Fi 7 models." },
  name: "Huawei NetEngine AR5710-S",
  image: `${IMG}/desktop-router.webp`,
  quals: rtQuals,
  heroData: {
    crumbs: rtCrumbs(NAME),
    gallery: [
      { src: `${IMG}/desktop-router.webp`, alt: "Huawei NetEngine AR5710-S" },
    ],
    badge: huaweiBadge,
    tag: "Huawei SME branch router",
    heading: "NetEngine\n AR5710-S",
    highlightLast: 1,
    description: "Fixed routers for small and mid-size branches, with 10GE WAN and PoE++, LTE and Wi-Fi 7 models.",
    pills: ["10GE WAN", "Wi-Fi 7 models"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "NetEngine AR5710-S" },
      { label: "Role", value: "SME branch router" },
      { label: "WAN", value: "2 x 10GE SFP+ / 2.5GE combo" },
      { label: "LAN", value: "4 x GE, 4 x GE combo" },
      { label: "Memory", value: "2 or 4 GB" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "10GE WAN", text: "2 x 10GE SFP+ / 2.5GE combo on X models" },
      { label: "PoE++", text: "4 x PoE++ ports on the S8P2X" },
      { label: "LTE", text: "LTE4EA models with 2 SIMs" },
      { label: "Wi-Fi 7", text: "models with built-in 802.11be" },
    ],
    buttons: rtHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "NetEngine AR5710-S\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("AR5710-S8T2S", "GE WAN", ["2 x GE SFP WAN", "8 x GE LAN", "2 GB memory"]),
          model("AR5710-S8T2X", "10GE WAN", ["2 x 10GE SFP+ / 2.5GE combo WAN", "4 x GE + 4 x GE combo LAN"]),
          model("AR5710-S8P2X", "10GE WAN with PoE++", ["4 x PoE++ LAN ports", "2 x 10GE SFP+ / 2.5GE combo WAN"]),
          model("AR5710-S8T2X-LTE4EA", "10GE WAN with LTE", ["LTE4EA, 2 SIMs (active/standby)", "2 GB memory"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Routing, VPN and more\n in one box",
    highlightLast: 3,
    subhead: "What the NetEngine AR5710-S brings to your network, and what GS IT adds around it.",
    data: [
      { icon: rtIcons.link, title: "10GE WAN", description: "2 x 10GE SFP+ / 2.5GE combo on X models." },
      { icon: rtIcons.bolt, title: "PoE++", description: "4 x PoE++ ports on the S8P2X." },
      { icon: rtIcons.wave, title: "LTE", description: "LTE4EA models with 2 SIMs." },
      { icon: rtIcons.lock, title: "Wi-Fi 7", description: "Models with built-in 802.11be." },
      { icon: rtIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: rtIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AR5710-S\n fits best",
    highlightLast: 2,
    paragraphs: ["The AR5710-S covers branches from small shops to busy regional offices. Pick the model that matches the site: PoE++ to power cameras and access points, LTE for a backup link, or Wi-Fi 7 built in.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "10GE", label: "WAN ports" },
      { value: "PoE++", label: "on S8P2X", dark: true },
      { value: "LTE", label: "dual-SIM models" },
      { value: "Wi-Fi 7", label: "models" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "NetEngine AR5710-S\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports",
          open: true,
          rows: [
            { label: "WAN (X models)", value: "2 x 10GE SFP+ / 2.5GE electrical combo" },
            { label: "LAN", value: "4 x GE + 4 x GE combo" },
            { label: "PoE", value: "4 x PoE++ on AR5710-S8P2X" },
            { label: "Memory", value: "2 or 4 GB" },
          ],
        },
      ],
      [
        {
          title: "Options",
          open: true,
          rows: [
            { label: "LTE", value: "LTE4EA models with 2 SIM cards" },
            { label: "Wi-Fi", value: "Wi-Fi 7 (802.11be) models" },
            { label: "Expansion", value: "SIC slots on rack models for 5G, POS and E1" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "NetEngine AR5710-S\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the NetEngine AR5710-S for?", answer: "Small and mid-size enterprise branches. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the NetEngine AR5710-S a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing routers?", answer: "Yes, from Huawei or another brand. We map your routing, NAT and VPN settings to the new router and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the NetEngine AR5710-S, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AR5710-S in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "NetEngine AR610 series", text: "Fan-free · LTE and Wi-Fi models", image: `${IMG}/small-office-router.webp`, href: rtHref("netengine-ar610") },
      { title: "NetEngine AR650 series", text: "Up to 2 Gbps with Boost · Fan-free", image: `${IMG}/desktop-router.webp`, href: rtHref("netengine-ar650") },
      { title: "NetEngine AR5710-H", text: "Up to 1 Gbps SD-WAN · 5G models", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar5710-h") },
      { title: "NetEngine AR6100", text: "2 Gbps forwarding · 5G uplink", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar6100") },
    ],
  },
  enquiryTabs: rtEnquiry({
    page: rtHref("netengine-ar5710-s"),
    product: NAME,
    heading: "Get a quote\n for the NetEngine AR5710-S",
    highlightLast: 4,
    models: ["AR5710-S8T2S", "AR5710-S8T2X", "AR5710-S8P2X", "AR5710-S8T2X-LTE4EA"],
  }),
  footNote: rtFootNote,
};
