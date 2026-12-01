import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { FW_IMG as IMG, fwHref, fwCrumbs, fwHeroButtons, fwQuals, fwIcons, fwEnquiry, fwModelLink, fwFootNote } from "./security-shared";

const NAME = "HiSecEngine USG6700F";

const DATASHEET = { text: "Download the HiSecEngine USG6600F and USG6700F datasheet (PDF)", href: "/assets/datasheets/huawei/network-security/huawei-hisecengine-usg6600f-usg6700f-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: fwModelLink(name),
});

// Generated from huawei-network-security-products/hisecengine-usg6700f/index.html
export const hisecengineUsg6700f: LogitechProductData = {
  slug: "hisecengine-usg6700f",
  seo: { title: "Huawei HiSecEngine USG6700F in Dubai | Firewalls | GS IT", description: "HiSecEngine USG6700F from GS IT, a Huawei partner in Dubai. AI firewalls for large enterprises and data centre edges, with up to 240 Gbps throughput." },
  name: "Huawei HiSecEngine USG6700F",
  image: `${IMG}/hisecengine-usg6700f.webp`,
  quals: fwQuals,
  heroData: {
    crumbs: fwCrumbs(NAME),
    gallery: [
      { src: `${IMG}/hisecengine-usg6700f.webp`, alt: "Huawei HiSecEngine USG6700F" },
    ],
    badge: huaweiBadge,
    tag: "Huawei large enterprise AI firewall",
    heading: "HiSecEngine\n USG6700F",
    highlightLast: 1,
    description: "High-performance AI firewalls for large enterprises and data centre edges, with up to 240 Gbps firewall throughput.",
    pills: ["Up to 240 Gbps", "90 Gbps IPsec"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "HiSecEngine USG6700F" },
      { label: "Models", value: "USG6710F, USG6715F, USG6725F" },
      { label: "Firewall", value: "100 to 240 Gbps" },
      { label: "Threat protection", value: "14 to 24 Gbps (Enterprise Mix)" },
      { label: "IPsec VPN", value: "60 to 90 Gbps" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Up to 240 Gbps", text: "IPv4 firewall throughput" },
      { label: "14 to 24 Gbps", text: "threat protection, Enterprise Mix" },
      { label: "60 to 90 Gbps", text: "IPsec VPN" },
      { label: "Integrated protection", text: "Firewall, VPN, intrusion prevention, antivirus, bandwidth management, Anti-DDoS and URL filtering" },
    ],
    buttons: fwHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "HiSecEngine USG6700F\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("USG6710F", "Model", ["100 Gbps firewall", "14 Gbps threat protection (Enterprise Mix)", "60 Gbps IPsec VPN"]),
          model("USG6715F", "Model", ["160 Gbps firewall", "16 Gbps threat protection (Enterprise Mix)", "60 Gbps IPsec VPN"]),
          model("USG6725F", "Top model", ["240 Gbps firewall", "24 Gbps threat protection (Enterprise Mix)", "90 Gbps IPsec VPN"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Protection that keeps\n your network fast",
    highlightLast: 3,
    subhead: "What the HiSecEngine USG6700F brings to your network, and what GS IT adds around it.",
    data: [
      { icon: fwIcons.shield, title: "Up to 240 Gbps", description: "IPv4 firewall throughput." },
      { icon: fwIcons.bolt, title: "14 to 24 Gbps", description: "Threat protection, Enterprise Mix." },
      { icon: fwIcons.link, title: "60 to 90 Gbps", description: "IPsec VPN." },
      { icon: fwIcons.lock, title: "Integrated protection", description: "Firewall, VPN, intrusion prevention, antivirus, bandwidth management, Anti-DDoS and URL filtering." },
      { icon: fwIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: fwIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the USG6700F\n fits best",
    highlightLast: 2,
    paragraphs: ["The USG6700F handles the busiest enterprise and data centre edges. It keeps full threat inspection running at tens of gigabits, and terminates large numbers of VPN and SD-WAN tunnels.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "240 Gbps", label: "firewall (USG6725F)" },
      { value: "68 Gbps", label: "threat protection, HTTP 100K", dark: true },
      { value: "90 Gbps", label: "IPsec VPN" },
      { value: "6,000", label: "SD-WAN EVPN tunnels" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "HiSecEngine USG6700F\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance (USG6710F / 6715F / 6725F)",
          open: true,
          rows: [
            { label: "IPv4 firewall throughput (1518 byte)", value: "100 / 160 / 240 Gbps" },
            { label: "IPv6 firewall throughput (1518 byte)", value: "100 / 160 / 240 Gbps" },
            { label: "NGFW throughput (Enterprise Mix)", value: "16 / 17 / 26 Gbps" },
            { label: "NGFW throughput (HTTP 100K)", value: "40 / 50 / 75 Gbps" },
            { label: "Threat protection (Enterprise Mix)", value: "14 / 16 / 24 Gbps" },
            { label: "Threat protection (HTTP 100K)", value: "38 / 45 / 68 Gbps" },
            { label: "IPsec VPN (AES-256 + SHA256, 1420 byte)", value: "60 / 60 / 90 Gbps" },
            { label: "SSL VPN", value: "10 / 10 / 12 Gbps" },
            { label: "Secure SD-WAN EVPN", value: "80 / 80 / 120 Gbps (1400 byte); 6,000 tunnels" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Protection", value: "Firewall, VPN, intrusion prevention, antivirus, bandwidth management, Anti-DDoS and URL filtering" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "HiSecEngine USG6700F\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the HiSecEngine USG6700F for?", answer: "Large enterprises and data centre edges. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the HiSecEngine USG6700F a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing firewall?", answer: "Yes, from Huawei or another brand. We migrate every rule, NAT and VPN to the new firewall, test them and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the HiSecEngine USG6700F, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the USG6700F in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "HiSecEngine USG6500F", text: "Rack and desktop · 10GE ports", image: `${IMG}/hisecengine-usg6500f.webp`, href: fwHref("hisecengine-usg6500f") },
      { title: "HiSecEngine USG6600F", text: "15 to 80 Gbps · 18 µs latency", image: `${IMG}/hisecengine-usg6600f.webp`, href: fwHref("hisecengine-usg6600f") },
      { title: "HiSecEngine USG6800G", text: "New in 2026 · 400GE ports", image: `${IMG}/hisecengine-usg6800g.webp`, href: fwHref("hisecengine-usg6800g") },
    ],
  },
  enquiryTabs: fwEnquiry({
    page: fwHref("hisecengine-usg6700f"),
    product: NAME,
    heading: "Get a quote\n for the HiSecEngine USG6700F",
    highlightLast: 4,
    models: ["USG6710F", "USG6715F", "USG6725F"],
  }),
  footNote: fwFootNote,
};
