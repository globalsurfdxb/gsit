import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { FamilyGroupsData } from "@/app/components/common/Sections/FamilyGroups";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { contactData } from "@/app/components/common/data";

// From huawei-partner-dubai/huawei-enterprise-networking/index.html

const IMG = "/assets/images/huawei/networking";
const BANNER = "/assets/images/huawei/networking-hero.webp";

export const seo = {
  title: "Huawei Enterprise Networking in Dubai | GS IT",
  description: "Huawei CloudEngine switches, AirEngine Wi-Fi 7, NetEngine routers and HiSecEngine firewalls from GS IT in Dubai, with design, installation and support.",
  image: "/assets/images/huawei/og/og-huawei-enterprise-networking.jpg", // 1200 x 630 social card
  imageAlt: "Huawei enterprise networking switches, Wi-Fi 7, routers and firewalls, GS IT",
};

export const bannerData = {
  badge: { label: "Huawei partner in Dubai", logo: "/assets/images/huawei/huawei-logo.svg", alt: "Huawei" },
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "Networking" }, { label: "Huawei", href: "/huawei-partner-dubai" }, { label: "Enterprise networking" }],
  tag: "Huawei enterprise networking",
  heading: "Huawei enterprise networking\n switches, Wi-Fi 7, routers and firewalls",
  highlightLast: 6,
  description: "The current Huawei range for offices, campuses and data centres: CloudEngine switches, AirEngine Wi-Fi 7, NetEngine routers and HiSecEngine firewalls. GS IT designs the network, installs it and supports it after go-live.",
  backgroundImage: BANNER,
  mobbanner: BANNER,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Get a quote", icon: "", bgButton: "bg-white", dark: false, href: enq("quote", { src: "Hero: Get a quote" }) },
  ],
  points: [
    { value: "No. 1", desc: "enterprise Wi-Fi 7 share, 2024" },
    { value: "10G", desc: "multi-rate access ports for Wi-Fi 7" },
    { value: "135 Gbps", desc: "firewall threat protection" },
  ],
};

export const whyData: BentoData = {
  tag: "Why Huawei networking",
  heading: "From the desk to the internet edge,\n one vendor",
  highlightLast: 2,
  subhead: "Wi-Fi 7 is only as fast as the switch behind it, and the switch only as safe as the firewall in front of it. Huawei covers every layer, so the parts are designed to work together.",
  data: [
    {
      variant: "light",
      big: "No. 1",
      title: "Enterprise Wi-Fi 7",
      dim: "Market share and shipments, 2024",
      text: ["AirEngine Wi-Fi 7 access points, from entry dual-radio models to the 18.67 Gbps flagship."],
      note: "Source: IDC Worldwide Quarterly WLAN Tracker, Q4 2024, as reported by Huawei.",
    },
    {
      variant: "light",
      title: "Switches ready for Wi-Fi 7",
      dim: "Multi-rate ports up to 10G",
      text: ["Wi-Fi 7 access points need more than a Gigabit uplink. CloudEngine S5755-H ports run at 100M to 10G with up to 90 W of power, so one cable carries both."],
    },
    {
      variant: "dark",
      title: "New firewalls for 2026",
      dim: "HiSecEngine G series",
      text: ["Desktop USG6500G models combine firewall, router and switch for branches. 2U USG6800G models protect head offices and data centres.", "Both launched in March 2026."],
    },
  ],
};

// "Ask about it" opens the quote form with the product type picked ("Switches, not sure which model", ...)
const ask = (type: string, title: string) => ({ text: "Ask about it", href: enq("quote", { model: type, src: `Range: Ask about ${title}` }) });

// Learn more links go to the Huawei sub-category pages (switches, WLAN, routers, security)
export const rangeData: FamilyGroupsData = {
  tag: "Huawei networking range",
  heading: "Four product types,\n one network",
  highlightLast: 2,
  subhead: "Every Huawei networking family we supply, grouped by the job it does. Current generations only: end-of-sale and superseded models are left out, and we recommend their replacements.",
  navLabel: "Huawei product types",
  data: [
    {
      id: "sw",
      jumpLabel: "Switches",
      image: `${IMG}/cloudengine-switches.webp`,
      alt: "Huawei CloudEngine switches",
      tag: "Switching",
      title: "Huawei CloudEngine switches",
      lead: "Access, aggregation and core switches for offices, campuses and data centres, ready for Wi-Fi 7.",
      categories: [
        { kicker: "Office access", title: "CloudEngine S5735-L-V2", text: "24 or 48 ports in GE, 2.5GE or all-optical versions, 4 x 10GE uplinks and PoE+." },
        { kicker: "Access and aggregation", title: "CloudEngine S5735-S-V2", text: "Enhanced Layer 3, 10GE uplinks, PoE+ or 90 W PoE on U models, redundant power on selected models." },
        { kicker: "Wi-Fi 7 access", title: "CloudEngine S5755-H", text: "Multi-rate ports from 100M to 10G, 25GE and 100GE uplinks, up to 90 W PoE and MACsec on every port." },
        { kicker: "Aggregation and core", title: "CloudEngine S6730-H-V2", text: "48 x 25GE and 6 x 100GE, with VXLAN. Also in 10GE and PEN central versions." },
        { kicker: "Aggregation and core", title: "CloudEngine S6750-H", text: "48 x 25GE and 8 x 100GE in the 25GE model. Also in 10GE and 100GE versions." },
        { kicker: "Modular core", title: "CloudEngine S12700H", text: "4 or 8 line-card slots, GE to 100GE, with redundant control boards, power and fans." },
        { kicker: "Data centre", title: "CloudEngine data centre switches", text: "CloudEngine 6800, 8800, 9800 and 16800 for leaf, spine and core, designed per project." },
      ],
      foot: { label: "Managed via:", chips: ["iMaster NCE-Campus"] },
      link: { text: "Learn more", href: "/huawei-network-switches" },
      enquire: ask("Switches", "Huawei CloudEngine switches"),
    },
    {
      id: "wl",
      jumpLabel: "Wi-Fi",
      image: `${IMG}/airengine-wifi.webp`,
      alt: "Huawei AirEngine access points",
      tag: "Wireless",
      title: "Huawei AirEngine Wi-Fi 7",
      lead: "Wi-Fi 7 access points from entry dual-radio models to the 18.67 Gbps flagship, indoors and out.",
      categories: [
        { kicker: "Wi-Fi 7 entry", title: "AirEngine 5773 series", text: "Dual-radio Wi-Fi 7 for offices, classrooms and hotels: 5773-21, -22P, -23H, -23HW and -25HW." },
        { kicker: "Wi-Fi 7 office", title: "AirEngine 5776-26", text: "2.4 GHz 2x2 and 5 GHz 4x4, up to 6.45 Gbps and 1,200 users, on 802.3at PoE." },
        { kicker: "Wi-Fi 7 tri-radio", title: "AirEngine 6776 series", text: "Triple-radio Wi-Fi 7 for dense offices and meeting floors: 6776-56TP, -57T and -58TI." },
        { kicker: "Flagship", title: "AirEngine 8771-X1T", text: "2.4, 5 and 6 GHz at 4x4 each, 12 spatial streams, up to 18.67 Gbps and 1,536 users." },
        { kicker: "Outdoor", title: "AirEngine outdoor Wi-Fi 7", text: "5773I-21, 5776I and 6776I series for courtyards, campus grounds and open areas." },
        { kicker: "WLAN control", title: "AirEngine access controllers", text: "9700-M1, 9701-L, 9703-S and 9703-H for large Wi-Fi networks with many access points." },
      ],
      foot: { label: "Standard:", chips: ["Wi-Fi 7 (802.11be)"] },
      link: { text: "Learn more", href: "/huawei-wlan-solutions" },
      enquire: ask("Wi-Fi", "Huawei AirEngine Wi-Fi 7"),
    },
    {
      id: "rt",
      jumpLabel: "Routers",
      image: `${IMG}/netengine-routers.webp`,
      alt: "Huawei NetEngine router",
      tag: "Routing",
      title: "Huawei NetEngine routers",
      lead: "SD-WAN routers from branch to headquarters, with built-in Wi-Fi control and 5G options.",
      categories: [
        { kicker: "Branch", title: "NetEngine AR6100", text: "AR6120, AR6121 and AR6140 with 5G uplink, SD-WAN, VPN and 2 Gbps forwarding." },
        { kicker: "Head office", title: "NetEngine AR6700", text: "2 to 13 Gbps forwarding, up to 2 x 25GE and 4 x 10GE WAN, controls up to 512 access points." },
        { kicker: "Large campus", title: "NetEngine AR8000", text: "AR8140 and AR8700-8 with 25 to 30 Gbps forwarding, up to 10 x 10GE, controls up to 1,024 access points." },
      ],
      foot: { label: "Includes:", chips: ["SD-WAN", "VPN", "Wi-Fi control"] },
      link: { text: "Learn more", href: "/huawei-network-routers" },
      enquire: ask("Routers", "Huawei NetEngine routers"),
    },
    {
      id: "fw",
      jumpLabel: "Firewalls",
      image: `${IMG}/hisecengine-firewalls.svg`,
      alt: "Huawei HiSecEngine firewall illustration",
      tag: "Security",
      title: "Huawei HiSecEngine firewalls",
      lead: "AI firewalls for branches, head offices and data centres, including the new G series launched in 2026.",
      categories: [
        { kicker: "Branch, new in 2026", title: "HiSecEngine USG6500G", text: "Desktop firewall, router and switch in one, with 5G and PoE options and up to 12 x GE and 4 x 10GE." },
        { kicker: "Small business", title: "HiSecEngine USG6500F", text: "Rack and desktop versions (USG6500F, -D, -DL) for small enterprises, branches and chain stores." },
        { kicker: "Data centre edge", title: "HiSecEngine USG6600F", text: "USG6615F to USG6685F for head office and data centre edges, with IPv4 and IPv6 dual stack." },
        { kicker: "HQ and data centre, new in 2026", title: "HiSecEngine USG6800G", text: "2U hub firewalls with 4 x 400GE, 4 x 100GE and 32 x 25GE, up to 135 Gbps threat protection." },
      ],
      foot: { label: "Protection:", chips: ["Firewall", "VPN", "IPS", "Antivirus", "URL filtering"] },
      link: { text: "Learn more", href: "/huawei-network-security-products" },
      enquire: ask("Firewalls", "Huawei HiSecEngine firewalls"),
    },
  ],
  platforms: {
    strong: "Not sure which models?",
    text: "Tell us your sites, users and devices, and we size the switches, Wi-Fi, router and firewall to work together.",
    button: { text: "Talk to an expert", href: enq("quote", { src: "Range: Talk to an expert" }) },
  },
};

export const managementData: OptionCardsData = {
  tag: "Management",
  heading: "Run it\n the way your team works",
  highlightLast: 5,
  subhead: "How you manage the network depends on its size. We set up the option that fits, and document it for your team.",
  data: [
    { kicker: "Larger networks", title: "iMaster NCE-Campus", text: "Huawei's campus management platform. Switches, Wi-Fi and routers are planned, deployed and monitored from one place, across every site." },
    { kicker: "Small sites", title: "Router as Wi-Fi controller", text: "NetEngine routers can control access points directly. The AR8000 manages 32 APs without extra licences, and up to 1,024 with them." },
    { kicker: "Large Wi-Fi", title: "AirEngine access controllers", text: "Dedicated controllers for buildings and campuses with many access points, roaming users and strict Wi-Fi policy." },
  ],
};

export const useCasesData: FeatureGridData = {
  tag: "Use cases",
  heading: "Where Huawei networking\n fits your business",
  highlightLast: 3,
  subhead: "Most projects start with one of these and extend to the rest of the site.",
  data: [
    { icon: "<path d=\"M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6\"/>", title: "Branch offices", description: "A USG6500G or AR6100 with an access switch and Wi-Fi 7 gives each branch a complete network in a few boxes." },
    { icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>", title: "Wi-Fi 7 upgrades", description: "Multi-rate switches and Wi-Fi 7 access points, planned together so the uplinks keep up with the radios." },
    { icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>", title: "Multi-floor campuses", description: "Access, aggregation and core switches for head offices, universities and hospitals, under one management." },
    { icon: "<path d=\"M3 7h18v10H3z\"/><path d=\"M7 17v3M17 17v3M3 12h18\"/>", title: "Hotels and hospitality", description: "Room-by-room Wi-Fi with central control, so guests roam without dropping and staff systems stay separate." },
    { icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/>", title: "Secure internet edge", description: "HiSecEngine firewalls and NetEngine routers for head office egress, VPN and multi-link internet." },
    { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"6\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"6\" rx=\"1.5\"/><path d=\"M7 7h.01M7 17h.01\"/>", title: "Server rooms and data centres", description: "25GE and 100GE aggregation, CloudEngine data centre switching and data centre edge firewalls." },
  ],
};

export const procedureData = {
  tag: "How we deliver",
  heading: "From site survey\n to supported network",
  highlightLast: 3,
  subhead: "Every step ends with a clear output, so you know where the project stands.",
  data: [
    { title: "Survey", text: "Sites, users, devices, cabling, internet links and your current equipment." },
    { title: "Design", text: "Models, Wi-Fi coverage plan, VLANs, uplinks and security policy in one proposal." },
    { title: "Install", text: "Racking, cabling, access point mounting and configuration built to the design." },
    { title: "Migrate", text: "Port, VLAN and firewall rule mapping from your old network, with cutover outside working hours." },
    { title: "Support", text: "Monitoring, firmware updates and on-site help after go-live." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Huawei networking\n questions answered",
  highlightLast: 2,
  faqData: [
    { question: "Why don't I see older Huawei models here?", answer: "This page lists current generations only. End-of-sale and superseded models are left out so you don't buy into a range that is being phased out. If you run older Huawei equipment, we can still support it and plan the move to its current replacement." },
    { question: "Which switch do I need for Wi-Fi 7 access points?", answer: "Wi-Fi 7 access points can push more than a Gigabit and draw more power than older models. A multi-rate switch such as the CloudEngine S5755-H gives each access point a faster link and enough power on one cable. We match the switch to the access points you plan to deploy." },
    { question: "Do we need a wireless controller?", answer: "Not always. Small sites can control access points from a NetEngine router or from iMaster NCE-Campus. Larger buildings and campuses with many access points usually get a dedicated AirEngine access controller." },
    { question: "What is the difference between the USG6500F and the USG6500G?", answer: "Both are branch and small-business firewalls. The G series launched in 2026 on new hardware, and its desktop models combine firewall, router and switch, with 5G and PoE options. The F series stays in Huawei's current range and suits rack-mounted and desktop deployments." },
    { question: "Can you replace our existing network?", answer: "Yes. We survey your current network, map every port, VLAN and firewall rule to the new equipment, then cut over outside working hours so your team is not disrupted." },
    { question: "Do you install and support Huawei networking?", answer: "Yes. GS IT is a Huawei partner in Dubai. We design, install and configure the network, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
  ],
};

// "Not sure which model" option per product type, picked by the range cards' Ask about it buttons
const notSure = (type: string) => ({ label: `${type}, not sure which model`, value: type });

// Quote form: the hero, range cards and "Talk to an expert" open its tabs (prefilled with the product type picked)
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your Huawei network\n with a network engineer",
  highlightLast: 4,
  steps: ["Tell us your sites, users, devices and current equipment.", "We size the switches, Wi-Fi, router and firewall to work together.", "You get a proposal with the design, bill of materials, timeline and quote."],
  note: "Clicked Ask about it on a product type? The form is already filled in with what you picked.",
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "New equipment", title: "Request a Huawei networking quote", pickName: "New equipment", doneName: "Huawei networking quote", modelField: "model" },
    { value: "replace", label: "Replace or upgrade", title: "Plan your network upgrade", pickName: "Replace or upgrade", doneName: "upgrade", modelField: "model" },
    { value: "support", label: "Support", title: "Get support for your Huawei network", pickName: "Support", doneName: "support" },
  ],
  fields: [
    {
      name: "model",
      label: "Product",
      type: "select",
      show: ["quote", "replace"],
      full: true,
      empty: "Not sure, help me choose",
      groups: [
        { label: "Switches", options: [notSure("Switches"), "CloudEngine S5735-L-V2", "CloudEngine S5735-S-V2", "CloudEngine S5755-H", "CloudEngine S6730-H-V2", "CloudEngine S6750-H", "CloudEngine S12700H", "CloudEngine data centre switches"] },
        { label: "Wi-Fi", options: [notSure("Wi-Fi"), "AirEngine 5773 series", "AirEngine 5776-26", "AirEngine 6776 series", "AirEngine 8771-X1T", "AirEngine outdoor Wi-Fi 7", "AirEngine access controllers"] },
        { label: "Routers", options: [notSure("Routers"), "NetEngine AR6100", "NetEngine AR6700", "NetEngine AR8000"] },
        { label: "Firewalls", options: [notSure("Firewalls"), "HiSecEngine USG6500G", "HiSecEngine USG6500F", "HiSecEngine USG6600F", "HiSecEngine USG6800G"] },
      ],
    },
    { name: "sites", label: "Number of sites", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "users", label: "Users at the main site", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Up to 50", "51 to 200", "201 to 1,000", "Over 1,000"] },
    { name: "current_equipment", label: "Current equipment", type: "text", show: ["replace", "support"], full: true, placeholder: "e.g. Huawei S5720 switches, AirEngine Wi-Fi 6, other brand" },
    { name: "timeline", label: "Timeline", type: "select", show: ["quote", "replace"], empty: "Not sure yet", options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"] },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Floors, device counts, internet links, timeline",
  page: "huawei-enterprise-networking",
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT network engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "network engineer",
  againText: "Send another request",
};

export const footNote = "Huawei, CloudEngine, AirEngine, NetEngine, HiSecEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";
