import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { FilterCatalogueData } from "@/app/components/common/Sections/FilterCatalogue";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { EK_IMG, ekHref } from "@/app/components/HuaweiProduct/products/ekit-shared";
import { IH_IMG, IH_STORE } from "@/app/components/HuaweiProduct/products/ideahub-shared";
import { contactData } from "@/app/components/common/data";

// Generated from huawei-partner-dubai/huawei-ekit/index.html

const BANNER = "/assets/images/huawei/ekit-hero.webp";
// The range also lists two IdeaHub boards; every other card is an eKit product in its own store section
const isIdeaHub = (slug: string) => slug.startsWith("ideahub-");
const store = (slug: string) => (isIdeaHub(slug) ? `${IH_STORE}/${slug}` : ekHref(slug));
const img = (slug: string) => `${isIdeaHub(slug) ? IH_IMG : EK_IMG}/${slug}.webp`;

export const seo = {
  title: "Huawei eKit for SMEs in Dubai | Wi-Fi 7, Switches | GS IT",
  description: "Huawei eKit Wi-Fi 7 access points, 2.5GE switches, routers and firewalls for SMEs, from GS IT in Dubai with design, installation and support.",
  image: "/assets/images/huawei/og/og-huawei-ekit.jpg", // 1200 x 630 social card
  imageAlt: "Huawei eKit networking for small and mid-size businesses, GS IT",
};

export const bannerData = {
  badge: { label: "Huawei partner in Dubai", logo: "/assets/images/huawei/huawei-logo.svg", alt: "Huawei" },
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "SME networking" }, { label: "Huawei" }],
  tag: "Huawei eKit",
  heading: "Huawei eKit\n networking for small and mid-size businesses",
  highlightLast: 6,
  description: "Current Huawei eKit Wi-Fi 7 access points, 2.5GE switches, routers and firewalls, built for offices, hotels, schools and shops, and managed from one app. GS IT designs the network, installs it and supports it after go-live.",
  backgroundImage: BANNER,
  mobbanner: BANNER,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Get a quote", icon: "", bgButton: "bg-white", dark: false, href: enq("quote", { src: "Hero: Get a quote" }) },
  ],
  points: [
    { value: "Wi-Fi 7", desc: "access points" },
    { value: "2.5GE", desc: "switches and routers" },
    { value: "1 app", desc: "to set up and manage" },
  ],
};

export const whyData: BentoData = {
  tag: "Why Huawei eKit",
  heading: "Enterprise-grade networking,\n sized for smaller sites",
  highlightLast: 4,
  subhead: "Small businesses need fast, reliable Wi-Fi and wired networks just as much as large ones, usually without an IT team on site. eKit brings Huawei's network technology to smaller sites, with setup and monitoring from a phone.",
  data: [
    {
      variant: "light",
      big: "2.5GE",
      title: "Faster without new cabling",
      dim: "Wi-Fi 7 plus 2.5GE",
      text: ["Huawei's Wi-Fi 7 and 2.5GE design runs over existing Cat5e cabling, so you upgrade speed without re-cabling."],
    },
    {
      variant: "light",
      title: "One app",
      dim: "Set up and check from a phone",
      text: ["The HUAWEI eKit app configures, monitors and inspects switches and access points from the cloud, so most changes need no site visit."],
    },
    {
      variant: "dark",
      title: "Built for SMEs",
      dim: "Offices, hotels, schools, shops",
      text: ["eKit is Huawei's range for small and mid-size businesses, with products and solutions designed for those sites.", "Larger campuses suit Huawei's CloudEngine and AirEngine ranges."],
    },
  ],
};

export const catalogueData: FilterCatalogueData = {
  tag: "eKit range",
  heading: "Huawei eKit\n networking and collaboration",
  highlightLast: 3,
  subhead: "Filter by product type, location and port speed. Current models only. If you run an older eKit Wi-Fi 6 network, we can extend it and plan the upgrade.",
  sidebarTitle: "Filter eKit products",
  noun: "Huawei eKit series",
  emptyText: "No eKit products match these filters.",
  linkLabel: "View product",
  helpCard: {
    tag: "Need help?",
    title: "Not sure what you need?",
    text: "Tell us your site, number of users and what you run today. A GS IT engineer will design the network and pick the right eKit models.",
    button: { text: "Talk to an expert", href: enq("quote", { src: "Listing: Talk to an expert" }) },
  },
  quick: {
    group: "type",
    label: "Product type",
    all: "All",
    options: [
      { value: "ap", label: "Wi-Fi" },
      { value: "sw", label: "Switches" },
      { value: "rt", label: "Routers" },
      { value: "fw", label: "Firewalls" },
      { value: "ih", label: "IdeaHub" },
    ],
  },
  groups: [
    {
      key: "type",
      title: "Product type",
      options: [
        { value: "ap", label: "Wi-Fi access points" },
        { value: "sw", label: "Switches" },
        { value: "rt", label: "Routers" },
        { value: "fw", label: "Firewalls" },
        { value: "ih", label: "IdeaHub boards" },
      ],
    },
    {
      key: "loc",
      title: "Location",
      options: [
        { value: "indoor", label: "Indoor" },
        { value: "outdoor", label: "Outdoor" },
      ],
    },
    {
      key: "spd",
      title: "Top port speed",
      options: [
        { value: "g25", label: "2.5GE" },
        { value: "g5", label: "5GE" },
        { value: "g10", label: "10GE and above" },
      ],
    },
  ],
  products: [
    {
      tag: "Entry Wi-Fi 7",
      title: "eKitEngine AP371",
      description: "Entry Wi-Fi 7 access point with smart antennas, for small offices, shops and hotel rooms.",
      image: img("ekitengine-ap371"),
      href: store("ekitengine-ap371"),
      specs: [{ label: "Device rate", value: "3.57 Gbps" }, { label: "Radios", value: "Dual-radio" }, { label: "Users", value: "150 recommended, 256 max" }, { label: "Coverage", value: "18 m optimal" }],
      filters: { type: ["ap"], loc: ["indoor"], spd: [] },
      enquireHref: enq("quote", { model: "eKitEngine AP371", src: "Card: eKitEngine AP371" }),
    },
    {
      tag: "Office Wi-Fi 7",
      title: "eKitEngine AP572",
      description: "Wi-Fi 7 access point with a 2.5GE uplink, for busy offices, classrooms and meeting areas.",
      image: img("ekitengine-ap572"),
      href: store("ekitengine-ap572"),
      specs: [{ label: "Device rate", value: "6.45 Gbps" }, { label: "Ports", value: "1 x 2.5GE, 1 x GE" }, { label: "Users", value: "160 recommended, 1,024 max" }, { label: "Coverage", value: "30 m optimal" }],
      filters: { type: ["ap"], loc: ["indoor"], spd: ["g25"] },
      enquireHref: enq("quote", { model: "eKitEngine AP572", src: "Card: eKitEngine AP572" }),
    },
    {
      tag: "High density",
      title: "eKitEngine AP673",
      description: "Tri-radio Wi-Fi 7 access point with a 5GE uplink, for crowded floors, lobbies and lecture rooms.",
      image: img("ekitengine-ap673"),
      href: store("ekitengine-ap673"),
      specs: [{ label: "Device rate", value: "13.66 Gbps" }, { label: "Radios", value: "2.4, 5 and 6 GHz" }, { label: "Users", value: "300 recommended, 1,024 max" }, { label: "Coverage", value: "40 m optimal" }],
      filters: { type: ["ap"], loc: ["indoor"], spd: ["g5"] },
      enquireHref: enq("quote", { model: "eKitEngine AP673", src: "Card: eKitEngine AP673" }),
    },
    {
      tag: "Outdoor",
      title: "eKitEngine AP771",
      description: "Outdoor Wi-Fi 7 access point for courtyards, pool areas and car parks.",
      image: img("ekitengine-ap771"),
      href: store("ekitengine-ap771"),
      specs: [{ label: "Device rate", value: "3.57 Gbps" }, { label: "Coverage", value: "130 m optimal" }, { label: "Port", value: "1 x 2.5GE, PoE powered" }, { label: "Operating temp.", value: "-30°C to +60°C" }],
      filters: { type: ["ap"], loc: ["outdoor"], spd: ["g25"] },
      enquireHref: enq("quote", { model: "eKitEngine AP771", src: "Card: eKitEngine AP771" }),
    },
    {
      tag: "Outdoor, long range",
      title: "eKitEngine AP772 and AP772E",
      description: "Higher-speed outdoor Wi-Fi 7 for large open areas, with a 10GE fibre uplink on the AP772E.",
      image: img("ekitengine-ap772"),
      href: store("ekitengine-ap772"),
      specs: [{ label: "Device rate", value: "6.45 Gbps" }, { label: "Coverage", value: "140 m (AP772), 250 m (AP772E)" }, { label: "Users", value: "130 recommended, 1,024 max" }, { label: "Uplink", value: "2.5GE; plus 10GE SFP+ on AP772E" }],
      filters: { type: ["ap"], loc: ["outdoor"], spd: ["g25", "g10"] },
      enquireHref: enq("quote", { model: "eKitEngine AP772 and AP772E", src: "Card: eKitEngine AP772 and AP772E" }),
    },
    {
      tag: "Fanless access",
      title: "eKitEngine S310S series",
      description: "Access switches with PoE+ and 2.5GE uplinks, including fanless models for quiet offices and shops.",
      image: img("ekitengine-s310s"),
      href: store("ekitengine-s310s"),
      specs: [{ label: "S310S-24P4J", value: "24 x GE PoE+, 4 x 2.5GE SFP, 400 W PoE" }, { label: "S310S-10PN4JX", value: "8 x GE, 2 x 2.5GE PoE+, 2 x 10GE SFP+" }, { label: "Design", value: "Fanless 10-port models" }],
      filters: { type: ["sw"], loc: ["indoor"], spd: ["g25", "g10"] },
      enquireHref: enq("quote", { model: "eKitEngine S310S series", src: "Card: eKitEngine S310S series" }),
    },
    {
      tag: "2.5GE access",
      title: "eKitEngine S310 series",
      description: "Managed access switches with 10GE uplinks and stacking, including 2.5GE PoE+ models for Wi-Fi 7.",
      image: img("ekitengine-s310"),
      href: store("ekitengine-s310"),
      specs: [{ label: "S310-24PN4X", value: "24 x 2.5GE PoE+, 4 x 10GE SFP+" }, { label: "PoE budget", value: "400 W (S310-24PN4X)" }, { label: "Switching", value: "Up to 200 Gbps" }, { label: "Stacking", value: "Up to 4 switches" }],
      filters: { type: ["sw"], loc: ["indoor"], spd: ["g25", "g10"] },
      enquireHref: enq("quote", { model: "eKitEngine S310 series", src: "Card: eKitEngine S310 series" }),
    },
    {
      tag: "10GE core",
      title: "eKitEngine S620 series",
      description: "10GE core switches for the centre of an SME network, with 25GE and 100GE options.",
      image: img("ekitengine-s620"),
      href: store("ekitengine-s620"),
      specs: [{ label: "S620-24T16X8Y2CZ", value: "24 x GE, 16 x 10GE, 8 x 25GE, 2 x 40/100GE" }, { label: "S620-16X8YZ", value: "16 x 10GE, 8 x 25GE" }, { label: "Switching", value: "Up to 1,568 Gbps" }],
      filters: { type: ["sw"], loc: ["indoor"], spd: ["g10"] },
      enquireHref: enq("quote", { model: "eKitEngine S620 series", src: "Card: eKitEngine S620 series" }),
    },
    {
      tag: "Wi-Fi 7 router",
      title: "eKitEngine AR180 series",
      description: "Fanless all-in-one router with Wi-Fi 7 for startups and small shops: routing, switching, Wi-Fi and internet management in one box.",
      image: img("ekitengine-ar180"),
      href: store("ekitengine-ar180"),
      specs: [{ label: "Ports", value: "1 x 2.5GE WAN, 4 x GE" }, { label: "Users", value: "Up to 100 devices" }, { label: "Wi-Fi control", value: "Up to 8 APs" }, { label: "Egress", value: "2 Gbps; VPN 200 Mbps" }],
      filters: { type: ["rt"], loc: ["indoor"], spd: ["g25"] },
      enquireHref: enq("quote", { model: "eKitEngine AR180 series", src: "Card: eKitEngine AR180 series" }),
    },
    {
      tag: "2.5GE gateway",
      title: "eKitEngine AR280",
      description: "2.5GE multi-service router for small offices, with PoE+ ports, application control and VPN.",
      image: img("ekitengine-ar280"),
      href: store("ekitengine-ar280"),
      specs: [{ label: "Ports", value: "1 x 2.5GE, 4 x GE PoE+" }, { label: "Users", value: "Up to 150 devices" }, { label: "Wi-Fi control", value: "Up to 16 APs" }, { label: "IPsec", value: "16 tunnels; VPN 200 Mbps" }],
      filters: { type: ["rt"], loc: ["indoor"], spd: ["g25"] },
      enquireHref: enq("quote", { model: "eKitEngine AR280", src: "Card: eKitEngine AR280" }),
    },
    {
      tag: "SME firewall",
      title: "eKitEngine USG6000F-S series",
      description: "AI firewalls for small businesses and branches, with IPS, antivirus and VPN in desktop or 1U models.",
      image: img("ekitengine-usg6000f-s"),
      href: store("ekitengine-usg6000f-s"),
      specs: [{ label: "Models", value: "USG6000F-S125, USG6000F-S200" }, { label: "Firewall", value: "8 to 16 Gbps" }, { label: "Full protection", value: "1 to 1.8 Gbps (FW, IPS, AV)" }, { label: "Users (reference)", value: "600 to 2,500" }],
      filters: { type: ["fw"], loc: ["indoor"], spd: ["g10"] },
      enquireHref: enq("quote", { model: "eKitEngine USG6000F-S series", src: "Card: eKitEngine USG6000F-S series" }),
    },
    {
      tag: "Meeting board",
      title: "IdeaHub B3",
      description: "All-in-one meeting board with a 4K camera, cloud meetings and wireless sharing for everyday meeting rooms.",
      image: img("ideahub-b3"),
      href: store("ideahub-b3"),
      specs: [{ label: "Sizes", value: "65, 75 and 86 inch" }, { label: "Camera", value: "4K" }, { label: "Audio", value: "6 mics, 10 m pickup" }, { label: "Sharing", value: "Wi-Fi 6, direct projection" }],
      filters: { type: ["ih"], loc: ["indoor"], spd: [] },
      enquireHref: enq("quote", { model: "IdeaHub B3", src: "Card: IdeaHub B3" }),
    },
    {
      tag: "Whiteboard",
      title: "IdeaHub Board 3 Pro",
      description: "Interactive whiteboard with wireless 4K sharing for discussion areas, training rooms and shops.",
      image: img("ideahub-board-3-pro"),
      href: store("ideahub-board-3-pro"),
      specs: [{ label: "Sizes", value: "65, 75 and 86 inch" }, { label: "Screen", value: "4K soft light, anti-blue light" }, { label: "Writing", value: "16 ms latency" }],
      filters: { type: ["ih"], loc: ["indoor"], spd: [] },
      enquireHref: enq("quote", { model: "IdeaHub Board 3 Pro", src: "Card: IdeaHub Board 3 Pro" }),
    },
  ],
};

export const managementData: OptionCardsData = {
  tag: "Management",
  heading: "Run your network\n from your phone",
  highlightLast: 3,
  subhead: "eKit is designed to be managed without specialist tools. We set it up, hand over access and document the network for your team.",
  data: [
    { kicker: "Mobile", title: "HUAWEI eKit app", text: "Scan to add devices, then configure, monitor and run health checks from a phone." },
    { kicker: "Browser", title: "eKit SNC cloud platform", text: "Huawei's cloud web platform manages eKit sites and devices from a browser." },
    { kicker: "Ongoing", title: "Managed by GS IT", text: "Monitoring, firmware updates and on-site help under a GS IT AMC contract." },
  ],
};

export const useCasesData: FeatureGridData = {
  tag: "Use cases",
  heading: "Where Huawei eKit\n fits your business",
  highlightLast: 3,
  subhead: "Most projects start with Wi-Fi and grow to cover switching, security and meeting rooms.",
  data: [
    { icon: "<path d=\"M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6\"/>", title: "Small and mid-size offices", description: "Wi-Fi 7, 2.5GE switching and a firewall, managed from one app." },
    { icon: "<path d=\"M3 7h18v10H3z\"/><path d=\"M7 17v3M17 17v3M3 12h18\"/>", title: "Hotels and restaurants", description: "Wi-Fi in rooms, lobbies and outdoor areas, with guest access." },
    { icon: "<path d=\"M2 9l10-5 10 5-10 5z\"/><path d=\"M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5\"/>", title: "Schools", description: "High-density Wi-Fi for classrooms and IdeaHub boards for teaching." },
    { icon: "<path d=\"M3 4h2l2.4 11h11l2-8H6.2\"/><circle cx=\"9\" cy=\"20\" r=\"1.5\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\"/>", title: "Retail stores", description: "Reliable connections for tills, payment terminals and staff devices." },
    { icon: "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>", title: "Outdoor areas", description: "Outdoor Wi-Fi 7 for courtyards, car parks and pool decks." },
    { icon: "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>", title: "Branches", description: "The same eKit setup at every site, checked from head office." },
  ],
};

export const procedureData = {
  tag: "How we deliver",
  heading: "From site survey\n to supported network",
  highlightLast: 3,
  subhead: "Every step ends with a clear output, so you know where the project stands.",
  data: [
    { title: "Survey", text: "Floor plans, users, cabling, internet links and your current equipment." },
    { title: "Design", text: "Access points, switches, router and firewall in one proposal." },
    { title: "Install", text: "Mounting, cabling and setup through the eKit app." },
    { title: "Test", text: "Wi-Fi coverage and speed checks, so you know it works in practice." },
    { title: "Support", text: "Monitoring, firmware updates and on-site help after go-live." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Huawei eKit\n questions answered",
  highlightLast: 2,
  faqData: [
    { question: "What is Huawei eKit?", answer: "eKit is Huawei's product range for small and mid-size businesses. It covers Wi-Fi, switches, routers, firewalls, storage and IdeaHub collaboration, with simpler setup and management through the eKit app." },
    { question: "eKit or Huawei's enterprise range?", answer: "eKit suits offices, hotels, schools and shops that want simple setup and app management. Large campuses and data centres suit Huawei's CloudEngine, AirEngine and HiSecEngine ranges. We recommend the right range after a survey." },
    { question: "Do I need a wireless controller?", answer: "Usually not. eKit access points are managed from the eKit app or SNC cloud platform, and the AR180 and AR280 routers can manage up to 8 and 16 access points." },
    { question: "Can I get 2.5GE speeds on my existing cabling?", answer: "In most buildings, yes. Huawei designs its Wi-Fi 7 and 2.5GE solution to run over existing Cat5e cabling. We test your cabling during the survey." },
    { question: "Can you extend our existing eKit Wi-Fi 6 network?", answer: "Yes. This page lists current Wi-Fi 7 models, but we can add to an existing eKit network and plan the move to Wi-Fi 7." },
    { question: "Do you install and support Huawei eKit?", answer: "Yes. GS IT is a Huawei partner in Dubai. We survey, design, install and configure your eKit network, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
  ],
};

// Quote form: the hero, catalogue cards and help card open its tabs (prefilled with the series picked)
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your network\n with a network engineer",
  highlightLast: 4,
  steps: ["Tell us your site, users and current equipment.", "We design the network and pick the eKit models.", "You get a proposal with the design, bill of materials, timeline and quote."],
  note: "Clicked Enquire on a product? The form is already filled in with what you picked.",
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "New eKit network", title: "Request a Huawei eKit quote", pickName: "New eKit network", doneName: "Huawei eKit quote", modelField: "model" },
    { value: "replace", label: "Replace existing equipment", title: "Plan your network upgrade", pickName: "Replace existing equipment", doneName: "network upgrade", modelField: "model" },
    { value: "support", label: "Support", title: "Get support for your eKit network", pickName: "Support", doneName: "support" },
  ],
  fields: [
    { name: "model", label: "eKit product", type: "select", show: ["quote", "replace"], full: true, empty: "Not sure, help me choose", options: ["eKitEngine AP371", "eKitEngine AP572", "eKitEngine AP673", "eKitEngine AP771", "eKitEngine AP772 and AP772E", "eKitEngine S310S series", "eKitEngine S310 series", "eKitEngine S620 series", "eKitEngine AR180 series", "eKitEngine AR280", "eKitEngine USG6000F-S series", "IdeaHub B3", "IdeaHub Board 3 Pro"] },
    { name: "users", label: "Users", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Up to 25", "26 to 100", "101 to 300", "Over 300"] },
    { name: "sites", label: "Number of sites", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "site_type", label: "Site type", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Office", "Hotel or restaurant", "School", "Retail store", "Other"] },
    { name: "timeline", label: "Timeline", type: "select", show: ["quote", "replace"], empty: "Not sure yet", options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"] },
    { name: "current_equipment", label: "Current network equipment", type: "text", show: ["replace", "support"], full: true, placeholder: "e.g. eKit Wi-Fi 6, TP-Link, Ubiquiti, other brand" },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Site size, users, internet links, timeline",
  page: "huawei-ekit",
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT network engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "network engineer",
  againText: "Send another request",
};

export const footNote = "Huawei, eKit, eKitEngine and IdeaHub are trademarks of Huawei Technologies Co., Ltd.";
