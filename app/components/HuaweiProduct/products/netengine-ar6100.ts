import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { RT_IMG as IMG, rtHref, rtCrumbs, rtHeroButtons, rtQuals, rtIcons, rtEnquiry, rtModelLink, rtFootNote } from "./routers-shared";

const NAME = "NetEngine AR6100";

const DATASHEET = { text: "Download the NetEngine AR6000 series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-network-routers/huawei-netengine-ar6000-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: rtModelLink(name),
});

// Generated from huawei-network-routers/netengine-ar6100/index.html
export const netengineAr6100: LogitechProductData = {
  slug: "netengine-ar6100",
  seo: { title: "Huawei NetEngine AR6100 in Dubai | Routers | GS IT", description: "NetEngine AR6100 from GS IT, a Huawei partner in Dubai. Branch routers with 5G uplink, SD-WAN, VPN and cloud management." },
  name: "Huawei NetEngine AR6100",
  image: `${IMG}/rack-router.webp`,
  quals: rtQuals,
  heroData: {
    crumbs: rtCrumbs(NAME),
    gallery: [
      { src: `${IMG}/rack-router.webp`, alt: "Huawei NetEngine AR6100" },
    ],
    badge: huaweiBadge,
    tag: "Huawei branch SD-WAN router",
    heading: "NetEngine\n AR6100",
    highlightLast: 1,
    description: "Branch routers with 5G uplink, SD-WAN, VPN and cloud management.",
    pills: ["2 Gbps forwarding", "5G uplink"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "NetEngine AR6100" },
      { label: "Models", value: "AR6120, AR6121, AR6140" },
      { label: "Role", value: "Branch SD-WAN" },
      { label: "Forwarding", value: "2 Gbps (NAT, ACL, QoS)" },
      { label: "IPsec", value: "2 Gbps (IMIX)" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "2 Gbps", text: "forwarding with NAT, ACL and QoS" },
      { label: "2 Gbps IPsec", text: "for site-to-site VPN" },
      { label: "5G uplink", text: "as primary or backup" },
      { label: "SD-WAN", text: "traffic steering across links" },
    ],
    buttons: rtHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "NetEngine AR6100\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("AR6120", "Branch router", ["SD-WAN, VPN and 5G uplink"]),
          model("AR6121", "Branch router", ["SD-WAN, VPN and 5G uplink"]),
          model("AR6140", "Branch router", ["SD-WAN, VPN and 5G uplink"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Routing, VPN and more\n in one box",
    highlightLast: 3,
    subhead: "What the NetEngine AR6100 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: rtIcons.link, title: "2 Gbps", description: "Forwarding with NAT, ACL and QoS." },
      { icon: rtIcons.bolt, title: "2 Gbps IPsec", description: "For site-to-site VPN." },
      { icon: rtIcons.wave, title: "5G uplink", description: "As primary or backup." },
      { icon: rtIcons.lock, title: "SD-WAN", description: "Traffic steering across links." },
      { icon: rtIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: rtIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AR6100\n fits best",
    highlightLast: 2,
    paragraphs: ["The AR6100 gives each branch enough VPN throughput for fast fibre links, and a 5G uplink for new sites or backup. It runs SD-WAN so branch traffic takes the best path back to head office.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "2 Gbps", label: "forwarding" },
      { value: "2 Gbps", label: "IPsec VPN", dark: true },
      { value: "5G", label: "uplink" },
      { value: "3", label: "models" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "NetEngine AR6100\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Forwarding (NAT + ACL + QoS)", value: "2 Gbps" },
            { label: "IPsec (IMIX)", value: "2 Gbps" },
          ],
        },
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Models", value: "AR6120, AR6121, AR6140" },
            { label: "Uplink", value: "Wired or 5G" },
            { label: "Management", value: "SD-WAN, cloud management" },
          ],
        },
      ],
      [
        {
          title: "More performance",
          open: true,
          rows: [
            { label: "IPv4 forwarding (IMIX)", value: "3,800 Mbps (AR6121E, AR6140E)" },
            { label: "IPsec (1400 bytes)", value: "4 Gbps" },
            { label: "SD-WAN IPsec (IMIX)", value: "1.5 Gbps" },
          ],
        },
        {
          title: "Ports",
          open: true,
          rows: [
            { label: "AR6120 LAN", value: "8 x GE (configurable as WAN)" },
            { label: "AR6121 LAN", value: "1 x GE combo + 8 x GE" },
            { label: "AR6140 LAN", value: "2 x GE SFP + 3 x GE" },
            { label: "5G", value: "5G SIC or RU-201" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "NetEngine AR6100\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the NetEngine AR6100 for?", answer: "Branch offices on SD-WAN. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the NetEngine AR6100 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing routers?", answer: "Yes, from Huawei or another brand. We map your routing, NAT and VPN settings to the new router and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the NetEngine AR6100, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AR6100 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "NetEngine AR5710-S", text: "10GE WAN · Wi-Fi 7 models", image: `${IMG}/desktop-router.webp`, href: rtHref("netengine-ar5710-s") },
      { title: "NetEngine AR5710-H", text: "Up to 1 Gbps SD-WAN · 5G models", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar5710-h") },
      { title: "NetEngine AR6700", text: "Up to 13 Gbps · Controls 512 APs", image: `${IMG}/rack-router.webp`, href: rtHref("netengine-ar6700") },
      { title: "NetEngine AR8000", text: "25 to 30 Gbps · Controls 1,024 APs", image: `${IMG}/modular-router.webp`, href: rtHref("netengine-ar8000") },
    ],
  },
  enquiryTabs: rtEnquiry({
    page: rtHref("netengine-ar6100"),
    product: NAME,
    heading: "Get a quote\n for the NetEngine AR6100",
    highlightLast: 4,
    models: ["AR6120", "AR6121", "AR6140"],
  }),
  footNote: rtFootNote,
};
