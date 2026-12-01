import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekModelLink, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine USG6000F-S series";

const DATASHEET = { text: "Download the eKitEngine USG6000F-S series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-ekitengine-usg6000f-s-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: ekModelLink(name),
});

// Generated from huawei-ekit/ekitengine-usg6000f-s/index.html
export const ekitengineUsg6000fS: LogitechProductData = {
  slug: "ekitengine-usg6000f-s",
  seo: { title: "Huawei eKitEngine USG6000F-S series in Dubai | GS IT", description: "eKitEngine USG6000F-S series from GS IT, a Huawei partner in Dubai. AI firewalls for small businesses and branches, with IPS, antivirus and VPN." },
  name: "Huawei eKitEngine USG6000F-S series",
  image: `${IMG}/ekitengine-usg6000f-s.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-usg6000f-s.webp`, alt: "Huawei eKitEngine USG6000F-S series" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit AI firewall",
    heading: "eKitEngine\n USG6000F-S series",
    highlightLast: 2,
    description: "AI firewalls for small businesses and branches, with IPS, antivirus and VPN in desktop or 1U models.",
    pills: ["SME firewall", "IPS and antivirus"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Models", value: "USG6000F-S125, USG6000F-S200" },
      { label: "Firewall", value: "8 to 16 Gbps" },
      { label: "Full protection", value: "1 to 1.8 Gbps" },
      { label: "Users (reference)", value: "600 to 2,500" },
      { label: "SSL VPN", value: "100 users included" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "All-in-one protection", text: "firewall, IPS, antivirus and VPN in one box" },
      { label: "Sized on real traffic", text: "1 to 1.8 Gbps with every protection on" },
      { label: "Remote access", text: "100 SSL VPN users included" },
      { label: "Virtual firewalls", text: "separate policies for different teams or tenants" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "eKitEngine USG6000F-S series\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        columns: 2,
        models: [
          model("USG6000F-S125", "For small offices.", ["10 x GE + 2 x 10GE SFP+", "8 Gbps firewall, 1 Gbps full protection", "600 reference users"]),
          model("USG6000F-S200", "For larger SMEs and branches.", ["16 x GE + 8 x GE combo + 2 x 10GE SFP+", "16 Gbps firewall, 1.8 Gbps full protection", "2,500 reference users, bypass support"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine USG6000F-S series brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "All-in-one protection", description: "Firewall, IPS, antivirus and VPN in one box." },
      { icon: ekIcons.bolt, title: "Sized on real traffic", description: "1 to 1.8 Gbps with every protection on." },
      { icon: ekIcons.link, title: "Remote access", description: "100 SSL VPN users included." },
      { icon: ekIcons.segments, title: "Virtual firewalls", description: "Separate policies for different teams or tenants." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the USG6000F-S series\n fits best",
    highlightLast: 2,
    paragraphs: ["The USG6000F-S series gives small businesses the protection larger companies use, sized for SME internet links. Size on the full-protection figure, not plain firewall throughput.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "16 Gbps", label: "firewall (S200)" },
      { value: "1.8 Gbps", label: "full protection (S200)", dark: true },
      { value: "4,000", label: "IPsec tunnels (S200)" },
      { value: "2,500", label: "reference users (S200)" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine USG6000F-S series\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "USG6000F-S125",
          open: true,
          rows: [
            { label: "Ports", value: "10 x GE + 2 x 10GE SFP+" },
            { label: "Firewall (1518 byte)", value: "8 Gbps" },
            { label: "FW + IPS + AV (real-world)", value: "1 Gbps" },
            { label: "IPsec", value: "3.7 Gbps; 2,000 tunnels" },
            { label: "Concurrent connections", value: "1,000,000" },
            { label: "SSL VPN", value: "300 Mbps; 100 users included" },
          ],
        },
      ],
      [
        {
          title: "USG6000F-S200",
          open: true,
          rows: [
            { label: "Ports", value: "16 x GE + 8 x GE combo + 2 x 10GE SFP+" },
            { label: "Firewall (1518 byte)", value: "16 Gbps" },
            { label: "FW + IPS + AV (real-world)", value: "1.8 Gbps" },
            { label: "IPsec", value: "5.6 Gbps; 4,000 tunnels" },
            { label: "Concurrent connections", value: "4,000,000" },
            { label: "SSL VPN", value: "750 Mbps; 100 users included" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine USG6000F-S series\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine USG6000F-S series for?", answer: "Small businesses and branches that need firewall, IPS, antivirus and VPN in one box. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine USG6000F-S series a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine USG6000F-S series, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "How do I choose between the S125 and S200?", answer: "Size on full-protection throughput against your internet speed. The S125 suits links up to around 1 Gbps with protection on; the S200 suits faster links and more users." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the USG6000F-S series in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine AR180 series", text: "Wi-Fi 7 router · Fanless", image: `${IMG}/ekitengine-ar180.webp`, href: ekHref("ekitengine-ar180") },
      { title: "eKitEngine AR280", text: "2.5GE router · PoE+ ports", image: `${IMG}/ekitengine-ar280.webp`, href: ekHref("ekitengine-ar280") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-usg6000f-s"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine USG6000F-S series",
    highlightLast: 5,
    models: ["USG6000F-S125", "USG6000F-S200"],
  }),
  footNote: ekFootNote,
};
