import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { FilterCatalogueData } from "@/app/components/common/Sections/FilterCatalogue";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { FW_IMG, fwHref } from "@/app/components/HuaweiProduct/products/security-shared";
import { contactData } from "@/app/components/common/data";

// Generated from huawei-partner-dubai/huawei-network-security-products/index.html

const BANNER = "/assets/images/huawei/security-hero.webp";
const store = fwHref;
// Card images: the product photos the firewall pages use
const img = (slug: string) => `${FW_IMG}/${slug}.webp`;

export const seo = {
  title: "Huawei Firewalls in Dubai | HiSecEngine AI Firewalls | GS IT",
  description: "Huawei HiSecEngine AI firewalls from GS IT in Dubai, from branch desktop models to data centre firewalls, with policy design, installation and support.",
  image: "/assets/images/huawei/og/og-huawei-network-security-products.jpg", // 1200 x 630 social card
  imageAlt: "Huawei HiSecEngine AI firewalls, GS IT",
};

export const bannerData = {
  badge: { label: "Huawei partner in Dubai", logo: "/assets/images/huawei/huawei-logo.svg", alt: "Huawei" },
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "Firewalls" }, { label: "Huawei" }],
  tag: "Huawei network security",
  heading: "Huawei HiSecEngine\n AI firewalls",
  highlightLast: 2,
  description: "Current Huawei HiSecEngine firewalls for branches, head offices and data centres, including the new G series launched in 2026. GS IT designs your security policy, installs the firewalls and supports them after go-live.",
  backgroundImage: BANNER,
  mobbanner: BANNER,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Get a quote", icon: "", bgButton: "bg-white", dark: false, href: enq("quote", { src: "Hero: Get a quote" }) },
  ],
  points: [
    { value: "240 Gbps", desc: "firewall throughput" },
    { value: "135 Gbps", desc: "threat protection" },
    { value: "2026", desc: "new G series" },
  ],
};

export const whyData: BentoData = {
  tag: "Why Huawei firewalls",
  heading: "Protection that keeps\n your network fast",
  highlightLast: 3,
  subhead: "A firewall that slows the network gets switched off or bypassed. HiSecEngine firewalls inspect traffic for threats at full speed, so protection stays on.",
  data: [
    {
      variant: "light",
      big: "99%",
      title: "Unknown threat detection",
      dim: "Huawei figure",
      text: ["HiSecEngine firewalls use AI to detect unknown threats, with over 99% accuracy according to Huawei."],
    },
    {
      variant: "light",
      title: "All-in-one protection",
      dim: "One policy, one box",
      text: ["Firewall, VPN, intrusion prevention, antivirus, URL filtering and bandwidth management in a single policy."],
    },
    {
      variant: "dark",
      title: "New for 2026",
      dim: "HiSecEngine G series",
      text: ["Desktop USG6500G models combine firewall, router and switch for branches. 2U USG6800G models protect head offices and data centres.", "Both launched in March 2026."],
    },
  ],
};

export const catalogueData: FilterCatalogueData = {
  tag: "HiSecEngine range",
  heading: "Huawei AI\n firewall series",
  highlightLast: 2,
  subhead: "Filter by deployment, form factor and performance. Current series only: end-of-sale and superseded models are left out, and we recommend their replacements.",
  sidebarTitle: "Filter firewalls",
  noun: "Huawei firewall series",
  emptyText: "No firewalls match these filters.",
  linkLabel: "View product",
  helpCard: {
    tag: "Need help?",
    title: "Not sure which firewall?",
    text: "Tell us your internet speed, users, sites and the protection you need. A GS IT security engineer will size the firewall with headroom for full inspection.",
    button: { text: "Talk to an expert", href: enq("quote", { src: "Listing: Talk to an expert" }) },
  },
  quick: {
    group: "dep",
    label: "Deployment",
    all: "All",
    options: [
      { value: "branch", label: "Branch" },
      { value: "hq", label: "Head office" },
      { value: "dc", label: "Data centre" },
    ],
  },
  groups: [
    {
      key: "dep",
      title: "Deployment",
      options: [
        { value: "branch", label: "Branch and small business" },
        { value: "hq", label: "Head office" },
        { value: "dc", label: "Data centre" },
      ],
    },
    {
      key: "form",
      title: "Form factor",
      options: [
        { value: "desk", label: "Desktop" },
        { value: "rack", label: "Rack mount" },
      ],
    },
    {
      key: "gen",
      title: "Generation",
      options: [
        { value: "g", label: "G series (2026)" },
        { value: "f", label: "F series" },
      ],
    },
  ],
  products: [
    {
      tag: "Branch, new in 2026",
      title: "HiSecEngine USG6500G",
      description: "Desktop AI firewalls that combine firewall, router and switch in one box, with 5G and PoE options.",
      image: img("hisecengine-usg6500g"),
      href: store("hisecengine-usg6500g"),
      specs: [{ label: "Models", value: "USG6550G-D, -DP, -D5G, -DP5G, USG6570G-D, USG6590G-D" }, { label: "Ports", value: "Up to 12 x GE, 4 x 10GE" }, { label: "Options", value: "5G uplink, PoE" }],
      filters: { dep: ["branch"], form: ["desk"], gen: ["g"] },
      enquireHref: enq("quote", { model: "HiSecEngine USG6500G", src: "Card: HiSecEngine USG6500G" }),
    },
    {
      tag: "Small business",
      title: "HiSecEngine USG6500F",
      description: "AI firewalls for small enterprises, branch offices and chain stores, in rack and desktop versions.",
      image: img("hisecengine-usg6500f"),
      href: store("hisecengine-usg6500f"),
      specs: [{ label: "Versions", value: "USG6500F, USG6500F-D, USG6500F-DL" }, { label: "Desktop ports", value: "Up to 2 x 10GE, 2 x GE SFP, 8 x GE" }, { label: "Protection", value: "Firewall, VPN, IPS, antivirus, URL filtering" }],
      filters: { dep: ["branch"], form: ["desk", "rack"], gen: ["f"] },
      enquireHref: enq("quote", { model: "HiSecEngine USG6500F", src: "Card: HiSecEngine USG6500F" }),
    },
    {
      tag: "Head office",
      title: "HiSecEngine USG6600F",
      description: "AI firewalls for head office and data centre edges, with SD-WAN and IPv4/IPv6 dual stack.",
      image: img("hisecengine-usg6600f"),
      href: store("hisecengine-usg6600f"),
      specs: [{ label: "Models", value: "USG6615F to USG6685F" }, { label: "Firewall", value: "15 to 80 Gbps" }, { label: "Threat protection", value: "From 4 Gbps (Enterprise Mix)" }, { label: "Latency", value: "18 µs" }],
      filters: { dep: ["hq", "dc"], form: ["rack"], gen: ["f"] },
      enquireHref: enq("quote", { model: "HiSecEngine USG6600F", src: "Card: HiSecEngine USG6600F" }),
    },
    {
      tag: "Large enterprise",
      title: "HiSecEngine USG6700F",
      description: "High-performance AI firewalls for large enterprises and data centre edges.",
      image: img("hisecengine-usg6700f"),
      href: store("hisecengine-usg6700f"),
      specs: [{ label: "Models", value: "USG6710F, USG6715F, USG6725F" }, { label: "Firewall", value: "100 to 240 Gbps" }, { label: "Threat protection", value: "14 to 24 Gbps (Enterprise Mix)" }, { label: "IPsec VPN", value: "60 to 90 Gbps" }],
      filters: { dep: ["hq", "dc"], form: ["rack"], gen: ["f"] },
      enquireHref: enq("quote", { model: "HiSecEngine USG6700F", src: "Card: HiSecEngine USG6700F" }),
    },
    {
      tag: "HQ and data centre, new in 2026",
      title: "HiSecEngine USG6800G",
      description: "2U AI firewalls as hub gateways for headquarters, campuses and data centres.",
      image: img("hisecengine-usg6800g"),
      href: store("hisecengine-usg6800g"),
      specs: [{ label: "Models", value: "USG6855G, USG6875G, USG6885G" }, { label: "Ports", value: "4 x 400GE, 4 x 100GE, 32 x 25GE" }, { label: "Threat protection", value: "Up to 135 Gbps (USG6885G)" }],
      filters: { dep: ["hq", "dc"], form: ["rack"], gen: ["g"] },
      enquireHref: enq("quote", { model: "HiSecEngine USG6800G", src: "Card: HiSecEngine USG6800G" }),
    },
  ],
};

export const managementData: OptionCardsData = {
  tag: "Management",
  heading: "Run your security\n the way your team works",
  highlightLast: 5,
  subhead: "How you manage firewalls depends on how many you run. We set up the option that fits and document every rule.",
  data: [
    { kicker: "Many sites", title: "Central management", text: "Firewalls across branches and head office managed from one platform, with policies pushed to every site." },
    { kicker: "Single site", title: "Web console", text: "Each firewall managed on its own, for a head office with one or two branches." },
    { kicker: "Ongoing", title: "Managed by GS IT", text: "Rule reviews, signature updates and incident response under a GS IT AMC contract." },
  ],
};

export const useCasesData: FeatureGridData = {
  tag: "Use cases",
  heading: "Where HiSecEngine firewalls\n fit your business",
  highlightLast: 3,
  subhead: "Most projects start with one of these and extend to the rest of the site.",
  data: [
    { icon: "<path d=\"M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6\"/>", title: "Branch offices", description: "A desktop firewall with router and switch built in, for one box per branch." },
    { icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>", title: "Head office edge", description: "Full inspection of internet traffic with IPS, antivirus and URL filtering." },
    { icon: "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>", title: "Site-to-site VPN", description: "Encrypted links between branches, head office and cloud." },
    { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"6\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"6\" rx=\"1.5\"/><path d=\"M7 7h.01M7 17h.01\"/>", title: "Data centre edge", description: "High-throughput firewalls in front of servers and applications." },
    { icon: "<path d=\"M3 4h2l2.4 11h11l2-8H6.2\"/><circle cx=\"9\" cy=\"20\" r=\"1.5\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\"/>", title: "Retail chains", description: "The same firewall policy at every store, managed centrally." },
    { icon: "<rect x=\"4\" y=\"11\" width=\"16\" height=\"10\" rx=\"2\"/><path d=\"M8 11V7a4 4 0 0 1 8 0v4\"/>", title: "Compliance", description: "Logged, documented rules that support your audit requirements." },
  ],
};

export const procedureData = {
  tag: "How we deliver",
  heading: "From security review\n to supported firewall",
  highlightLast: 3,
  subhead: "Every step ends with a clear output, so you know where the project stands.",
  data: [
    { title: "Review", text: "Current rules, internet links, VPNs and the threats you need to stop." },
    { title: "Design", text: "Firewall model, zones and policy in one proposal." },
    { title: "Install", text: "Racking, cabling and configuration built to the design." },
    { title: "Migrate", text: "Rule-by-rule migration from your old firewall, with cutover outside working hours." },
    { title: "Support", text: "Signature updates, rule reviews and incident response after go-live." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Huawei firewall\n questions answered",
  highlightLast: 2,
  faqData: [
    { question: "How do I choose the right firewall size?", answer: "Size on threat protection throughput, not plain firewall throughput. Plain throughput drops sharply once IPS and antivirus are on. We size to your internet speed with every protection you need switched on." },
    { question: "What is the difference between the F and G series?", answer: "The G series launched in March 2026 on new hardware. Desktop G models combine firewall, router and switch for branches, and 2U G models serve head offices and data centres. The F series remains in Huawei's current range." },
    { question: "Can you migrate rules from our existing firewall?", answer: "Yes, from Huawei or another brand. We map every rule, NAT and VPN to the new firewall, test them and cut over outside working hours." },
    { question: "Do Huawei firewalls support SD-WAN and VPN?", answer: "Yes. Current HiSecEngine firewalls support IPsec and SSL VPN, and F series models support secure SD-WAN." },
    { question: "Why don't I see older Huawei firewalls here?", answer: "We list current series only, so you don't buy into a range being phased out. If you run older USG firewalls, we can still support them and plan the move." },
    { question: "Do you install and support Huawei firewalls?", answer: "Yes. GS IT is a Huawei partner in Dubai. We design, install and configure your firewalls, then support them after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
  ],
};

// Quote form: the hero, catalogue cards and help card open its tabs (prefilled with the series picked)
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your firewall\n with a security engineer",
  highlightLast: 4,
  steps: ["Tell us your internet links, users, sites and VPNs.", "We size the firewall with full protection switched on.", "You get a proposal with the design, bill of materials, timeline and quote."],
  note: "Clicked Enquire on a product? The form is already filled in with what you picked.",
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "New firewall", title: "Request a Huawei firewall quote", pickName: "New firewall", doneName: "Huawei firewall quote", modelField: "model" },
    { value: "replace", label: "Replace existing firewall", title: "Plan your firewall replacement", pickName: "Replace existing firewall", doneName: "firewall replacement", modelField: "model" },
    { value: "support", label: "Support", title: "Get support for your Huawei firewalls", pickName: "Support", doneName: "support" },
  ],
  fields: [
    { name: "model", label: "Firewall series", type: "select", show: ["quote", "replace"], full: true, empty: "Not sure, help me choose", options: ["HiSecEngine USG6500G", "HiSecEngine USG6500F", "HiSecEngine USG6600F", "HiSecEngine USG6700F", "HiSecEngine USG6800G"] },
    { name: "internet_speed", label: "Internet speed", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Up to 500 Mbps", "500 Mbps to 1 Gbps", "1 to 10 Gbps", "Over 10 Gbps"] },
    { name: "users", label: "Users", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Up to 50", "51 to 200", "201 to 1,000", "Over 1,000"] },
    { name: "sites", label: "Number of sites", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "timeline", label: "Timeline", type: "select", show: ["quote", "replace"], empty: "Not sure yet", options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"] },
    { name: "current_equipment", label: "Current firewall", type: "text", show: ["replace", "support"], full: true, placeholder: "e.g. Huawei USG6000E, FortiGate, Sophos, other brand" },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Internet speed, users, sites, VPNs, timeline",
  page: "huawei-network-security-products",
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT security engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "security engineer", // the design says "network engineer" here, but "security engineer" everywhere else
  againText: "Send another request",
};

export const footNote = "Huawei, HiSecEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";
