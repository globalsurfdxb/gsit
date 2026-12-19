import { contactData, portfolioData } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import type {
  ContactSectionData,
  PricingSectionData,
  RelatedServicesSectionData,
  TestimonialItem,
  WhyChooseSectionData,
} from "@/app/components/CablingServicePage/types";

const assetRoot = "/assets/images/cabling/office";

export const officeAssets = {
  heroDesktop: `${assetRoot}/hero-desktop.jpg`,
  heroMobile: `${assetRoot}/hero-mobile.jpg`,
  overview: `${assetRoot}/overview.jpg`,
  standards: `${assetRoot}/standards.jpg`,
  contact: `${assetRoot}/contact.jpg`,
};

const hero: FeatureItem = {
  tag: "Office cabling services · Dubai",
  heading: "Office Cabling\nin Dubai",
  highlightLast: 2,
  subheading: "Network points for every desk and room, ready on move-in day.",
  description:
    "GS IT plans, installs and tests the network cabling for new offices, office upgrades and moves. We work with your fit-out team and building management, and hand over a labeled, documented network that is easy to manage and expand.",
  backgroundImage: officeAssets.heroDesktop,
  backgroundImageAlt: "GS IT engineer patching network cables in an office comms rack",
  mobbanner: officeAssets.heroMobile,
  mobbannerAlt: "GS IT engineer patching network cables in an office comms rack",
  bullets: [
    "New office fit-outs",
    "Upgrades in working offices",
    "Extra network points",
    "Office relocations",
  ],
  buttons: [
    {
      text: "Request a quote",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#request",
    },
    {
      text: "See what is included",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#what-we-install",
    },
  ],
};

const overviewHeader: SectionHeaderData = {
  tag: "What we provide",
  heading: "What GS IT Installs\nin Your Office",
  highlightLast: 3,
  subhead:
    "One team cables the whole office, from each desk to the comms room, in Cat6A as standard.",
};

const overviewServices = [
  {
    title: "Desk and workstation points",
    description:
      "Usually two points per desk, at the wall, in a floor box or on a service pole.",
  },
  {
    title: "Ceiling points for Wi-Fi, cameras and door access",
    description:
      "Cabled to the positions agreed with your Wi-Fi, CCTV and access-control layouts.",
  },
  {
    title: "Testing, labels and records",
    description:
      "Every point tested and labeled, with an outlet schedule and route drawings.",
  },
  {
    title: "Meeting rooms and reception",
    description:
      "Points for displays, video-call equipment, booking panels, phones and visitor screens.",
  },
  {
    title: "Comms room and racks",
    description:
      "Racks, patch panels and cable management, plus a fiber link to the building riser where needed.",
  },
  {
    title: "Moves, adds and changes",
    description:
      "Extra points and desk moves after you move in, with records kept up to date.",
  },
];

const overviewOutcomes = [
  {
    title: "Ready on day one",
    description:
      "Points are in place and tested before furniture and staff arrive.",
  },
  {
    title: "Easy to manage",
    description:
      "Every outlet and port is labeled and listed, so faults and moves take minutes.",
  },
  {
    title: "Room to grow",
    description:
      "Spare points and rack space are planned in, so new desks rarely need new cable.",
  },
];

const planning = {
  header: {
    tag: "Planning",
    heading: "Planned Around\nYour Office Layout",
    highlightLast: 3,
    subhead:
      "We count points from your floor plan and choose how cable reaches each desk from your floor, ceiling and furniture.",
  } satisfies SectionHeaderData,
  tableTitle: "Typical points per space",
  columns: ["Space", "Points", "Usual outlet"],
  rows: [
    ["Open-plan desk", "2 per desk", "Floor box or service pole"],
    ["Hot desk or bench", "1–2 per position", "Desk-mounted"],
    ["Private office", "2–4", "Wall"],
    ["Meeting room", "4–6", "Floor box and wall at the display"],
    ["Boardroom", "6–10", "Floor boxes and AV rack"],
    ["Reception", "3–4", "Desk or wall"],
    ["Printers and copiers", "1 per device", "Wall"],
    ["Wi-Fi access point", "2", "Ceiling"],
  ],
  footnoteLead: "Approximate.",
  footnote:
    " Based on the ANSI/TIA-568 guidance of at least two outlets per work area. We add 10–20% spare points so new desks do not need new cable.",
  routesTitle: "How cable reaches the desks",
  routes: [
    {
      title: "Raised floor",
      description:
        "Floor boxes under desks and tables, easy to move when the layout changes.",
    },
    {
      title: "Solid floor",
      description:
        "Cable drops from the ceiling inside service poles to bench desks.",
    },
    {
      title: "Perimeter desks and private offices",
      description: "Wall outlets: the simplest and lowest-cost option.",
    },
    {
      title: "Layouts that change often",
      description:
        "Zone cabling: fixed runs to a point near each desk group, so only short cables move.",
    },
  ],
};

const fitout = {
  header: {
    tag: "New office fit-outs",
    heading: "Installed in Step\nWith Your Fit-Out",
    highlightLast: 3,
    subhead:
      "Cabling costs least when it goes in before the ceilings close. We work to your fit-out program, so nothing has to be reopened later.",
  } satisfies SectionHeaderData,
  steps: [
    {
      title: "Layout agreed",
      description: "Your space planner shares the desk and room layout.",
    },
    {
      title: "Design, quote & approvals",
      description:
        "Points, routes and comms room planned; landlord NOC and permit arranged with your fit-out contractor.",
    },
    {
      title: "Cable in the ceiling",
      description:
        "Containment and cable installed while ceilings and partitions are still open.",
    },
    {
      title: "Outlets fitted",
      description:
        "Points terminated after partitions and furniture are in place.",
    },
    {
      title: "Tested & handed over",
      description: "Every point tested, labeled and recorded before move-in.",
    },
  ],
  coordination: {
    title: "We coordinate with your building",
    description:
      "Before design we check the landlord’s Cat A specification (office cabling is usually part of the tenant’s Cat B fit-out) and work to your building’s fit-out manual, including rules such as JAFZA’s low-smoke halogen-free cable requirement. We also remind you to order internet and phone lines from etisalat or du in time for move-in.",
  },
};

const standards = {
  header: {
    tag: "Offices already in use",
    heading: "Upgrades Without\nClosing the Office",
    highlightLast: 3,
  } satisfies SectionHeaderData,
  description:
    "Adding points, upgrading old Cat5e, tidying a crowded rack or reusing a previous tenant’s cabling: we plan the work around your teams.",
  checklist: [
    "Work after hours or at weekends in occupied areas",
    "Existing cabling audited and labeled before anything changes",
    "Cable that passes testing is kept; only failed or missing runs are replaced",
    "Work areas covered and cleaned after each session",
    "Records updated, so the next change is just as easy",
  ],
  related: {
    beforeFirstLink: "Moving to a new office? We cable it as part of an ",
    firstLabel: "IT relocation",
    firstHref: "/it-relocation",
    betweenLinks: ". Need repairs or a rack tidy-up? See ",
    secondLabel: "cable rearrangement",
    secondHref: "/cable-rearrangement-issue-fixing-and-maintenance",
    after: ".",
  },
  image: officeAssets.standards,
  imageAlt: "Office patch panel with blue network patch cords and one orange cord",
};

const handover = {
  header: {
    tag: "Testing & handover",
    heading: "What You Receive\nat Handover",
    highlightLast: 2,
    subhead:
      "Your IT team or support provider can find, patch and move any point without tracing cable in the ceiling, and add desks later without guesswork.",
  } satisfies SectionHeaderData,
  checklist: [
    "A test result for every point",
    "One label on each outlet and its patch-panel port",
    "An outlet schedule matching points to desks and rooms",
    "Drawings of cable routes, floor boxes and the comms room",
    "Spare ports and rack space marked for growth",
  ],
  schedule: {
    title: "Example · Outlet schedule",
    label: "Handover record",
    columns: ["Outlet", "Location", "Panel port", "Route", "Test"],
    rows: [
      ["2.01-A", "Desk 01", "PP-1 / 01", "Floor box FB-01", "Pass"],
      ["2.01-B", "Desk 01", "PP-1 / 02", "Floor box FB-01", "Pass"],
      ["2.14-A", "Meeting room", "PP-1 / 27", "Floor box FB-06", "Pass"],
      ["AP-03", "Ceiling grid C4", "PP-2 / 05", "Ceiling", "Pass"],
    ],
    disclaimer:
      "*Illustrative format only, not a GS IT test report or a record of an installed office.",
  },
};

const pricing: PricingSectionData = {
  header: {
    tag: "Pricing",
    heading: "What Affects the Price\nof Office Cabling?",
    highlightLast: 3,
    subhead:
      "Every quotation is itemized, so you can see the cost of each part and compare offers line by line.",
  },
  factors: [
    [
      "01",
      "Number of points",
      "Desk, room and ceiling points, and Cat6 or Cat6A.",
    ],
    [
      "02",
      "Floor and ceiling",
      "Floor boxes, service poles or wall outlets, and how easy access is.",
    ],
    [
      "03",
      "Comms room",
      "Racks, patch panels and any fiber link to the riser.",
    ],
    [
      "04",
      "Timing",
      "Fit-out work is quickest; occupied offices may need after-hours work.",
    ],
  ],
  button: { text: "Request a quote", href: "#request" },
};

const testimonials: TestimonialItem[] = [
  {
    name: "Alissar Nasrallah",
    role: "Regional Marcomms Manager - Gulf Cryo",
    quote:
      "Caring team, looks out for what you want and makes sure to give you the outcome you want, quick, you'll find them next to you in critical moments.",
    image: "/assets/images/home/alissar.jpg",
    companyLogo: "/assets/images/home/gulf-cryo.svg",
    companyName: "Gulf Cryo",
    logoWidth: 70,
  },
  {
    name: "Karim El Shennawy",
    role: "Business Development Director",
    quote:
      "Global Surf proved to be talented group that delivered their project in excellent manner. They are responsive, and we trusted them day by day with more tasks and they continue to prove their capabilities.",
    image: "/assets/images/home/karim.jpg",
    companyLogo: "/assets/images/home/asgc.svg",
    companyName: "ASGC",
    logoWidth: 68,
  },
  {
    name: "Omar Mohammad Bin Dhaher Almheiri",
    role: "President - Prestige",
    quote:
      "We have a very good experience and relationship with your company that is highly professional. We would also like to mention the extra care we got from your team. We look forward to continuing this relationship for our combined success in the future.",
    companyLogo: "/assets/images/home/prestige.svg",
    companyName: "Prestige",
    logoWidth: 82,
  },
];

const whyChoose: WhyChooseSectionData = {
  header: {
    tag: "Why GS IT",
    heading: "Trusted by\n1,500+ UAE Businesses",
    highlightLast: 3,
    subhead:
      "Offices across Dubai use GS IT for cabling, networks and ongoing IT support.",
  },
  reasons: [
    {
      icon: "Users",
      title: "One team for cabling and IT",
      description:
        "The same company can set up your network, Wi-Fi, phones and IT support.",
      link: { text: "Wi-Fi", href: "/wifi-cabling" },
    },
    {
      icon: "Handshake",
      title: "Works with your fit-out team",
      description:
        "We plan with your space planner, fit-out contractor and building management.",
    },
    {
      icon: "FileText",
      title: "Clear, itemized quotes",
      description: "Points, outlets, comms room and timing priced separately.",
    },
    {
      icon: "Headset",
      title: "Support after move-in",
      description:
        "Extra points, desk moves and re-patching when your teams change.",
    },
  ],
  metrics: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
    { value: "98%", label: "Client Retention" },
    { value: "15-minute", label: "critical response under AMC" },
  ],
  testimonials,
};

const relatedServices: RelatedServicesSectionData = {
  header: {
    tag: "Related services",
    heading: "More Services for\nYour Office",
    highlightLast: 2,
  },
  intro: {
    beforeLink: "Office cabling is part of our",
    linkText: "structured cabling services",
    linkHref: "/structured-cabling-company",
    afterLink: ". These services are often planned alongside it.",
  },
  services: [
    [
      "Moving in",
      "New office IT setup",
      "Network, Wi-Fi, phones and IT ready for your first day.",
      "/new-office-it-setup-dubai",
    ],
    ["Wireless", "Wi-Fi cabling", "Cabling and PoE for every access point.", "/wifi-cabling"],
    ["Security", "CCTV cabling", "Camera runs cabled to SIRA rules.", "/cctv-cabling"],
    [
      "Meeting rooms",
      "Audio video cabling",
      "Displays, cameras and speakers in every room.",
      "/audio-video-cabling",
    ],
  ],
};

const faq = {
  faqHeaderData: {
    tag: "FAQs",
    heading: "Office Cabling Questions",
    highlightLast: 2,
  },
  variant: "default" as const,
  numberOfListLeft: 5,
  faqData: [
    {
      question: "What does office cabling include?",
      answer:
        "GS IT installs the network points at desks, meeting rooms and reception, ceiling points for Wi-Fi, cameras and door access, and the comms room rack, patch panels and link to the building riser. Every point is tested, labeled and recorded, and you receive an outlet schedule and drawings at handover.",
    },
    {
      question: "How many network points does each desk need?",
      answer:
        "Plan two points per desk. ANSI/TIA-568 calls for at least two outlets per work area, which covers a computer or dock and a phone or second device. Add points for meeting rooms, printers, screens, access points and cameras, plus about 10 to 20 percent spare for growth. We confirm the count from your floor plan.",
    },
    {
      question: "Should a new office use Cat6 or Cat6A?",
      answer:
        "Cat6A is the better choice for most new offices. It carries 10 Gb/s over the full 100-meter channel and handles the higher PoE power that access points, cameras and phones draw. Cat6 carries 10 Gb/s only to about 37 to 55 meters, so it suits desk points where 1 Gb/s is enough and budgets are tight.",
    },
    {
      question: "Floor boxes or wall outlets: which is better?",
      answer:
        "Wall outlets cost less and suit private offices, perimeter desks and printers. Floor boxes suit open-plan desks and meeting tables away from walls and can move when the layout changes, but they need a raised floor. On a solid slab, service poles or desk-mounted outlets fed from the ceiling are the usual alternative.",
    },
    {
      question: "When should the cabling contractor join an office fit-out?",
      answer:
        "As soon as the desk layout is agreed, before ceilings and partitions are built. Containment and cable go in at first fix while ceilings are open, and outlets are terminated at second fix after partitions and furniture. Joining later usually means opening ceilings, surface trunking or a delayed move-in.",
    },
    {
      question: "Do I need landlord approval for office cabling in Dubai?",
      answer:
        "Usually yes. Most Dubai buildings and free zones require a landlord or building-management NOC and a permit to work before cabling starts, and some fit-out manuals set cable and fire-stopping rules, such as JAFZA's low-smoke halogen-free cable requirement. We work to your building's fit-out manual and coordinate with building management.",
    },
    {
      question: "Can you add cabling to an office that is already in use?",
      answer:
        "Yes. We phase work in occupied offices and can schedule it after hours or at weekends. Existing cabling is audited and labeled first, cable that passes testing is kept, and new points or upgrades are added in stages, with work areas protected and cleaned after each session.",
    },
    {
      question: "Can we reuse the previous tenant's cabling?",
      answer:
        "Sometimes. We test and trace what is left, keep runs that pass and suit your new layout, and remove dead or unlabeled cable from the ceiling. Old Cat5e can serve some desk points, but it is rarely worth keeping for access points, and outlet positions often no longer match the new furniture plan.",
    },
    {
      question: "How long does office cabling take?",
      answer:
        "A typical 50-point, single-floor office takes two to three days to install plus a day for testing and labeling. Larger or multi-floor offices are phased, and in a fit-out the work is split between first fix and second fix. We give you a schedule that matches your fit-out program.",
    },
    {
      question: "How much does office cabling cost in Dubai?",
      answer:
        "The main factors are the number of points, Cat6 or Cat6A, outlet types and containment, ceiling or floor access, the comms room and racks, after-hours work in occupied offices, and building approvals. We start with a site survey or your floor plan and send an itemized quotation.",
    },
  ],
};

const contact: ContactSectionData = {
  image: officeAssets.contact,
  imageAlt: "Office cabling installation",
  tag: "Request a quote",
  heading: "Tell Us About Your Office.\nWe Will Plan the Cabling.",
  highlightLast: 5,
  description:
    "A floor plan helps, but it is not required. A few details about your office are enough to get started.",
  steps: [
    [
      "We review your requirement",
      "An engineer looks at your details and any plans you share.",
    ],
    [
      "Site survey, where needed",
      "We visit to check ceilings, floors and the comms room.",
    ],
    ["Itemized quotation", "You receive a clear quote and a proposed program."],
  ],
  callLabel: "Prefer to call?",
  phone: contactData.phone,
  phoneHref: contactData.phoneHref,
  formTitle: "What do you need?",
  formSubtitle: "Let's discuss your IT support needs",
  messageLabel: "Tell us more",
  messagePlaceholder: "Timeline, fit-out stage, number of floors",
  uploadLabel: "Floor plan",
  submitText: "Send inquiry",
  submitHref: "mailto:hello@gs-it.ae?subject=Office%20cabling%20quote",
  formFields: [
    { label: "Name*", type: "text" },
    { label: "Company*", type: "text" },
    { label: "Phone*", type: "tel" },
    { label: "Email*", type: "email" },
  ],
  emptyFileText: "No file chosen",
  uploadButtonText: "Upload file",
};

export const officeCablingData = {
  hero,
  overview: {
    header: overviewHeader,
    image: officeAssets.overview,
    imageAlt: "Open-plan office with cabled bench desks and monitors",
    services: overviewServices,
    outcomes: overviewOutcomes,
  },
  planning,
  fitout,
  standards,
  handover,
  pricing,
  whyChoose,
  relatedServices,
  faq,
  contact,
};

export type OfficePlanningData = typeof planning;
export type OfficeFitoutData = typeof fitout;
