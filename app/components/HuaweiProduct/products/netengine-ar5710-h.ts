import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { RT_IMG as IMG, rtHref, rtCrumbs, rtHeroButtons, rtQuals, rtIcons, rtEnquiry, rtModelLink, rtFootNote } from "./routers-shared";

const NAME = "NetEngine AR5710-H";

const DATASHEET = { text: "Download the NetEngine AR5710-H datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-network-routers/huawei-netengine-ar5710-h-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: rtModelLink(name),
});

// Generated from huawei-network-routers/netengine-ar5710-h/index.html
export const netengineAr5710H: LogitechProductData = {
  slug: "netengine-ar5710-h",
  seo: { title: "Huawei NetEngine AR5710-H in Dubai | Routers | GS IT", description: "NetEngine AR5710-H from GS IT, a Huawei partner in Dubai. Hyper-converged branch gateways with high-speed WAN, 2.5GE LAN and LTE or 5G models." },
  name: "Huawei NetEngine AR5710-H",
  image: `${IMG}/rack-router.webp`,
  quals: rtQuals,
  heroData: {
    crumbs: rtCrumbs(NAME),
    gallery: [
      { src: `${IMG}/rack-router.webp`, alt: "Huawei NetEngine AR5710-H" },
    ],
    badge: huaweiBadge,
    tag: "Huawei hyper-converged gateway",
    heading: "NetEngine\n AR5710-H",
    highlightLast: 1,
    description: "Hyper-converged branch gateways with high-speed WAN, 2.5GE LAN and LTE or 5G models.",
    pills: ["Up to 1 Gbps SD-WAN", "5G models"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "NetEngine AR5710-H" },
      { label: "Role", value: "Branch gateway" },
      { label: "WAN", value: "2 x GE combo or 2 x 10GE SFP+" },
      { label: "LAN", value: "8 x GE, or 4 x 2.5GE + 4 x GE" },
      { label: "Memory", value: "4 GB" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "High-speed WAN", text: "up to 2 x 10GE SFP+" },
      { label: "2.5GE LAN", text: "for Wi-Fi 6 and Wi-Fi 7 access points" },
      { label: "Mobile uplink", text: "LTE or 5G SA/NSA models with 2 SIMs" },
      { label: "Secure boot", text: "TPM on -T models" },
    ],
    buttons: rtHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "NetEngine AR5710-H\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("AR5710-H8T2TS1", "GE WAN", ["2 x GE combo WAN, 8 x GE LAN", "1 MIC slot, 4 GB memory", "-T version adds TPM"]),
          model("AR5710-H4T4N2X", "10GE WAN", ["2 x 10GE SFP+ WAN", "4 x 2.5GE + 4 x GE LAN"]),
          model("AR5710-H4T4N2X-LTE4EA", "10GE WAN with LTE", ["LTE4EA, 2 SIMs (active/standby)"]),
          model("AR5710-H2T4N2X-NRGL", "10GE WAN with 5G", ["5G SA/NSA, 2 SIMs", "4 x 2.5GE + 2 x GE LAN"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Routing, VPN and more\n in one box",
    highlightLast: 3,
    subhead: "What the NetEngine AR5710-H brings to your network, and what GS IT adds around it.",
    data: [
      { icon: rtIcons.link, title: "High-speed WAN", description: "Up to 2 x 10GE SFP+." },
      { icon: rtIcons.bolt, title: "2.5GE LAN", description: "For Wi-Fi 6 and Wi-Fi 7 access points." },
      { icon: rtIcons.wave, title: "Mobile uplink", description: "LTE or 5G SA/NSA models with 2 SIMs." },
      { icon: rtIcons.lock, title: "Secure boot", description: "TPM on -T models." },
      { icon: rtIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: rtIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AR5710-H\n fits best",
    highlightLast: 2,
    paragraphs: ["The AR5710-H brings routing, switching and mobile backup into one 1U gateway. It suits branches that run SD-WAN back to head office and need a 5G or LTE link ready if the fixed line fails.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "1 Gbps", label: "SD-WAN (H8T2TS1)" },
      { value: "10GE", label: "WAN on H4T4N2X", dark: true },
      { value: "5G", label: "SA/NSA models" },
      { value: "1U", label: "form factor" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "NetEngine AR5710-H\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports",
          open: true,
          rows: [
            { label: "WAN", value: "2 x GE combo (H8T2TS1) or 2 x 10GE SFP+ (N2X models)" },
            { label: "LAN", value: "8 x GE, or 4 x 2.5GE + 4 x GE" },
            { label: "Memory", value: "4 GB" },
          ],
        },
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "SD-WAN service performance", value: "1 Gbps (AR5710-H8T2TS1)" },
          ],
        },
      ],
      [
        {
          title: "Physical",
          open: true,
          rows: [
            { label: "Height", value: "1U" },
            { label: "Dimensions (H8T2TS1)", value: "44 x 300 x 220.3 mm" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "NetEngine AR5710-H\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the NetEngine AR5710-H for?", answer: "Branches running SD-WAN with mobile backup. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the NetEngine AR5710-H a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing routers?", answer: "Yes, from Huawei or another brand. We map your routing, NAT and VPN settings to the new router and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the NetEngine AR5710-H, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AR5710-H in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "NetEngine AR650 series", text: "Up to 2 Gbps with Boost · Fan-free", image: `${IMG}/desktop-router.webp`, href: rtHref("netengine-ar650") },
      { title: "NetEngine AR5710-S", text: "10GE WAN · Wi-Fi 7 models", image: `${IMG}/desktop-router.webp`, href: rtHref("netengine-ar5710-s") },
      { title: "NetEngine AR6100", text: "2 Gbps forwarding · 5G uplink", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar6100") },
      { title: "NetEngine AR6700", text: "Up to 13 Gbps · Controls 512 APs", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar6700") },
    ],
  },
  enquiryTabs: rtEnquiry({
    page: rtHref("netengine-ar5710-h"),
    product: NAME,
    heading: "Get a quote\n for the NetEngine AR5710-H",
    highlightLast: 4,
    models: ["AR5710-H8T2TS1", "AR5710-H4T4N2X", "AR5710-H4T4N2X-LTE4EA", "AR5710-H2T4N2X-NRGL"],
  }),
  footNote: rtFootNote,
};
