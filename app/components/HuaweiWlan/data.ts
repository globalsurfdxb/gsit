import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { FilterCatalogueData } from "@/app/components/common/Sections/FilterCatalogue";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { WL_IMG, wlHref } from "@/app/components/HuaweiProduct/products/wlan-shared";
import { contactData } from "@/app/components/common/data";

// Generated from huawei-partner-dubai/huawei-wlan-solutions/index.html

const BANNER = "/assets/images/huawei/wlan-hero.webp";
const store = wlHref;
// Card images: the same generic photos the product pages use
const img = (name: string) => `${WL_IMG}/${name}.webp`;

export const seo = {
  title: "Huawei AirEngine Wi-Fi 7 Access Points in Dubai | GS IT",
  description: "Current Huawei AirEngine Wi-Fi 7 access points and WLAN controllers from GS IT in Dubai, with Wi-Fi survey, installation and support across the UAE.",
  image: "/assets/images/huawei/og/og-huawei-wlan-solutions.jpg", // 1200 x 630 social card
  imageAlt: "Huawei AirEngine Wi-Fi 7 access points and controllers, GS IT",
};

export const bannerData = {
  badge: { label: "Huawei partner in Dubai", logo: "/assets/images/huawei/huawei-logo.svg", alt: "Huawei" },
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "Wireless" }, { label: "Huawei" }],
  tag: "Huawei WLAN",
  heading: "Huawei AirEngine Wi-Fi 7\n access points and controllers",
  highlightLast: 4,
  description: "Current Huawei Wi-Fi 7 access points for offices, schools, hotels and outdoor areas, plus the controllers that run them. GS IT surveys your site, plans coverage, installs the access points and supports them after go-live.",
  backgroundImage: BANNER,
  mobbanner: BANNER,
  buttons: [
    { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Get a quote", icon: "", bgButton: "bg-white", dark: false, href: enq("quote", { src: "Hero: Get a quote" }) },
  ],
  points: [
    { value: "No. 1", desc: "enterprise Wi-Fi 7 share, 2024" },
    { value: "18.67 Gbps", desc: "flagship access point" },
    { value: "1,800", desc: "users per tri-radio AP" },
  ],
};

export const whyData: BentoData = {
  tag: "Why Huawei Wi-Fi",
  heading: "Wi-Fi that keeps up\n when every seat is taken",
  highlightLast: 5,
  subhead: "Wi-Fi rarely fails in an empty room. It fails at 10am when every desk and meeting room is full. AirEngine Wi-Fi 7 is built for that moment.",
  data: [
    {
      variant: "light",
      big: "No. 1",
      title: "Enterprise Wi-Fi 7",
      dim: "Market share and shipments, 2024",
      text: ["Huawei ranked first worldwide in enterprise Wi-Fi 7 in 2024, per IDC data reported by Huawei."],
    },
    {
      variant: "light",
      title: "Smart antennas",
      dim: "Coverage that follows users",
      text: ["Built-in smart antennas focus signal toward devices and suppress interference, for fewer dead spots."],
    },
    {
      variant: "dark",
      title: "Three radios",
      dim: "More users, less congestion",
      text: ["Tri-radio models such as the 6776-57T add the 6 GHz band, so dense floors get more clean spectrum.", "Dual-radio models suit offices, classrooms and stores."],
    },
  ],
};

export const catalogueData: FilterCatalogueData = {
  tag: "AirEngine range",
  heading: "Huawei Wi-Fi 7\n access points",
  highlightLast: 2,
  subhead: "Filter by radios, location and uplink. Current Wi-Fi 7 models only: Wi-Fi 6 and earlier generations are left out, and we recommend their replacements.",
  sidebarTitle: "Filter access points",
  noun: "Huawei WLAN products",
  emptyText: "No access points match these filters.",
  linkLabel: "View product",
  helpCard: {
    tag: "Need help?",
    title: "Not sure which access point?",
    text: "Send us your floor plans, user counts and ceiling types. A GS IT engineer will plan coverage and recommend the right AirEngine models.",
    button: { text: "Talk to an expert", href: enq("quote", { src: "Listing: Talk to an expert" }) },
  },
  quick: {
    group: "loc",
    label: "Location",
    all: "All",
    options: [
      { value: "indoor", label: "Indoor" },
      { value: "room", label: "In-room" },
      { value: "outdoor", label: "Outdoor" },
    ],
  },
  groups: [
    {
      key: "radio",
      title: "Radios",
      options: [
        { value: "dual", label: "Dual-radio" },
        { value: "tri", label: "Tri-radio" },
        { value: "ctrl", label: "Controller" },
      ],
    },
    {
      key: "loc",
      title: "Location",
      options: [
        { value: "indoor", label: "Indoor" },
        { value: "room", label: "In-room" },
        { value: "outdoor", label: "Outdoor" },
      ],
    },
    {
      key: "up",
      title: "Uplink",
      options: [
        { value: "g25", label: "GE / 2.5GE" },
        { value: "g5", label: "5GE" },
        { value: "g10", label: "10GE" },
      ],
    },
  ],
  products: [
    {
      tag: "Wi-Fi 7 entry",
      title: "AirEngine 5773-21",
      description: "Dual-band Wi-Fi 7 for SME offices, clinics, shops and supermarkets, with BLE 5.4 built in for IoT.",
      image: img("ap-square"),
      href: store("airengine-5773-21"),
      specs: [{ label: "Max rate", value: "3.57 Gbps" }, { label: "Streams", value: "2 + 2" }, { label: "Ports", value: "1 x 2.5GE, 1 x GE" }, { label: "Power", value: "802.3at/af PoE" }],
      filters: { radio: ["dual"], loc: ["indoor"], up: ["g25"] },
      enquireHref: enq("quote", { model: "AirEngine 5773-21", src: "Card: AirEngine 5773-21" }),
    },
    {
      tag: "In-room",
      title: "AirEngine 5773-21HW",
      description: "Dual-radio Wi-Fi 7 with four wired ports, for rooms that need Wi-Fi and wired connections from one device.",
      image: img("ap-wallplate"),
      href: store("airengine-5773-21hw"),
      specs: [{ label: "Max rate", value: "3.57 Gbps" }, { label: "Streams", value: "2 + 2" }, { label: "Uplink", value: "1 x 2.5GE optical" }, { label: "Wired ports", value: "4 x GE" }],
      filters: { radio: ["dual"], loc: ["room"], up: ["g25"] },
      enquireHref: enq("quote", { model: "AirEngine 5773-21HW", src: "Card: AirEngine 5773-21HW" }),
    },
    {
      tag: "Wi-Fi 7 office",
      title: "AirEngine 5776-26",
      description: "Dual-band Wi-Fi 7 with six spatial streams for offices, schools and retail stores.",
      image: img("ap-round"),
      href: store("airengine-5776-26"),
      specs: [{ label: "Max rate", value: "6.45 Gbps" }, { label: "Radios", value: "2.4 GHz 2x2, 5 GHz 4x4" }, { label: "Ports", value: "1 x 2.5GE, 1 x GE" }, { label: "Users", value: "Up to 1,200" }],
      filters: { radio: ["dual"], loc: ["indoor"], up: ["g25"] },
      enquireHref: enq("quote", { model: "AirEngine 5776-26", src: "Card: AirEngine 5776-26" }),
    },
    {
      tag: "High density",
      title: "AirEngine 6776-57T",
      description: "Tri-band Wi-Fi 7 with eight spatial streams for densely populated floors, lecture halls and meeting areas.",
      image: img("ap-round"),
      href: store("airengine-6776-57t"),
      specs: [{ label: "Max rate", value: "13.66 Gbps" }, { label: "Radios", value: "2.4 GHz 2x2, 5 GHz 2x2, 6 GHz 4x4" }, { label: "Ports", value: "1 x 5GE, 1 x GE" }, { label: "Users", value: "Up to 1,800" }],
      filters: { radio: ["tri"], loc: ["indoor"], up: ["g5"] },
      enquireHref: enq("quote", { model: "AirEngine 6776-57T", src: "Card: AirEngine 6776-57T" }),
    },
    {
      tag: "Flagship",
      title: "AirEngine 8771-X1T",
      description: "Flagship Wi-Fi 7 with 12 spatial streams for the highest-density spaces, such as auditoriums and trading floors.",
      image: img("ap-square"),
      href: store("airengine-8771-x1t"),
      specs: [{ label: "Max rate", value: "18.67 Gbps" }, { label: "Radios", value: "2.4, 5 and 6 GHz, each 4x4" }, { label: "Ports", value: "2 x 10GE, 1 x 10GE SFP+" }, { label: "Users", value: "Up to 1,536" }],
      filters: { radio: ["tri"], loc: ["indoor"], up: ["g10"] },
      enquireHref: enq("quote", { model: "AirEngine 8771-X1T", src: "Card: AirEngine 8771-X1T" }),
    },
    {
      tag: "Outdoor",
      title: "AirEngine 5776I outdoor series",
      description: "Outdoor Wi-Fi 7 for courtyards, campus grounds, hotel pools and yards, with wireless mesh between access points.",
      image: img("ap-outdoor"),
      href: store("airengine-5776i-outdoor"),
      specs: [{ label: "Models", value: "5776I-X6H, 5776I-X6EH, 5776I-X7H" }, { label: "Radios", value: "Dual-radio Wi-Fi 7" }, { label: "Backhaul", value: "Wired or wireless mesh" }],
      filters: { radio: ["dual"], loc: ["outdoor"], up: ["g10"] },
      enquireHref: enq("quote", { model: "AirEngine 5776I outdoor series", src: "Card: AirEngine 5776I outdoor series" }),
    },
    {
      tag: "WLAN control",
      title: "AirEngine access controllers",
      description: "Central control for large Wi-Fi networks: access point management, roaming and user policy in one place.",
      image: img("access-controller"),
      href: store("airengine-access-controllers"),
      specs: [{ label: "Models", value: "9700-M1, 9701-L, 9703-S, 9703-H" }, { label: "Role", value: "Wi-Fi control at scale" }, { label: "Alternatives", value: "Switch or router as controller" }],
      filters: { radio: ["ctrl"], loc: ["indoor"], up: ["g10"] },
      enquireHref: enq("quote", { model: "AirEngine access controllers", src: "Card: AirEngine access controllers" }),
    },
  ],
};

export const managementData: OptionCardsData = {
  tag: "Management",
  heading: "Run your Wi-Fi\n the way your team works",
  highlightLast: 5,
  subhead: "The right controller depends on how many access points you run. We set up the option that fits and document it for your team.",
  data: [
    { kicker: "Larger networks", title: "iMaster NCE-Campus", text: "Huawei's campus platform plans, deploys and monitors Wi-Fi and switches across every site." },
    { kicker: "Wired and wireless", title: "Controller in the switch", text: "Core switches such as the CloudEngine S12700E manage up to 10,240 access points without a separate controller." },
    { kicker: "Small sites", title: "Router as controller", text: "NetEngine routers can control access points directly, for branches with a handful of APs." },
  ],
};

export const useCasesData: FeatureGridData = {
  tag: "Use cases",
  heading: "Where AirEngine Wi-Fi\n fits your business",
  highlightLast: 3,
  subhead: "Most projects start with one of these and extend to the rest of the site.",
  data: [
    { icon: "<path d=\"M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6\"/>", title: "Offices", description: "Dual-radio Wi-Fi 7 for open-plan floors, meeting rooms and video calls." },
    { icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/>", title: "Schools and universities", description: "Tri-radio models for classrooms and lecture halls full of laptops." },
    { icon: "<path d=\"M3 7h18v10H3z\"/><path d=\"M7 17v3M17 17v3M3 12h18\"/>", title: "Hotels and residences", description: "In-room access points with wired ports for TVs and phones." },
    { icon: "<path d=\"M3 4h2l2.4 11h11l2-8H6.2\"/><circle cx=\"9\" cy=\"20\" r=\"1.5\"/><circle cx=\"18\" cy=\"20\" r=\"1.5\"/>", title: "Retail and malls", description: "Coverage for staff devices, payment terminals and guest Wi-Fi." },
    { icon: "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>", title: "Outdoor areas", description: "Outdoor access points with mesh for pools, courtyards and yards." },
    { icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>", title: "Wi-Fi 6 upgrades", description: "Survey-led replacement of older access points with Wi-Fi 7." },
  ],
};

export const procedureData = {
  tag: "How we deliver",
  heading: "From Wi-Fi survey\n to supported network",
  highlightLast: 3,
  subhead: "Every step ends with a clear output, so you know where the project stands.",
  data: [
    { title: "Survey", text: "Floor plans, user counts, building materials and a site survey." },
    { title: "Design", text: "Access point models, placement, channels and controller in one proposal." },
    { title: "Install", text: "Mounting, cabling and configuration built to the design." },
    { title: "Validate", text: "Post-install coverage check, so you know the plan works in practice." },
    { title: "Support", text: "Monitoring, firmware updates and on-site help after go-live." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Huawei Wi-Fi\n questions answered",
  highlightLast: 2,
  faqData: [
    { question: "Do I need Wi-Fi 7, or is Wi-Fi 6 enough?", answer: "Wi-Fi 6 still works, but new access points should be Wi-Fi 7. They handle more users per access point and stay current longer, and new laptops and phones already support it. This page lists Wi-Fi 7 models only." },
    { question: "How many access points do I need?", answer: "It depends on floor area, walls, ceiling height and how many people connect at once. We work it out from your floor plans and a site survey rather than a rule of thumb." },
    { question: "Do Wi-Fi 7 access points need new switches?", answer: "Often, yes. Faster models use 2.5GE, 5GE or 10GE uplinks and more power than older ones. Multi-GE switches such as the CloudEngine S5755-H provide both on one cable." },
    { question: "Do we need a wireless controller?", answer: "Not always. Small sites can use a router or iMaster NCE-Campus. Larger buildings usually get a dedicated AirEngine controller or a core switch that controls access points." },
    { question: "Why don't I see Wi-Fi 6 models here?", answer: "We list current Wi-Fi 7 models only, so you don't buy into a range being phased out. If you run older AirEngine access points, we can still support them and plan the upgrade." },
    { question: "Do you install and support Huawei Wi-Fi?", answer: "Yes. GS IT is a Huawei partner in Dubai. We survey, design, install and configure your Wi-Fi, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
  ],
};

// Quote form: the hero, catalogue cards and help card open its tabs (prefilled with the series picked)
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your Wi-Fi\n with a wireless engineer",
  highlightLast: 4,
  steps: ["Tell us your floors, users and current Wi-Fi.", "We plan coverage and size the access points and controller.", "You get a proposal with the design, bill of materials, timeline and quote."],
  note: "Clicked Enquire on a product? The form is already filled in with what you picked.",
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "New Wi-Fi", title: "Request a Huawei Wi-Fi quote", pickName: "New Wi-Fi", doneName: "Huawei Wi-Fi quote", modelField: "model" },
    { value: "replace", label: "Replace existing Wi-Fi", title: "Plan your Wi-Fi upgrade", pickName: "Replace existing Wi-Fi", doneName: "Wi-Fi upgrade", modelField: "model" },
    { value: "support", label: "Support", title: "Get support for your Huawei Wi-Fi", pickName: "Support", doneName: "support" },
  ],
  fields: [
    { name: "model", label: "Access point or controller", type: "select", show: ["quote", "replace"], full: true, empty: "Not sure, help me choose", options: ["AirEngine 5773-21", "AirEngine 5773-21HW", "AirEngine 5776-26", "AirEngine 6776-57T", "AirEngine 8771-X1T", "AirEngine 5776I outdoor series", "AirEngine access controllers"] },
    { name: "units", label: "Quantity", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "sites", label: "Number of sites", type: "number", show: ["quote", "replace"], placeholder: "1" },
    { name: "users", label: "Users at the main site", type: "select", show: ["quote", "replace"], empty: "Select", options: ["Up to 50", "51 to 200", "201 to 1,000", "Over 1,000"] },
    { name: "timeline", label: "Timeline", type: "select", show: ["quote", "replace"], empty: "Not sure yet", options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"] },
    { name: "current_equipment", label: "Current Wi-Fi equipment", type: "text", show: ["replace", "support"], full: true, placeholder: "e.g. AirEngine Wi-Fi 6, Cisco, Aruba, other brand" },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Floor area, ceiling type, user counts, timeline",
  page: "huawei-wlan-solutions",
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT network engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "network engineer",
  againText: "Send another request",
};

export const footNote = "Huawei, AirEngine, CloudEngine and iMaster are trademarks of Huawei Technologies Co., Ltd.";
