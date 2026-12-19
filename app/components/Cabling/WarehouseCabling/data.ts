// Shared GS IT phone number; this file has its own local contactData section
import { contactData as siteContact, portfolioData } from "@/app/components/common/data";
import type { ComponentProps } from "react";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import type { ContactSectionData, WhyChooseSectionData } from "@/app/components/CablingServicePage/types";
import { testimonials } from "@/app/components/Cabling/CableRearrangement/data";
import type Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import type RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import type FaqSection from "@/app/components/common/Faq/FaqSection";

type PricingData = ComponentProps<typeof Pricing>["data"];
type RelatedServicesData = ComponentProps<typeof RelatedServices>["data"];
type FaqData = ComponentProps<typeof FaqSection>;
const assetRoot = "/assets/images/cabling/warehouse";

export const warehouseAssetPlaceholders = {
  heroDesktop: `${assetRoot}/warehouse-cabling-bnr.jpg`,
  heroMobile: `${assetRoot}/warehouse-caling-mobile-bnr.jpg`,
  overview: `${assetRoot}/warehouse-overview.jpg`,
  protection: `${assetRoot}/warehouse-protection.jpg`,
  survey: `${assetRoot}/warehouse-survey.jpg`,
};


const heroData: FeatureItem = {
  tag: "Warehouse cabling services · Dubai",
  heading: "Warehouse Cabling in Dubai",
  highlightLast: 3,
  subheading: "A network that reaches every aisle, dock door and yard.",
  description: "GS IT cables warehouses and distribution centers for Wi-Fi, scanners, dock readers, cameras and sensors. We plan around your racking and roof height, protect cabling from heat, dust and forklifts, and install around live operations.",
  backgroundImage: warehouseAssetPlaceholders.heroDesktop,
  backgroundImageAlt: "Warehouse aisle with pallet racking and staff picking orders",
  mobbanner: warehouseAssetPlaceholders.heroMobile,
  mobbannerAlt: "Warehouse aisle with pallet racking and staff picking orders",
  keypoints: ["New warehouses", "Expansions and new racking", "Wi-Fi and scanner upgrades", "Cold stores and 3PL sites"],
  buttons: [
    { text: "Request a site walk", icon: "/assets/images/icons/fullarrow.svg", bgButton: "bg-primary", dark: true, href: "#request" },
    { text: "See what we cable", icon: "/assets/images/icons/fullarrow.svg", bgButton: "bg-white", dark: false, href: "#what-we-provide" },
  ],
};

const overviewHeader: SectionHeaderData = {
  tag: "What we provide",
  heading: "What GS IT Cables\nin a Warehouse",
  highlightLast: 3,
  subhead: "Everything your operation connects to the network, from the office rack to the farthest dock door.",
};

const overviewServices = [
  { title: "Wi-Fi above the aisles", description: "Cat6A and PoE to every access point, placed with your racking layout." },
  { title: "Dock doors and scanners", description: "Network runs to dock readers, label printers and fixed scanners, in protected conduit." },
  { title: "Packing, dispatch and office", description: "Points for workstations, printers, scales and the warehouse office." },
  { title: "CCTV and access control", description: "Camera, door and gate runs for aisles, docks, perimeter and yard." },
  { title: "Cold rooms and sensors", description: "Network points for temperature loggers and gateways, with sealed entries." },
  { title: "Racks, zone cabinets and site links", description: "Main rack, fiber to zone cabinets, and outdoor links to the gatehouse or other buildings." },
];

const planningHeader: SectionHeaderData = {
  tag: "Planning",
  heading: "Planned Zone by Zone\nAcross the Whole Site",
  highlightLast: 4,
  subhead: "Warehouses are too big to cable from one rack. We divide the site into zones, so every device has a short, reliable link.",
};

const planningSteps = [
  { number: "01", title: "Main rack", location: "Warehouse office or comms room", description: "Core switch, operator line and the fiber backbone to every zone." },
  { number: "02", title: "Zone cabinets", location: "On a column, wall or mezzanine", description: "Placed so every device in the zone is within 90 m of cable." },
  { number: "03", title: "Aisles", location: "Roof steel above the racking", description: "Access points and cameras fed from the nearest zone cabinet." },
  { number: "04", title: "Docks", location: "Dock wall and canopy", description: "Readers, printers and cameras in conduit, away from truck traffic." },
  { number: "05", title: "Yard and gatehouse", location: "Outdoors, between buildings", description: "Fiber in underground duct, with outdoor-rated cabinets." },
];

const protectionHeader: SectionHeaderData = {
  tag: "Protection",
  heading: "Built for Heat, Dust,\nCold and Forklifts",
  highlightLast: 3,
};

const protectionItems = [
  { icon: "Wind", title: "Heat under the roof", description: "Summer roof spaces get very hot. We use temperature-rated cable, keep PoE bundles small and put switches in ventilated cabinets." },
  { icon: "Layers3", title: "Forklifts and racking", description: "Cable stays on the roof structure and walls, never on racking. Drops to devices run in steel conduit at a safe height." },
  { icon: "BriefcaseBusiness", title: "Dust at the docks", description: "Dock readers and outdoor points sit in sealed enclosures, with cable entries that keep dust and water out." },
  { icon: "ChartNoAxesColumnIncreasing", title: "Cold rooms and freezers", description: "Cable rated for low temperatures, installed before cooling where possible, through sealed penetrations." },
];

const deliveryHeader: SectionHeaderData = {
  tag: "How we deliver",
  heading: "Installed While\nthe Warehouse Keeps Moving",
  highlightLast: 4,
  subhead: "Whether the building is new or fully operating, we phase the work so stock and trucks keep moving.",
};

const deliverySteps = [
  { title: "Site walk", description: "We walk the site with your team: racking, roof height, docks, cold rooms and the yard." },
  { title: "Zone plan & quote", description: "Zone cabinets, routes and device positions, with an itemized quote and program." },
  { title: "Trays & backbone", description: "Trays at roof level and fiber to each zone cabinet, installed first." },
  { title: "Cable by zone", description: "Devices cabled, terminated and labeled one zone at a time, so the rest keeps working." },
  { title: "Test & hand over", description: "Every link tested and recorded, with drawings by zone, aisle and dock." },
];

const handoverHeader: SectionHeaderData = {
  tag: "Testing & handover",
  heading: "Mapped by Zone,\nAisle and Dock",
  highlightLast: 3,
  subhead: "When a scanner drops or a new dock opens, your team knows which cabinet and port to check without climbing to the roof to trace cable.",
};

const pricingData: PricingData = {
  header: {
    tag: "Pricing",
    heading: "What Affects the Price\nof Warehouse Cabling?",
    highlightLast: 3,
    subhead: "We price after a site walk. The quotation is itemized by zone, so you can approve and phase the work in stages.",
  },
  factors: [
    ["01", "Floor area and height", "Larger sites need more zone cabinets; higher roofs need more access equipment."],
    ["02", "Devices and zones", "The number of access points, docks, cameras and stations."],
    ["03", "Protection", "Steel conduit, sealed enclosures and cold-room entries."],
    ["04", "Site conditions", "Outdoor fiber to the yard, and night or weekend work in live sites."],
  ],
  button: { text: "Request a quote", href: "#request" },
};

const whyChooseData: WhyChooseSectionData = {
  header: {
    tag: "Why GS IT",
    heading: "Why Warehouses\nChoose GS IT",
    highlightLast: 3,
    subhead: "Businesses across Dubai use GS IT for cabling, networks and ongoing IT support.",
  },
  reasons: [
    { icon: "Network", title: "One team for cabling, Wi-Fi and CCTV", description: "The same company can cable, set up and support your network, Wi-Fi and cameras." },
    { icon: "Workflow", title: "Work planned around operations", description: "Phased by zone, with night and weekend work when you need it." },
    { icon: "FileText", title: "Itemized quotes by zone", description: "See the cost of each zone and approve the work in stages." },
    { icon: "Headphones", title: "Support after handover", description: "New racking, docks and devices added, with records kept up to date." },
  ],
  metrics: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
    { value: "98%", label: "Client Retention" },
    { value: "15-minute", label: "critical response under AMC" },
  ],
  testimonials,
};

const relatedServicesData: RelatedServicesData = {
  header: { tag: "Related services", heading: "More Services for\nYour Warehouse", highlightLast: 2 },
  intro: {
    beforeLink: "Warehouse cabling is part of our",
    linkText: "structured cabling services",
    linkHref: "/structured-cabling-company",
    afterLink: ". These services are often planned alongside it.",
  },
  services: [
    // [category, title, description, page link]
    ["Wireless", "Wi-Fi cabling", "Cabling and PoE for every access point.", "/wifi-cabling"],
    ["Security", "CCTV cabling", "Camera runs cabled to SIRA rules.", "/cctv-cabling"],
    ["Backbone", "Optic fiber splicing", "Fiber links between zones and buildings.", "/optic-fiber-splicing"],
    ["Warehouse office", "Office cabling", "Desks, meeting rooms and the comms room.", "/office-cabling"],
  ],
};

const faqData: FaqData = {
  faqHeaderData: { tag: "FAQs", heading: "Warehouse Cabling Questions", highlightLast: 2 },
  variant: "default",
  numberOfListLeft: 5,
  faqData: [
    { question: "What does warehouse cabling include?", answer: "GS IT cables the Wi-Fi access points above the aisles, dock door readers and scanners, packing and office stations, CCTV and access control, and network points for cold room sensors. We also install the main rack, zone cabinets linked by fiber, and outdoor links to the gatehouse or yard, then test and map everything by zone." },
    { question: "How far can a network cable run in a warehouse?", answer: "A copper Ethernet link is limited to 100 meters, including patch cords, so about 90 meters of fixed cable. Large warehouses therefore need zone cabinets on the floor or a mezzanine, linked back to the main rack by fiber, so every access point, reader and camera stays within reach." },
    { question: "Where should Wi-Fi access points go in a warehouse?", answer: "Access points are usually mounted near the roof and spread across the aisles, placed with the racking layout so stock does not block the signal. Very high roofs often need directional antennas. Positions come from a Wi-Fi survey, and we cable each one with Cat6A and PoE from the nearest zone cabinet." },
    { question: "Can network cables be fixed to pallet racking?", answer: "Not without the racking supplier's approval. Racking is a load-bearing structure, it moves when it is hit by forklifts, and it is often re-planned. We run cable trays on the roof structure or walls and drop to devices in protected conduit, so racking changes do not cut the network." },
    { question: "What cabling is used in cold rooms and freezers?", answer: "Standard cable jackets can crack if they are bent in very low temperatures, so we install before the room is cooled where possible, or use cable rated for cold installation. Penetrations into the cold room are sealed, and devices inside sit in enclosures suited to the temperature and condensation." },
    { question: "How do you protect warehouse cabling from Dubai heat?", answer: "Roof spaces in Dubai warehouses get very hot in summer. We use cable rated for the expected temperature, keep PoE cable bundles small so they do not build up extra heat, and place switches in ventilated or cooled cabinets away from the hottest areas under the roof." },
    { question: "Can you cable a warehouse while it is operating?", answer: "Yes. We plan the work aisle by aisle with your operations team, close only the area we are working in, and can work at night or at weekends. Work at height uses suitable access equipment, and we coordinate with your racking, MEP and fire contractors." },
    { question: "Do you cable dock doors, RFID readers and handheld scanners?", answer: "Yes. Dock readers, label printers and fixed scanners get an Ethernet or PoE run in protected conduit, with short antenna cables to the dock portal, because long antenna cable loses signal. Handheld scanners connect over Wi-Fi, so their coverage depends on the access point cabling above the aisles." },
    { question: "How long does warehouse cabling take?", answer: "It depends on the floor area, roof height, number of devices and whether the site is operating. Most projects are phased zone by zone, starting with the main rack and backbone. After the site walk we give you a program that fits your operations and any racking or fit-out dates." },
    { question: "How much does warehouse cabling cost in Dubai?", answer: "The main factors are the floor area and roof height, the number of devices and zone cabinets, the containment and protection needed, fiber links to other buildings or the yard, and any night or weekend work. We price after a site walk and send an itemized quotation." },
  ],
};

const contactData: ContactSectionData = {
  image: warehouseAssetPlaceholders.survey,
  imageAlt: "Warehouse cabling site survey",
  tag: "Request a site walk",
  heading: "Tell Us About Your Warehouse.\nWe Will Plan Every Zone.",
  description: "A floor plan or racking layout helps, but it is not required. A few details are enough to get started.",
  steps: [
    ["We review your requirement", "An engineer looks at your details and any plans you share."],
    ["Site walk", "We check racking, roof height, docks, cold rooms and the yard."],
    ["Itemized quotation", "You receive a quote by zone and a proposed program."],
  ],
  phone: siteContact.phone,
  phoneHref: siteContact.phoneHref,
  formTitle: "What do you need?",
  formSubtitle: "Let's discuss your IT support needs",
  messageLabel: "Tell us more",
  messagePlaceholder: "Timeline, fit-out stage, number of floors",
  uploadLabel: "Floor plan",
  submitText: "Send Inquiry",
  submitHref: "mailto:hello@gs-it.ae?subject=Warehouse%20cabling%20survey",
  formFields: [
    { label: "Name*", type: "text" },
    { label: "Company*", type: "text" },
    { label: "Phone*", type: "tel" },
    { label: "Email*", type: "email" },
  ],
  emptyFileText: "No file chosen",
  uploadButtonText: "Upload file",
};

export const warehouseCablingData = {
  hero: {
    bannerData: heroData,
    contentWidthLg: "57",
    contentWidth3xl: "57",
    descstyle: "",
    desktopOverlay: true,
    keypointsAfterButtons: true,
    keypointsStyle: "bullet" as const,
    keypointsColumns: 4 as const,
    keypointTextClassName: "!text-[18px] !leading-[1.3] !tracking-[-0.03em] font-medium",
  },
  overview: {
    header: overviewHeader,
    image: warehouseAssetPlaceholders.overview,
    imageAlt: "Ceiling-mounted Wi-Fi access point",
    services: overviewServices,
    outcomesLabel: "What this means for you",
    outcomes: [
      { title: "Scanners stay connected", description: "Every aisle and dock is in reach of a cabled access point." },
      { title: "Built for the building", description: "Cabling chosen and routed for heat, dust, cold rooms and forklifts." },
      { title: "Ready for the next phase", description: "Spare capacity in cabinets and trays for more racking, doors and devices." },
    ],
  },
  planning: {
    header: planningHeader,
    distance: "90 m",
    distanceDescription: "The distance that shapes every warehouse network. A copper network link stops at about 90 meters of fixed cable. Beyond that, we place a zone cabinet closer to the devices and link it back by fiber.",
    note: "We plan zones from your floor plan, racking layout and roof height, and leave space in each cabinet for more devices.",
    steps: planningSteps,
  },
  protection: {
    header: protectionHeader,
    description: "Warehouse cabling fails when it is installed like office cabling. We route and protect it for the conditions it will meet.",
    image: warehouseAssetPlaceholders.protection,
    imageAlt: "Cable trays with orange and gray cables running along the roof structure",
    caption: "Cable trays at roof level keep cabling clear of racking and forklifts.",
    items: protectionItems,
  },
  delivery: {
    header: deliveryHeader,
    steps: deliverySteps,
    workLabel: "In a working warehouse",
    liveRules: [
      "Only the aisle being worked on is closed",
      "Night and weekend shifts when needed",
      "Coordinated with your racking, MEP and fire contractors",
      "Fire-rated walls resealed after every penetration",
    ],
  },
  handover: {
    header: handoverHeader,
    checklist: [
      "A test result for every copper and fiber link",
      "Labels with zone, aisle or dock on every point",
      "Drawings of trays, zone cabinets and device positions",
      "Spare ports and tray space marked for expansion",
      "One schedule your IT team can use to find any device",
    ],
    schedule: {
      title: "Example · Cable schedule by zone",
      label: "Handover record",
      columns: ["Cable ID", "Location", "Cabinet port", "Type", "Test"],
      rows: [
        ["Z2-AP-12", "Aisle 12, roof", "ZC-2 / 12", "Cat6A", "Pass"],
        ["Z3-DK-04", "Dock 04 reader", "ZC-3 / 04", "Cat6A", "Pass"],
        ["Z3-CAM-07", "Dock 07 camera", "ZC-3 / 15", "Cat6A", "Pass"],
        ["BB-ZC2", "Main rack to zone 2", "FO-1 / 03", "Fiber", "Pass"],
      ],
      disclaimer: "*Illustrative format only, not a GS IT test report or a record of an installed warehouse.",
    },
  },
  pricing: pricingData,
  whyChoose: whyChooseData,
  relatedServices: relatedServicesData,
  faq: faqData,
  contact: contactData,
};
