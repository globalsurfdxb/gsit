import { portfolioData, contactData } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import type { TextWithLinks } from "@/app/components/common/TextLinks";
import type { RelatedCardsData } from "@/app/components/common/Sections/RelatedCards";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { ContrastTableData } from "@/app/components/common/Sections/ContrastTable";
import type { ListCardItem } from "@/app/components/common/Sections/ListCards";
import type { WaysDataType } from "@/app/components/common/Sections/WaysCards";
import type { ChecklistColumnsData } from "@/app/components/common/Sections/ChecklistColumns";
import type { CtaBandData } from "@/app/components/common/Sections/CtaBand";
import type { OverviewData, ProcessData } from "./Sections/SiraSections";

// SIRA-approved CCTV page (/sira-approved-cctv-company-dubai), from the handoff "SIRA-Approved CCTV GS IT files/index.html"
const IMG = "/assets/images/sira-cctv";
// Every CTA opens the one-tab form; the existing-system and audit buttons also pick the matching service
const SVC_EXISTING = "Upgrade existing CCTV to SIRA requirements";
const SVC_AUDIT = "SIRA audit corrections & re-audit";
const ENQ = enquiryHref("sira");
const ENQ_EXISTING = enquiryHref("sira", { fields: { service: SVC_EXISTING } });
const ENQ_AUDIT = enquiryHref("sira", { fields: { service: SVC_AUDIT } });
const AMC = "/cctv-amc-services-dubai";
const SIRA_LIST = "https://www.sira.gov.ae/en/information-center/certified-devices-and-equipment";
const MANUAL =
  "https://dlp.dubai.gov.ae/Legislation%20Reference/2025/Administrative%20Resolution%20No.%20(13)%20of%202025%20the%20Preventive%20System%20Manual.html";

const DOC_TICK_ICON = '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13l2 2 4-4"/>';

export const seo = {
  url: "/sira-approved-cctv-company-dubai",
  title: "SIRA-Approved CCTV in Dubai: Plan to Certification | GS IT",
  // og:title and twitter:title (handoff)
  shareTitle: "SIRA CCTV Approval in Dubai: SPC Drawings to Certificate | GS IT",
  description:
    "SIRA-approved CCTV in Dubai: camera layouts and SPC drawings, installation to the certified plan, inspection preparation and report corrections.",
  shareDescription:
    "Plan, install or upgrade CCTV to meet SIRA requirements in Dubai, with SPC drawings, inspection preparation and support with corrections after an inspection.",
  // Share image: follows the banner by itself (bannerShareImage in page.tsx)
};

export const bannerData: FeatureItem = {
  crumbs: [
    { label: "Home", href: "/" },
    { label: "CCTV Solutions", href: "/cctv-solutions" },
    { label: "SIRA-Approved CCTV" },
  ],
  tag: "SIRA CCTV services · Dubai, UAE",
  heading: "SIRA-Approved CCTV\n Installation in Dubai",
  highlightLast: 3,
  description:
    "GS IT, a Dubai CCTV company, takes businesses through SIRA CCTV approval, from site survey and SPC drawings to installation, VideoGuard setup, the SIRA audit and certification. Already inspected? We review the report and fix what SIRA flagged.",
  backgroundImage: `${IMG}/sira-approved-cctv-dubai-hero.webp`,
  backgroundImageAlt: "Dubai skyline with the SIRA logo",
  mobbanner: `${IMG}/sira-approved-cctv-dubai-hero-mobile.webp`, // right side of the banner, without the white fade
  mobbannerAlt: "Dubai skyline with the SIRA logo",
  buttons: [
    { text: "Check My SIRA Requirements", shortText: "Check Requirements", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: ENQ, hideUrl: true },
    { text: "Review My Audit Report", shortText: "Review Audit Report", icon: "ArrowRight", bgButton: "bg-white", dark: false, href: "#existing", hideUrl: true },
  ],
  points: [
    { value: `${portfolioData.years}+ Years`, desc: "Security & IT projects in Dubai" },
    { value: "2025 Manual", desc: "Designs built to the current rules" },
    { value: "Plan to NOC", desc: "One team, drawings to certificate" },
    { value: "SIRA AMC", desc: "Required maintenance from handover" },
  ],
};

// Same client logos as the CCTV AMC page
export const clientLogos = [
  { src: "/assets/images/cctv-amc/client-united-foods.png", alt: "United Foods" },
  { src: "/assets/images/cctv-amc/client-tiger-group.png", alt: "Tiger Group" },
  { src: "/assets/images/cctv-amc/client-tasleeh-facilities-management.png", alt: "Tasleeh Facilities Management" },
  { src: "/assets/images/cctv-amc/client-mirfa.png", alt: "Mirfa" },
  { src: "/assets/images/cctv-amc/client-seara.png", alt: "Seara" },
  { src: "/assets/images/cctv-amc/client-bayara.png", alt: "Bayara" },
  { src: "/assets/images/cctv-amc/client-odoo.png", alt: "Odoo" },
];

export const overviewData: OverviewData = {
  tag: "Overview",
  heading: "What SIRA Approval\n Means for Your CCTV",
  highlightLast: 4,
  image: `${IMG}/sira-cctv-floor-plan-feeds.webp`,
  alt: "Live CCTV feeds on a tablet laid over a site floor plan",
  paragraphs: [
    { text: "For facilities SIRA regulates, CCTV is a licensing requirement, not only a security choice." },
    {
      text: "SIRA, the Security Industry Regulatory Agency, sets the CCTV rules in its Preventive Systems Manual (Administrative Resolution No. 13 of 2025). The approval is issued to the facility, and landlords, free zones and licensing bodies may ask to see it.",
    },
    {
      text: "Most audit failures happen when the drawings don’t match the installation. GS IT prepares the drawings and installs the system, so the two match. If your CCTV doesn’t need SIRA approval, see our CCTV solutions & installation services.",
      links: [{ text: "CCTV solutions & installation services", href: "/cctv-solutions" }],
    },
  ],
  listTitle: "What SIRA asks of a regulated facility",
  items: [
    { title: "A certified security plan", text: "The Security Plan Certification (SPC), approved before installation starts." },
    { title: "A system that passes the audit", text: "Installed to the certified plan & connected to SIRA’s integrity monitoring." },
    { title: "Ongoing maintenance", text: "An annual contract with a SIRA-registered company, with four or more preventive visits a year." },
  ],
};

// "Who needs it": facility photo cards, then a note and a call-to-action band
export const whoData: RelatedCardsData = {
  tag: "Who needs it",
  heading: "Does Your Business Need\n SIRA-Approved CCTV?",
  highlightLast: 2,
  subhead: "It depends on your licensed activity, not only the building. These are the facility types we check most often.",
  linkLabel: "Learn more",
  items: [
    { image: `${IMG}/sira-warehouses.webp`, alt: "Dome CCTV camera above warehouse racks with staff packing boxes", title: "Warehouses & Compounds", text: "Entrances, loading bays and yards, with ANPR at vehicle gates.", href: "/warehouse-cctv-surveillance-system" },
    { image: `${IMG}/sira-retail-stores.webp`, alt: "Supermarket aisle with stocked shelves and a shopping cart", title: "Large & Department Stores", text: "Entrances and cashiers; gold, jewelry and tobacco shops have stricter rules.", href: "/retail-store-cctv-solutions-dubai" },
    { image: `${IMG}/sira-commercial-buildings.webp`, alt: "Glass office towers against a blue sky", title: "Commercial Buildings", text: "Entrances, lobbies, lifts and corridors, with ANPR where visitors park.", href: "/commercial-building-cctv-surveillance-system" },
    { image: `${IMG}/sira-hotels.webp`, alt: "Guests checking in at a hotel reception desk in a bright lobby", title: "Hotels, Leisure & Sports", text: "Entrances, reception, lifts and car parks, with ANPR at hotels.", href: "/hotel-cctv-system-for-hospitality" },
    { image: `${IMG}/sira-hospitals.webp`, alt: "Doctors and nurses in a hospital corridor beside a reception desk", title: "Hospitals & Clinics", text: "Entrances, pharmacy counters, ICU and theater entrances.", href: "/hospital-cctv-camera-system" },
    { image: `${IMG}/sira-schools.webp`, alt: "Students with backpacks walking across a lawn toward a large building", title: "Schools", text: "Entrances, corridors, classrooms and play areas; washrooms at the door only.", href: "/cctv-for-schools-and-educational-institutions" },
    { image: `${IMG}/sira-residential.webp`, alt: "Row of two-story houses along a residential street", title: "Residential Buildings", text: "Entrances, lifts, corridors, pools and the perimeter.", href: "/residential-building-cctv-system" },
    { image: `${IMG}/sira-temporary-sites.webp`, alt: "Bullet CCTV camera on a pole in front of a concrete wall", title: "Exhibitions & Temporary Sites", text: "Entrances, the safe and display tables during the event.", href: "/temporary-site-surveillance-cctv" },
  ],
};

export const whoNote: TextWithLinks = {
  text: "The Manual has 43 facility chapters, including fuel stations, banks, exchange houses, pharmacies, factories & data centers. Running a warehouse compound? Read about SIRA requirements for warehouse compounds.",
  links: [{ text: "SIRA requirements for warehouse compounds", href: "/blogs/sira-security-requirements-warehouse-compounds-dubai" }],
};

export const whoBand: CtaBandData = {
  title: "Not Sure if SIRA Applies to You?",
  text: "Send us your trade license. We check your activity against the current rules before you spend anything on equipment.",
  buttons: [{ text: "Check Applicability", href: ENQ, hideUrl: true }],
};

export const requirementsData: ServicesDataType = {
  tag: "SIRA CCTV requirements",
  heading: "SIRA CCTV Requirements\n in Dubai",
  highlightLast: 2,
  subhead: "What SIRA checks in a regulated facility’s CCTV. Exact figures depend on your facility type, and we confirm them in the assessment.",
  data: [
    {
      icon: '<path d="M3 7h12l3 3v4l-3 3H3z"/><path d="M18 10l3-2v8l-3-2"/>',
      title: "SIRA-Approved Equipment",
      description: "Cameras and recorders must be on SIRA’s certified devices list. We check every model before ordering.",
      links: [{ text: "certified devices list", href: SIRA_LIST }],
      highlight: true,
    },
    { icon: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', title: "Coverage of Key Areas", description: "Entrances, exits, cash points and any other areas required for your facility type." },
    { icon: '<rect x="3" y="5" width="18" height="12" rx="2"/><circle cx="12" cy="11" r="3"/><path d="M8 21h8"/>', title: "Clear, Reliable Recording", description: "High-definition color recording, kept securely for the period SIRA sets." },
    { icon: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', title: "Backup Power", description: "Recorders run on UPS, so recording continues through a power cut." },
    { icon: '<path d="M3 12h4l3-7 4 14 3-7h4"/>', title: "SIRA Integrity Monitoring", description: "Connected to SIRA’s monitoring, which flags cameras or recorders that go offline." },
    {
      icon: '<path d="M14 6a4 4 0 0 0 5 5l-9 9-3-3 9-9a4 4 0 0 1-2-2z"/>',
      title: "Maintenance After Approval",
      description: "An annual contract with a SIRA-registered company. Our CCTV AMC covers this.",
      links: [{ text: "CCTV AMC", href: AMC }],
    },
  ],
  related: {
    text: "Checked against the Manual in October 2026. Source: Administrative Resolution No. (13) of 2025, Dubai Legislation Portal. SIRA’s instructions for your facility take precedence.",
    links: [{ text: "Administrative Resolution No. (13) of 2025", href: MANUAL }],
  },
};

export const processData: ProcessData = {
  head: {
    tag: "SIRA approval process",
    heading: "How SIRA CCTV Approval\n Works, Step by Step",
    highlightLast: 4,
    intro: { text: "Ten steps in three phases. GS IT prepares or carries out every step except the ones marked as SIRA reviews." },
  },
  receiveLabel: "You receive:",
  siraLabel: "SIRA step",
  phases: [
    {
      label: "Phase 1",
      title: "Before Installation",
      note: "SIRA plan review: 3 business days",
      steps: [
        { title: "Site Survey & Assessment", text: { text: "We check your trade license activity and walk the premises to find which rules apply." }, receive: "Requirements list & draft camera schedule" },
        { title: "CCTV Design to SIRA Rules", text: { text: "Camera positions and views on your floor plans, with approved equipment, storage and UPS." }, receive: "Drawing set (CAD & PDF) & equipment schedule" },
        { title: "SIRA Portal Registration", text: { text: "The facility is registered on SIRA’s e-Services portal so the plan can be submitted." }, receive: "An active portal account" },
        {
          title: "SPC Drawing Approval",
          sira: true,
          text: { text: "The plan, stamped by a security consultancy and the installer, is submitted with your trade license, planning map and project plan." },
          receive: "Approved Security Plan Certificate",
        },
      ],
    },
    {
      label: "Phase 2",
      title: "Installation",
      note: "Built exactly as certified",
      steps: [
        { title: "Installation & Commissioning", text: { text: "Approved cameras and recorders installed where the drawings show them, then tested and configured." }, receive: "Tested system & commissioning record" },
        { title: "VideoGuard Setup & Verification", text: { text: "Connection to SIRA’s integrity monitoring, every signal verified, and SVG layouts uploaded." }, receive: "Monitored system & as-built SVG layouts" },
      ],
    },
    {
      label: "Phase 3",
      title: "Audit & Certification",
      note: "SIRA certification: 2 business days",
      steps: [
        { title: "Audit Request", text: { text: "Once the system is live, the audit request is submitted with the approved SPC." }, receive: "A scheduled SIRA audit" },
        {
          title: "SIRA Audit & Corrections",
          sira: true,
          text: { text: "SIRA audits the site against the plan. We attend, correct any observations and request the re-audit." },
          receive: "A successful audit report",
        },
        {
          title: "Certification (SIRA NOC)",
          sira: true,
          text: { text: "The Security System Certification, often called the “SIRA NOC”, is requested on the portal." },
          receive: "Security System Certification",
        },
        {
          title: "Handover & AMC",
          text: { text: "Drawings, logins and training, with the required maintenance contract through our CCTV AMC.", links: [{ text: "CCTV AMC", href: AMC }] },
          receive: "Handover pack & AMC in place",
        },
      ],
    },
  ],
};

export const drawingsData: ContrastTableData = {
  tag: "SPC & SVG drawings",
  heading: "The Two Drawing Sets\n SIRA Asks For",
  highlightLast: 3,
  subhead: "One set describes the system you plan to install, the other records what was installed. GS IT prepares both.",
  columns: ["Aspect", "SPC drawing set (before installation)", "SVG layouts (after installation)"],
  rows: [
    { label: "What it is", values: ["The CCTV design SIRA reviews for the Security Plan Certificate", "Floor plans showing where every camera was installed"] },
    { label: "What it shows", values: ["Camera positions & views, recorders, storage, UPS & equipment by model", "Each camera’s as-built position, one layout per floor"] },
    { label: "Sent to SIRA with", values: ["Trade license, planning map & project plan", "The integrity monitoring registration"] },
    { label: "Prepared from", values: ["Our site survey & your floor plans", "Our as-built survey after testing"] },
    { label: "SIRA timing", values: ["3 business days", "Checked at the SIRA audit"] },
  ],
};

export const drawingsLists: ListCardItem[] = [
  { kicker: "Documents", title: "Required by SIRA for the SPC", items: ["Trade license", "Planning map", "Project plan"] },
  {
    kicker: "Documents",
    title: "Helpful for the Design",
    items: ["Floor plans in CAD (DWG) or PDF", "Authorized signatory’s contact details", "Tenancy contract or landlord NOC, if required", "Existing camera & recorder models, if any"],
  },
];

export const drawingsRule: CtaBandData = {
  title: "The rule that decides the audit",
  text: "The SPC drawings, the SVG layouts and the cameras on site must all match.",
};

export const existingData: WaysDataType = {
  tag: "Existing systems & re-audits",
  heading: "Already Have CCTV,\n or Failed a SIRA Audit?",
  highlightLast: 5,
  subhead: "You may not need a new system. Most gaps are in settings, storage, camera positions or paperwork.",
  data: [
    {
      icon: DOC_TICK_ICON,
      kicker: "What we check",
      title: "Make Existing CCTV SIRA Compliant",
      text: "We check what you have against the 2025 Manual and your facility’s chapter, then list the gaps and their cost before any work starts.",
      points: ["Camera & recorder models", "Positions & views", "Retention, storage & UPS", "Drawings & maintenance records"],
      link: { text: "Request a Compliance Check →", href: ENQ_EXISTING, hideUrl: true },
    },
    {
      dark: true,
      icon: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
      kicker: "Common reasons",
      title: "Fix a Rejection or Failed Inspection",
      text: "SIRA’s report lists what must change. We review it, correct the system or the drawings, and request the re-audit.",
      points: ["Drawings that don’t match the site", "Missing camera positions", "Equipment not on the approved list", "Short retention or no AMC"],
      link: { text: "Send Your Audit Report →", href: ENQ_AUDIT, hideUrl: true },
    },
  ],
};

export const costData: ChecklistColumnsData = {
  tag: "Cost",
  heading: "What SIRA CCTV\n Approval Costs",
  highlightLast: 2,
  subhead: "Every project is priced for the site. After the assessment you get one itemized quotation, so you know the full cost up front.",
  columns: [
    { title: "What Affects the Total", items: ["Your activity & its facility chapter", "Number of cameras & views", "Storage for the retention period", "Cable routes & access", "Existing equipment you can keep"] },
    { title: "What Our Quotation Lists", items: ["Drawings & portal submissions", "SIRA portal fees, shown separately", "Equipment, by model", "Installation & testing", "Audit attendance & corrections"] },
  ],
};

export const costBand: CtaBandData = {
  title: "One Itemized Quotation, Before Work Starts",
  text: "Design, SIRA submissions, equipment, installation and audit support in one quote, with existing equipment reused where it qualifies.",
  buttons: [{ text: "Request a Quotation", href: ENQ, hideUrl: true }],
};

export const whyData: ServicesDataType = {
  tag: "Why GS IT",
  heading: "Why Businesses Choose GS IT\n for SIRA CCTV Approval",
  highlightLast: 4,
  subhead: `${portfolioData.years}+ years of security and IT projects in Dubai, with one team from the first drawing to the SIRA certificate.`,
  data: [
    { icon: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.6c3 0 6 2 6 5.4"/>', title: "One Team, Plan to Site", description: "We prepare the SIRA drawings and install the system ourselves, so the plan and the site match at the audit.", highlight: true },
    { icon: '<circle cx="12" cy="9" r="5"/><path d="m9 13-2 8 5-3 5 3-2-8"/>', title: "SIRA-Approved Engineers", description: "Design and installation to the 2025 Preventive Systems Manual and your facility’s chapter." },
    { icon: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="m9 12 2 2 4-4"/>', title: "Approved Equipment Only", description: "Every camera and recorder model is checked against SIRA’s certified list before ordering." },
    { icon: DOC_TICK_ICON, title: "Audit Attendance & Corrections", description: "We attend the audit, fix any observations and request the re-audit until the report passes." },
    { icon: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>', title: "One Itemized Quotation", description: "Design, submissions, equipment, installation and audit support priced up front." },
    {
      icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
      title: "AMC From Handover",
      description: "The SIRA-required maintenance contract starts at handover through our CCTV AMC.",
      links: [{ text: "CCTV AMC", href: AMC }],
    },
  ],
};

export const relatedData: RelatedCardsData = {
  tag: "Related services",
  heading: "Related\n CCTV Services",
  highlightLast: 2,
  subhead: "Services that go hand in hand with SIRA approval.",
  linkLabel: "Learn more",
  items: [
    { image: `${IMG}/related-cctv-installation.webp`, alt: "Technician fixing a dome CCTV camera to a wall with a screwdriver", title: "CCTV Solutions & Installation", text: "Installation for every type of property in Dubai.", href: "/cctv-solutions" },
    { image: `${IMG}/related-cctv-amc.webp`, alt: "Technician in a hard hat servicing a bullet CCTV camera on an outside wall", title: "CCTV AMC & Maintenance", text: "The maintenance contract SIRA requires after approval.", href: AMC },
    { image: `${IMG}/related-cctv-cabling.webp`, alt: "Blue network cables neatly patched into a rack-mounted patch panel and switch", title: "CCTV Cabling", text: "Neat, reliable cabling for SIRA-compliant systems.", href: "/cctv-cabling" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "SIRA CCTV Approval\n Questions",
  highlightLast: 1,
  faqData: [
    {
      question: "What is SIRA approval for CCTV in Dubai?",
      answer:
        "SIRA approval confirms that the CCTV system in a regulated Dubai facility meets the Preventive Systems Manual of SIRA, the Security Industry Regulatory Agency. SIRA certifies the security plan before installation, audits the finished system, then issues the Security System Certification. The approval belongs to the facility; GS IT prepares the drawings, installs the system and supports you at each stage.",
    },
    {
      question: "Does my business need SIRA-approved CCTV?",
      answer:
        "It depends on your trade license activity and premises. SIRA's rules define which facilities must install security systems to its standards, and the 2025 Manual sets schedules for places such as warehouses, large stores, fuel stations, exchange houses and sports facilities. We check your activity against the current rules during the assessment.",
      links: [
        { text: "warehouses", href: "/warehouse-cctv-surveillance-system" },
        { text: "large stores", href: "/retail-store-cctv-solutions-dubai" },
      ],
    },
    {
      question: "What is the Security Plan Certification (SPC)?",
      answer:
        "The Security Plan Certification is SIRA's approval of a facility's security system plan before installation. It is requested on the SIRA e-Services portal with the trade license, a planning map and the project plan. SIRA listed a three-business-day service time and a total fee of AED 120 when we checked in October 2026.",
    },
    {
      question: "Is there an official SIRA-approved camera list?",
      answer:
        "Yes. SIRA publishes approved camera and recorder models in its certified devices and equipment list, which is updated regularly. Approval is model-specific, so one brand can have approved and unapproved models. We check every model in your plan against the current list before ordering, and can check equipment you already own. See SIRA’s certified devices and equipment list.",
      links: [{ text: "certified devices and equipment list", href: SIRA_LIST }],
    },
    {
      question: "Where can I find the SIRA CCTV regulations?",
      answer:
        "The current rules are in the Preventive Systems Manual approved by Administrative Resolution No. (13) of 2025, issued on 14 April 2025 and published on the Dubai Legislation Portal. Older PDFs of the previous manual still circulate, so check that you are reading the 2025 version. Read Administrative Resolution No. (13) of 2025 on the Dubai Legislation Portal.",
      links: [{ text: "Read Administrative Resolution No. (13) of 2025 on the Dubai Legislation Portal", href: MANUAL }],
    },
    {
      question: "What is a SIRA NOC for CCTV?",
      answer:
        "SIRA NOC is a market term, not the name of a SIRA service. It usually means the Security System Certification, which SIRA issues after an approved Security Plan Certificate and a successful security audit. Landlords, free zones and licensing bodies may ask for it.",
    },
    {
      question: "How long does SIRA CCTV approval take?",
      answer:
        "It depends on the site, the design and how quickly any audit observations are fixed. SIRA lists three business days for the Security Plan Certification and two for the Security System Certification; installation and the security audit sit between them. Most delays come from missing documents or changes made on site, so we finalize the design first.",
    },
    {
      question: "What happens during a SIRA CCTV inspection?",
      answer:
        "SIRA's security audit checks that the installed system matches the certified plan: camera positions and views, image quality, recording and retention, storage, UPS, warning signs and the integrity monitoring connection. Differences are listed as observations. We attend the audit, correct each observation and request the re-audit.",
    },
    {
      question: "Why are SIRA CCTV applications rejected?",
      answer:
        "Common reasons include drawings that do not match the site, cameras missing from required areas, equipment that is not on SIRA's approved list or below specification, recordings kept for less than 31 days, no valid maintenance contract and incomplete documents. SIRA's report lists the corrections, and we work through each one. Our guide explains how to fix a rejected SIRA CCTV approval.",
      links: [{ text: "how to fix a rejected SIRA CCTV approval", href: "/blogs/sira-cctv-approval-rejected-dubai" }],
    },
    {
      question: "What are the SIRA requirements for gold and jewelry shops?",
      answer:
        "Besides CCTV covering display tables and the safe, gold and jewelry stores need motion and glass-break sensors, a safe vibration sensor, hidden panic buttons, SIRA-approved locks, grilles or shutters, piercing-resistant glass and a 30-minute UPS. Gold offices, jewelry exhibitions and kiosks have their own lists in the 2025 Manual.",
    },
    {
      question: "Do I need a CCTV AMC after SIRA approval?",
      answer:
        "Yes. The 2025 Manual requires the facility to hold an annual maintenance contract with a SIRA-registered company, with at least four preventive maintenance visits a year. Changes to the system's design, components or layout must also be reported to SIRA. Our CCTV AMC page explains what the visits cover. See CCTV AMC services.",
      links: [{ text: "CCTV AMC services", href: AMC }],
    },
  ],
};

// "Need SIRA Approval for Your CCTV?": the shared tabbed enquiry form, photo layout (copy, steps and contacts beside the form)
export const enquiryData: EnquiryTabsData = {
  tag: "Free consultation",
  heading: "Need SIRA Approval\n for Your CCTV?",
  highlightLast: 3,
  intro: "Starting approval, upgrading existing cameras or following up on an audit? Tell us about your site, and we’ll explain which steps you still need, up to the SIRA NOC.",
  steps: [
    { title: "Tell us about your site", text: "Trade license activity, type of premises and any SPC or audit status." },
    { title: "Site survey of existing cameras", text: "We check what is installed against the SIRA requirements for your activity." },
    { title: "Itemized quote", text: "Every step up to the SIRA NOC, priced separately from SIRA fees." },
  ],
  contacts: [
    { text: contactData.phone, href: contactData.phoneHref },
    { text: contactData.email, href: contactData.emailHref },
  ],
  image: `${IMG}/sira-approved-cctv-dubai-hero.webp`,
  legend: "What do you need?",
  // One tab: the form shows no tab picker, as in the handoff
  tabs: [{ value: "sira", label: "SIRA assessment", title: "Request a SIRA Assessment", pickName: "SIRA assessment", doneName: "SIRA assessment" }],
  formSubAsParagraph: true, // the line shows as a paragraph under the form title, outside the h3
  formSub: "Share your site and SPC or audit status, and we’ll explain the steps you still need.",
  fields: [
    {
      name: "service",
      label: "What do you need?",
      type: "select",
      show: ["sira"],
      full: true,
      empty: "Select a service",
      options: [
        "Full SIRA approval, survey to SIRA NOC",
        "SIRA drawings & SPC approval",
        "New SIRA CCTV installation & VideoGuard setup",
        SVC_EXISTING,
        SVC_AUDIT,
        "CCTV AMC for SIRA compliance",
        "Not sure if SIRA applies",
      ],
    },
  ],
  linkFields: ["service"],
  detailsTitle: "Your details",
  messageLabel: "Site or inspection details",
  messagePlaceholder: "Type of premises, SPC or audit status, any audit comments and your deadline.",
  page: "SIRA-Approved CCTV",
  hidden: { product_page: "SIRA-Approved CCTV" },
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/lets-talk",
  submitText: "Request a SIRA Assessment",
  sendingText: "Sending…",
  smallText: "A GS IT security engineer will review your request and reply with next steps.",
  errorText: "Sorry, your request did not send. Please try again, or call {phone}.",
  doneTitle: "Thank you. Your request is in.",
  againText: "Send another request",
};
