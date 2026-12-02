import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { FilterCatalogueData } from "@/app/components/common/Sections/FilterCatalogue";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { RT_IMG, rtHref } from "@/app/components/HuaweiProduct/products/routers-shared";
import { contactData } from "@/app/components/common/data";

// Generated from huawei-partner-dubai/huawei-network-routers/index.html

const BANNER = "/assets/images/huawei/routers-hero.webp";
const store = rtHref;
// Card images: the same generic photos the product pages use
const img = (name: string) => `${RT_IMG}/${name}.webp`;

export const seo = {
  title: "Huawei NetEngine AR Routers in Dubai | GS IT",
  description: "Huawei NetEngine AR routers from GS IT in Dubai: branch gateways, SD-WAN, 5G and head office routers, with installation and support across the UAE.",
  image: "/assets/images/huawei/og/og-huawei-network-routers.jpg", // 1200 x 630 social card
  imageAlt: "Huawei NetEngine routers from branch to head office, GS IT",
};

export const bannerData = {
  badge: { label: "Huawei partner in Dubai", logo: "/assets/images/huawei/huawei-logo.svg", alt: "Huawei" },
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "Routers" }, { label: "Huawei" }],
  tag: "Huawei network routers",
  heading: "Huawei NetEngine routers\n from branch to head office",
  highlightLast: 5,
  description: "Current Huawei NetEngine AR enterprise routers for small offices, branches and headquarters, with SD-WAN, VPN, 5G and built-in Wi-Fi control. GS IT designs your WAN, installs the routers and supports them after go-live.",
  backgroundImage: BANNER,
  mobbanner: BANNER,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Get a quote", icon: "", bgButton: "bg-white", dark: false, href: enq("quote", { src: "Hero: Get a quote" }) },
  ],
  points: [
    { value: "30 Gbps", desc: "head office forwarding" },
    { value: "5G", desc: "uplink options" },
    { value: "1,024", desc: "access points controlled" },
  ],
};

export const whyData: BentoData = {
  tag: "Why Huawei routers",
  heading: "One box at each branch,\n one view of the WAN",
  highlightLast: 5,
  subhead: "Every branch needs internet, VPN back to head office and somewhere to plug in. NetEngine routers combine routing, switching, security and Wi-Fi control, so small sites need fewer devices.",
  data: [
    {
      variant: "light",
      big: "SD-WAN",
      title: "Links that steer themselves",
      dim: "Multi-link traffic steering",
      text: ["NetEngine routers balance traffic across fibre, broadband and mobile links, and fail over when one drops."],
    },
    {
      variant: "light",
      title: "5G and LTE ready",
      dim: "A backup link that needs no cable",
      text: ["Branch models take LTE or 5G, as a primary link for new sites or a backup for fibre."],
    },
    {
      variant: "dark",
      title: "Wi-Fi control built in",
      dim: "Fewer devices at small sites",
      text: ["Head office models control access points directly: up to 512 on the AR6700 and 1,024 on the AR8000.", "Small branches don't need a separate wireless controller."],
    },
  ],
};

export const catalogueData: FilterCatalogueData = {
  tag: "NetEngine range",
  heading: "Huawei enterprise\n router series",
  highlightLast: 2,
  subhead: "Filter by site size, WAN speed and mobile uplink. Current series only: end-of-sale and superseded models are left out, and we recommend their replacements.",
  sidebarTitle: "Filter routers",
  noun: "Huawei router series",
  emptyText: "No routers match these filters.",
  linkLabel: "View product",
  helpCard: {
    tag: "Need help?",
    title: "Not sure which router?",
    text: "Tell us your sites, internet links and users. A GS IT engineer will design the WAN and recommend the right NetEngine models.",
    button: { text: "Talk to an expert", href: enq("quote", { src: "Listing: Talk to an expert" }) },
  },
  quick: {
    group: "site",
    label: "Site size",
    all: "All",
    options: [
      { value: "soho", label: "Small office" },
      { value: "branch", label: "Branch" },
      { value: "hq", label: "Head office" },
    ],
  },
  groups: [
    {
      key: "site",
      title: "Site size",
      options: [
        { value: "soho", label: "Small office" },
        { value: "branch", label: "Branch" },
        { value: "hq", label: "Head office" },
        { value: "campus", label: "Large campus" },
      ],
    },
    {
      key: "wan",
      title: "WAN speed",
      options: [
        { value: "ge", label: "GE" },
        { value: "x10", label: "10GE" },
        { value: "x25", label: "25GE" },
      ],
    },
    {
      key: "mob",
      title: "Mobile uplink",
      options: [
        { value: "lte", label: "LTE or 5G" },
        { value: "none", label: "Wired only" },
      ],
    },
  ],
  products: [
    {
      tag: "Small office",
      title: "NetEngine AR610 series",
      description: "Gateways for small offices that combine routing, switching, voice, security, LTE and Wi-Fi in one fan-free box.",
      image: img("small-office-router"),
      href: store("netengine-ar610"),
      specs: [{ label: "Forwarding", value: "300 Mbps (NAT, ACL, QoS)" }, { label: "IPsec", value: "200 Mbps" }, { label: "LAN", value: "4 x GE" }, { label: "Options", value: "Wi-Fi, LTE, 2 x FXS voice, 5G via RU-201" }],
      filters: { site: ["soho"], wan: ["ge"], mob: ["lte", "none"] },
      enquireHref: enq("quote", { model: "NetEngine AR610 series", src: "Card: NetEngine AR610 series" }),
    },
    {
      tag: "Small business",
      title: "NetEngine AR650 series",
      description: "Fan-free gateways for small enterprises, with routing, switching, security, LTE and Wi-Fi in one box.",
      image: img("desktop-router"),
      href: store("netengine-ar650"),
      specs: [{ label: "Forwarding", value: "1 Gbps, or 2 Gbps with Boost licence" }, { label: "IPsec", value: "2 Gbps (IMIX)" }, { label: "LAN", value: "8 x GE" }, { label: "Options", value: "LTE, Wi-Fi and PoE models" }],
      filters: { site: ["soho", "branch"], wan: ["ge"], mob: ["lte", "none"] },
      enquireHref: enq("quote", { model: "NetEngine AR650 series", src: "Card: NetEngine AR650 series" }),
    },
    {
      tag: "SME branch",
      title: "NetEngine AR5710-S",
      description: "Fixed routers for small and mid-size branches, with PoE++, LTE and Wi-Fi 7 models.",
      image: img("desktop-router"),
      href: store("netengine-ar5710-s"),
      specs: [{ label: "WAN", value: "2 x 10GE SFP+ / 2.5GE combo" }, { label: "LAN", value: "4 x GE, 4 x GE combo" }, { label: "Options", value: "4 x PoE++, LTE, Wi-Fi 7" }, { label: "Memory", value: "2 or 4 GB" }],
      filters: { site: ["branch"], wan: ["ge", "x10"], mob: ["lte", "none"] },
      enquireHref: enq("quote", { model: "NetEngine AR5710-S", src: "Card: NetEngine AR5710-S" }),
    },
    {
      tag: "Hyper-converged",
      title: "NetEngine AR5710-H",
      description: "Hyper-converged branch gateways with high-speed WAN, 2.5GE LAN and LTE or 5G models.",
      image: img("rack-router"),
      href: store("netengine-ar5710-h"),
      specs: [{ label: "WAN", value: "2 x GE combo or 2 x 10GE SFP+" }, { label: "LAN", value: "8 x GE, or 4 x 2.5GE + 4 x GE" }, { label: "Mobile", value: "LTE or 5G SA/NSA models" }, { label: "Memory", value: "4 GB" }],
      filters: { site: ["branch", "hq"], wan: ["ge", "x10"], mob: ["lte", "none"] },
      enquireHref: enq("quote", { model: "NetEngine AR5710-H", src: "Card: NetEngine AR5710-H" }),
    },
    {
      tag: "Branch SD-WAN",
      title: "NetEngine AR6100",
      description: "Branch routers with 5G uplink, SD-WAN, VPN and cloud management.",
      image: img("rack-router"),
      href: store("netengine-ar6100"),
      specs: [{ label: "Models", value: "AR6120, AR6121, AR6140" }, { label: "Forwarding", value: "2 Gbps (NAT, ACL, QoS)" }, { label: "IPsec", value: "2 Gbps (IMIX)" }, { label: "Uplink", value: "Wired or 5G" }],
      filters: { site: ["branch"], wan: ["ge", "x10"], mob: ["lte", "none"] },
      enquireHref: enq("quote", { model: "NetEngine AR6100", src: "Card: NetEngine AR6100" }),
    },
    {
      tag: "Head office",
      title: "NetEngine AR6700",
      description: "SD-WAN routers for head offices and mid-size campus egress, with built-in Wi-Fi control.",
      image: img("rack-router"),
      href: store("netengine-ar6700"),
      specs: [{ label: "Forwarding", value: "2 to 13 Gbps" }, { label: "WAN", value: "Up to 2 x 25GE, 4 x 10GE" }, { label: "Wi-Fi control", value: "Up to 512 APs" }, { label: "Extras", value: "5G and switch modules" }],
      filters: { site: ["hq"], wan: ["x10", "x25"], mob: ["lte", "none"] },
      enquireHref: enq("quote", { model: "NetEngine AR6700", src: "Card: NetEngine AR6700" }),
    },
    {
      tag: "Large campus",
      title: "NetEngine AR8000",
      description: "Routers for large campus egress and enterprise headquarters.",
      image: img("modular-router"),
      href: store("netengine-ar8000"),
      specs: [{ label: "Models", value: "AR8140, AR8700-8" }, { label: "Forwarding", value: "25 to 30 Gbps" }, { label: "WAN", value: "Up to 10 x 10GE" }, { label: "Wi-Fi control", value: "Up to 1,024 APs" }],
      filters: { site: ["hq", "campus"], wan: ["x10"], mob: ["none"] },
      enquireHref: enq("quote", { model: "NetEngine AR8000", src: "Card: NetEngine AR8000" }),
    },
  ],
};

export const managementData: OptionCardsData = {
  tag: "Management",
  heading: "Run your WAN\n the way your team works",
  highlightLast: 5,
  subhead: "How you manage routers depends on how many sites you run. We set up the option that fits and document it for your team.",
  data: [
    { kicker: "Many sites", title: "iMaster NCE-WAN", text: "Huawei's SD-WAN controller manages routing policy, links and VPNs across every branch from one place." },
    { kicker: "Small networks", title: "Web and command line", text: "Each router configured on its own, for a head office with one or two branches." },
    { kicker: "Wi-Fi at branches", title: "Router as controller", text: "The router also runs the access points, so small sites need no separate controller." },
  ],
};

export const useCasesData: FeatureGridData = {
  tag: "Use cases",
  heading: "Where NetEngine routers\n fit your business",
  highlightLast: 3,
  subhead: "Most projects start with one of these and extend to the rest of the site.",
  data: [
    { icon: "<path d=\"M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6\"/>", title: "Branch offices", description: "One router for internet, VPN to head office, LAN ports and Wi-Fi." },
    { icon: "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>", title: "Multi-site SD-WAN", description: "Traffic steered across fibre and mobile links, managed centrally." },
    { icon: "<path d=\"M4 20v-3M9 20v-7M14 20v-11M19 20V4\"/>", title: "5G and LTE backup", description: "A mobile link that takes over when fibre goes down." },
    { icon: "<path d=\"M3 4h2l2.4 11h11l2-8H6.2\"/><circle cx=\"9\" cy=\"20\" r=\"1.5\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\"/>", title: "Retail chains", description: "The same compact router at every store, configured from head office." },
    { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"6\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"6\" rx=\"1.5\"/><path d=\"M7 7h.01M7 17h.01\"/>", title: "Head office egress", description: "High-throughput routing for headquarters and campus internet." },
    { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>", title: "Pop-up and new sites", description: "5G as the primary link until fixed lines are in." },
  ],
};

export const procedureData = {
  tag: "How we deliver",
  heading: "From WAN design\n to supported network",
  highlightLast: 3,
  subhead: "Every step ends with a clear output, so you know where the project stands.",
  data: [
    { title: "Survey", text: "Sites, users, devices, cabling, internet links and your current equipment." },
    { title: "Design", text: "Models, layout, policies and uplinks in one proposal." },
    { title: "Install", text: "Mounting, racking, cabling and configuration built to the design." },
    { title: "Migrate", text: "Settings mapped from your old equipment, with cutover outside working hours." },
    { title: "Support", text: "Monitoring, firmware updates and on-site help after go-live." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Huawei router\n questions answered",
  highlightLast: 2,
  faqData: [
    { question: "Which Huawei router do I need for a branch?", answer: "Small offices usually suit the AR610 or AR650. Branches with more users or faster links suit the AR5710 or AR6100. We size the router to your internet speed, users and VPN needs." },
    { question: "Do Huawei routers support SD-WAN?", answer: "Yes. Current NetEngine AR routers support SD-WAN, steering traffic across several internet links. iMaster NCE-WAN manages policy across all sites." },
    { question: "Can a router use 5G as a backup?", answer: "Yes. LTE and 5G models, or a 5G uplink unit, take over automatically when the fixed line goes down." },
    { question: "Do I still need a firewall with a Huawei router?", answer: "Routers include VPN and basic security. For full threat protection at head office or larger branches, we add a HiSecEngine firewall." },
    { question: "Why don't I see older Huawei routers here?", answer: "We list current series only, so you don't buy into a range being phased out. If you run older AR routers, we can still support them and plan the move." },
    { question: "Do you install and support Huawei routers?", answer: "Yes. GS IT is a Huawei partner in Dubai. We design, install and configure your WAN, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
  ],
};

// Quote form: the hero, catalogue cards and help card open its tabs (prefilled with the series picked)
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your WAN\n with a network engineer",
  highlightLast: 4,
  steps: ["Tell us your sites, internet links and users.", "We design the WAN and size the routers.", "You get a proposal with the design, bill of materials, timeline and quote."],
  note: "Clicked Enquire on a product? The form is already filled in with what you picked.",
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "New routers", title: "Request a Huawei router quote", pickName: "New routers", doneName: "Huawei router quote", modelField: "model" },
    { value: "replace", label: "Replace existing routers", title: "Plan your WAN upgrade", pickName: "Replace existing routers", doneName: "WAN upgrade", modelField: "model" },
    { value: "support", label: "Support", title: "Get support for your Huawei routers", pickName: "Support", doneName: "support" },
  ],
  fields: [
    { name: "model", label: "Router series", type: "select", show: ["quote", "replace"], full: true, empty: "Not sure, help me choose", options: ["NetEngine AR610 series", "NetEngine AR650 series", "NetEngine AR5710-S", "NetEngine AR5710-H", "NetEngine AR6100", "NetEngine AR6700", "NetEngine AR8000"] },
    { name: "units", label: "Quantity", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "sites", label: "Number of sites", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "users", label: "Users at the main site", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Up to 50", "51 to 200", "201 to 1,000", "Over 1,000"] },
    { name: "timeline", label: "Timeline", type: "select", show: ["quote", "replace"], empty: "Not sure yet", options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"] },
    { name: "current_equipment", label: "Current routers", type: "text", show: ["replace", "support"], full: true, placeholder: "e.g. Huawei AR2200, Cisco ISR, other brand" },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Sites, internet links and speeds, VPN needs, timeline",
  page: "huawei-network-routers",
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT network engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "network engineer",
  againText: "Send another request",
};

export const footNote = "Huawei, NetEngine, AirEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";
