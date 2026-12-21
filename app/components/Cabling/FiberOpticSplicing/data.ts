// Shared GS IT phone number; this file has its own local contactData section
import { contactData as siteContact } from "@/app/components/common/data";
import type { FeatureItem as HeroData } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import { testimonials } from "../CableRearrangement/data";

// Asset paths only — add the exported Figma images at these locations.
const assetRoot = "/assets/images/cabling/fiber-splicing";

export const fiberSplicingAssets = {
  heroDesktop: `${assetRoot}/hero-desktop.jpg`,
  heroMobile: `${assetRoot}/hero-mobile.jpg`,
  services: {
    fusion: `${assetRoot}/fusion-splicing.jpg`,
    termination: `${assetRoot}/fiber-termination.jpg`,
    testing: `${assetRoot}/loss-otdr-testing.jpg`,
    extending: `${assetRoot}/extending-rerouting.jpg`,
  },
  contact: `${assetRoot}/fiber-splicing-request.jpg`,
} as const;

const arrowIcon = "/assets/images/icons/fullarrow.svg";

/* ───────────── Hero ───────────── */
export const heroData: HeroData = {
  tag: "Fiber optic splicing · Dubai",
  heading: "Fiber Optic Splicing in Dubai",
  highlightLast: 2,
  bannercta: "Low-loss fiber joints for buildings, campuses and data rooms.",
  description:
    "GS IT fusion splices, terminates and tests the fiber that links your floors, buildings and data rooms, so every link is proven before it goes live.",
  backgroundImage: fiberSplicingAssets.heroDesktop,
  backgroundImageAlt: "Fiber cleaver holding a stripped optical fiber, with a yellow fiber cable on a steel bench",
  mobbanner: fiberSplicingAssets.heroMobile,
  mobbannerAlt: "Fiber cleaver holding a stripped optical fiber, with a yellow fiber cable on a steel bench",
  keypoints: ["Fusion splicing", "Termination", "Extending and rerouting", "Loss and OTDR testing"],
  buttons: [
    { text: "Request splicing", icon: arrowIcon, bgButton: "bg-primary", dark: true, href: "#request" },
    { text: "See our services", icon: arrowIcon, bgButton: "bg-white", dark: false, href: "#services" },
  ],
};

/* ───────────── Our fiber services ───────────── */
export const services = {
  header: {
    tag: "Our fiber services",
    heading: "Fiber Splicing Services,\n From Joint to Test Report",
    highlightLast: 5,
    subhead:
      "For fiber you own: risers, links between floors and buildings, warehouse and campus sites, and data rooms.",
  } satisfies SectionHeaderData,
  jobsLabel: "Typical jobs",
  services: [
    {
      image: fiberSplicingAssets.services.fusion,
      imageAlt: "Fusion splicing",
      title: "Fusion splicing",
      description: "Fibers welded together with an arc for the lowest possible loss.",
      jobs: ["New backbone and riser links", "Links between buildings", "Pigtails onto patch panels"],
    },
    {
      image: fiberSplicingAssets.services.termination,
      imageAlt: "Termination",
      title: "Termination",
      description: "Connectors fitted to each fiber, ready for switches and panels.",
      jobs: ["New fiber cable in a rack", "Changing connector types", "Replacing damaged connectors"],
    },
    {
      image: fiberSplicingAssets.services.testing,
      imageAlt: "Loss and OTDR testing",
      title: "Loss and OTDR testing",
      description: "Loss tests and OTDR traces that prove each fiber meets its budget.",
      jobs: ["Handover of new fiber", "Checking an existing link", "Checks before a speed upgrade"],
    },
    {
      image: fiberSplicingAssets.services.extending,
      imageAlt: "Extending and rerouting",
      title: "Extending and rerouting",
      description: "New cable spliced onto an existing link, then tested end to end.",
      jobs: ["Moving a rack or comms room", "Changes after a fit-out", "Joining a new building to the link"],
    },
  ],
};

/* ───────────── Benefits ───────────── */
export const benefits = {
  header: {
    tag: "Benefits",
    heading: "Why Splice Your Fiber\n Professionally?",
    highlightLast: 1,
    subhead:
      "A splice disappears once the tray is closed. How well it was made decides how the link performs for years.",
  } satisfies SectionHeaderData,
  button: { text: "Request splicing", href: "#request" },
  items: [
    {
      number: "01",
      title: "Full speed on every link",
      description: "Low-loss joints leave more margin for 10G and faster network equipment.",
    },
    {
      number: "02",
      title: "Fewer weak points",
      description: "One fused joint replaces extra connectors and patch cords along the route.",
    },
    {
      number: "03",
      title: "Joints that stay put",
      description: "Sleeved splices in closed trays are not disturbed by moves or cleaning.",
    },
    {
      number: "04",
      title: "Easy to change later",
      description: "Trays reopen to add, move or reroute fibers without new cable runs.",
    },
  ],
};

/* ───────────── How we work ───────────── */
export const processSteps = {
  header: {
    tag: "How we work",
    heading: "How a Splicing Job\n Is Delivered",
    highlightLast: 2,
    subhead:
      "From the first site visit to the test results, these are the six stages of every splicing job.",
  } satisfies SectionHeaderData,
  stats: [
    { value: "<0.1 dB", label: "Typical loss of a good fusion splice" },
    { value: "0.3 dB", label: "Maximum per splice under ANSI/TIA-568.3-E" },
    { value: "0.75 dB", label: "Maximum per connector pair under the same standard" },
  ],
  steps: [
    {
      number: "01",
      title: "Site survey",
      description: "We check the route, the patch panels and where each splice will sit.",
    },
    {
      number: "02",
      title: "Plan and quote",
      description: "Fiber count, splice locations and panel layout, with an itemized quote.",
    },
    {
      number: "03",
      title: "Prepare cable and panels",
      description:
        "Cable dressed into the panels and splice trays, with the jacket and buffer tubes removed.",
    },
    {
      number: "04",
      title: "Fusion splice",
      description:
        "Each fiber spliced, sleeved and checked against the splicer’s loss reading. A joint that reads high is redone.",
      chips: ["Strip", "Clean", "Cleave", "Fuse", "Sleeve"],
    },
    {
      number: "05",
      title: "Test every fiber",
      description: "Loss measured on each fiber, with OTDR traces where requested.",
    },
    {
      number: "06",
      title: "Label and hand over",
      description: "Ports labeled at both ends, with the test results for every fiber.",
    },
  ],
};

/* ───────────── Splice points ───────────── */
export const splicePoints = {
  header: {
    tag: "Splice points",
    heading: "Where Your Fiber\n Is Spliced",
    highlightLast: 2,
    subhead:
      "Most links have splices at both ends, and some have joints along the route. Each one is protected in a tray, labeled and included in the link test.",
  } satisfies SectionHeaderData,
  buttons: [
    { text: "Request splicing", href: "#request", primary: true },
    { text: siteContact.phone, href: siteContact.phoneHref },
  ],
  listTitle: "Three places we splice",
  points: [
    {
      number: "01",
      title: "In the patch panel",
      description: "Cable fibers spliced to pigtails in a splice tray, giving each fiber a connector.",
    },
    {
      number: "02",
      title: "In a joint enclosure",
      description: "Two cables joined inside a sealed closure, along a riser or between buildings.",
    },
    {
      number: "03",
      title: "On an existing link",
      description: "New cable spliced onto existing fiber to extend, reroute or add a building.",
    },
  ],
};

/* ───────────── Pricing (shared section) ───────────── */
export const priceHeader = {
  tag: "Pricing",
  heading: "What Affects the Price\nof Fiber Splicing?",
  highlightLast: 3,
  subhead:
    "We price after reviewing the route and the splice points. The quotation lists splicing, materials and testing separately.",
};

export const priceFactors = [
  ["01", "Fibers and splices", "How many fibers and joints the job needs."],
  ["02", "Cable and access", "Fiber type, risers, ducts, ceilings or outdoor routes."],
  ["03", "Testing level", "Loss tests only, or loss tests with OTDR traces."],
  ["04", "Number of locations", "Splice points in one room, or across floors and buildings."],
];

/* ───────────── Why GS IT + reviews (shared section) ───────────── */
export const whyHeader = {
  tag: "Why GS IT",
  heading: "Why Businesses Choose\nGS IT for Fiber Work",
  highlightLast: 5,
  subhead: "Businesses across Dubai use GS IT for fiber, cabling, networks and ongoing IT support.",
};

// Lucide icon names (rendered by the shared WhyChoose section).
export const reasons = [
  {
    icon: "Cable",
    title: "Fusion splicing, not shortcuts",
    description: "Permanent joints made with a fusion splicer and protected in trays.",
  },
  {
    icon: "BadgeCheck",
    title: "Every fiber tested",
    description: "Loss measured on each fiber before handover, not just a light check.",
  },
  {
    icon: "Layers",
    title: "Fiber and copper together",
    description: "The same team handles your structured cabling.",
    link: { text: "structured cabling", href: "/structured-cabling-company" },
  },
  {
    icon: "FileText",
    title: "Records you can use",
    description: "Test results and labels that speed up later changes.",
  },
];

export { testimonials };

/* ───────────── Related services (shared section) ───────────── */
export const relatedHeader = {
  tag: "Related services",
  heading: "Where Fiber\nIs Usually Needed",
  highlightLast: 3,
};

export const relatedServices = [
  // [category, title, description, page link]
  ["Racks", "Data center cabling", "Fiber between racks, rows and rooms.", "/data-center-cabling"],
  ["Sites", "Warehouse cabling", "Fiber to zone cabinets across large sites.", "/warehouse-cabling"],
  ["Floors", "Office cabling", "Fiber backbones between floors and comms rooms.", "/office-cabling"],
  ["Repairs", "Cable repair and rearrangement", "Damaged or untidy cabling fixed and re-labeled.", "/cable-rearrangement-issue-fixing-and-maintenance"],
];

/* ───────────── FAQs (answers from html/optic-fiber-splicing_4.html) ───────────── */
export const faqHeader = {
  tag: "FAQs",
  heading: "Fiber Splicing Questions",
  highlightLast: 3,
};

export const faqs = [
  {
    question: "What is fiber optic splicing?",
    answer:
      "Splicing joins two optical fibers so light passes from one to the other with very little loss. GS IT uses fusion splicing, where a splicer aligns the two fiber ends and welds them with an electric arc. It is used to connect new cables, extend or reroute runs, and fit connectors through pigtails.",
  },
  {
    question: "What is the difference between splicing and termination?",
    answer:
      "Splicing makes a permanent joint between two fibers. Termination puts a connector on the end of a fiber so it can plug into a patch panel, switch or media converter. Most fiber links use both: the cable is spliced to factory-made pigtails inside a patch panel, and the pigtails provide the connectors.",
  },
  {
    question: "How much signal loss does a splice add?",
    answer:
      "A good fusion splice usually adds well under 0.1 dB. The ANSI/TIA-568.3-E standard allows up to 0.3 dB per splice and 0.75 dB per connector pair. We measure every link after splicing, so you can see the actual loss against the budget for your equipment.",
  },
  {
    question: "What is an OTDR test?",
    answer:
      "An OTDR (optical time domain reflectometer) sends light pulses down a fiber and records what reflects back. The trace shows the length of the link and the position and loss of each splice, connector or break. We use it to verify new splices and to show where any high-loss point sits on the link.",
  },
  {
    question: "Should I choose fusion or mechanical splicing?",
    answer:
      "For permanent links, fusion splicing is the better choice. A fusion splice typically adds less than 0.1 dB of loss and is very stable over time. Mechanical splices join fibers inside a small alignment sleeve; they are quicker to make but usually add more loss, so they are mostly used for temporary or emergency joints.",
  },
  {
    question: "Where are the splices kept?",
    answer:
      "Inside splice trays, which sit in the fiber patch panel or in a joint enclosure along the route. Each splice is covered with a heat-shrink protection sleeve, and the fibers are coiled within the tray without tight bends. This keeps the joints protected from strain and lets them be reopened later for changes.",
  },
  {
    question: "Do you splice single-mode and multimode fiber?",
    answer:
      "Yes. We splice and terminate both single-mode (OS2) fiber, used for longer runs and links between buildings, and multimode (OM3 and OM4) fiber, used inside buildings and data rooms. Fibers of different types are not spliced together, because the mismatch causes high loss.",
  },
  {
    question: "Can you splice fiber that belongs to e& or du?",
    answer:
      "No. Fiber owned by a telecom operator is maintained by that operator, up to the termination point in your building. GS IT works on your own fiber: risers, links between floors and buildings, campus and warehouse sites, and data rooms.",
  },
  {
    question: "What do I receive after the work?",
    answer:
      "A test record for every fiber, showing the loss and length of each link, OTDR traces where they were requested, and the port labels used on each patch panel. The record helps with future changes and with checking the link later.",
  },
  {
    question: "How much does fiber splicing cost?",
    answer:
      "It depends on the number of fibers and splices, the cable type, access to the splice locations, the number of splice locations and the level of testing. We price after reviewing the route, and the quotation lists splicing, materials and testing separately.",
  },
];

/* ───────────── Request fiber work (shared contact section) ───────────── */
export const contactData = {
  image: fiberSplicingAssets.contact,
  imageAlt: "Gloved hand inserting a yellow fiber cleaning stick into a blue multi-fiber connector",
  tag: "Request fiber work",
  heading: "Tell Us About Your Fiber.\nWe Will Splice and Test It.",
  description: "A route description or drawing helps, but it is not required.",
  steps: [
    ["We review your details", "An engineer checks the route, fiber type and number of fibers."],
    ["Site check", "We inspect the route, splice points and existing panels."],
    ["Quotation and schedule", "You receive an itemized quote and a time to do the work."],
  ],
  callLabel: "Prefer to call?",
  phone: siteContact.phone,
  phoneHref: siteContact.phoneHref,
  formTitle: "What do you need?",
  formSubtitle: "Let's discuss your IT support needs",
  messageLabel: "Tell us more",
  messagePlaceholder: "Timeline, fit-out stage, number of floors",
  uploadLabel: "Floor plan",
  submitText: "Send inquiry",
  submitHref: "mailto:hello@gs-it.ae?subject=Fiber%20splicing%20request",
};
