import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { FilterCatalogueData } from "@/app/components/common/Sections/FilterCatalogue";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { SW_IMG, swHref } from "@/app/components/HuaweiProduct/products/switches-shared";
import { contactData } from "@/app/components/common/data";

// Generated from huawei-partner-dubai/huawei-network-switches/index.html

const BANNER = "/assets/images/huawei/switches-hero.webp";
const store = swHref;
// Card images: the same generic photos the product pages use
const img = (name: string) => `${SW_IMG}/${name}.webp`;

export const seo = {
  title: "Huawei CloudEngine Switches in Dubai | GS IT",
  description: "Huawei CloudEngine access, multi-GE, aggregation, core, industrial and data centre switches from GS IT in Dubai, with design, installation and support.",
  image: "/assets/images/huawei/og/og-huawei-network-switches.jpg", // 1200 x 630 social card
  imageAlt: "Huawei CloudEngine switches from desk to data centre, GS IT",
};

export const bannerData = {
  badge: { label: "Huawei partner in Dubai", logo: "/assets/images/huawei/huawei-logo.svg", alt: "Huawei" },
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "Switches" }, { label: "Huawei" }],
  tag: "Huawei network switches",
  heading: "Huawei CloudEngine switches\n from desk to data centre",
  highlightLast: 5,
  description: "Access, aggregation, core and data centre switches from Huawei's current CloudEngine range, ready for Wi-Fi 7 and 10 Gbps campuses. GS IT sizes them to your site, installs them and supports them after go-live.",
  backgroundImage: BANNER,
  mobbanner: BANNER,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Get a quote", icon: "", bgButton: "bg-white", dark: false, href: enq("quote", { src: "Hero: Get a quote" }) },
  ],
  points: [
    { value: "10G", desc: "multi-rate access ports" },
    { value: "90 W", desc: "PoE per port" },
    { value: "400GE", desc: "top port speed" },
  ],
};

export const whyData: BentoData = {
  tag: "Why Huawei switches",
  heading: "The switch decides\n how fast your Wi-Fi feels",
  highlightLast: 5,
  subhead: "Wi-Fi 7 access points can pass more than a Gigabit each. A switch with Gigabit ports or a small power budget becomes the bottleneck. CloudEngine is built for the faster network.",
  data: [
    {
      variant: "light",
      big: "10G",
      title: "Multi-rate access",
      dim: "100M to 10G on one port",
      text: ["S5755-H and S5732-H-V2 ports negotiate from 100M up to 10G, so today's devices and tomorrow's Wi-Fi 7 access points share one switch."],
    },
    {
      variant: "light",
      title: "Wi-Fi control in the core",
      dim: "Wired and wireless together",
      text: ["A single S12700E manages up to 10,240 access points, so wired and wireless users share one set of policies without a separate controller."],
    },
    {
      variant: "dark",
      title: "Built to stay up",
      dim: "Redundancy at every layer",
      text: ["Stacking at the access layer, redundant power and fans in the core, and M-LAG on the S16700 for upgrades without downtime.", "MACsec encrypts traffic on supported models."],
    },
  ],
};

export const catalogueData: FilterCatalogueData = {
  tag: "CloudEngine range",
  heading: "Huawei CloudEngine\n switch series",
  highlightLast: 2,
  subhead: "Filter by network layer, port speed and power. Current series only: end-of-sale and superseded models are left out, and we recommend their replacements.",
  sidebarTitle: "Filter switches",
  noun: "CloudEngine series",
  emptyText: "No switches match these filters.",
  linkLabel: "View product",
  helpCard: {
    tag: "Need help?",
    title: "Not sure which switch?",
    text: "Tell us your floors, devices, PoE needs and uplinks. A GS IT network engineer will recommend the right CloudEngine models, optics and stacking design.",
    button: { text: "Talk to an expert", href: enq("quote", { src: "Listing: Talk to an expert" }) },
  },
  quick: {
    group: "layer",
    label: "Network layer",
    all: "All",
    options: [
      { value: "acc", label: "Access" },
      { value: "core", label: "Core" },
      { value: "dc", label: "Data centre" },
      { value: "ind", label: "Industrial" },
    ],
  },
  groups: [
    {
      key: "layer",
      title: "Network layer",
      options: [
        { value: "acc", label: "Access" },
        { value: "agg", label: "Aggregation" },
        { value: "core", label: "Campus core" },
        { value: "dc", label: "Data centre" },
        { value: "ind", label: "Industrial" },
      ],
    },
    {
      key: "speed",
      title: "Port speed",
      options: [
        { value: "ge", label: "1GE" },
        { value: "mgig", label: "2.5GE and multi-GE" },
        { value: "x10", label: "10GE" },
        { value: "x25", label: "25GE" },
        { value: "x100", label: "100GE and faster" },
      ],
    },
    {
      key: "poe",
      title: "Power over Ethernet",
      options: [
        { value: "none", label: "Data only" },
        { value: "plus", label: "PoE / PoE+" },
        { value: "bt", label: "Up to 90 W per port" },
      ],
    },
  ],
  products: [
    {
      tag: "Gigabit access",
      title: "CloudEngine S3710-H",
      description: "Gigabit-to-the-desktop access switches for offices, with 802.1X and MAC authentication on every port.",
      image: img("access-switch"),
      href: store("cloudengine-s3710-h"),
      specs: [{ label: "Ports", value: "24 or 48 x GE, 4 x GE SFP" }, { label: "PoE", value: "On P and LP models" }, { label: "Switching", value: "56 to 104 Gbps" }, { label: "Best for", value: "Desks, printers and phones" }],
      filters: { layer: ["acc"], speed: ["ge"], poe: ["none", "plus"] },
      enquireHref: enq("quote", { model: "CloudEngine S3710-H", src: "Card: CloudEngine S3710-H" }),
    },
    {
      tag: "Office access",
      title: "CloudEngine S5735-L-V2",
      description: "Layer 3 access switches in Gigabit, 2.5GE and all-optical versions, with 10GE uplinks and stacking.",
      image: img("access-switch"),
      href: store("cloudengine-s5735-l-v2"),
      specs: [{ label: "Ports (2.5GE)", value: "24 or 48 x 2.5GE, 4 x 10GE SFP+" }, { label: "Stacking", value: "2 x 12GE stack ports" }, { label: "PoE", value: "PoE+" }, { label: "Switching", value: "Up to 368 Gbps" }],
      filters: { layer: ["acc"], speed: ["ge", "mgig", "x10"], poe: ["none", "plus"] },
      enquireHref: enq("quote", { model: "CloudEngine S5735-L-V2", src: "Card: CloudEngine S5735-L-V2" }),
    },
    {
      tag: "Access and aggregation",
      title: "CloudEngine S5735-S-V2",
      description: "Enhanced Layer 3 switches for access and aggregation, in GE, 2.5GE and optical versions.",
      image: img("access-switch"),
      href: store("cloudengine-s5735-s-v2"),
      specs: [{ label: "Ports (GE)", value: "24 or 48 x GE, 4 x 10GE SFP+" }, { label: "PoE", value: "PoE+, or 90 W on U models" }, { label: "Power", value: "N+1 on selected models" }, { label: "Switching", value: "176 to 224 Gbps" }],
      filters: { layer: ["acc", "agg"], speed: ["ge", "mgig", "x10"], poe: ["none", "plus", "bt"] },
      enquireHref: enq("quote", { model: "CloudEngine S5735-S-V2", src: "Card: CloudEngine S5735-S-V2" }),
    },
    {
      tag: "Multi-GE access",
      title: "CloudEngine S5732-H-V2",
      description: "Multi-GE access switches with 10G ports for Wi-Fi 6 and Wi-Fi 7 access points, plus an expansion slot.",
      image: img("multi-gig-access-switch"),
      href: store("cloudengine-s5732-h-v2"),
      specs: [{ label: "Ports", value: "24 or 48 x 100M to 10G" }, { label: "Uplinks", value: "4 x 25GE, 2 x 100GE" }, { label: "PoE", value: "90 W per port" }, { label: "Switching", value: "1.24 to 1.72 Tbps" }],
      filters: { layer: ["acc"], speed: ["mgig", "x10", "x25", "x100"], poe: ["bt"] },
      enquireHref: enq("quote", { model: "CloudEngine S5732-H-V2", src: "Card: CloudEngine S5732-H-V2" }),
    },
    {
      tag: "Wi-Fi 7 access",
      title: "CloudEngine S5755-H",
      description: "High-end access switches for the Wi-Fi 6 and Wi-Fi 7 era, with MACsec on every port. Gigabit, 2.5GE and multi-GE versions.",
      image: img("multi-gig-access-switch"),
      href: store("cloudengine-s5755-h"),
      specs: [{ label: "Ports (multi-GE)", value: "24 or 48 x 100M to 10G" }, { label: "Uplinks", value: "4 x 25GE, 2 x 100GE" }, { label: "PoE", value: "Up to 90 W per port" }, { label: "Extras", value: "MACsec, VXLAN, AI security" }],
      filters: { layer: ["acc"], speed: ["ge", "mgig", "x10", "x25", "x100"], poe: ["bt"] },
      enquireHref: enq("quote", { model: "CloudEngine S5755-H", src: "Card: CloudEngine S5755-H" }),
    },
    {
      tag: "Aggregation and core",
      title: "CloudEngine S6730-H-V2",
      description: "25GE switches for campus aggregation and smaller cores, with VXLAN for one network carrying several services.",
      image: img("aggregation-switch"),
      href: store("cloudengine-s6730-h-v2"),
      specs: [{ label: "Ports", value: "48 x 25GE SFP28" }, { label: "Uplinks", value: "6 x 100GE QSFP28" }, { label: "Switching", value: "3.6 / 4.8 Tbps" }, { label: "Versions", value: "10GE, 25GE, PEN central" }],
      filters: { layer: ["agg", "core"], speed: ["x25", "x100"], poe: ["none"] },
      enquireHref: enq("quote", { model: "CloudEngine S6730-H-V2", src: "Card: CloudEngine S6730-H-V2" }),
    },
    {
      tag: "Aggregation and core",
      title: "CloudEngine S6750-H",
      description: "Core and aggregation switches for large campus aggregation, or the core of small and mid-size campuses.",
      image: img("aggregation-switch"),
      href: store("cloudengine-s6750-h"),
      specs: [{ label: "Ports (25GE)", value: "48 x 25GE" }, { label: "Uplinks", value: "8 x 100GE" }, { label: "Versions", value: "10GE, 25GE, 100GE" }, { label: "Cooling", value: "Five pluggable, redundant fans" }],
      filters: { layer: ["agg", "core"], speed: ["x10", "x25", "x100"], poe: ["none"] },
      enquireHref: enq("quote", { model: "CloudEngine S6750-H", src: "Card: CloudEngine S6750-H" }),
    },
    {
      tag: "Flexible-card core",
      title: "CloudEngine S6780-H",
      description: "2U switches with four flexible card slots, mixing 10GE, 25GE, 100GE and 400GE as the network grows.",
      image: img("aggregation-switch"),
      href: store("cloudengine-s6780-h"),
      specs: [{ label: "Max ports", value: "64 x 100GE or 16 x 400GE" }, { label: "Card slots", value: "4 half-width" }, { label: "Switching", value: "14.4 / 16 Tbps" }, { label: "Extras", value: "MACsec on all ports, 1+1 power" }],
      filters: { layer: ["agg", "core"], speed: ["x10", "x25", "x100"], poe: ["none"] },
      enquireHref: enq("quote", { model: "CloudEngine S6780-H", src: "Card: CloudEngine S6780-H" }),
    },
    {
      tag: "Modular core",
      title: "CloudEngine S12700E",
      description: "Modular campus core with wired and wireless convergence: one switch manages up to 10,240 access points.",
      image: img("campus-core-switches"),
      href: store("cloudengine-s12700e"),
      specs: [{ label: "Models", value: "S12700E-4, -8, -12" }, { label: "Switching", value: "Up to 57.6 / 86.4 Tbps" }, { label: "Wi-Fi control", value: "10,240 APs, 50,000+ users" }, { label: "Best for", value: "Large campus core" }],
      filters: { layer: ["core"], speed: ["ge", "x10", "x25", "x100"], poe: ["none"] },
      enquireHref: enq("quote", { model: "CloudEngine S12700E", src: "Card: CloudEngine S12700E" }),
    },
    {
      tag: "Modular core",
      title: "CloudEngine S12700H",
      description: "Modular core switches for high-end campus networks in the Wi-Fi 6 and Wi-Fi 7 era.",
      image: img("campus-core-switches"),
      href: store("cloudengine-s12700h"),
      specs: [{ label: "Chassis", value: "4 or 8 line-card slots" }, { label: "Port speeds", value: "GE to 100GE" }, { label: "Redundancy", value: "Control, power and fans" }, { label: "Best for", value: "Campus core" }],
      filters: { layer: ["core"], speed: ["ge", "x10", "x25", "x100"], poe: ["none"] },
      enquireHref: enq("quote", { model: "CloudEngine S12700H", src: "Card: CloudEngine S12700H" }),
    },
    {
      tag: "Flagship core",
      title: "CloudEngine S16700",
      description: "Flagship core switches for high-quality 10 Gbps campus networks, sized for up to 100,000 devices.",
      image: img("campus-core-switches"),
      href: store("cloudengine-s16700"),
      specs: [{ label: "Models", value: "S16700-4, S16700-8" }, { label: "Per slot", value: "14.4 Tbps" }, { label: "Scale", value: "Up to 100,000 terminals" }, { label: "Reliability", value: "M-LAG for hitless upgrades" }],
      filters: { layer: ["core"], speed: ["x10", "x25", "x100"], poe: ["none"] },
      enquireHref: enq("quote", { model: "CloudEngine S16700", src: "Card: CloudEngine S16700" }),
    },
    {
      tag: "Industrial",
      title: "CloudEngine S5735I-H-V2",
      description: "Fanless industrial switches for outdoor cabinets, plants and transport sites, in DIN rail and rack versions.",
      image: img("access-switch"),
      href: store("cloudengine-s5735i-h-v2"),
      specs: [{ label: "Ports (DIN rail)", value: "8 x GE, 4 x GE SFP, 2 x 10GE SFP+" }, { label: "Temperature", value: "-40°C to +75°C" }, { label: "Rating", value: "IP40, built-in surge protection" }, { label: "Extras", value: "1588v2 and TSN" }],
      filters: { layer: ["ind"], speed: ["ge", "x10"], poe: ["none", "plus"] },
      enquireHref: enq("quote", { model: "CloudEngine S5735I-H-V2", src: "Card: CloudEngine S5735I-H-V2" }),
    },
    {
      tag: "Data centre",
      title: "CloudEngine 8800",
      description: "Data centre switches for spine and aggregation, with ports from 10GE to 400GE and flexible cards.",
      image: img("data-centre-switches"),
      href: store("cloudengine-8800"),
      specs: [{ label: "Example", value: "CE8855H: 32 x 100GE, 8 x 400GE" }, { label: "Switching", value: "Up to 19.2 Tbps" }, { label: "Virtualisation", value: "VXLAN, BGP EVPN, M-LAG" }, { label: "Works with", value: "CloudEngine 16800, 6800, 5800" }],
      filters: { layer: ["dc"], speed: ["x10", "x25", "x100"], poe: ["none"] },
      enquireHref: enq("quote", { model: "CloudEngine 8800", src: "Card: CloudEngine 8800" }),
    },
  ],
};

export const managementData: OptionCardsData = {
  tag: "Management",
  heading: "Manage it\n the way your team works",
  highlightLast: 5,
  subhead: "How you run the switches depends on the size of the network. We set up the option that fits and document it for your team.",
  data: [
    { kicker: "Larger networks", title: "iMaster NCE-Campus", text: "Huawei's campus platform plans, deploys and monitors switches and Wi-Fi across every site, with telemetry for faster fault finding." },
    { kicker: "Wired and wireless", title: "Wi-Fi control in the switch", text: "Core switches such as the S12700E manage access points directly, so wired and wireless share one policy without a separate controller." },
    { kicker: "Small sites", title: "Web and command line", text: "Each switch configured on its own, for offices with a handful of switches and no central platform." },
  ],
};

export const useCasesData: FeatureGridData = {
  tag: "Use cases",
  heading: "Where CloudEngine\n fits your network",
  highlightLast: 3,
  subhead: "Most projects start with one of these and extend to the rest of the site.",
  data: [
    { icon: "<path d=\"M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6\"/>", title: "Offices and branches", description: "S3710-H or S5735-L-V2 access switches with PoE for phones, cameras and access points." },
    { icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>", title: "Wi-Fi 7 rollouts", description: "Multi-GE switches with 90 W ports, so each access point gets the speed and power it needs." },
    { icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>", title: "Multi-floor campuses", description: "Access, aggregation and modular core for head offices, universities and hospitals." },
    { icon: "<rect x=\"3\" y=\"7\" width=\"13\" height=\"10\" rx=\"2\"/><path d=\"M16 11l5-3v8l-5-3\"/>", title: "CCTV and IoT", description: "PoE for cameras and sensors, with each device type kept in its own network segment." },
    { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"6\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"6\" rx=\"1.5\"/><path d=\"M7 7h.01M7 17h.01\"/>", title: "Server rooms and data centres", description: "25GE and 100GE aggregation and CloudEngine 8800 spine switching with VXLAN." },
    { icon: "<path d=\"M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", title: "Industrial and outdoor", description: "Fanless S5735I-H-V2 switches for plants, utilities and roadside cabinets, rated to 75°C." },
  ],
};

export const procedureData = {
  tag: "How we deliver",
  heading: "From site survey\n to supported network",
  highlightLast: 3,
  subhead: "Every step ends with a clear output, so you know where the project stands.",
  data: [
    { title: "Survey", text: "Devices, PoE needs, cabling, uplinks and your current switches, floor by floor." },
    { title: "Design", text: "Switch models, stacking, VLANs, optics and uplinks in one proposal." },
    { title: "Install", text: "Racking, patching and configuration built to the design." },
    { title: "Migrate", text: "Port and VLAN mapping from your old switches, with cutover outside working hours." },
    { title: "Support", text: "Monitoring, firmware updates and on-site help after go-live." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Huawei switch\n questions answered",
  highlightLast: 2,
  faqData: [
    { question: "Which Huawei switch do I need for Wi-Fi 7?", answer: "Wi-Fi 7 access points can need more than a Gigabit link and more than 30 W of power. A multi-GE switch such as the S5755-H or S5732-H-V2 gives each access point up to 10G and 90 W on one cable. We match the switch to the access points you plan." },
    { question: "What is the difference between the S5735-L-V2 and S5735-S-V2?", answer: "Both are current access switches. The L-V2 suits office access. The S-V2 adds enhanced Layer 3 features, higher-power PoE on U models and redundant power on selected models, so it also works at the aggregation layer." },
    { question: "Do I need a modular core switch?", answer: "Not usually for one office. Fixed switches such as the S6730-H-V2 or S6750-H handle the core of small and mid-size campuses. Modular S12700E, S12700H or S16700 chassis suit large campuses that need high port counts and room to grow." },
    { question: "Why don't I see older Huawei switches here?", answer: "This page lists current series only, so you don't buy into a range being phased out. If you run older Huawei switches, we can still support them and plan the move to their current replacements." },
    { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We survey your current network, map every port and VLAN to the new switches, then cut over outside working hours." },
    { question: "Do you install and support Huawei switches?", answer: "Yes. GS IT is a Huawei partner in Dubai. We design, install and configure your switches, including optics and cabling, then support them after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
  ],
};

// Quote form: the hero, catalogue cards and help card open its tabs (prefilled with the series picked)
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your switching\n with a network engineer",
  highlightLast: 4,
  steps: ["Tell us your floors, devices, PoE needs and current switches.", "We size the switches, uplinks, optics and stacking.", "You get a proposal with the design, bill of materials, timeline and quote."],
  note: "Clicked Enquire on a switch? The form is already filled in with what you picked.",
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "New switches", title: "Request a Huawei switch quote", pickName: "New switches", doneName: "Huawei switch quote", modelField: "model" },
    { value: "replace", label: "Replace existing switches", title: "Plan your switch replacement", pickName: "Replace existing switches", doneName: "switch replacement", modelField: "model" },
    { value: "support", label: "Support", title: "Get support for your Huawei switches", pickName: "Support", doneName: "support" },
  ],
  fields: [
    { name: "model", label: "CloudEngine series", type: "select", show: ["quote", "replace"], full: true, empty: "Not sure, help me choose", options: ["CloudEngine S3710-H", "CloudEngine S5735-L-V2", "CloudEngine S5735-S-V2", "CloudEngine S5732-H-V2", "CloudEngine S5755-H", "CloudEngine S6730-H-V2", "CloudEngine S6750-H", "CloudEngine S6780-H", "CloudEngine S12700E", "CloudEngine S12700H", "CloudEngine S16700", "CloudEngine S5735I-H-V2", "CloudEngine 8800"] },
    { name: "units", label: "Number of switches", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "poe", label: "Devices to power", type: "select", show: ["quote", "replace"], empty: "Not sure", options: ["None", "Phones and cameras (PoE+)", "Wi-Fi 6 / 7 access points (up to 90 W)", "A mix"] },
    { name: "sites", label: "Number of sites", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "timeline", label: "Timeline", type: "select", show: ["quote", "replace"], empty: "Not sure yet", options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"] },
    { name: "current_equipment", label: "Current switches", type: "text", show: ["replace", "support"], full: true, placeholder: "e.g. Huawei S5720, Cisco Catalyst, other brand" },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Floors, device counts, cabling, timeline",
  page: "huawei-network-switches",
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT network engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "network engineer",
  againText: "Send another request",
};

export const footNote = "Huawei, CloudEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";
