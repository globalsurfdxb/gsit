 import { contactData, portfolioData } from "../common/data";

export const bannerData = {
  tag: `Certification-Tested Cabling · Dubai, UAE · ${portfolioData.years}+ Years`,
  heading: "Structured Cabling Company in Dubai",
  highlightLast: 3,
  subheading: "Tested link by link. Documented port by port.",
  description:
    "GS IT equips UAE offices, industrial warehouses and commercial spaces with Cat6, Cat6A and fiber optic network infrastructure through initial design, installation, testing and documentation.",
  backgroundImage: "/assets/images/structured-cabling/banner.jpeg",
  mobbanner: "/assets/images/structured-cabling/mob-banner.jpeg",
  mobbannerAlt: "Engineer in a hard hat and safety glasses checking a wired equipment cabinet with a tablet",
   bullets: ["Standards-based designs", "Documented handover", "Dubai & UAE projects"],
  buttons: [
    {
      text: "Book a free space survey",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#contact",
    },
    {
      text: "Compare cable types",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#cable-types",
    },
  ],
};   
// "What is structured cabling?" intro, shown after Trusted By
export const whatIsCablingData = {
  tag: "The Foundation of Your Business Network",
  heading: "What Is\n Structured Cabling?",
  highlightLast: 2,
  subheading: "Unified network infrastructure for business connectivity.",
  paragraphs: [
    {
      text: "Structured cabling is an organized system of copper and fiber optic cables, outlets, patch panels and racks that connects computers, servers, Wi-Fi, CCTV, IP phones and access control within a unified network layout.",
    },
    {
      text: "GS IT designs and installs structured cabling systems compliant with ANSI/TIA-568 and ISO/IEC 11801 standards for offices, warehouses and commercial facilities in Dubai and across the UAE. Our team plans layouts to support connected systems, including switching and routing, Wi-Fi, CCTV and access control.",
      links: [
        { text: "switching and routing", href: "/switching-and-routing-solutions" },
        { text: "Wi-Fi", href: "/wifi-solutions" },
        { text: "CCTV", href: "/cctv-installation-and-maintenance" },
        { text: "access control", href: "/access-control-systems" },
      ],
    },
  ],
  cards: [
    { icon: "Wifi", title: "Reliable Connectivity", text: "Stable connections across all business systems." },
    { icon: "Wrench", title: "Easy Troubleshooting", text: "Organized and clearly labeled network cables." },
    { icon: "Scaling", title: "Scalable Infrastructure", text: "Designed to support future expansion and technology upgrades." },
    { icon: "Toolbox", title: "Simplified Maintenance", text: "Easier network management with proper documentation." },
  ],
};

// "Complete Structured Cabling Services", shown after the "What Is Structured Cabling?" intro (BenefitGrid)
export const servicesProvideData = {
  tag: "What We Provide",
  heading: "Complete\n Structured Cabling Services",
  highlightLast: 3,
  subhead: "Reliable structured cabling solutions designed to support high-density business data traffic and system connectivity.",
  items: [
    { icon: "BookUser", title: "Site Survey & Cabling Design", text: "Point counts, outlet layouts, cable routes, rack planning and an itemized bill of quantities before work begins." },
    { icon: "Award", title: "Copper Network Cabling (Cat6 & Cat6A)", text: "Category 6 and 6A installations connect desk workstations, IP phones, printers and wireless network access points." },
    { icon: "CalendarCheck", title: "Fiber Optic & Backbone Cabling", text: "Single-mode and multimode fiber for building and floor backbones, with splicing, termination and testing." },
    { icon: "FileCheck", title: "Server Room & Data Center Cabling", text: "Organized rack interconnects, overhead cable management and high-density patching for server environments." },
    { icon: "Earth", title: "Network Points & Data Outlets", text: "Wall-mounted RJ45 sockets, floor box module terminations and labeled wall plates positioned near equipment." },
    { icon: "CircleDollarSign", title: "Patch Panels & Network Racks", text: "Server cabinet mounting, rack-to-rack interconnecting, clean cable dress work and modular panel terminations." },
    { icon: "FileCheck", title: "Cable Containment & Pathways", text: "Heavy-duty trunking, tray routing and conduit systems that organize data cables along ceiling and floor voids." },
    { icon: "Earth", title: "Testing & Certification", text: "Fluke copper link certification, fiber loss testing (OTDR where specified), port-by-port schematic labeling and final handover reports." },
    { icon: "CircleDollarSign", title: "Cabling Upgrades & Maintenance", text: "Tracing existing network links, replacing damaged runs, adding extra data points and reorganizing rack cabling." },
  ],
};

// "When to upgrade your cabling", shown after "Complete Structured Cabling Services" (common NumberedReasons)
export const upgradeMilestonesData = {
  tag: "When to Upgrade Your Cabling",
  heading: "Built for Every\n Business Milestone",
  highlightLast: 2,
  subhead:
    "A properly planned cabling system prevents rework and makes future changes easier. We help businesses build the right foundation before ceilings close, equipment moves or teams grow.",
  button: { text: "Discuss your project", href: "#contact" },
  items: [
    { title: "New Office or Facility", text: "Install network points, racks and backbone connections before move-in." },
    { title: "Office Relocation or Expansion", text: "Extend and reorganize cabling for new desks, rooms and floors." },
    { title: "Slow or Unreliable Connections", text: "Find faults in terminations, links, patching and aging cable." },
    { title: "Higher Bandwidth Needs", text: "Assess Cat6A upgrades or fiber for 10G uplinks, newer access points and higher-power PoE." },
    { title: "More CCTV, Wi-Fi or Access Control", text: "Add planned Ethernet drops for connected building systems." },
    { title: "Network Room Clean-Up", text: "Re-label, re-patch and document busy racks for easier support." },
  ],
};

// "Choose the right technology" Cat6 / Cat6A / Fiber tabs, shown after "When to upgrade" (common OptionTabsCard)
export const cableChoiceData = {
  tag: "Choose the Right Technology",
  heading: "Cat6, Cat6A or\n Fiber Optic?",
  highlightLast: 2,
  subhead:
    "Cable selection depends on transmission distance, bandwidth, connected equipment and future growth needs. For most new offices in Dubai, we recommend Cat6A cabling to workstations and access points, with fiber backbones between floors and network rooms.",
  note: "Our team recommends cabling according to the approved network design, building conditions and project budget.",
  tabs: [
    {
      label: "Cat6",
      title: "Cat6 Network Cabling",
      badge: "Everyday desks",
      text: "Copper cabling rated to 250 MHz that suits devices needing up to 1 Gb/s. The TDRA Buildings Telecommunications Network Specifications Manual (V3.0) sets Cat6 as the minimum for building cabling in new developments, with Cat6A as an option.",
      stats: [
        { label: "Typical capability", value: "1 Gb/s to 100 m" },
        { label: "Common application", value: "Desks, phones, printers" },
      ],
      bestFit: {
        label: "Best fit",
        text: "Workstations, IP phones, printers and cameras that do not need 10 Gb/s at the outlet. 10 Gb/s over Cat6 reaches only about 37–55 m, depending on alien crosstalk.",
      },
    },
    {
      label: "Cat6A",
      title: "Cat6A Cabling",
      badge: "Default for new offices",
      text: "Copper cabling rated to 500 MHz that carries 10 Gb/s over the full 100 m channel and handles higher-power PoE with less heat build-up.",
      stats: [
        { label: "Typical capability", value: "10 Gb/s to 100 m" },
        { label: "Common application", value: "Desks, Wi-Fi, PoE devices" },
      ],
      bestFit: {
        label: "Best fit",
        text: "New offices, Wi-Fi access points, PoE cameras and buildings expected to stay in use for 10 years or more. ANSI/TIA-568.1-E-1 requires at least two Category 6A or higher cables to each access point. The thicker cable needs larger trays and conduits.",
      },
    },
    {
      label: "Fiber Optic",
      title: "Fiber Optic Cabling",
      badge: "Backbone ready",
      text: "Optical cabling for high-speed backbones, longer links and connections between network rooms or buildings.",
      stats: [
        { label: "Typical capability", value: "Optics-dependent" },
        { label: "Common application", value: "Backbone links" },
      ],
      bestFit: {
        label: "Best fit",
        text: "Floor-to-floor connections, MDF/IDF links, data rooms and building-to-building links. OM4 multimode carries 10 Gb/s up to 400 m; OS2 single-mode serves building entry and operator fiber. Distance depends on fiber and transceiver type.",
      },
    },
  ],
  footnote:
    "Cat8 connects short server-to-switch links in data rooms up to 30 m. Cat7 and Cat7A are ISO/IEC 11801 categories (Class F and FA channels), not TIA categories, and are rarely specified for standard office spaces. Standard copper channels operate within a 100 m total limit, formed by a 90 m permanent link and 10 m of patch cords, as defined in ANSI/TIA-568 and ISO/IEC 11801.",
};

// "Quality you can verify" with an example test report card, shown after the cable choice tabs (common ReportCardSection)
export const qualityVerifyData = {
  tag: "Quality You Can Verify",
  heading: "Installed Right.\n Tested to Perform.",
  highlightLast: 3,
  subhead:
    "Connectivity alone does not prove a link meets its category standards. Certification testing checks installed links against specified technical benchmarks, such as Cat6A permanent link limits, and confirms pass or fail status. GS IT conducts required performance testing and provides full documentation for future troubleshooting and expansion.",
  checks: ["Copper link certification", "Fiber loss / OTDR testing", "Data point & port labeling", "As-built handover records"],
  report: {
    title: "Copper Cabling Test Report",
    subtitle: "Example layout · Cat6A permanent link",
    status: "Pass",
    rows: [
      { label: "Wire map", result: "Pass" },
      { label: "Length", result: "Pass" },
      { label: "Insertion loss", result: "Pass" },
      { label: "NEXT / PS NEXT", result: "Pass" },
      { label: "Return loss", result: "Pass" },
    ],
  },
};

// "Project handover" documents and warranty, shown after "Quality you can verify" (common IconCardsFeatured)
export const handoverData = {
  tag: "Project Handover",
  heading: "Structured Cabling\n Testing & Project Handover",
  highlightLast: 4,
  subheading: "Every connection tested. Every port documented.",
  description:
    "GS IT provides testing, labeling and documentation at handover, so your IT team can identify connections, troubleshoot issues and plan future network expansion with confidence.",
  cards: [
    { icon: "FileText", title: "Cable Test Reports", text: "Copper certification and fiber optic test results that verify cabling performance." },
    { icon: "DraftingCompass", title: "As-Built Drawings", text: "Documented cable routes, outlet locations and network layouts." },
    {
      icon: "FileBadge",
      title: "Manufacturer-Backed Cabling Warranty",
      text: "Eligible structured cabling installations may qualify for manufacturer-backed system warranties of up to 25 years, subject to approved products, certified installation, testing and manufacturer registration.",
      note: "Warranty availability and coverage are confirmed based on the selected cabling system and project requirements.",
      tall: true,
    },
    { icon: "Layers", title: "Cable Labeling & Rack Details", text: "Clearly identified cables, outlets and patch panel ports, with rack elevations." },
    { icon: "ShieldCheck", title: "Project Sign-Off & Warranty", text: "Completion report, confirmed scope and applicable warranty documents." },
  ],
};

// "Why choose GS IT" with headline figures, shown after the handover section (common WhyStatsGrid)
export const whyChooseData = {
  tag: "Why Choose GS IT",
  heading: "More Than Cables.\n Complete IT Infrastructure.",
  highlightLast: 3,
  subhead:
    "GS IT, a brand of Global Surf IT Infrastructure, brings together cabling, switching and routing, Wi-Fi, CCTV, access control and AV expertise. That means fewer coordination gaps between your network infrastructure and the systems it needs to serve.",
  stats: [
    { value: "1000+", label: "Data cabling projects" },
    { value: "150+", label: "Fiber optic projects" },
    { value: "300+", label: "Network & server rooms" },
  ],
  items: [
    { icon: "Workflow", title: "Integrated Expertise", text: "Network, wireless, security and AV infrastructure planned together." },
    { icon: "PackageCheck", title: "Standards-Led Delivery", text: "Design and installation aligned to the applicable cabling specification." },
    { icon: "ShieldCheck", title: "Documented Handover", text: "Point labels, test reports and agreed as-built information." },
    { icon: "Headset", title: "Ongoing Support", text: "Help with additional points, repairs, upgrades and rack changes." },
  ],
};

// "What affects structured cabling cost", shown after "Why choose GS IT" (common WhyStatsGrid with a button and row dividers)
export const pricingFactorsData = {
  tag: "Project Pricing",
  heading: "What Affects\n Structured Cabling Cost in Dubai?",
  highlightLast: 5,
  subhead: "Accurate cabling estimates depend on the overall network requirements and scale of your business in the UAE.",
  button: { text: "Request an itemized BOQ", href: "#contact" },
  dividers: true,
  items: [
    { icon: "Building2", title: "Number of Data Points", text: "How many workstations and devices need wired connections?" },
    { icon: "Cable", title: "Cabling Type", text: "Cat6, Cat6A and fiber materials have different specifications." },
    { icon: "Route", title: "Site & Cable Routes", text: "Distances, containment, access conditions and installation complexity." },
    { icon: "Radio", title: "Testing & Handover", text: "Certification scope, documentation and warranty requirements." },
  ],
};

// "Cabling types we provide" in three numbered groups, shown after "Project pricing" (common GroupedCards).
// Add an href to a card when its own page exists; the card then links there and shows an arrow.
const SC_IMG = "/assets/images/structured-cabling";
export const cablingTypesData = {
  tag: "Cabling Types We Provide",
  heading: "Structured Cabling\n for Every Requirement",
  highlightLast: 3,
  subhead:
    "Find your project by the building, the system you are connecting or the work needed on existing cabling. The same standards, testing and documentation apply to all of them.",
  groups: [
    {
      title: "By Building",
      cards: [
        { image: `${SC_IMG}/office-cabling.jpeg`, alt: "Open-plan office with workstations, task chairs and ceiling lighting",href:"/office-cabling", title: "Office Cabling", text: "Desks, meeting rooms and access points" },
        { image: `${SC_IMG}/warehouse-cabling.jpeg`, alt: "Warehouse aisle with tall pallet racking stocked with boxed goods",href:"/warehouse-cabling", title: "Warehouse Cabling", text: "Long runs, fiber and protected containment" },
        { image: `${SC_IMG}/data-centre-cabling1.jpeg`, alt: "Data center hall with rows of server racks on a raised floor",href:"/data-center-cabling", title: "Data Center Cabling", text: "High-density copper and fiber between racks" },
        { image: `${SC_IMG}/villa-cabling.jpeg`, alt: "Modern villas beside a swimming pool and landscaped garden",href:"/villa-cabling", title: "Villa Cabling", text: "Concealed cabling with minimal building work" },
      ],
    },
    {
      title: "By Connected System",
      cards: [
        { image: `${SC_IMG}/wifi-cabling.jpeg`, alt: "Ethernet cable being plugged into a wireless router on a desk",href:"/wifi-cabling", title: "Wi-Fi Cabling", text: "PoE cabling to every access point" },
        { image: `${SC_IMG}/cctv-cabling.jpeg`, alt: "Technician routing cables through conduit into a junction box on a wall",href:"/cctv-cabling", title: "CCTV Cabling", text: "PoE cabling for IP cameras" },
        { image: `${SC_IMG}/telephone-cabling.jpeg`, alt: "Hand reaching for a desk telephone in an office",href:"/telephonic-cabling", title: "Telephone Cabling", text: "IP, digital and analog phone systems" },
        { image: `${SC_IMG}/av-cabling.jpeg`, alt: "Audio and video cables connected to the back of rack equipment",href:"/audio-video-cabling", title: "Audio/Video Cabling", text: "HDMI, speaker and AV-over-IP links" },
      ],
    },
    {
      title: "Fiber and existing cabling",
      cards: [
        { image: `${SC_IMG}/opticfibresplicing.jpeg`, alt: "Ethernet patch cables beside glowing fiber optic strands",href:"/optic-fiber-splicing", title: "Optic Fiber Splicing", text: "Fusion splicing, termination and loss testing" },
        { image: `${SC_IMG}/cable-rearrangement-repair.jpeg`, alt: "Technician holding a bundle of labeled cables at a rack",href:"/cable-rearrangement-issue-fixing-and-maintenance", title: "Cable Rearrangement & Repair", text: "Fault fixing, re-labeling and rack tidy-ups" },
      ],
    },
  ],
};

// Closing CTA banner (common FooterCta). Index wraps it in id="contact", the target of the "#contact" buttons on this page.
export const ctaBannerData = {
  backgroundImage: `${SC_IMG}/ctabanner.jpeg`,
  mobbanner: `${SC_IMG}/mob-ctabanner.jpeg`,
  tag: "Planning a Structured Cabling Project?",
  heading: "Plan the Cabling Once & Build\n Everything Else on It.",
  highlightLast: 10,
  description:
    "Send us your floor plan or describe the space. A GS IT engineer will survey it, count the points and send an itemized BOQ within 48 hours of the survey.",
  points: ["Floor plan or floor area", "Desks, rooms and devices", "Wi-Fi, CCTV and access-control needs", "Fit-out timeline"],
  cta: "Request a site survey",
  ctaHref: "/contact-it-services-dubai",
  secondaryCta: contactData.phone,
  secondaryCtaHref: contactData.phoneHref,
  secondaryIcon: "Phone",
};

// "Cabling & test brands" logos, shown after "Project pricing" (common PartnersSlider / TechPartners)
export const partnersData = {
  tag: "Technology Partnership",
  heading: "Cabling & Test Brands We Work With",
  highlightLast: 7,
};
export const logoData = [
  { src: `${SC_IMG}/cl1.svg`, alt: "CommScope" },
  { src: `${SC_IMG}/cl2.svg`, alt: "R&M" },
  { src: `${SC_IMG}/cl3.svg`, alt: "Legrand" },
  { src: `${SC_IMG}/cl4.svg`, alt: "Panduit" },
  { src: `${SC_IMG}/cl5.svg`, alt: "Schneider Electric" },
];

// FAQs (restored from the live page; the FAQPage schema is built from these), shown above the closing CTA banner
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions ",
  highlightLast:3,
  faqData: [
  {
    question: "What is structured cabling?",
    answer: "Structured cabling is a standards-based system of copper and fiber cables, outlets, patch panels, racks and pathways that connects every network device in a building. It is designed to ANSI/TIA-568 or ISO/IEC 11801, so any outlet can serve a computer, phone, access point or camera, and changes are made by re-patching instead of pulling new cable.",
  },
  {
    question: "Should we install Cat6 or Cat6A?",
    answer: "Choose Cat6A for most new offices. It carries 10 Gb/s over the full 100 m channel and handles PoE power for access points and cameras better than Cat6. ANSI/TIA-568.2-E recommends Category 6A or higher for PoE. Cat6 runs 10 Gb/s only to about 37–55 m, so it suits desk points where 1 Gb/s is enough.",
  },
  {
    question: "Is Cat7 or Cat8 better for an office?",
    answer: "Usually neither. Cat7 is an ISO/IEC 11801 category (Class F channel), not a TIA category, and standard office equipment gains nothing from it over Cat6A. Cat8 supports 25 or 40 Gb/s, but only up to 30 m, so it belongs on short switch-to-server links inside a data room, not on desk cabling.",
  },
  {
    question: "When do we need fiber instead of copper?",
    answer: "Use fiber for runs longer than the 100 m copper channel and for links between floors or buildings. It also suits backbone links that carry a whole floor's traffic. Copper stays the right choice from the floor rack to desks, access points and cameras, because it also delivers PoE power. Most buildings use both.",
  },
  {
    question: "What is the difference between single-mode and multimode fiber?",
    answer: "Multimode fiber such as OM4 is used inside buildings and data rooms; it carries 10 Gb/s up to about 400 m with lower-cost optics. Single-mode fiber (OS2) carries signals over far longer distances, so it is used for building entry, links between buildings and operator services. The TDRA building manual specifies single-mode fiber to each premises.",
  },
  {
    question: "What is the difference between structured and unstructured cabling?",
    answer: "Structured cabling follows a standard design: every outlet runs back to a labeled patch panel in a telecom room, so changes are made by re-patching and faults are traced quickly. Unstructured, point-to-point cabling adds a cable each time a device appears, which leaves undocumented runs, crowded racks and slow troubleshooting.",
  },
  {
    question: "Do we still need structured cabling if we use Wi-Fi?",
    answer: "Yes. Every Wi-Fi access point connects to the network through a cable that also powers it with PoE, and so do IP phones, CCTV cameras, door controllers and meeting-room equipment. Wired links remain the fastest and most reliable option for desks, printers and servers. Good Wi-Fi depends on well-placed, well-tested cabling.",
    links: [{ text: "Wi-Fi access point", href: "/wifi-cabling" }],
  },
  {
    question: "Will cabling work disrupt our office?",
    answer: "GS IT phases cabling in occupied offices and can work after hours or on weekends. Engineers use trunking and cable management, protect work areas and tidy up after each session, so teams keep working while new points are added or old cabling is replaced.",
  },
  {
    question: "Can GS IT audit or upgrade our existing cabling?",
    answer: "Yes. A cabling audit tests existing links, identifies faults and undocumented runs, then re-labels and documents what is there. Where an upgrade is needed, such as Cat5e to Cat6A, the work can be phased or new cable run alongside the existing system. Rack tidy-ups are covered by our cable rearrangement service.",
    links: [{ text: "cable rearrangement service", href: "/cable-rearrangement-issue-fixing-and-maintenance" }],
  },
  {
    question: "How many data points does an office need?",
    answer: "ANSI/TIA-568 calls for at least two outlets per work area, so plan two per desk as a starting point. Then add points for each Wi-Fi access point, camera, access-controlled door, printer and meeting-room display, plus roughly 10–20% spare. GS IT confirms the final count from your floor plan and a site survey.",
  },
  {
    question: "What does cable certification testing include?",
    answer: "For copper, a certification tester checks wire map, length, insertion loss, crosstalk (NEXT, PS NEXT and ACR-F), return loss, propagation delay, delay skew and resistance against the category limit, and records pass or fail with the margin. For fiber, it measures loss, length and polarity, with an OTDR trace where specified.",
  },
  {
    question: "What warranty comes with GS IT cabling?",
    answer: "Every GS IT installation carries a workmanship warranty. For qualifying projects, a manufacturer system warranty of up to 25 years can be added. It requires an installer certified by that manufacturer and one manufacturer's components end to end. Every link must also be tested, with the results submitted and the system registered. Terms depend on the products and program.",
  },
  {
    question: "How long does structured cabling last?",
    answer: "TIA cabling standards plan for a useful life of more than ten years, and manufacturer system warranties run for up to 25 years. In practice the cable usually outlasts several generations of switches and access points, which is why choosing Cat6A and fiber at installation matters more than the equipment connected today.",
  },
  {
    question: "Does structured cabling work in Dubai require approvals?",
    answer: "Usually yes. Building management and landlords set work permits and access rules, and new buildings follow the TDRA Buildings Telecommunications Network Specifications Manual, with telecom readiness approved by the operator, e& or du. The Dubai Building Code also sets requirements for telecom cabling. GS IT confirms what applies to your building during the survey.",
  },
  {
    question: "How long does installation take, and what affects the cost?",
    answer: "A typical 50-port, single-floor installation takes two to three days, plus a day for testing and labeling; larger sites are phased. Cost depends on points, cable category, fiber runs, containment, ceiling access, racks and after-hours work. GS IT starts with a free site survey and an itemized BOQ.",
  },
],
};
