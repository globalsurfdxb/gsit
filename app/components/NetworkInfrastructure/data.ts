import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { RoomSystemsData } from "@/app/components/common/AvSections/RoomSystems";
import type { Choice, Head, PartnerTile } from "@/app/components/common/Sections/Solution/types";
import type { CtaBandData } from "@/app/components/common/Sections/CtaBand";
import type { CompareGridProps } from "@/app/components/common/Sections/Solution/HighlightCompare";
import type { ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { ServiceMatchData } from "./Sections/ServiceMatch";

// Visible content of /network-solutions, from the approved page design (network-solutions.html).
// Head tags and JSON-LD are in ./seo.ts. {years}, {clients_formatted} and the other tokens are filled by fillPortfolio.
// The site's shared Trusted By and client reviews stand in for the design's own versions of them.

const IMG = "/assets/images/network-solutions";

// Every "#enquiry" button opens the enquiry form at the end of the page (no address shows on hover)
const FORM = enquiryHref("consultation");

const bannerData: BannerData = {
  tag: "Network solutions · Dubai & UAE · Since 2013",
  heading: "Business & Enterprise \n Network Solutions in Dubai",
  highlightLast: 4,
  description:
    "GS IT is a network solutions provider in Dubai. We design, install and support business and enterprise networks across the UAE. Switching, routing, Wi-Fi, SD-WAN and VPN are planned together, so your offices, branches and remote staff stay connected.",
  backgroundImage: `${IMG}/network-solutions-dubai-hero.jpeg`,
  // One alt for every screen size (the mobile banner is a crop of the same photo); also the share image alt
  backgroundImageAlt: "Engineer in a hard hat checking an equipment cabinet",
  mobbanner: `${IMG}/network-solutions-dubai-hero-mobile.jpeg`,
  buttons: [
    {
      text: "See our network solutions",
      icon: "ArrowRight",
      hoverScroll: true,
      bgButton: "bg-primary",
      dark: true,
      href: "#solutions",
      hideUrl: true,
    },
    {
      text: "Book a network assessment",
      icon: "ArrowRight",
      bgButton: "bg-white",
      dark: false,
      href: FORM,
      hideUrl: true,
    },
  ],
  points: [
    { value: "{years}+", desc: "Years in the UAE" },
    { value: "{clients_formatted}+", desc: "UAE businesses served" },
    { value: "Multi-vendor", desc: "Platform chosen by fit" },
    { value: "End-to-end", desc: "Design to support" },
  ],
};

const issuesData = {
  title: "Does Your Network \n Do This?",
  highlightLast: 2,
  cta: "Let's fix your network",
  href: FORM,
  hideUrl: true,
  items: [
    { id: "video-calls", text: "Video calls freeze when the office gets busy" },
    { id: "wifi-drops", text: "Wi-Fi drops as people move between rooms and floors" },
    { id: "single-line", text: "One failed internet line takes a whole branch offline" },
    { id: "shared-network", text: "Guests, staff and cameras share the same network" },
    { id: "slow-vpn", text: "Remote staff wait on a slow or unreliable VPN" },
    { id: "no-diagram", text: "Nobody has an up-to-date diagram of the network" },
  ],
};

// "What we do": photo beside one panel, the same pattern as Room Systems on /crisis-room-av-solutions (one room, no tabs).
// The panel's four cells use the room spec keys: wall = Core, vc = Wireless, ctl = Site links, int = Monitoring.
const overviewData: RoomSystemsData = {
  tag: "What we do",
  heading: "We Turn Patchwork \n Into a Planned Network",
  highlightLast: 4,
  subhead:
    "A switch is added for a new team. An access point goes up after a complaint. A branch opens on whatever line is available. Each fix works on its own, but together they leave you with a network that is slow and hard to secure.",
  specLabels: { wall: "Core", vc: "Wireless", ctl: "Site links", int: "Monitoring" },
  button: { text: "Discuss your network", href: FORM, enquiry: "consultation" },
  rooms: [
    {
      tab: "One network design",
      image: `${IMG}/network-switch-cabling.jpeg`,
      alt: "Engineer connecting a blue network cable to a switch port in a rack",
      who: "One network design",
      title: "Every Part Working Together",
      lead: "GS IT assesses what you have, keeps what still does its job and replaces what does not.",
      wall: "Switches and routers that move traffic",
      vc: "Wi-Fi your people and guests connect to",
      ctl: "Connections between offices, branches and remote staff",
      int: "Alerts that show when something is wrong",
    },
  ],
  note: {
    text: "Planning servers, storage or telephony as well? See our",
    link: { text: "IT infrastructure services", href: "/it-infrastructure" },
  },
};

const solutionsHead: Head = {
  tag: "Our network solutions",
  heading: "Designed Together. \n One Connected Network.",
  highlightLast: 3,
  subhead:
    "Our networking services suit one office or many sites. Take the full design or only the part you need. Either way, we check how it affects the rest of your network before anything changes.",
};

const solutions: Choice[] = [
  {
    image: { src: `${IMG}/switching-and-routing.jpeg`, alt: "Network engineer working on a switch rack with patch cables", width: 426, height: 284 },
    title: "Switching & Routing",
    text: {
      text: "Managed switches and routers sized for your users, devices and floors, with separate VLANs for departments, guests and connected equipment.",
    },
    link: { text: "Switching and routing solutions", href: "/switching-and-routing-solutions" },
  },
  {
    image: { src: `${IMG}/business-wifi.jpeg`, alt: "Man using a phone and laptop on office Wi-Fi", width: 426, height: 284 },
    title: "Business Wi-Fi",
    text: {
      text: "Access points placed from a site survey and managed from one dashboard, so coverage holds across rooms, floors and outdoor areas.",
    },
    link: { text: "Wi-Fi solutions", href: "/wifi-solutions" },
    chips: [
      { text: "Managed Wi-Fi", href: "/managed-wifi-solutions-dubai" },
      { text: "Enterprise & campus", href: "/enterprise-wifi-solutions" },
      { text: "Hospitality", href: "/hospitality-wifi-solutions" },
    ],
  },
  {
    image: {
      src: `${IMG}/sd-wan-branch-connectivity.jpeg`,
      alt: "Network engineer monitoring UAE branch sites on an SD-WAN console",
      width: 951,
      height: 489,
    },
    title: "SD-WAN & Branch Connectivity",
    text: {
      text: "Two or more links per site, managed as one. Critical applications take the best path, and traffic moves to a second link when one fails.",
    },
    link: { text: "SD-WAN and branch connectivity", href: "/sd-wan-branch-connectivity-dubai" },
  },
  {
    image: { src: `${IMG}/vpn-remote-access.jpeg`, alt: "Employee working remotely on a laptop", width: 810, height: 553 },
    title: "VPN & Remote Access",
    text: {
      text: "Encrypted access for remote staff and site-to-site links between offices, with permissions set by user, device and application.",
    },
    link: { text: "Secure remote access", href: "/secure-remote-access-dubai" },
  },
  {
    image: {
      src: `${IMG}/network-security-firewalls.jpeg`,
      alt: "Stack of Fortinet, Palo Alto Networks, Sophos and Cisco firewall appliances",
      width: 653,
      height: 435,
    },
    title: "Network Security",
    text: {
      text: "Firewalls at the edge and segmentation inside, so a problem on one device or guest connection has less room to spread.",
    },
    link: { text: "Next-generation firewalls", href: "/next-generation-firewall" },
  },
  {
    image: { src: `${IMG}/network-monitoring.jpeg`, alt: "Engineer checking network equipment with a laptop", width: 426, height: 284 },
    title: "Monitoring & Optimization",
    text: {
      text: "Alerts on links, switches and access points, with traffic priorities tuned so voice, video and business applications come first.",
    },
    link: { text: "24/7 IT monitoring and NOC", href: "/24-7-it-monitoring-noc-dubai" },
  },
];

// Band under the solution cards
const cablingBand: CtaBandData = {
  title: "Is the cabling part of the problem?",
  text: "Old or untested cabling limits even new switches and access points. We check it during the assessment and can handle it as its own scope.",
  buttons: [{ text: "Structured cabling", href: "/structured-cabling-company", outline: true }],
};

const matchData: ServiceMatchData = {
  tag: "Where to start",
  heading: "Match the Problem \n to the Right Service",
  highlightLast: 4,
  rows: [
    {
      problem: "The office is slow, but the internet line tests fine",
      link: { text: "Switching and routing", href: "/switching-and-routing-solutions" },
      note: "The bottleneck is often an overloaded switch, uplink or flat network.",
    },
    {
      problem: "Coverage is patchy in meeting rooms, corners or outdoor areas",
      link: { text: "Wi-Fi solutions", href: "/wifi-solutions" },
      note: "Start with a survey. Adding access points without one can increase interference.",
    },
    {
      problem: "You run several branches, stores or warehouses",
      link: { text: "SD-WAN and branch connectivity", href: "/sd-wan-branch-connectivity-dubai" },
      note: "One policy for every site, with a second link ready when the first fails.",
    },
    {
      problem: "You have one office and a growing remote team",
      link: { text: "VPN and remote access", href: "/secure-remote-access-dubai" },
      note: "A well-configured VPN is often enough. SD-WAN may be more than you need.",
    },
    {
      problem: "Your servers, storage or phone system need work too",
      link: { text: "IT infrastructure services", href: "/it-infrastructure" },
      note: "Plan them with the network, so everything is sized for the same users and sites.",
    },
  ],
};

// Gaps table: the "How GS IT fixes it" column sits on the raised navy panel (highlight: 1)
const gapsData: Omit<CompareGridProps, "className"> & { head: Head } = {
  head: {
    tag: "What your network needs",
    heading: "Common Network Gaps \n and How We Close Them",
    highlightLast: 5,
    subhead: "",
  },
  caption: "Area",
  label: "Common network gaps and how we close them",
  columns: [{ label: "What we often find" }, { label: "How GS IT fixes it" }],
  highlight: 1,
  rows: [
    {
      label: "Visibility",
      values: [{ text: "IT learns about a fault when users call" }, { text: "One dashboard with alerts for links, switches and access points" }],
    },
    {
      label: "Segmentation",
      values: [{ text: "Guests, staff and cameras on one flat network" }, { text: "Separate VLANs, with access rules between them" }],
    },
    {
      label: "Resilience",
      values: [{ text: "One internet line and one core switch" }, { text: "A second path where downtime costs the most, tested before handover" }],
    },
    {
      label: "Wi-Fi coverage",
      values: [{ text: "Access points added after complaints" }, { text: "Placement planned from a survey and coverage heatmap" }],
    },
    {
      label: "Traffic priority",
      values: [
        { text: "Calls compete with downloads and backups" },
        { text: "Quality of service rules that put voice, video and key applications first" },
      ],
    },
    {
      label: "Capacity",
      values: [{ text: "Ports and PoE power already used up" }, { text: "Switches sized for today's devices, with room for planned growth" }],
    },
    {
      label: "Documentation",
      values: [{ text: "Settings known only to a former supplier" }, { text: "Network diagram, IP plan and configuration backups handed to you" }],
    },
  ],
};

const processData: ProcedureDataType = {
  tag: "How we work",
  heading: "From First Survey \n to Daily Support",
  highlightLast: 3,
  subhead: "",
  data: [
    { title: "Assess", text: "We map your sites, equipment, links and problem areas, and list what can stay." },
    { title: "Design", text: "You get a topology, equipment list and written scope to approve." },
    { title: "Prepare", text: "We supply the hardware, then configure and test it before it reaches your live network." },
    { title: "Switch over", text: "Critical changes happen in agreed maintenance windows, with a rollback plan." },
    { title: "Support", text: "We hand over the documents and stay on under an AMC or managed service, if you want one." },
  ],
};

const brandsHead: Head = {
  tag: "Technology partners",
  heading: "Network Brands \n We Work With",
  highlightLast: 3,
  subhead: "We recommend a platform after the assessment, based on your sites, your existing equipment and who will manage it.",
};

// Logo files from the design; Cisco and Fortinet are trimmed to their drawing. displayWidth gives each logo the
// width it has in the design (the drawing only), so the eight read at a similar weight.
const brands: PartnerTile[] = [
  { src: `${IMG}/brands/logo-cisco.jpeg`, alt: "Cisco", width: 246, height: 128, displayWidth: 72, href: "/cisco-partner-dubai" },
  { src: `${IMG}/brands/logo-fortinet.jpeg`, alt: "Fortinet", width: 656, height: 76, displayWidth: 111, href: "/fortinet-partner-in-dubai" },
  { src: `${IMG}/brands/logo-hpe-aruba-networking.jpeg`, alt: "HPE Aruba Networking", width: 290, height: 83, displayWidth: 81 },
  { src: `${IMG}/brands/logo-huawei.jpeg`, alt: "Huawei", width: 290, height: 65, displayWidth: 102, href: "/huawei-partner-dubai" },
  { src: `${IMG}/brands/logo-omada-tp-link.jpeg`, alt: "Omada by TP-Link", width: 284, height: 110, displayWidth: 80 },
  {
    src: `${IMG}/brands/logo-palo-alto-networks.jpeg`,
    alt: "Palo Alto Networks",
    width: 464,
    height: 92,
    displayWidth: 114,
    href: "/palo-alto-networks-partner-dubai",
  },
  { src: `${IMG}/brands/logo-sophos.jpeg`, alt: "Sophos", width: 740, height: 80, displayWidth: 114, href: "/sophos-partner-dubai" },
  { src: `${IMG}/brands/logo-ubiquiti-unifi.jpeg`, alt: "Ubiquiti UniFi", width: 290, height: 103, displayWidth: 87, href: "/ubiquiti-partner-dubai" },
];

const whyData: ServicesDataType = {
  tag: "Why GS IT",
  heading: "A Network Solutions Provider, \n Accountable Throughout",
  highlightLast: 2,
  subhead: "",
  data: [
    {
      title: "One team for every network layer",
      description: "Switching, Wi-Fi, WAN and firewall are planned together, so faults are not passed between suppliers.",
    },
    {
      title: "The right platform for the job",
      description: "We work across several vendors and explain the trade-offs. You decide with the facts in front of you.",
    },
    {
      title: "A network you can take over",
      description: "Diagrams, configurations and test results are yours at handover, whoever supports the network next.",
    },
    {
      title: "Fast help after go-live",
      description: "On an IT AMC, remote support responds within 10 minutes under a written SLA.",
      links: [{ text: "IT AMC", href: "/it-amc-dubai" }],
    },
  ],
};

const reviewsHeader = {
  tag: "Client reviews",
  heading: "Trusted by \n {clients_formatted}+ UAE Businesses",
  highlightLast: 3,
};

const faqHeader = {
  tag: "Questions we get asked",
  heading: "Network Solutions \n Questions",
  highlightLast: 1,
};

// Also the FAQPage schema (seo.ts builds it from this list)
const faqData = [
  {
    question: "What do network solutions include?",
    answer:
      "Network solutions cover the equipment and services that connect your people, devices and sites: switching, routing, Wi-Fi, SD-WAN, VPN, network security and monitoring. GS IT can deliver all of them or only the part you need.",
  },
  {
    question: "Do you handle enterprise networking?",
    answer:
      "Yes. For larger organizations, enterprise networking covers several floors, campuses or branches, with core and access switching, segmentation, backup links and central management. We assess first, then design, as we do for a single office.",
  },
  {
    question: "How is this different from IT infrastructure services?",
    answer:
      "Network solutions deal with connectivity. IT infrastructure is wider and also includes cabling, servers, storage and business telephony. If you are also replacing servers, storage or phones, start with our IT infrastructure services.",
    links: [{ text: "IT infrastructure services", href: "/it-infrastructure" }],
  },
  {
    question: "Can you upgrade our network without taking us offline?",
    answer:
      "In most cases, disruption can be kept to agreed maintenance windows. We configure and test new equipment first, then switch over outside your busy hours. If a short outage is unavoidable, you will know when and for how long before we start.",
  },
  {
    question: "How long does a network project take?",
    answer:
      "It depends on the number of sites, the equipment lead time and whether cabling is needed. You receive a schedule with milestones and testing dates before work begins.",
  },
  {
    question: "What affects the cost of a business network?",
    answer:
      "The main factors are the number of users, floors and sites, the level of backup you need, the platform and its licenses, and how much existing equipment can stay. We quote against a written scope after the assessment.",
  },
  {
    question: "Does a single Dubai office need SD-WAN?",
    answer:
      "Often not. SD-WAN earns its cost when you have several sites or depend heavily on cloud applications over more than one link. For a single office with remote staff, a good firewall and VPN may be enough, and we will tell you so.",
  },
  {
    question: "How do you size switches for a growing team?",
    answer:
      "We count current devices, then plan for the growth you expect. Port numbers are only part of it. Uplink speed and PoE power for phones, cameras and access points usually run out first.",
  },
  {
    question: "Can you work with our existing network equipment?",
    answer:
      "Yes, where it is still supported by the manufacturer and suits the new design. The assessment shows what can stay, what needs reconfiguring and what should be replaced.",
  },
  {
    question: "Do you support the network after installation?",
    answer:
      "Yes. You can add an IT AMC for scheduled checks and fault response, or a managed service if you want GS IT to run the network day to day. Response times are set out in the SLA.",
  },
  {
    question: "How do I choose a network solution provider in Dubai?",
    answer:
      "Ask who will do the work, which vendors they support, what response times the SLA sets and which documents you keep at handover. A good provider assesses your current network before quoting for new hardware.",
  },
];

// Closing enquiry: same layout, fields and handler as the form on /switching-and-routing-solutions (photo layout,
// one form type). Without contact buttons the shared "Prefer to talk first? Call … or email …" line shows, as in the design.
const ctaData: EnquiryTabsData = {
  tag: "Get started",
  heading: "Find Out What \n Your Network Needs",
  highlightLast: 3,
  intro:
    "Tell us about your sites and what is slowing you down. We will assess the network and recommend what to keep, fix or replace.",
  steps: [
    { title: "We Review Your Network", text: "An engineer looks at your sites, equipment and links." },
    { title: "We Set the Priorities", text: "You see what can stay, what to fix first and what to replace." },
    { title: "You Get a Written Scope", text: "The work and the quote are clear before anything starts." },
  ],
  note: "",
  image: `${IMG}/network-assessment-background.jpeg`,
  legend: "",
  tabs: [
    {
      value: "consultation",
      label: "Request a Network Assessment",
      title: "Request a Network Assessment",
      pickName: "Request a Network Assessment",
      doneName: "consultation",
    },
  ],
  fields: [
    {
      name: "service",
      label: "What do you need?",
      type: "select",
      show: ["consultation"],
      full: true,
      empty: "Select an option",
      options: [
        "Full network design",
        "Switching or routing",
        "Business Wi-Fi",
        "SD-WAN or branch links",
        "VPN or remote access",
        "Network security",
        "Monitoring or support",
        "Not sure yet",
      ],
    },
  ],
  formSub: "Fields marked * are required.",
  detailsTitle: "Your details",
  messageLabel: "Tell us about your network",
  messagePlaceholder: "One office and two warehouses, about 80 users. Wi-Fi drops in the warehouses.",
  page: "network-solutions",
  formKey: "cyber_service_enquiry",
  hidden: { product_page: "Network Solutions" },
  endpoint: "/api/lets-talk",
  submitText: "Request an assessment",
  sendingText: "Sending…",
  smallText: "A GS IT network engineer will review your request and reply with next steps.",
  errorText: "Sorry, your request did not send. Please try again, or call us.",
  doneTitle: "Thanks for your request.",
  engineer: "network engineer",
  againText: "Send another request",
};

export const data = fillPortfolio({
  bannerData,
  issuesData,
  overviewData,
  solutionsHead,
  solutions,
  cablingBand,
  matchData,
  gapsData,
  processData,
  brandsHead,
  brands,
  whyData,
  reviewsHeader,
  faqHeader,
  faqData,
  ctaData,
});
