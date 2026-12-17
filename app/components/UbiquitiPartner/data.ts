import { portfolioData } from "@/app/components/common/data";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { OptionCardsData } from "@/app/components/common/Sections/OptionCards";
import type { ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { RangeGroupsData } from "@/app/components/UbiquitiCategory/Sections/RangeGroups";
import { KINDS, partnerEnquiry } from "@/app/components/UbiquitiProduct/shared";

// Ubiquiti partner page (/ubiquiti-partner-dubai), from the Ubiquiti dev pack's "01 Partner Page".
// Images copied from public/assets/images/reference-images (hero and partner/) into /assets/images/ubiquiti.

const IMG = "/assets/images/ubiquiti";
export const PAGE_PATH = "/ubiquiti-partner-dubai";
export const HERO = `${IMG}/ubiquiti-partner-hero.webp`;

export const seo = {
  title: "Authorized Ubiquiti Partner in Dubai | GS IT",
  description:
    "GS IT is an Authorized Ubiquiti Partner in Dubai, supplying and installing UniFi Wi-Fi, switches, gateways, cameras, door access and VoIP across the UAE.",
  imageAlt: "Ubiquiti UniFi access point, switch, Cloud Gateway, cameras and door readers",
};

const clients = Number(portfolioData.clients).toLocaleString("en-US");

export const bannerData = { 
  badge: { label: "Authorized Partner", alt: "Authorized Ubiquiti Partner", mark: { text: "UBIQUITI", accent: "" } },
  tag: "Authorized Ubiquiti Partner",
  heading: "Ubiquiti UniFi, Planned\n & Installed Across the UAE",
  highlightLast: 4,
  description: "GS IT is an Authorized Ubiquiti Partner in Dubai, working with organisations across the UAE on networks of all sizes.",
  backgroundImage: `${IMG}/ubiquiti-partner-hero-wide-v2.webp`,
  mobbanner: `${IMG}/mob-ubiquiti-partner-hero.webp`,
  buttons: [
    { text: "Browse the range", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Book a consultation", icon: "", bgButton: "bg-white", dark: false, href: enq("expert", { src: "Hero: Book a consultation" }) },
  ],
  points: [
    { value: `${portfolioData.years}+`, desc: "years serving UAE clients" },
    { value: `${clients}+`, desc: "organisations served" },
    { value: `${portfolioData.employees}+`, desc: "specialists on our team" },
    { value: `${portfolioData.google_score}/5`, desc: "average Google rating" },
  ],
};

export const whyUnifiData: BentoData = {
  tag: "Why UniFi",
  heading: "One UniFi Platform\n for Your Entire Site",
  highlightLast: 4,
  subhead:
    "UniFi brings networking, video security, door access and phones into a single system that is managed through one set of applications.",
  data: [
    {
      variant: "dark",
      big: "5",
      title: "UniFi applications that can share one console",
      dim: "",
      text: [],
      note: "Network, Protect, Access, Talk and Connect can run on the same Cloud Gateway, depending on the model.",
    },
    {
      variant: "light",
      title: "Multi-Site Control",
      dim: "Handled in Site Manager",
      text: ["Admins can open any UniFi site they manage from one web portal or the UniFi mobile app."],
      chips: ["Linked sites", "Site templates", "Admin roles"],
      note: "Keep settings consistent across all your branches.",
    },
    {
      variant: "light",
      title: "Wi-Fi 7 Access Points",
      dim: "Ceiling, wall and outdoor",
      text: ["Current U7 and E7 models support Wi-Fi 7, with fast roaming between access points."],
    },
  ],
};

// Product families: Wi-Fi and switching link to their category pages; the rest open the quote form with the product area
const family = (
  name: string,
  type: string,
  text: string,
  caps: string[],
  image: string,
  alt: string,
  area: string,
  href?: string,
) => ({
  name,
  href,
  type,
  text,
  caps,
  image: `${IMG}/partner/${image}`,
  alt,
  enquireHref: enq("quote", { src: `Range: Ask about ${name}`, fields: { product_area: area } }),
});

export const rangeData: RangeGroupsData = {
  tag: "Product range",
  heading: "UniFi Product Families\n Available Through GS IT",
  highlightLast: 4,
  subhead: "Run each family on the same UniFi apps and add new devices as your space grows.",
  tabsLabel: "UniFi product families",
  families: [
    {
      id: "families",
      title: "",
      text: "",
      cols: 3,
      products: [
        family(
          "Wi-Fi & Access Points",
          "Ceiling, wall and outdoor models",
          "The lineup includes compact, long-range and high-capacity models, with Wi-Fi 7 on the newest generation.",
          ["Wi-Fi 7", "Mesh", "6 GHz on select models"],
          "ubiquiti-u7-pro-xgs-access-points-in-black-and-white.webp",
          "Ubiquiti U7 Pro XGS access points in black and white",
          "Wi-Fi & access points",
          KINDS.wifi.category,
        ),
        family(
          "Switching",
          "Managed PoE and aggregation switches",
          "Utility, Standard, Pro and Enterprise lines differ in ports, speeds and PoE budgets, with Layer 3 routing on Pro and Enterprise models.",
          ["PoE options", "Layer 3 on Pro lines", "Etherlighting™"],
          "ubiquiti-unifi-pro-max-24-poe-switch.webp",
          "Ubiquiti UniFi Pro Max 24 PoE switch",
          "Switching",
          KINDS.switch.category,
        ),
        family(
          "Cloud Gateways & CloudKeys",
          "Routing, security and app hosting",
          "Cloud Gateways handle routing, firewall rules and IDS/IPS, while CloudKeys run UniFi applications on sites that use a separate gateway.",
          ["IDS/IPS", "Multi-WAN", "Site-to-site VPN"],
          "ubiquiti-unifi-cloud-gateway-max.webp",
          "Ubiquiti UniFi Cloud Gateway Max",
          "Cloud Gateways & CloudKeys",
        ),
        family(
          "Camera Security",
          "UniFi Protect cameras and recorders",
          "Protect cameras record to a local console or NVR, and AI detection runs on your own network with no licence fees.",
          ["Local storage", "No licence fees", "ONVIF cameras"],
          "ubiquiti-unifi-protect-g6-turret-cameras.webp",
          "Ubiquiti UniFi Protect G6 Turret cameras",
          "Camera security (UniFi Protect)",
        ),
        family(
          "Door Access",
          "UniFi Access readers and hubs",
          "Staff open doors with an NFC card, a PIN, their phone or Apple and Google Wallet, depending on the reader.",
          ["NFC cards", "Mobile unlock", "Face unlock on select readers"],
          "ubiquiti-unifi-access-g3-reader-pro-in-black-and-white.webp",
          "Ubiquiti UniFi Access G3 Reader Pro in black and white",
          "Door access (UniFi Access)",
        ),
        family(
          "Managed VoIP",
          "UniFi Talk phones",
          "A UniFi console handles free internal calls between UniFi Talk phones, while external calls in the UAE go through a third-party SIP provider.",
          ["Free internal calls", "Third-party SIP"],
          "ubiquiti-unifi-talk-desk-phones.webp",
          "Ubiquiti UniFi Talk desk phones",
          "Managed VoIP (UniFi Talk)",
        ),
      ],
    },
  ],
};

export const managementData: ServicesDataType = {
  tag: "Management & security",
  heading: "Control & Visibility\n Across All Your Sites",
  highlightLast: 4,
  subhead:
    "Your IT staff can configure devices and keep track of network activity across every location using either a web browser or the mobile app.",
  data: [
    { icon: "Globe", title: "Site Manager", description: "Admins reach their UniFi sites through one remote portal." },
    { icon: "ShieldCheck", title: "Threat Protection", description: "Cloud Gateways include IDS/IPS and app-aware firewall rules." },
    { icon: "LockKeyhole", title: "VPN Access", description: "WireGuard, OpenVPN and IPsec are available by model." },
    { icon: "UserCog", title: "Admin Roles", description: "Permissions can be set per application and per site." },
  ],
};

export const deploymentData: OptionCardsData = {
  tag: "Deployment & fit",
  heading: "Customized to Your Property",
  highlightLast: 2,
  subhead: "Site layouts vary widely from offices to open yards; our hardware picks reflect what works best in each location.",
  columns: 4,
  data: [
    {
      kicker: "Ceilings",
      title: "Open Floors & Large Rooms",
      text: "Ceiling access points such as the U7 Pro suit large indoor spaces. A Pro Max PoE switch powers them and links them to the gateway.",
      fit: { label: "Suggested models", text: "U7 Pro and Pro Max 24 PoE" },
    },
    {
      kicker: "Walls",
      title: "Rooms Suited to Wall Mounting",
      text: "Wall models work well where ceiling mounting is impractical. The U7 In-Wall also has a built-in 2.5 GbE PoE switch for wired devices in the room.",
      fit: { label: "Suggested models", text: "U7 Pro Wall and U7 In-Wall" },
    },
    {
      kicker: "Outdoors",
      title: "Outdoor & Exposed Areas",
      text: "For exposed locations, the U7 Industrial offers IP67 protection. With its cable-gland door kit, the U7 Pro Outdoor also reaches IP67.",
      fit: { label: "Suggested models", text: "U7 Industrial and U7 Pro Outdoor" },
    },
    {
      kicker: "Between buildings",
      title: "Linking Separate Buildings",
      text: "Buildings up to 500 m apart can be linked by a Building-to-Building Bridge on 60 GHz. Backup comes from its 5 GHz radio.",
      fit: { label: "Suggested models", text: "UBB and UBB-XG" },
    },
  ],
};

export const servicesData: ServicesDataType = {
  tag: "Our services",
  heading: "What We Set Up for You",
  highlightLast: 2,
  subhead: "GS IT handles the technical setup across your wireless, security, and voice systems under one roof.",
  data: [
    { icon: "Wifi", title: "Wi-Fi Planning", description: "We place access points by room size, walls and user count." },
    { icon: "Network", title: "Network Setup", description: "Our IT engineers configure VLANs, firewall rules and VPNs." },
    { icon: "Cctv", title: "Cameras & Doors", description: "Security engineers install Protect cameras and Access readers." },
    { icon: "Phone", title: "Phones & SIP", description: "UniFi Talk phones are linked to the SIP provider you choose." },
  ],
};

export const procedureData: ProcedureDataType = {
  tag: "How a project runs",
  heading: "The Path\n to Handover",
  highlightLast: 2,
  subhead: "Hardware is supplied only after you approve a written proposal, and our engineers then carry the project through installation and testing.",
  data: [
    { title: "Requirements", text: "We list your users, devices, sites and current network setup." },
    { title: "Site Survey", text: "Engineers check cabling, rack space and mounting positions." },
    { title: "Design", text: "The team selects UniFi models and plans how they connect." },
    { title: "Proposal", text: "A written proposal lists the hardware and the work involved." },
    { title: "Supply & Setup", text: "Once you approve, we supply, install, configure and test." },
  ],
};

export const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "A Single Partner\n Before & After Go-Live",
  highlightLast: 4,
  subhead: `More than ${clients} organisations have worked with GS IT over ${portfolioData.years} years in the UAE.`,
  data: [
    { title: "Five Disciplines In-House", text: "IT, AV, ELV, cyber security and physical security engineers all work within GS IT." },
    { title: "UAE-Wide Site Coverage", text: "One partner across the Emirates means fewer handovers and consistent work at each of your sites." },
    { title: "Post-Installation Support", text: "We track licence and warranty dates, handle claims and offer maintenance contracts if needed." },
    { value: "98%", title: "client retention rate" },
    { value: "10 min", title: "remote critical response under an AMC" },
    { value: `${portfolioData.employees}+`, title: "specialists employed in-house" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Ubiquiti\n Questions",
  highlightLast: 1,
  faqData: [
    {
      question: "Is GS IT an Authorized Ubiquiti Partner?",
      answer: "Yes. GS IT is an Authorized Ubiquiti Partner in Dubai, supplying and setting up UniFi products for organisations across the UAE.",
    },
    {
      question: "Which UniFi console does our site need?",
      answer:
        "That depends on the applications you plan to use and the size of the site. Cloud Gateways combine routing with UniFi applications, while CloudKeys and NVRs host applications on a dedicated device. Our recommendation follows a review of your device and user numbers.",
    },
    {
      question: "Do UniFi cameras need a licence?",
      answer:
        "UniFi Protect has no licensing fees. Recordings stay on the local console or NVR, so the drives installed decide how much footage you can keep.",
    },
    {
      question: "Can UniFi Talk phones be used in the UAE?",
      answer:
        "They can, through a third-party SIP provider. Ubiquiti's own UniFi Talk calling service is only offered in the US, the UK and Canada, so UAE sites use unlocked UniFi Talk phones registered with a SIP provider for external calls. Calls between phones on the same UniFi console are free.",
    },
    {
      question: "Will our existing access cards work?",
      answer:
        "Cards and fobs that use 13.56 MHz NFC, including the ISO 14443A, ISO 14443B and ISO 15693 standards, are supported by UniFi Access readers. If your current cards use one of these, they can usually be registered in the new system.",
    },
    {
      question: "Can we manage several branches together?",
      answer:
        "You can. Site Manager gives admins access to all their UniFi sites from one portal, and Blueprints can apply the same Wi-Fi, VLAN and firewall settings to several sites in a Fabric.",
    },
    {
      question: "Who handles a faulty unit under warranty?",
      answer:
        "Contact our support team with the details of the fault. While the unit is under Ubiquiti's warranty, we handle the claim with the manufacturer and arrange the replacement for you.",
    },
    {
      question: "Can GS IT maintain our wider network after go-live?",
      answer:
        "Annual maintenance contracts from GS IT are optional and can cover your wider IT, cyber security, AV and ELV systems, including your Ubiquiti equipment. Each contract includes SLA-backed response times, remote and onsite support, firmware updates and fixed monthly pricing.",
    },
  ],
};

export const enquiryData = partnerEnquiry({
  page: "ubiquiti-partner-dubai",
  heading: "Plan your UniFi project\n with a GS IT engineer",
  highlightLast: 4,
  note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
});
