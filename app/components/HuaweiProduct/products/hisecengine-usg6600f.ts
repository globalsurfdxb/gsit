import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { FW_IMG as IMG, fwHref, fwCrumbs, fwHeroButtons, fwQuals, fwIcons, fwEnquiry, fwModelLink, fwFootNote } from "./security-shared";

const NAME = "HiSecEngine USG6600F";

const DATASHEET = { text: "Download the HiSecEngine USG6600F and USG6700F datasheet (PDF)", href: "/assets/datasheets/huawei/network-security/huawei-hisecengine-usg6600f-usg6700f-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: fwModelLink(name),
});

// Generated from huawei-network-security-products/hisecengine-usg6600f/index.html
export const hisecengineUsg6600f: LogitechProductData = {
  slug: "hisecengine-usg6600f",
  seo: { title: "Huawei HiSecEngine USG6600F in Dubai | Firewalls | GS IT", description: "HiSecEngine USG6600F from GS IT, a Huawei partner in Dubai. AI firewalls for head office and data centre edges, 15 to 80 Gbps, with secure SD-WAN." },
  name: "Huawei HiSecEngine USG6600F",
  image: `${IMG}/hisecengine-usg6600f.webp`,
  quals: fwQuals,
  heroData: {
    crumbs: fwCrumbs(NAME),
    gallery: [
      { src: `${IMG}/hisecengine-usg6600f.webp`, alt: "Huawei HiSecEngine USG6600F" },
    ],
    badge: huaweiBadge,
    tag: "Huawei head office AI firewall",
    heading: "HiSecEngine\n USG6600F",
    highlightLast: 1,
    description: "AI firewalls for head office and data centre edges, from 15 to 80 Gbps firewall throughput, with secure SD-WAN.",
    pills: ["15 to 80 Gbps", "18 µs latency"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "HiSecEngine USG6600F" },
      { label: "Models", value: "USG6615F, 6625F, 6635F, 6655F, 6685F" },
      { label: "Firewall", value: "15 to 80 Gbps" },
      { label: "Threat protection", value: "4 to 8 Gbps (Enterprise Mix, 6615F to 6655F)" },
      { label: "Latency", value: "18 µs" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "15 to 80 Gbps", text: "IPv4 firewall throughput across five models" },
      { label: "Integrated protection", text: "Firewall, VPN, intrusion prevention, antivirus, bandwidth management, Anti-DDoS and URL filtering" },
      { label: "Secure SD-WAN", text: "3,000 to 6,000 EVPN tunnels" },
      { label: "Application control", text: "6,000+ applications identified" },
    ],
    buttons: fwHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "HiSecEngine USG6600F\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("USG6615F", "Entry model", ["15 Gbps firewall", "4 Gbps threat protection (Enterprise Mix)", "10 million concurrent sessions"]),
          model("USG6625F", "Mid model", ["25 Gbps firewall", "4 Gbps threat protection (Enterprise Mix)", "10 million concurrent sessions"]),
          model("USG6635F", "Upper-mid model", ["35 Gbps firewall", "7 Gbps threat protection (Enterprise Mix)", "20 million concurrent sessions"]),
          model("USG6655F", "High model", ["50 Gbps firewall", "8 Gbps threat protection (Enterprise Mix)", "20 million concurrent sessions"]),
          model("USG6685F", "Top model", ["80 Gbps firewall"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Protection that keeps\n your network fast",
    highlightLast: 3,
    subhead: "What the HiSecEngine USG6600F brings to your network, and what GS IT adds around it.",
    data: [
      { icon: fwIcons.shield, title: "15 to 80 Gbps", description: "IPv4 firewall throughput across five models." },
      { icon: fwIcons.bolt, title: "Integrated protection", description: "Firewall, VPN, intrusion prevention, antivirus, bandwidth management, Anti-DDoS and URL filtering." },
      { icon: fwIcons.link, title: "Secure SD-WAN", description: "3,000 to 6,000 EVPN tunnels." },
      { icon: fwIcons.lock, title: "Application control", description: "6,000+ applications identified." },
      { icon: fwIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: fwIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the USG6600F\n fits best",
    highlightLast: 2,
    paragraphs: ["The USG6600F protects head office and data centre edges with every inspection engine switched on. Five models let you match throughput to your internet links with headroom to grow.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "80 Gbps", label: "firewall (USG6685F)" },
      { value: "20 million", label: "concurrent sessions (6635F, 6655F)", dark: true },
      { value: "18 µs", label: "firewall latency" },
      { value: "6,000+", label: "applications identified" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "HiSecEngine USG6600F\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance (USG6615F / 6625F / 6635F / 6655F)",
          open: true,
          rows: [
            { label: "IPv4 firewall throughput (1518 byte)", value: "15 / 25 / 35 / 50 Gbps" },
            { label: "NGFW throughput (Enterprise Mix)", value: "4.6 / 5 / 8 / 8.5 Gbps" },
            { label: "Threat protection (Enterprise Mix)", value: "4 / 4 / 7 / 8 Gbps" },
            { label: "Concurrent sessions", value: "10 / 10 / 20 / 20 million" },
            { label: "New sessions per second", value: "250,000 / 250,000 / 500,000 / 500,000" },
            { label: "Secure SD-WAN EVPN tunnels", value: "3,000 / 3,000 / 6,000 / 6,000" },
            { label: "Firewall latency (64 byte)", value: "18 µs" },
          ],
        },
        {
          title: "USG6685F",
          open: true,
          rows: [
            { label: "IPv4 firewall throughput (1518 byte)", value: "80 Gbps" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Protection", value: "Firewall, VPN, intrusion prevention, antivirus, bandwidth management, Anti-DDoS and URL filtering" },
            { label: "Application identification", value: "6,000+ applications" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "HiSecEngine USG6600F\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the HiSecEngine USG6600F for?", answer: "Head offices and data centre edges. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the HiSecEngine USG6600F a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing firewall?", answer: "Yes, from Huawei or another brand. We migrate every rule, NAT and VPN to the new firewall, test them and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the HiSecEngine USG6600F, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the USG6600F in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "HiSecEngine USG6500G", text: "New in 2026 · 5G and PoE models", image: `${IMG}/hisecengine-usg6500g.webp`, href: fwHref("hisecengine-usg6500g") },
      { title: "HiSecEngine USG6500F", text: "Rack and desktop · 10GE ports", image: `${IMG}/hisecengine-usg6500f.webp`, href: fwHref("hisecengine-usg6500f") },
      { title: "HiSecEngine USG6700F", text: "Up to 240 Gbps · 90 Gbps IPsec", image: `${IMG}/hisecengine-usg6700f.webp`, href: fwHref("hisecengine-usg6700f") },
      { title: "HiSecEngine USG6800G", text: "New in 2026 · 400GE ports", image: `${IMG}/hisecengine-usg6800g.webp`, href: fwHref("hisecengine-usg6800g") },
    ],
  },
  enquiryTabs: fwEnquiry({
    page: fwHref("hisecengine-usg6600f"),
    product: NAME,
    heading: "Get a quote\n for the HiSecEngine USG6600F",
    highlightLast: 4,
    models: ["USG6615F", "USG6625F", "USG6635F", "USG6655F", "USG6685F"],
  }),
  footNote: fwFootNote,
};
