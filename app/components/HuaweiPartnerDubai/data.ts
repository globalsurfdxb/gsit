import { portfolioData, contactData } from "@/app/components/common/data";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FamilyGroupsData } from "@/app/components/common/Sections/FamilyGroups";
import type { WaysDataType } from "@/app/components/common/Sections/WaysCards";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";

// From huawei-partner-dubai/index.html

const IMG = "/assets/images/huawei/partner";
const primary = (text: string, href: string) => ({ text, icon: "ArrowRight", bgButton: "bg-primary", dark: true, href });
const outline = (text: string, href: string) => ({ text, icon: "", bgButton: "bg-white", dark: false, href });

export const seo = {
  title: "Huawei Partner in Dubai | Huawei Authorized Dealer | GS IT",
  description: "GS IT is a Huawei partner in Dubai for campus networking, Wi-Fi 7, OceanStor storage, IdeaHub boards and eKit, with design, deployment and support.",
  image: "/assets/images/huawei/og/og-huawei-partner-dubai.jpg", // 1200 x 630 social card
  imageAlt: "GS IT, Huawei partner in Dubai for networking, storage and IdeaHub",
};

export const bannerData = {
  badge: { label: "Huawei partner in Dubai", logo: "/assets/images/huawei/huawei-logo.svg", alt: "Huawei" },
  tag: "Huawei Partner in Dubai",
  heading: "Huawei Partner in Dubai\n for networks, storage and smart meeting rooms",
  highlightLast: 7,
  description: "GS IT supplies, deploys and supports Huawei enterprise technology across the UAE: campus switching and Wi-Fi 7, OceanStor data storage, IdeaHub collaboration boards and the eKit range for smaller offices. One team sizes it, installs it and stays accountable after go-live.",
  backgroundImage: "/assets/images/huawei/partner-hero-wide.webp",
  mobbanner: "/assets/images/huawei/mob-partner-hero.webp",
  buttons: [
    { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    outline("Get a quote", enq("quote", { src: "Hero: Get a quote" })),
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT in the UAE" },
    { value: `${portfolioData.clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
  ],
};

export const whyHuaweiData: BentoData = {
  tag: "Why Huawei",
  heading: "Network, data and meeting room,\n from one portfolio",
  highlightLast: 3,
  subhead: "Every extra vendor adds a gap between products and another number to call when something breaks. Huawei covers your network, your data and your meeting rooms from one range, at enterprise and small-office scale.",
  data: [
    {
      variant: "light",
      big: "No. 1",
      title: "Enterprise Wi-Fi 7",
      dim: "Market share and shipments, 2024",
      text: ["Huawei ranked first worldwide in enterprise-class Wi-Fi 7 market share and shipments in 2024. For you, that means a mature, widely deployed platform for dense offices."],
      note: "Source: IDC Worldwide Quarterly WLAN Tracker, Q4 2024, as reported by Huawei.",
    },
    {
      variant: "light",
      title: "Storage built for uptime",
      dim: "OceanStor Dorado and OceanProtect",
      text: ["All-flash primary storage and all-flash backup from the same vendor. Your production data and its recovery copy are designed to work together, so restores are fast when it matters."],
    },
    {
      variant: "dark",
      title: "Enterprise and SME ranges",
      dim: "The same technology, sized down",
      text: [
        "Huawei enterprise lines run campuses and data centres. The eKit range brings Huawei switching, Wi-Fi 7 and IdeaHub to single offices, with setup and monitoring from an app.",
        "You buy the scale you need now, without changing vendor when you grow.",
      ],
    },
  ],
};

// "Ask about it" fills the form's product area; the IdeaHub card opens the demo tab instead
const ask = (area: string, src: string) => ({ text: "Ask about it", href: enq("quote", { src, fields: { product_area: area } }) });

// Each family links to its Huawei category page
export const rangeData: FamilyGroupsData = {
  tag: "Huawei products we supply",
  heading: "Huawei across your business,\n one accountable partner",
  highlightLast: 3,
  subhead: "From one office to a multi-site campus. Every Huawei family we supply, grouped by the job it does. Current product lines only.",
  navLabel: "Huawei product families",
  data: [
    {
      id: "net",
      jumpLabel: "Enterprise networking",
      image: `${IMG}/enterprise-networking.webp`,
      alt: "Huawei enterprise networking equipment",
      tag: "Networking",
      title: "Huawei enterprise networking",
      lead: "Switching, Wi-Fi, routing and firewalls for offices, campuses and data centres.",
      categories: [
        { title: "Campus switches", text: "CloudEngine S series access, aggregation and core switches, including the S6730-H, S6750-H and S6780-H." },
        { title: "Wi-Fi 7 access points", text: "AirEngine dual-radio 5773 and triple-radio 6776 series, for open-plan offices and high-density spaces." },
        { title: "Enterprise routers and SD-WAN", text: "NetEngine AR series, from the AR650 for branches to the AR6000 and AR8000 for head offices." },
        { title: "AI firewalls", text: "HiSecEngine USG6000F series, with threat protection sized to your internet traffic." },
        { title: "Data centre switching", text: "CloudEngine 8800, 9800 and 16800 series for server and storage networks." },
      ],
      link: { text: "Learn more", href: "/huawei-enterprise-networking" },
      enquire: ask("Enterprise networking", "Range: Ask about Huawei networking"),
    },
    {
      id: "sto",
      jumpLabel: "Data storage",
      image: `${IMG}/data-storage.webp`,
      alt: "Huawei OceanStor data storage",
      tag: "Storage",
      title: "Huawei data storage",
      lead: "Primary storage, scale-out storage and backup, sized to your data and recovery targets.",
      categories: [
        { title: "OceanStor Dorado all-flash", text: "For databases, ERP and virtual servers. Entry 3000, mid-range 5000 and 6000, high-end 8000 and 18000." },
        { title: "OceanStor Pacific scale-out", text: "For large unstructured data such as video, research data and analytics, scaling as it grows." },
        { title: "OceanProtect backup", text: "All-flash backup storage, such as the OceanProtect E8000, for fast backup and restore." },
        { title: "OceanStor A series", text: "High-performance storage for AI training and inference workloads." },
      ],
      foot: { label: "Also:", chips: ["Backup and disaster recovery design"] },
      link: { text: "Learn more", href: "/huawei-data-storage-solutions" },
      enquire: ask("Data storage", "Range: Ask about Huawei storage"),
    },
    {
      id: "col",
      jumpLabel: "IdeaHub collaboration",
      image: `${IMG}/ideahub-collaboration.webp`,
      alt: "Huawei IdeaHub interactive conference board",
      tag: "Collaboration",
      title: "Huawei IdeaHub collaboration",
      lead: "All-in-one boards for video meetings, wireless sharing and whiteboarding on one screen.",
      categories: [
        { title: "IdeaHub S3 and ES3", text: "Flagship conference boards with AI image enhancement and a 24-mic array that picks up voices up to 15 metres away." },
        { title: "IdeaHub Board 2 Pro", text: "Interactive board for training rooms and classrooms." },
        { title: "IdeaHub B3", text: "One screen for the whole meeting in small offices and startup workspaces." },
      ],
      foot: { label: "Included:", chips: ["Setup", "User training"] },
      link: { text: "View products", href: "/huawei-ideahub-interactive-display-products" },
      enquire: { text: "Book a demo", href: enq("demo", { src: "Range: Book an IdeaHub demo", fields: { product_area: "IdeaHub collaboration" } }) },
    },
    {
      id: "ek",
      jumpLabel: "eKit for SMEs",
      image: `${IMG}/ekit.webp`,
      alt: "Huawei eKit switches and access points",
      tag: "SME",
      title: "Huawei eKit",
      lead: "Huawei networking built for single offices, hotels, retail and schools, managed from an app.",
      categories: [
        { title: "eKitEngine switches", text: "S220S Gigabit and S310S 2.5GE access switches for desks, phones and access points." },
        { title: "Wi-Fi 6 and Wi-Fi 7 access points", text: "Ceiling, wall-plate and outdoor models for offices, rooms and shop floors." },
        { title: "All-in-one gateways", text: "AR180 and AR280, combining routing, Wi-Fi and VPN in one device." },
        { title: "MiniFTTO optical", text: "Fibre to every room, for hotels and offices that want fewer cables and more bandwidth." },
      ],
      foot: { label: "Managed via:", chips: ["HUAWEI eKit app", "SME Network Center"] },
      link: { text: "Learn more", href: "/huawei-ekit" },
      enquire: ask("eKit for SMEs", "Range: Ask about Huawei eKit"),
    },
  ],
  platforms: {
    strong: "One vendor",
    text: "across your network, data and meeting rooms, supported by one GS IT team.",
    chips: ["CloudEngine", "AirEngine", "NetEngine", "OceanStor", "IdeaHub", "eKit"],
  },
};

export const rangeChoiceData: WaysDataType = {
  tag: "Choosing a range",
  heading: "Enterprise or eKit?\n Sized to your site",
  highlightLast: 4,
  subhead: "Both ranges are Huawei. The difference is scale and how much central control you need. Buying above your needs wastes budget. Buying below them means replacing kit early.",
  data: [
    {
      icon: '<rect x="3" y="4" width="18" height="6" rx="1.5"/><rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 7h.01M7 17h.01"/>',
      title: "Huawei enterprise",
      text: "For organisations that need central control across sites.",
      points: ["Multiple sites or a campus", "Data centre or server rooms", "High-density Wi-Fi and strict security policy"],
    },
    {
      icon: '<path d="M4 20V9l8-5 8 5v11z"/><path d="M9 20v-6h6v6"/>',
      title: "Huawei eKit",
      text: "For single sites that want enterprise quality without the overhead.",
      points: ["One office, hotel, shop or school", "Small to mid-size teams", "Setup and monitoring from an app"],
    },
    {
      icon: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
      title: "Not sure yet?",
      text: "We survey your site, count users and devices, and recommend the range that fits today with room to grow.",
      points: [],
    },
  ],
  buttons: [primary("Get a recommendation", enq("quote", { src: "Choosing a range: Get a recommendation" }))],
};

// Same lucide icons as the Fortinet and Cisco partner pages (survey, supply, deployment, support)
export const servicesData = {
  tag: "What GS IT delivers",
  heading: "From site survey\n to support after go-live",
  highlightLast: 4,
  subhead: "Good hardware still fails when it is sized wrong or configured in a hurry. We handle the design, the installation and the years after, so your Huawei investment keeps performing.",
  data: [
    { icon: "Search", title: "Survey and design", description: "We review your sites, users, data volumes and meeting rooms, then design the network, storage and room setup to match." },
    { icon: "Package", title: "Genuine supply", description: "Genuine Huawei products with manufacturer warranty, supplied through authorised channels in the UAE." },
    { icon: "Wrench", title: "Deployment and migration", description: "Our engineers install and configure switching, Wi-Fi and storage, migrate your data and set up IdeaHub boards in your rooms." },
    { icon: "Headphones", title: "Training and support", description: "User training for IdeaHub, then monitoring, updates and on-site help. Clients on a GS IT AMC contract get a 15-minute response on critical issues." },
  ],
};

export const procedureData = {
  tag: "Deployment procedure",
  heading: "A clear design\n before work begins",
  highlightLast: 3,
  subhead: "Every step ends with a clear output, from the first site survey to a documented handover.",
  data: [
    { title: "Site survey", text: "Sites, users, devices, data volumes, rooms and current equipment." },
    { title: "Design and proposal", text: "Architecture, bill of materials, scope and timeline in one document." },
    { title: "Supply", text: "Genuine Huawei products with manufacturer warranty." },
    { title: "Install and configure", text: "Installation, configuration, migration and testing, planned around your working hours." },
    { title: "Handover and support", text: "Documentation, user training and ongoing support." },
  ],
};

export const whyData = {
  tag: "Why GS IT",
  heading: "One partner.\n Every layer of your IT.",
  highlightLast: 5,
  subhead: "Your Huawei network connects your servers, cloud, cameras, meeting rooms and users. We support all of it, so an issue has one owner instead of a chain of vendors.",
  data: [
    { value: "98%", title: "Client retention", text: "Most clients stay with us after the first project." },
    { value: "15 min", title: "Critical response on AMC", text: "Response time on critical issues for clients on a GS IT AMC contract." },
    { value: `${portfolioData.employees}+`, title: "Specialists in-house", text: "Network, storage, security and AV teams under one roof." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Huawei questions\n answered",
  highlightLast: 1,
  faqData: [
    { question: "Is GS IT an authorized Huawei partner in Dubai?", answer: "Yes. GS IT is an authorized Huawei partner in Dubai. We supply genuine Huawei products with manufacturer warranty, and we design, deploy and support what we deliver across the UAE." },
    { question: "Which Huawei products does GS IT supply?", answer: "Huawei CloudEngine switches, AirEngine Wi-Fi 7 access points, NetEngine routers, HiSecEngine firewalls, OceanStor Dorado and Pacific storage, OceanProtect backup, IdeaHub collaboration boards and the eKit range for small and mid-size businesses." },
    { question: "What is the difference between Huawei enterprise and eKit?", answer: "Enterprise lines suit multi-site organisations, campuses and data centres that need central control. eKit suits single offices, hotels, shops and schools, with simpler setup and app-based management. We recommend the range after a site survey." },
    { question: "Can we see an IdeaHub before we buy?", answer: "Yes. Book a demo and we will show the IdeaHub working with your meeting setup, so you can judge the picture, audio and sharing before you commit." },
    { question: "Do you train our team on IdeaHub boards?", answer: "Yes. Every IdeaHub installation includes user training, so your team runs meetings, shares screens and uses the whiteboard from day one." },
    { question: "Do you support Huawei networks you did not install?", answer: "Yes. We audit existing Huawei deployments, fix configuration and firmware gaps, and take them into ongoing support." },
  ],
};

// CTA and enquiry form: each tab ("What do you need?") shows its own fields.
// Range buttons fill the product area; the design has no form script, so the tab headings follow the other Huawei pages
export const enquiryData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Plan your Huawei project\n with a GS IT engineer",
  highlightLast: 4,
  steps: [
    "Tell us your sites, users and the Huawei products you need.",
    "We survey your site and size the right products.",
    "You get a proposal with the design, bill of materials, timeline and quote.",
  ],
  note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
  glance: { strong: "Huawei partner in Dubai", text: `· ${portfolioData.clients}+ UAE clients · ${portfolioData.years}+ years. Supply, design, deployment and support from one accountable team.` },
  legend: "What do you need?",
  tabs: [
    { value: "quote", label: "New products", title: "Request a Huawei quote", pickName: "New products", doneName: "Huawei quote" },
    { value: "demo", label: "IdeaHub demo", title: "Book an IdeaHub demo", pickName: "IdeaHub demo", doneName: "IdeaHub demo" },
    { value: "expand", label: "Expand or upgrade", title: "Plan your expansion or upgrade", pickName: "Expand or upgrade", doneName: "upgrade" },
    { value: "support", label: "Support", title: "Get support for your Huawei equipment", pickName: "Support", doneName: "support" },
  ],
  fields: [
    { name: "product_area", label: "Product area", type: "select", show: ["quote", "expand", "support"], full: true, empty: "Not sure yet", options: ["Enterprise networking", "Data storage", "IdeaHub collaboration", "eKit for SMEs"] },
    { name: "rooms", label: "Meeting rooms to equip", type: "number", show: ["demo"], placeholder: "1" },
    { name: "room_size", label: "Typical room size", type: "select", show: ["demo"], empty: "Select", options: ["Huddle (2 to 4 people)", "Small (5 to 8)", "Medium (9 to 14)", "Large or boardroom (15+)", "Training room or classroom"] },
    { name: "users", label: "Users at the site", type: "select", show: ["quote", "expand"], empty: "Select", options: ["Up to 25", "26 to 100", "101 to 500", "501 to 2,000", "Over 2,000"] },
    { name: "sites", label: "Number of sites", type: "number", show: ["quote", "expand"], placeholder: "1" },
    { name: "current_equipment", label: "Current Huawei equipment", type: "text", show: ["expand", "support"], full: true, placeholder: "e.g. CloudEngine switches, OceanStor Dorado 5000" },
    { name: "timeline", label: "Timeline", type: "select", show: ["quote", "demo", "expand"], empty: "Not sure yet", options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Later"] },
  ],
  linkFields: ["product_area"],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Products, quantities, current setup, timeline",
  page: "huawei-partner-dubai",
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT engineer will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "engineer",
  againText: "Send another request",
};

export const footNote = "Huawei, CloudEngine, AirEngine, NetEngine, HiSecEngine, OceanStor, OceanProtect, IdeaHub and eKit are trademarks of Huawei Technologies Co., Ltd.";
