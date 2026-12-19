import { portfolioFormatted, contactData, portfolioData } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import type { PricingSectionData } from "@/app/components/CablingServicePage/types";
import { testimonials } from "../CableRearrangement/data";

// Asset paths only — add the exported Figma images at these locations.
const assetRoot = "/assets/images/cabling/telephone";

export const telephoneCablingAssets = {
  heroDesktop: `${assetRoot}/hero-desktop.jpg`,
  heroMobile: `${assetRoot}/hero-mobile.jpg`,
  explainer: `${assetRoot}/telephone-cabling-explained.jpg`,
  explainerMobile: `${assetRoot}/telephone-cabling-explained-mobile.jpg`,
  services: {
    ipPhoneDesk: `${assetRoot}/ip-phone-cabling-desk.jpg`,
    meetingRoomDect: `${assetRoot}/meeting-room-dect-points.jpg`,
    commsRoomVoiceFrame: `${assetRoot}/comms-room-voice-frame.jpg`,
    analogueLines: `${assetRoot}/analogue-lines-fax-alarm-lift.jpg`,
    officeMoves: `${assetRoot}/office-moves-extension-changes.jpg`,
    systemChangeover: `${assetRoot}/phone-system-changeover-cabling.jpg`,
  },
  // Placeholder until the interactive call-route diagram (HTML/SVG) is provided.
  phoneSystems: {
    ipCloud: `${assetRoot}/ip-cloud-phones.jpg`,
    analogue: `${assetRoot}/analogue-lines.jpg`,
    digital: `${assetRoot}/digital-proprietary-phones.jpg`,
  },
  relatedServices: `${assetRoot}/related-services-telephone-cabling.png`,
  contact: `${assetRoot}/telephone-cabling-request.jpg`,
  contactMobile: `${assetRoot}/telephone-cabling-request-mobile.jpg`,
} as const;

const arrowIcon = "/assets/images/icons/fullarrow.svg";

// Confirm these routes before going live.
const links = {
  ipPhoneSolutions: "/ip-telephone-solutions-dubai",
  officeCabling: "/office-cabling",
  cableRearrangement: "/cable-rearrangement-issue-fixing-and-maintenance",
  structuredCabling: "/structured-cabling-company",
};

/* ───────────── Hero ───────────── */
const hero: FeatureItem = {
  tag: "Telephone cabling services · Dubai",
  heading: "Telephone Cabling in Dubai",
  highlightLast: 2,
  subheading: "Every extension wired, powered and mapped, from the line to the desk.",
  description:
    "GS IT installs the cabling behind business phones: Cat6 to every desk and meeting room, the PoE switch and UPS that keep phones powered, the voice frame where the operator line lands, and the analogue lines your fax, alarm or lift still need.",
  backgroundImage: telephoneCablingAssets.heroDesktop,
  backgroundImageAlt: "Office desk phone in front of a telecom rack with blue patch cables",
  mobbanner: telephoneCablingAssets.heroMobile,
  mobbannerAlt: "Office desk phone in front of a telecom rack with blue patch cables",
  buttons: [
    {
      text: "Send your phone list",
      icon: arrowIcon,
      bgButton: "bg-primary",
      dark: true,
      href: "#request",
    },
    {
      text: "Follow a call to the desk",
      icon: arrowIcon,
      bgButton: "bg-white",
      dark: false,
      href: "#call-route",
    },
  ],
  points: [
    { value: "Any system", desc: "IP, cloud or analogue" },
    { value: "PoE + UPS", desc: "phones on in a power cut" },
    { value: "1 map", desc: "for every extension" },
  ],
};

/* ───────────── Telephone cabling explained ───────────── */
const explainer = {
  header: {
    tag: "Telephone cabling explained",
    heading: "The Phone System Gets Chosen.\nThe Cabling Makes It Ring.",
    highlightLast: 5,
    subhead:
      "Whichever phones you buy, each one needs a planned, powered and labelled connection. That connection is this service.",
  } satisfies SectionHeaderData,
  image: telephoneCablingAssets.explainer,
  imageMobile: telephoneCablingAssets.explainerMobile,
  imageAlt: "IP desk phone beside an Ethernet cable with exposed twisted pairs",
  paragraphs: [
    "Telephone cabling is the wiring that connects every phone, fax and alarm line back to the phone system and the operator line.",
    "In a modern office that means Cat6 runs to each phone, a PoE switch to power them, and a voice frame for the analogue lines that remain.",
    "The phone system can sit in your comms room or in the cloud. Either way the desk cabling is the same, so it can go in during the fit-out, before the phones are chosen, and stay useful when the system changes.",
    "GS IT cables new offices, moves and adds extensions in working offices, and prepares the cabling when a business changes phone system. It sits within our structured cabling services.",
  ],
  boldLead:
    "Telephone cabling is the wiring that connects every phone, fax and alarm line back to the phone system and the operator line.",
  links: {
    structuredCabling: {
      text: "structured cabling services",
      href: links.structuredCabling,
    },
  },
  callout: {
    text: "Phones, IP PBX and cloud phone systems are supplied and configured through our IP phone solutions team. This page covers the cabling they run on.",
    links: [{ text: "IP phone solutions", href: links.ipPhoneSolutions }],
  },
};

/* ───────────── What we provide ───────────── */
const services = {
  header: {
    tag: "What we provide",
    heading: "Telephone Cabling Services\n From the Line to Every Desk",
    highlightLast: 6,
    subhead:
      "Six cabling services that cover every phone and line in the office, quoted as one itemised scope alongside your data cabling.",
  } satisfies SectionHeaderData,
  services: [
    {
      image: telephoneCablingAssets.services.ipPhoneDesk,
      imageAlt: "IP phone cabling to a desk",
      kind: "Desk",
      title: "IP phone cabling to every desk",
      description:
        "One Cat6 run from each desk phone outlet back to the comms room, with a separate data outlet where the computer needs full speed.",
      includes: "Desk outlets, Cat6 runs, patch-panel termination.",
    },
    {
      image: telephoneCablingAssets.services.meetingRoomDect,
      imageAlt: "Conference phone in a meeting room",
      kind: "Meeting room",
      title: "Meeting-room & DECT points",
      description:
        "Outlets for conference phones in floor boxes or walls, and ceiling or wall points for DECT bases that serve cordless handsets.",
      includes: "Floor boxes, positions agreed with the phone vendor.",
    },
    {
      image: telephoneCablingAssets.services.commsRoomVoiceFrame,
      imageAlt: "Comms room rack with patch panel and voice frame",
      kind: "Comms room",
      title: "Comms room & voice frame",
      description:
        "The end every extension returns to: patch panel, PoE switch and UPS, plus the voice frame where the operator’s copper lines land.",
      includes: "Rack, PoE switch, UPS, LSA/Krone frame, operator box link.",
    },
    {
      image: telephoneCablingAssets.services.analogueLines,
      imageAlt: "Analogue telephone line for fax, alarm and lift",
      kind: "Analogue",
      title: "Analogue lines for fax, alarm & lift",
      description:
        "Single-pair lines kept or added for equipment that still needs them, run from the frame to each device.",
      includes: "Line list, frame pairs, coordination with alarm and lift contractors.",
    },
    {
      image: telephoneCablingAssets.services.officeMoves,
      imageAlt: "Office move with telephone extension changes",
      kind: "Moves",
      title: "Office moves & extension changes",
      description:
        "Phones moved with teams, new extensions added and dead lines removed in a working office, usually after hours.",
      includes: "Repatching, new runs, updated extension map.",
    },
    {
      image: telephoneCablingAssets.services.systemChangeover,
      imageAlt: "Phone system changeover cabling",
      kind: "Changeover",
      title: "Phone system changeover cabling",
      description:
        "Cabling prepared when you move from an old PBX or digital phones to IP or cloud: what is reused, what is replaced, what stays analogue.",
      includes: "Survey, cable tests, replacement runs, cut-over support.",
    },
  ],
};

/* ───────────── How a call reaches the desk (Telephone-specific section) ───────────── */
const callRoute = {
  header: {
    tag: "How a call reaches the desk",
    heading: "Follow a Call\n From the Line to the Desk",
    highlightLast: 6,
    subhead:
      "Every phone depends on three parts of the cabling: the run to the desk, the comms room, and the analogue lines that remain. Select one to see its route.",
  } satisfies SectionHeaderData,
  diagram: {
    ariaLabel:
      "Isometric cut-away of an office floor. The operator line arrives at the comms room and ends at the operator box and voice frame on the wall. The rack holds the patch panel, PoE switch, IP-PBX, voice patch panel and UPS. Cat6 runs go from the rack through the ceiling tray and down service poles to IP phones on each desk, through a floor box to the meeting-room conference phone, and to the reception phone. Teal analogue pairs run from the voice frame to the alarm panel and the fax.",
    figureTitle: "Illustrative office",
    figureSubtitle: "Phone runs + comms room",
    allLabel: "All cabling",
    legend: [
      { key: "device", label: "Phone or device" },
      { key: "route", label: "Cat6 run" },
      { key: "analogue", label: "Analogue pair" },
      { key: "operator", label: "Operator line" },
      { key: "label", label: "Extension label" },
    ],
  },
  areas: [
    {
      id: "1",
      number: "01",
      title: "Desk & meeting-room phones",
      chip: "Desk phones",
      description:
        "Cat6 from the patch panel runs through the ceiling tray and down a service pole or wall to each desk outlet. Conference phones are fed through a floor box under the table. Most IP phones take PoE, so no power adapter sits on the desk.",
    },
    {
      id: "2",
      number: "02",
      title: "Comms room & operator line",
      chip: "Comms room",
      description:
        "The operator’s line ends at the operator box and voice frame on the wall. The rack holds the patch panel, PoE switch, the IP-PBX when the system is on site, and a UPS so the phones stay up in a power cut.",
    },
    {
      id: "3",
      number: "03",
      title: "Analogue lines",
      chip: "Analogue lines",
      description:
        "Fax machines, some alarm panels and lift phones still need a single analogue pair. These run from the voice frame, or from an adapter with a cloud system, and are agreed with the alarm or lift company.",
    },
  ],
} as const;

/* ───────────── Phone system and cabling ───────────── */
const phoneSystems = {
  header: {
    tag: "Phone system and cabling",
    heading: "Which Phone System,\n Which Cabling?",
    highlightLast: 2,
    subhead:
      "Most new offices choose IP or cloud phones. Analogue and older digital lines are planned around what they still connect.",
  } satisfies SectionHeaderData,
  columns: ["Phone system", "Cabling we install", "What we plan for"],
  rows: [
    {
      image: telephoneCablingAssets.phoneSystems.ipCloud,
      imageAlt: "Row of modern IP desk phones with colour screens",
      signal: "IP & cloud phones",
      cabling:
        "Cat6 run per phone outlet to a patch panel and PoE switch. The same cabling serves an on-site IP-PBX or a cloud system.",
      limits: "PoE budget for every phone, 100 m limit, UPS on the switch and router.",
    },
    {
      image: telephoneCablingAssets.phoneSystems.analogue,
      imageAlt: "Black analogue desk telephone",
      signal: "Analogue lines",
      cabling:
        "Single pair per line from the voice frame, on Cat6 outlets or existing telephone cable, for fax, alarm, lift and basic handsets.",
      limits:
        "Which devices must stay analogue; agree alarm and lift lines with their contractors.",
    },
    {
      image: telephoneCablingAssets.phoneSystems.digital,
      imageAlt: "Multi-line digital desk phone on an office desk",
      signal: "Digital (proprietary) phones",
      cabling:
        "Existing pairs to the old PBX kept running until the cut-over, then replaced or reused as Cat6 runs for IP phones.",
      limits: "Maker-specific wiring; plan a phased changeover, not a one-day switch.",
    },
  ],
  note: {
    title: "One cable per desk, or two?",
    description:
      "An IP phone can pass the network through to the computer on one cable. For new fit-outs we still install a separate outlet for the computer, so it keeps full speed and one fault does not take both offline.",
  },
};

/* ───────────── When to call us ───────────── */
const whenToCall = {
  header: {
    tag: "When to call us",
    heading: "New Office or\n New Phone System?",
    highlightLast: 3,
    subhead:
      "Telephone cabling work usually starts with one of these six moments. Tell us which one applies and we will plan the cabling around it.",
  } satisfies SectionHeaderData,
  items: [
    {
      number: "01",
      title: "Moving into a new office",
      description:
        "Cable phones with the data during fit-out, while ceilings are open and before the phones are chosen.",
    },
    {
      number: "02",
      title: "Switching to IP or cloud phones",
      description:
        "Test the existing cable, reuse what passes and replace old voice-grade runs.",
    },
    {
      number: "03",
      title: "Adding a team or a floor",
      description:
        "New extensions, a bigger PoE switch and a fibre link if the new floor has its own rack.",
    },
    {
      number: "04",
      title: "Old PBX or digital phones failing",
      description:
        "Keep the old lines running while the new cabling is prepared for a planned cut-over.",
    },
    {
      number: "05",
      title: "Dead lines and unknown pairs",
      description:
        "Trace the frame, remove dead pairs and label what is left, so faults stop taking hours.",
    },
    {
      number: "06",
      title: "Fax, alarm or lift line to keep",
      description:
        "List the lines that must stay analogue and agree them before anything is disconnected.",
    },
  ],
  buttons: [
    {
      text: "Discuss your project",
      href: "#request",
      style: "primary" as const,
    },
  ],
};

/* ───────────── How it is delivered ───────────── */
const delivery = {
  header: {
    tag: "How it is delivered",
    heading: "From Phone List\n to Ringing Extensions",
    highlightLast: 3,
    subhead:
      "Phones go live on the day only when the operator, the phone vendor and the cabling are planned together.",
  } satisfies SectionHeaderData,
  steps: [
    {
      label: "Input",
      title: "Phone list & floor plan",
      description:
        "Desks, meeting rooms, DECT, fax, alarm and lift lines, and whether the phone system is on site or cloud.",
    },
    {
      label: "GS IT",
      title: "Coordinate the parties",
      description:
        "Operator handover point, phone vendor, alarm and lift contractors, and the building’s access rules.",
    },
    {
      label: "GS IT",
      title: "Cable & terminate",
      description:
        "Desk and meeting-room outlets, patch panel, voice frame and analogue pairs installed and terminated.",
    },
    {
      label: "GS IT",
      title: "Test, power & patch",
      description:
        "Every run tested, PoE checked on each phone port, UPS confirmed and extensions patched.",
    },
    {
      label: "Handover",
      title: "Phones go live",
      description:
        "Your phone provider connects the system, and you receive the extension map and test results.",
    },
  ],
};

/* ───────────── Testing & handover ───────────── */
const handover = {
  header: {
    tag: "Testing & handover",
    heading: "Every Extension Tested.\nEvery Line Mapped.",
    highlightLast: 3,
    subhead:
      "Before the phones are connected, each run is tested and matched to its extension. When someone moves desk or a line goes dead, your team finds it on the map instead of in the ceiling.",
  } satisfies SectionHeaderData,
  // Ordered row by row for the 2-column grid (Figma: left column 1-3, right column 4-5).
  checklist: [
    "Every Cat6 run tested and recorded",
    "PoE checked on each phone’s switch port",
    "Analogue lines tested from frame to device",
    "Outlets, panel ports and frame pairs labelled",
    "One extension map handed to your phone provider",
  ],
  schedule: {
    title: "Example · Extension map",
    label: "Handover record",
    columns: ["Ext.", "Location", "Outlet", "Panel / frame", "Switch", "Test"],
    rows: [
      ["201", "Reception", "D-01", "PP-1 / 01", "SW-1 / 01", "Pass"],
      ["214", "Sales desk 14", "D-14", "PP-1 / 14", "SW-1 / 14", "Pass"],
      ["250", "Board room", "FB-02", "PP-1 / 31", "SW-1 / 31", "Pass"],
      ["Fax", "Admin", "A-03", "VF-1 / 03", "Analogue", "Pass"],
    ],
    disclaimer:
      "*Illustrative format only, not a GS IT test report or a record of an installed system.",
  },
};

/* ───────────── Cost & quotation ───────────── */
const pricing: PricingSectionData = {
  header: {
    tag: "Cost & quotation",
    heading: "What Affects the Cost\n of Telephone Cabling?",
    highlightLast: 3,
    subhead:
      "Send your floor plan and phone list and we will price each of these four items separately, so the quote shows exactly what you are paying for.",
  },
  factors: [
    [
      "01",
      "Phones & outlets",
      "The number of desk, meeting-room and DECT points, and how far each is from the comms room.",
    ],
    [
      "02",
      "Comms-room equipment",
      "Patch panel, PoE switch, voice frame and UPS, priced separately when they are part of the scope.",
    ],
    [
      "03",
      "Analogue lines kept",
      "Fax, alarm and lift lines that need their own pairs and coordination with other contractors.",
    ],
    [
      "04",
      "Empty or working office",
      "Open ceilings in a fit-out are quickest. Occupied offices may need after-hours work.",
    ],
  ],
  button: { text: "Request an itemised quote", href: "#request" },
};

/* ───────────── Related services ───────────── */
// Order: [left top, left bottom, centre, right top, right bottom]
const relatedServices = {
  header: {
    tag: "Related services",
    heading: "Cabling Is One Part\n of a Working Phone System",
    highlightLast: 5,
  },
  intro:
    "Phones, the rest of the office network and later changes are separate services. Use them together, or bring us in for the cabling only.",
  nodes: [
    {
      category: "Phone system",
      title: "IP phone solutions",
      description: "IP phones, IP PBX and cloud phone systems, supplied and set up.",
      href: links.ipPhoneSolutions,
    },
    {
      category: "Office network",
      title: "Office cabling",
      description: "Data outlets for desks, rooms and shared devices.",
      href: links.officeCabling,
    },
    {
      category: "Telephone cabling",
      title: "Telephone cabling",
      description: "Every extension, from the operator line to the desk",
      image: telephoneCablingAssets.relatedServices,
      href: "/telephonic-cabling",
    },
    {
      category: "Changes",
      title: "Cable rearrangement",
      description: "Moves, repatching and fault fixing in working offices.",
      href: links.cableRearrangement,
    },
    {
      category: "Infrastructure",
      title: "Structured cabling",
      description: "Data, voice and fibre for the whole building.",
      href: links.structuredCabling,
    },
  ],
};

/* ───────────── Client reviews (shared testimonials) ───────────── */
const reviews = {
  header: {
    tag: "Client Reviews",
    heading: `Trusted by\n ${portfolioFormatted.clients}+ Dubai Businesses`,
    highlightLast: 3,
    subhead:
      "Here is how UAE businesses describe working with GS IT on their IT, cabling and communications projects.",
  } satisfies SectionHeaderData,
  metrics: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
    { value: "98%", label: "Client Retention" },
    { value: "15-minute", label: "critical response under AMC" },
  ],
  testimonials,
};

/* ───────────── FAQs (answers to be added — Figma only has the first one) ───────────── */
const faq = {
  faqHeaderData: {
    tag: "FAQs",
    heading: "Telephone Cabling Questions",
    highlightLast: 2,
  },
  variant: "default" as const,
  numberOfListLeft: 9,
 faqData: [
  {
    question: "What is telephone cabling?",
    answer: "Telephone cabling is the wiring that connects every phone, fax and alarm line in a building back to the phone system and the operator line. In a modern office it is mostly Cat6 runs from each desk to a patch panel and PoE switch, plus a voice frame for any analogue lines that remain.",
  },
  {
    question: "What cable do IP phones need?",
    answer: "IP phones use the same Cat6 network cabling as computers: one solid-copper run from the desk outlet to a patch panel and switch in the comms room, within the 100-metre Ethernet limit. Because any port can carry voice or data, the same cabling stays useful if you change phone system later.",
  },
  {
    question: "Can one cable serve both the phone and the computer?",
    answer: "Yes. Most IP phones have a second network port, so the computer can plug into the phone and share one cable. For new fit-outs we still recommend separate outlets: it keeps the computer at full speed if the phone port is slower, and one fault does not take both offline.",
  },
  {
    question: "Do IP phones need a power adapter?",
    answer: "Usually not. Most desk IP phones take power over the network cable (PoE) from the switch in the comms room, and draw only a few watts. Conference phones and DECT bases may need more or use their own adapter. We size the PoE switch from your phone list so every port has power.",
  },
  {
    question: "Will our phones work during a power cut?",
    answer: "Only if the equipment they depend on stays powered. PoE phones go off when the switch loses power, so the switch, the on-site phone system and the internet router need a UPS. With a cloud phone system, the router and internet line must stay up as well. We size the UPS for that equipment.",
  },
  {
    question: "What is a voice frame, or Krone frame?",
    answer: "A voice frame is a wall-mounted block of disconnection modules, often called a Krone or LSA frame, where telephone pairs are terminated and cross-connected. It is where the operator's copper lines and any analogue extensions meet, and it lets each line be tested or moved without re-cabling.",
  },
  {
    question: "Does a cloud phone system change the cabling?",
    answer: "The desk cabling stays the same: one Cat6 run per phone to a PoE switch. What changes is the comms room. There is no PBX in the rack; phones reach the cloud system through your router and internet line, so internet capacity and router power become more important. Analogue devices need an adapter.",
  },
  {
    question: "Can old telephone cabling be reused for IP phones?",
    answer: "Cat5e or Cat6 runs that test well can normally carry IP phones. Older voice-grade cable such as Cat3 or multi-pair telephone cable can carry analogue lines only, not Ethernet. We test and map the existing cabling first, reuse what passes and replace the rest, so you pay only for new runs.",
  },
  {
    question: "Do offices still need analogue telephone lines?",
    answer: "Some equipment still does: fax machines, some fire and intruder alarm panels, lift emergency phones and older franking machines. Before an upgrade we list these lines and agree with the alarm or lift company whether they stay analogue, move to an adapter or need a different connection.",
  },
  {
    question: "Who connects the operator line?",
    answer: "The operator, etisalat or du, brings its line to the handover point in the building or your comms room. We cable from that point: the operator box, the voice frame or router, and every extension beyond it. We coordinate dates with the operator so phones and internet go live together.",
  },
  {
    question: "Can you cable a new office before the phone system is chosen?",
    answer: "Yes. Because IP phones use standard network cabling, desk outlets, the patch panel and the switch can be installed during the fit-out and work with whichever IP or cloud phone system you choose. Only analogue lines and the PoE budget need the final device list, which can follow later.",
  },
  {
    question: "How many phone points does an office need?",
    answer: "Plan one network outlet for each desk phone, one per meeting-room conference phone, one per DECT base and one at reception, plus any analogue fax or alarm lines. Most offices also add 10 to 20 percent spare outlets so new desks and phones do not need new cabling.",
  },
  {
    question: "What do we receive at handover?",
    answer: "You receive test results for every network run, an extension map that links each phone or line to its outlet, patch-panel port, switch port or frame pair, and labelled outlets and panels. Your phone system provider and IT team can use the map to move or add extensions without tracing cable.",
  },
  {
    question: "How long does telephone cabling take?",
    answer: "It depends on the number of extensions and whether the office is empty or occupied. A typical small office is usually cabled in a few days, and larger or multi-floor projects take one to two weeks. Work in occupied offices can be scheduled after hours to avoid disruption.",
  },
  {
    question: "How much does telephone cabling cost in Dubai?",
    answer: "The main factors are the number of phone and data outlets, cable distance to the comms room, comms-room equipment such as the frame, patch panel, PoE switch and UPS, the analogue lines kept, and whether work is after hours. We survey or review your floor plan and send an itemised quotation.",
  },
  {
    question: "Do you supply the phones and phone system as well?",
    answer: "This page covers the cabling. GS IT's IP phone solutions team supplies and configures IP phones, on-site IP PBX and cloud phone systems, so cabling, phones and set-up can be delivered as one project, or we can cable for another provider.",
  },
  {
    question: "Do you support the telephone cabling after installation?",
    answer: "Yes. We move, add and repatch extensions when teams change, fault-find dead phones and lines, and keep the extension map up to date. Ongoing support can be included in a GS IT support contract, with remote help and on-site visits as agreed.",
  },
  {
    question: "Is fibre used in telephone cabling?",
    answer: "Fibre usually carries the operator's line into the building and links comms rooms on different floors. The connection to each phone is still copper, because phones need PoE. In a multi-floor office we use fibre between floors and Cat6 from each floor's rack to the desks.",
  },
],
};

/* ───────────── Start with the phone list (CTA) ───────────── */
const contact = {
  image: telephoneCablingAssets.contact,
  mobileImage: telephoneCablingAssets.contactMobile,
  imageAlt: "Telephone cabling patch panel",
  tag: "Start with the phone list",
  heading: "Send Us Your Floor Plan and Phone List.\nWe Will Cable Every Extension.",
  highlightLast: 13,
  description:
    "New office, a move, more extensions or a new phone system: share what you have and we will come back with a cabling plan and an itemised quote.",
  // Column-first order (2 rows): left column 1-2, right column 3-4.
  points: [
    "Number of desk and meeting-room phones",
    "Comms room location",
    "On-site or cloud phone system",
    "Fax, alarm or lift lines to keep",
  ],
  button: {
    text: "Send your phone list",
    href: "mailto:hello@gs-it.ae?subject=Telephone%20cabling%20-%20floor%20plan%20and%20phone%20list",
  },
  phone: contactData.phone,
  phoneHref: contactData.phoneHref,
};

export const telephoneCablingData = {
  hero,
  explainer,
  services,
  callRoute,
  phoneSystems,
  whenToCall,
  delivery,
  handover,
  pricing,
  relatedServices,
  reviews,
  faq,
  contact,
};

export type TelephoneCablingData = typeof telephoneCablingData;
