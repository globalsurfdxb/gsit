import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { RT_IMG as IMG, rtHref, rtCrumbs, rtHeroButtons, rtQuals, rtIcons, rtEnquiry, rtModelLink, rtFootNote } from "./routers-shared";

const NAME = "NetEngine AR8000";

const DATASHEET = { text: "Download the NetEngine AR8000 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-network-routers/huawei-netengine-ar8000-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: rtModelLink(name),
});

// Generated from huawei-network-routers/netengine-ar8000/index.html
export const netengineAr8000: LogitechProductData = {
  slug: "netengine-ar8000",
  seo: { title: "Huawei NetEngine AR8000 in Dubai | Routers | GS IT", description: "NetEngine AR8000 from GS IT, a Huawei partner in Dubai. Routers for large campus egress and enterprise headquarters, with up to 30 Gbps forwarding." },
  name: "Huawei NetEngine AR8000",
  image: `${IMG}/modular-router.webp`,
  quals: rtQuals,
  heroData: {
    crumbs: rtCrumbs(NAME),
    gallery: [
      { src: `${IMG}/modular-router.webp`, alt: "Huawei NetEngine AR8000" },
    ],
    badge: huaweiBadge,
    tag: "Huawei large campus router",
    heading: "NetEngine\n AR8000",
    highlightLast: 1,
    description: "Routers for large campus egress and enterprise headquarters, with up to 30 Gbps forwarding.",
    pills: ["25 to 30 Gbps", "Controls 1,024 APs"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "NetEngine AR8000" },
      { label: "Models", value: "AR8140, AR8700-8" },
      { label: "Role", value: "Large campus egress" },
      { label: "Forwarding", value: "25 to 30 Gbps" },
      { label: "WAN", value: "Up to 10 x 10GE" },
      { label: "Wi-Fi control", value: "Up to 1,024 APs" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "25 to 30 Gbps", text: "forwarding" },
      { label: "10GE WAN", text: "up to 10 x 10GE" },
      { label: "Wi-Fi control", text: "32 APs without extra licences, up to 1,024 with them" },
      { label: "Two models", text: "AR8140 and modular AR8700-8" },
    ],
    buttons: rtHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "NetEngine AR8000\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        columns: 2,
        models: [
          model("AR8140", "Fixed router", ["25 to 30 Gbps forwarding class"]),
          model("AR8700-8", "Modular router", ["Card-based expansion"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Routing, VPN and more\n in one box",
    highlightLast: 3,
    subhead: "What the NetEngine AR8000 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: rtIcons.link, title: "25 to 30 Gbps", description: "Forwarding." },
      { icon: rtIcons.bolt, title: "10GE WAN", description: "Up to 10 x 10GE." },
      { icon: rtIcons.wave, title: "Wi-Fi control", description: "32 APs without extra licences, up to 1,024 with them." },
      { icon: rtIcons.lock, title: "Two models", description: "AR8140 and modular AR8700-8." },
      { icon: rtIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: rtIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AR8000\n fits best",
    highlightLast: 2,
    paragraphs: ["The AR8000 handles the internet and WAN edge of large campuses and headquarters. It carries tens of gigabits of traffic and can also control the campus Wi-Fi.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "30 Gbps", label: "forwarding (max)" },
      { value: "10 x 10GE", label: "WAN ports", dark: true },
      { value: "1,024", label: "APs controlled" },
      { value: "32", label: "APs licence-free" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "NetEngine AR8000\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Forwarding", value: "25 to 30 Gbps" },
          ],
        },
        {
          title: "Ports and options",
          open: true,
          rows: [
            { label: "WAN", value: "Up to 10 x 10GE" },
            { label: "Wi-Fi control", value: "32 APs free; up to 1,024 with licences" },
            { label: "Models", value: "AR8140, AR8700-8" },
          ],
        },
      ],
      [
        {
          title: "Performance (AR8140 / AR8700-8)",
          open: true,
          rows: [
            { label: "IPsec (IMIX)", value: "20 / 20 Gbps" },
            { label: "SD-WAN IPsec (IMIX)", value: "22 / 24 Gbps" },
            { label: "SD-WAN typical (IMIX)", value: "15 / 15.5 Gbps" },
          ],
        },
        {
          title: "Ports and chassis",
          open: true,
          rows: [
            { label: "AR8140-12G10XG", value: "10 x 10GE SFP+, 8 x GE combo, 4 x GE; 4 SIC slots; 1U" },
            { label: "AR8700-8", value: "1 x 40GE, 8 x 10GE SFP+, 8 x GE combo; 8 SIC slots; 2U" },
            { label: "Expansion", value: "5G and switch modules supported" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "NetEngine AR8000\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the NetEngine AR8000 for?", answer: "Enterprise headquarters and large campuses. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the NetEngine AR8000 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing routers?", answer: "Yes, from Huawei or another brand. We map your routing, NAT and VPN settings to the new router and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the NetEngine AR8000, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AR8000 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "NetEngine AR6100", text: "2 Gbps forwarding · 5G uplink", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar6100") },
      { title: "NetEngine AR6700", text: "Up to 13 Gbps · Controls 512 APs", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar6700") },
    ],
  },
  enquiryTabs: rtEnquiry({
    page: rtHref("netengine-ar8000"),
    product: NAME,
    heading: "Get a quote\n for the NetEngine AR8000",
    highlightLast: 4,
    models: ["AR8140", "AR8700-8"],
  }),
  footNote: rtFootNote,
};
