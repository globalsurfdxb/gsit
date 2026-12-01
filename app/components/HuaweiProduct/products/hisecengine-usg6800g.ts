import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { FW_IMG as IMG, fwHref, fwCrumbs, fwHeroButtons, fwQuals, fwIcons, fwEnquiry, fwModelLink, fwFootNote } from "./security-shared";

const NAME = "HiSecEngine USG6800G";

const DATASHEET = { text: "Download the HiSecEngine USG6800G datasheet (PDF)", href: "/assets/datasheets/huawei/network-security/huawei-hisecengine-usg6800g-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: fwModelLink(name),
});

// Generated from huawei-network-security-products/hisecengine-usg6800g/index.html
export const hisecengineUsg6800g: LogitechProductData = {
  slug: "hisecengine-usg6800g",
  seo: { title: "Huawei HiSecEngine USG6800G in Dubai | Firewalls | GS IT", description: "HiSecEngine USG6800G from GS IT, a Huawei partner in Dubai. 2U AI firewalls, new in 2026, for head offices and data centres: up to 135 Gbps threat protection." },
  name: "Huawei HiSecEngine USG6800G",
  image: `${IMG}/hisecengine-usg6800g.webp`,
  quals: fwQuals,
  heroData: {
    crumbs: fwCrumbs(NAME),
    gallery: [
      { src: `${IMG}/hisecengine-usg6800g.webp`, alt: "Huawei HiSecEngine USG6800G" },
    ],
    badge: huaweiBadge,
    tag: "Huawei HQ and data centre AI firewall",
    heading: "HiSecEngine\n USG6800G",
    highlightLast: 1,
    description: "2U AI firewalls launched in 2026 as hub gateways for headquarters, campuses and data centres, with up to 135 Gbps threat protection.",
    pills: ["New in 2026", "400GE ports"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "HiSecEngine USG6800G" },
      { label: "Models", value: "USG6855G, USG6875G, USG6885G" },
      { label: "Ports", value: "4 x 400GE, 4 x 100GE, 32 x 25GE" },
      { label: "Threat protection", value: "Up to 135 Gbps (USG6885G)" },
      { label: "Form factor", value: "2U" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Up to 135 Gbps", text: "threat protection on the USG6885G" },
      { label: "400GE ports", text: "4 x 400GE, 4 x 100GE and 32 x 25GE" },
      { label: "Hub gateway", text: "for headquarters, campuses and data centres" },
      { label: "New generation", text: "G series launched at MWC 2026" },
    ],
    buttons: fwHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "HiSecEngine USG6800G\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("USG6855G", "2U", ["Hub firewall"]),
          model("USG6875G", "2U", ["Hub firewall"]),
          model("USG6885G", "2U, top model", ["Up to 135 Gbps threat protection"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Protection that keeps\n your network fast",
    highlightLast: 3,
    subhead: "What the HiSecEngine USG6800G brings to your network, and what GS IT adds around it.",
    data: [
      { icon: fwIcons.shield, title: "Up to 135 Gbps", description: "Threat protection on the USG6885G." },
      { icon: fwIcons.bolt, title: "400GE ports", description: "4 x 400GE, 4 x 100GE and 32 x 25GE." },
      { icon: fwIcons.link, title: "Hub gateway", description: "For headquarters, campuses and data centres." },
      { icon: fwIcons.lock, title: "New generation", description: "G series launched at MWC 2026." },
      { icon: fwIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: fwIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the USG6800G\n fits best",
    highlightLast: 2,
    paragraphs: ["The USG6800G is the hub firewall for large networks. 400GE ports connect it directly to a data centre core, and it keeps full threat inspection running at over 100 Gbps.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "135 Gbps", label: "threat protection" },
      { value: "4 x 400GE", label: "ports", dark: true },
      { value: "32 x 25GE", label: "ports" },
      { value: "2U", label: "form factor" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "HiSecEngine USG6800G\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Series",
          open: true,
          rows: [
            { label: "Models", value: "USG6855G, USG6875G, USG6885G" },
            { label: "Ports", value: "4 x 400GE, 4 x 100GE, 32 x 25GE" },
            { label: "Threat protection", value: "Up to 135 Gbps (USG6885G)" },
            { label: "Form factor", value: "2U fixed" },
            { label: "Launch", value: "MWC Barcelona, March 2026" },
          ],
        },
      ],
      [
        {
          title: "Protection",
          open: true,
          rows: [
            { label: "Integrated", value: "Firewall, VPN, IPS, antivirus, bandwidth management, anti-DDoS, URL filtering" },
            { label: "DDoS", value: "10+ common DDoS and 20+ single-packet attacks" },
            { label: "Engines", value: "NP, pattern matching and encryption co-processors" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "HiSecEngine USG6800G\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the HiSecEngine USG6800G for?", answer: "Headquarters, large campuses and data centres. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the HiSecEngine USG6800G a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing firewall?", answer: "Yes, from Huawei or another brand. We migrate every rule, NAT and VPN to the new firewall, test them and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the HiSecEngine USG6800G, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the USG6800G in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "HiSecEngine USG6600F", text: "15 to 80 Gbps · 18 µs latency", image: `${IMG}/hisecengine-usg6600f.webp`, href: fwHref("hisecengine-usg6600f") },
      { title: "HiSecEngine USG6700F", text: "Up to 240 Gbps · 90 Gbps IPsec", image: `${IMG}/hisecengine-usg6700f.webp`, href: fwHref("hisecengine-usg6700f") },
    ],
  },
  enquiryTabs: fwEnquiry({
    page: fwHref("hisecengine-usg6800g"),
    product: NAME,
    heading: "Get a quote\n for the HiSecEngine USG6800G",
    highlightLast: 4,
    models: ["USG6855G", "USG6875G", "USG6885G"],
  }),
  footNote: fwFootNote,
};
