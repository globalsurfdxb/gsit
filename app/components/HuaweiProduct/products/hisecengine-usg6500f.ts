import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { FW_IMG as IMG, fwHref, fwCrumbs, fwHeroButtons, fwQuals, fwIcons, fwEnquiry, fwFootNote } from "./security-shared";

const NAME = "HiSecEngine USG6500F";

const DATASHEET = { text: "Download the HiSecEngine USG6500F datasheet (PDF)", href: "/assets/datasheets/huawei/network-security/huawei-hisecengine-usg6500f-datasheet.pdf" };

// Generated from huawei-network-security-products/hisecengine-usg6500f/index.html
export const hisecengineUsg6500f: LogitechProductData = {
  slug: "hisecengine-usg6500f",
  seo: { title: "Huawei HiSecEngine USG6500F in Dubai | Firewalls | GS IT", description: "HiSecEngine USG6500F from GS IT, a Huawei partner in Dubai. AI firewalls for small enterprises, branch offices and chain stores, in rack and desktop versions." },
  name: "Huawei HiSecEngine USG6500F",
  image: `${IMG}/hisecengine-usg6500f.webp`,
  quals: fwQuals,
  heroData: {
    crumbs: fwCrumbs(NAME),
    gallery: [
      { src: `${IMG}/hisecengine-usg6500f.webp`, alt: "Huawei HiSecEngine USG6500F" },
    ],
    badge: huaweiBadge,
    tag: "Huawei small business AI firewall",
    heading: "HiSecEngine\n USG6500F",
    highlightLast: 1,
    description: "AI firewalls for small enterprises, branch offices and chain stores, in rack and desktop versions.",
    pills: ["Rack and desktop", "10GE ports"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "HiSecEngine USG6500F" },
      { label: "Role", value: "Small business and branch firewall" },
      { label: "Versions", value: "USG6500F, USG6500F-D, USG6500F-DL" },
      { label: "Desktop ports", value: "Up to 2 x 10GE, 2 x GE SFP, 8 x GE" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Rack or desktop", text: "USG6500F, -D and -DL versions" },
      { label: "10GE ports", text: "up to 2 x 10GE on desktop models" },
      { label: "Integrated protection", text: "firewall, VPN, IPS, antivirus and URL filtering" },
      { label: "Chain-store ready", text: "same policy at every site" },
    ],
    buttons: fwHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Protection that keeps\n your network fast",
    highlightLast: 3,
    subhead: "What the HiSecEngine USG6500F brings to your network, and what GS IT adds around it.",
    data: [
      { icon: fwIcons.shield, title: "Rack or desktop", description: "USG6500F, -D and -DL versions." },
      { icon: fwIcons.bolt, title: "10GE ports", description: "Up to 2 x 10GE on desktop models." },
      { icon: fwIcons.link, title: "Integrated protection", description: "Firewall, VPN, IPS, antivirus and URL filtering." },
      { icon: fwIcons.lock, title: "Chain-store ready", description: "Same policy at every site." },
      { icon: fwIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: fwIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the USG6500F\n fits best",
    highlightLast: 2,
    paragraphs: ["The USG6500F protects small enterprises and branches with the same AI threat detection as Huawei's larger firewalls. Retail chains use it to run one security policy across every store.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "2 x 10GE", label: "ports (desktop)" },
      { value: "8 x GE", label: "ports (desktop)", dark: true },
      { value: "3", label: "versions" },
      { value: "AI", label: "threat detection" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "HiSecEngine USG6500F\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Series",
          open: true,
          rows: [
            { label: "Versions", value: "USG6500F, USG6500F-D, USG6500F-DL" },
            { label: "Desktop ports", value: "Up to 2 x 10GE, 2 x GE SFP, 8 x GE" },
            { label: "Protection", value: "Firewall, VPN, IPS, antivirus, URL filtering" },
          ],
        },
        {
          title: "Models",
          open: true,
          rows: [
            { label: "USG6510F-D", value: "Desktop; 10 x GE + 2 x GE SFP" },
            { label: "USG6560F-D", value: "Desktop; 2 x 10GE SFP+ + 2 x GE SFP + 8 x GE" },
            { label: "USG6525F", value: "1U; 2 x GE + 8 x GE combo + 2 x 10GE SFP+" },
            { label: "USG6585F-B", value: "1U; 16 x GE + 8 x GE combo + 2 x 10GE SFP+" },
            { label: "USG6510F-DL / USG6530F-DL", value: "Desktop with built-in LTE" },
          ],
        },
      ],
      [
        {
          title: "Security features",
          open: true,
          rows: [
            { label: "IPS", value: "13,000+ signatures, custom signatures" },
            { label: "Antivirus", value: "Detects files compressed up to 100 layers" },
            { label: "VPN", value: "IPsec, SSL VPN, GRE" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "HiSecEngine USG6500F\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the HiSecEngine USG6500F for?", answer: "Small enterprises, branch offices and chain stores. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the HiSecEngine USG6500F a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing firewall?", answer: "Yes, from Huawei or another brand. We migrate every rule, NAT and VPN to the new firewall, test them and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the HiSecEngine USG6500F, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the USG6500F in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "HiSecEngine USG6500G", text: "New in 2026 · 5G and PoE models", image: `${IMG}/hisecengine-usg6500g.webp`, href: fwHref("hisecengine-usg6500g") },
      { title: "HiSecEngine USG6600F", text: "15 to 80 Gbps · 18 µs latency", image: `${IMG}/hisecengine-usg6600f.webp`, href: fwHref("hisecengine-usg6600f") },
      { title: "HiSecEngine USG6700F", text: "Up to 240 Gbps · 90 Gbps IPsec", image: `${IMG}/hisecengine-usg6700f.webp`, href: fwHref("hisecengine-usg6700f") },
    ],
  },
  enquiryTabs: fwEnquiry({
    page: fwHref("hisecengine-usg6500f"),
    product: NAME,
    heading: "Get a quote\n for the HiSecEngine USG6500F",
    highlightLast: 4,
    models: [],
  }),
  footNote: fwFootNote,
};
