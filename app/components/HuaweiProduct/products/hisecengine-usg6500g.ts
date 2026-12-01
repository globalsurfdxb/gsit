import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { FW_IMG as IMG, fwHref, fwCrumbs, fwHeroButtons, fwQuals, fwIcons, fwEnquiry, fwModelLink, fwFootNote } from "./security-shared";

const NAME = "HiSecEngine USG6500G";

const DATASHEET = { text: "Download the HiSecEngine USG6500G datasheet (PDF)", href: "/assets/datasheets/huawei/network-security/huawei-hisecengine-usg6500g-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: fwModelLink(name),
});

// Generated from huawei-network-security-products/hisecengine-usg6500g/index.html
export const hisecengineUsg6500g: LogitechProductData = {
  slug: "hisecengine-usg6500g",
  seo: { title: "Huawei HiSecEngine USG6500G in Dubai | Firewalls | GS IT", description: "HiSecEngine USG6500G from GS IT, a Huawei partner in Dubai. Desktop AI firewalls launched in 2026: firewall, router and switch in one box, with 5G options." },
  name: "Huawei HiSecEngine USG6500G",
  image: `${IMG}/hisecengine-usg6500g.webp`,
  quals: fwQuals,
  heroData: {
    crumbs: fwCrumbs(NAME),
    gallery: [
      { src: `${IMG}/hisecengine-usg6500g.webp`, alt: "Huawei HiSecEngine USG6500G" },
    ],
    badge: huaweiBadge,
    tag: "Huawei branch AI firewall",
    heading: "HiSecEngine\n USG6500G",
    highlightLast: 1,
    description: "Desktop AI firewalls launched in 2026 that combine firewall, router and switch in one box, with 5G and PoE options.",
    pills: ["New in 2026", "5G and PoE models"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "HiSecEngine USG6500G" },
      { label: "Role", value: "Branch firewall" },
      { label: "Models", value: "USG6550G-D, -DP, -D5G, -DP5G, USG6570G-D, USG6590G-D" },
      { label: "Ports", value: "Up to 12 x GE, 4 x 10GE" },
      { label: "Form factor", value: "Desktop" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Three in one", text: "firewall, router and switch" },
      { label: "5G models", text: "D5G and DP5G for a mobile uplink" },
      { label: "PoE models", text: "DP versions power cameras and access points" },
      { label: "New generation", text: "G series launched at MWC 2026" },
    ],
    buttons: fwHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "HiSecEngine USG6500G\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("USG6550G-D", "Desktop", ["Firewall, router and switch"]),
          model("USG6550G-DP", "Desktop with PoE", ["Powers access points and cameras"]),
          model("USG6550G-D5G", "Desktop with 5G", ["Mobile uplink built in"]),
          model("USG6550G-DP5G", "Desktop with PoE and 5G", ["PoE plus 5G uplink"]),
          model("USG6570G-D", "Desktop", ["Firewall, router and switch"]),
          model("USG6590G-D", "Desktop", ["Firewall, router and switch"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Protection that keeps\n your network fast",
    highlightLast: 3,
    subhead: "What the HiSecEngine USG6500G brings to your network, and what GS IT adds around it.",
    data: [
      { icon: fwIcons.shield, title: "Three in one", description: "Firewall, router and switch." },
      { icon: fwIcons.bolt, title: "5G models", description: "D5G and DP5G for a mobile uplink." },
      { icon: fwIcons.link, title: "PoE models", description: "DP versions power cameras and access points." },
      { icon: fwIcons.lock, title: "New generation", description: "G series launched at MWC 2026." },
      { icon: fwIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: fwIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the USG6500G\n fits best",
    highlightLast: 2,
    paragraphs: ["The USG6500G replaces a branch firewall, router and switch with one desktop box. PoE models power the access points and cameras, and 5G models keep the branch online without a fixed line.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "2026", label: "launch year" },
      { value: "12 x GE", label: "ports (max)", dark: true },
      { value: "4 x 10GE", label: "ports (max)" },
      { value: "5G", label: "models" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "HiSecEngine USG6500G\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Series",
          open: true,
          rows: [
            { label: "Models", value: "USG6550G-D, USG6550G-DP, USG6550G-D5G, USG6550G-DP5G, USG6570G-D, USG6590G-D" },
            { label: "Ports", value: "Up to 12 x GE and 4 x 10GE" },
            { label: "Options", value: "5G uplink, PoE" },
            { label: "Launch", value: "MWC Barcelona, March 2026" },
          ],
        },
        {
          title: "Ports by model",
          open: true,
          rows: [
            { label: "USG6550G-D", value: "4 x GE + 1 x GE SFP" },
            { label: "USG6550G-DP / -D5G / -DP5G", value: "4 x GE + 2 x 2.5GE + 2 x 10GE SFP+; 5G on 5G models" },
            { label: "USG6570G-D / USG6590G-D", value: "12 x GE + 4 x 10GE SFP+" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Form factor", value: "Desktop, 320 x 210 x 43.6 mm" },
            { label: "Application control", value: "6,000+ applications" },
            { label: "Unknown threats", value: "95% detection rate, per Huawei" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "HiSecEngine USG6500G\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the HiSecEngine USG6500G for?", answer: "Branches, shops and small offices that want one device at the edge. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the HiSecEngine USG6500G a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing firewall?", answer: "Yes, from Huawei or another brand. We migrate every rule, NAT and VPN to the new firewall, test them and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the HiSecEngine USG6500G, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the USG6500G in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "HiSecEngine USG6500F", text: "Rack and desktop · 10GE ports", image: `${IMG}/hisecengine-usg6500f.webp`, href: fwHref("hisecengine-usg6500f") },
      { title: "HiSecEngine USG6600F", text: "15 to 80 Gbps · 18 µs latency", image: `${IMG}/hisecengine-usg6600f.webp`, href: fwHref("hisecengine-usg6600f") },
    ],
  },
  enquiryTabs: fwEnquiry({
    page: fwHref("hisecengine-usg6500g"),
    product: NAME,
    heading: "Get a quote\n for the HiSecEngine USG6500G",
    highlightLast: 4,
    models: ["USG6550G-D", "USG6550G-DP", "USG6550G-D5G", "USG6550G-DP5G", "USG6570G-D", "USG6590G-D"],
  }),
  footNote: fwFootNote,
};
