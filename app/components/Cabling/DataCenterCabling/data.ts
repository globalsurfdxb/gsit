// Shared GS IT phone number; this file has its own local contactData section
import { contactData as siteContact, portfolioData } from "@/app/components/common/data";
import type { ComponentProps } from "react";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import type {
  ContactSectionData,
  WhyChooseSectionData,
} from "@/app/components/CablingServicePage/types";
import { testimonials } from "@/app/components/Cabling/CableRearrangement/data";
import type Pricing from "@/app/components/CablingServicePage/Sections/Pricing";
import type RelatedServices from "@/app/components/CablingServicePage/Sections/RelatedServices";
import type FaqSection from "@/app/components/common/Faq/FaqSection";

type PricingData = ComponentProps<typeof Pricing>["data"];
type RelatedServicesData = ComponentProps<typeof RelatedServices>["data"];
type FaqData = ComponentProps<typeof FaqSection>;

const assetRoot = "/assets/images/cabling/data-center";

export const dataCenterAssets = {
  heroDesktop: `${assetRoot}/hero-desktop.jpg`,
  heroMobile: `${assetRoot}/hero-mobile.jpg`,
  overview: `${assetRoot}/overview.jpg`,
  standards: `${assetRoot}/standards.jpg`,
  contact: `${assetRoot}/contact.jpg`,
};

const heroData: FeatureItem = {
  tag: "Data center cabling services · Dubai",
  heading: "Data Center Cabling in Dubai",
  highlightLast: 0,
  subheading: "Clean, labeled cabling for server rooms and data halls.",
  description:
    "GS IT installs the fiber and copper links between your racks, keeps them tidy and clear of the cooling, and labels every port. In live rooms we work in agreed time windows, so your systems keep running.",
  backgroundImage: dataCenterAssets.heroDesktop,
  backgroundImageAlt: "GS IT engineer connecting patch cords in a data center rack",
  mobbanner: dataCenterAssets.heroMobile,
  mobbannerAlt: "GS IT engineer connecting patch cords in a data center rack",
  keypoints: [
    "New server rooms",
    "Data hall expansions",
    "Colocation cages",
    "Live room re-cabling",
  ],
  buttons: [
    {
      text: "Request a survey",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#request",
    },
    {
      text: "See what we install",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#what-we-install",
    },
  ],
};

const overviewHeader: SectionHeaderData = {
  tag: "What we provide",
  heading: "What GS IT Installs\nin Your Data Room",
  highlightLast: 4,
  subhead:
    "The physical links your servers, storage and network run on, installed so they are easy to trace and expand.",
};

const overviewServices = [
  {
    title: "Rack-to-rack links",
    description: "Fiber and copper between server and network racks.",
  },
  {
    title: "Patch panels and cable management",
    description: "Correct-length cords and managers, so racks stay tidy.",
  },
  {
    title: "Labels and port maps",
    description: "One ID for every port and cable, recorded in drawings.",
  },
  {
    title: "Fiber backbone",
    description: "Links to other rooms, floors and the building telecom room.",
  },
  {
    title: "Overhead pathways",
    description: "Trays above the racks, clear of the cooling.",
  },
  {
    title: "Changes and clean-ups",
    description: "New links, moves and old cable removed in live rooms.",
  },
];

const planningHeader: SectionHeaderData = {
  tag: "Planning",
  heading: "Which Room\nAre We Cabling?",
  highlightLast: 3,
  subhead:
    "Pick the one closest to yours. Each needs a different amount of cabling, so you only pay for what your room needs.",
};

const roomPlans = [
  {
    name: "Server room",
    size: "1–10 racks",
    location: "in an office building",
    installations: [
      "One network rack with patch panels",
      "Links to each server rack",
      "Connection from the building riser",
    ],
    button: "Plan my server room",
  },
  {
    name: "Data hall",
    size: "Rows of racks",
    location: "in a dedicated room",
    installations: [
      "A network rack for each row",
      "Fiber backbone between rows",
      "Overhead trays along every row",
    ],
    button: "Plan my data hall",
  },
  {
    name: "Colocation cage",
    size: "Your racks",
    location: "in a provider’s facility",
    installations: [
      "Cabling between your racks",
      "Panels ready for the provider’s links",
      "Work under the operator’s rules",
    ],
    button: "Plan my cage",
  },
];

const standardsHeader: SectionHeaderData = {
  tag: "Installation standards",
  heading: "Built for Airflow,\nDensity and Change",
  highlightLast: 3,
  subhead:
    "Data rooms change often and depend on cooling. Our cabling stays tidy through years of changes and keeps air moving.",
};

const standardsItems = [
  {
    icon: "Wind",
    title: "Airflow",
    description:
      "Cable runs overhead and in rack managers, never across vents or the back of servers.",
  },
  {
    icon: "Layers3",
    title: "Full racks",
    description:
      "Correct-length cords and managers keep busy racks tidy and easy to work on.",
  },
  {
    icon: "Cable",
    title: "Power and data apart",
    description: "Separate routes, so changes to one never disturb the other.",
  },
  {
    icon: "ChartNoAxesColumnIncreasing",
    title: "Room to grow",
    description:
      "Spare tray space, panel positions and fibers for the next racks.",
  },
];

const deliveryHeader: SectionHeaderData = {
  tag: "How we deliver",
  heading: "Installed Without\nTaking the Room Down",
  highlightLast: 4,
  subhead:
    "New rooms are cabled before equipment arrives. Live rooms are changed step by step, with your team in control of every window.",
};

const deliverySteps = [
  {
    title: "Survey",
    description: "We check racks, live ports, cooling and existing labels.",
  },
  {
    title: "Design & quote",
    description: "Links, routes and lengths planned, with an itemized quote.",
  },
  {
    title: "Change plan",
    description: "Time windows and method agreed with your team.",
  },
  {
    title: "Install",
    description: "Links installed or moved in the agreed windows.",
  },
  {
    title: "Test & document",
    description: "Every link tested, labeled and added to the port map.",
  },
];

const liveRoomRules = [
  "Work only in agreed change windows",
  "Never both sides of a redundant link at once",
  "Abandoned cable removed, not left in trays",
  "Port map updated before each window closes",
];

const handoverHeader: SectionHeaderData = {
  tag: "Testing & handover",
  heading: "Every Port Named,\nEvery Link Mapped",
  highlightLast: 3,
  subhead:
    "Your team can trace any connection on paper before touching a rack, which makes changes faster and outages shorter.",
};

const handoverChecklist = [
  "Test results for every copper and fiber link",
  "One ID on each rack, panel, port and cable",
  "Port map from end to end of every link",
  "Rack drawings showing panels, managers and spare space",
  "Records updated after every change we make",
];

const pricingData: PricingData = {
  header: {
    tag: "Pricing",
    heading: "What Affects the Price\nof Data Center Cabling?",
    highlightLast: 3,
    subhead:
      "We price after a survey. The quotation lists racks, links, pathways and labor separately, so each line can be checked and compared.",
  },
  factors: [
    [
      "01",
      "Racks and links",
      "The number of racks, ports and links between them.",
    ],
    [
      "02",
      "Fiber and copper",
      "The mix of media, and pre-terminated or spliced fiber.",
    ],
    ["03", "Pathways", "Overhead trays, raceways and rack cable management."],
    [
      "04",
      "Live-room work",
      "Change windows at night or weekends, and facility access rules.",
    ],
  ],
  button: { text: "Request a quote", href: "#request" },
};

const whyChooseData: WhyChooseSectionData = {
  header: {
    tag: "Why GS IT",
    heading: "Why IT Teams\nChoose GS IT",
    highlightLast: 3,
    subhead:
      "Businesses across Dubai use GS IT for cabling, servers, networks and ongoing IT support.",
  },
  reasons: [
    {
      icon: "Network",
      title: "Cabling, servers and network",
      description:
        "The same company can supply and support your servers, switching and cabling.",
      link: { text: "servers, switching and cabling", href: "/server-and-storage" },
    },
    {
      icon: "Workflow",
      title: "Work in your change windows",
      description:
        "Changes planned with your team and the facility, step by step.",
    },
    {
      icon: "FileText",
      title: "Itemized quotes",
      description: "Racks, links, pathways and labor priced separately.",
    },
    {
      icon: "Headphones",
      title: "Support after handover",
      description: "New links, moves and clean-ups, with records kept current.",
    },
  ],
  metrics: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
    { value: "98%", label: "Client Retention" },
    { value: "15-minute", label: "critical response under AMC" },
  ],
  testimonials,
};

const relatedServicesData: RelatedServicesData = {
  header: {
    tag: "Related services",
    heading: "More Services for\nYour Data Room",
    highlightLast: 3,
  },
  intro: {
    beforeLink: "Data center cabling is part of our",
    linkText: "structured cabling services",
    linkHref: "/structured-cabling-company",
    afterLink: ". These services are often planned alongside it.",
  },
  // [category, title, description, page link]. A card without a link goes to
  // /structured-cabling.
  services: [
    [
      "Hardware",
      "Server solutions",
      "Servers and storage, supplied and supported.",
      "/server-and-storage",
    ],
    [
      "Backbone",
      "Optic fiber splicing",
      "Fiber links spliced and tested between rooms.",
      "/optic-fiber-splicing",
    ],
    [
      "Moves",
      "Data center relocation",
      "Racks and systems moved with minimal downtime.",
    ],
    [
      "Clean-ups",
      "Cable rearrangement",
      "Untidy racks re-dressed, labeled and documented.",
      "/cable-rearrangement-issue-fixing-and-maintenance",
    ],
  ],
};

const faqData: FaqData = {
  faqHeaderData: {
    tag: "FAQs",
    heading: "Data Center Cabling Questions",
    highlightLast: 2,
  },
  variant: "default",
  numberOfListLeft: 5,
  faqData: [
    {
      question: "What does data center cabling include?",
      answer:
        "GS IT installs the fiber and copper links between racks and rows, the patch panels and rack cable management, overhead pathways, and the link from the building or operator into the room. Every cable and port is labeled to one scheme, tested and recorded in a port map and rack drawings.",
    },
    {
      question:
        "Does a small server room need the same cabling as a data center?",
      answer:
        "No. A small server room usually needs one network rack with patch panels and switches, linked to a few server racks, plus the line from the building riser. Larger data halls add distribution racks for each row and a fiber backbone. We scale the design to your room instead of applying a full data center layout.",
    },
    {
      question: "Should we use fiber or copper in a data center?",
      answer:
        "Usually both. Fiber links the core network to each row and to other rooms, because it carries high speeds over longer distances. Short links inside a rack or to the next rack often use copper or direct-attach cables. The choice follows your switches, servers and planned speeds, which we confirm before ordering.",
    },
    {
      question:
        "Where should network switches sit: in each rack or at the end of the row?",
      answer:
        "Switches in every rack keep cables short and suit high-density rooms, but mean more switches to manage. Switches at the end of each row need longer cables but fewer switches. Many rooms mix both. We plan the cabling around the layout your network team chooses.",
    },
    {
      question: "What is pre-terminated fiber and when is it used?",
      answer:
        "Pre-terminated fiber arrives with connectors fitted and tested in the factory, so it installs quickly and cleanly in racks. It suits data halls and moves with tight deadlines. Lengths must be measured exactly before ordering, because factory cables cannot be shortened. Fiber can also be spliced on site where routes are uncertain.",
    },
    {
      question: "Can you re-cable a live server room without downtime?",
      answer:
        "Yes, with planning. We agree change windows and a written method with your team, work on one side of redundant links at a time, and test each change before the window closes. Abandoned cable is removed, and the port map is updated as we go, so the room stays documented throughout.",
    },
    {
      question: "How do you label data center cabling?",
      answer:
        "Every rack, panel, port and cable gets a unique ID based on its position, following the TIA-606 labeling framework. The same IDs appear on the labels, port map, rack drawings and test results, so your team can trace any connection on paper before touching the rack.",
    },
    {
      question: "Do you work in colocation data centers?",
      answer:
        "Yes. We cable inside your cage or racks under the operator's rules, including access permits, notice periods and working hours. Connections between your cage and the operator or carriers are usually made by the colocation provider, so we coordinate those with them.",
    },
    {
      question: "How long does data center cabling take?",
      answer:
        "It depends on the number of racks and links, whether fiber is spliced or pre-terminated, and whether the room is live. A new server room is often cabled in days, while data halls and live migrations are phased over agreed change windows. We give you a program after the survey.",
    },
    {
      question: "How much does data center cabling cost in Dubai?",
      answer:
        "The main factors are the number of racks and ports, the mix of fiber and copper, pre-terminated or spliced fiber, pathways and cable management, and whether work happens in a live room at night or weekends. We price after a survey and send an itemized quotation.",
    },
  ],
};

const contactData: ContactSectionData = {
  image: dataCenterAssets.contact,
  imageAlt: "Engineer checking a tablet beside a server rack with blue patch cords",
  tag: "Request a survey",
  heading: "Tell Us About Your Data Room.\nWe Will Plan Every Link.",
  description:
    "A rack layout helps, but it is not required. A few details are enough to get started.",
  steps: [
    [
      "We review your requirement",
      "An engineer looks at your details, rack layout and any drawings.",
    ],
    [
      "Survey, where needed",
      "We check racks, pathways, cooling paths and existing labels.",
    ],
    [
      "Itemized quotation",
      "You receive a quote, a change plan and a proposed program.",
    ],
  ],
  callLabel: "Prefer to call?",
  phone: siteContact.phone,
  phoneHref: siteContact.phoneHref,
  formTitle: "What do you need?",
  formSubtitle: "Let's discuss your IT support needs",
  messageLabel: "Tell us more",
  messagePlaceholder: "Timeline, rack count, room type",
  uploadLabel: "Rack layout",
  submitText: "Send inquiry",
  submitHref: "mailto:hello@gs-it.ae?subject=Data%20center%20cabling%20survey",
  formFields: [
    { label: "Name*", type: "text" },
    { label: "Company*", type: "text" },
    { label: "Phone*", type: "tel" },
    { label: "Email*", type: "email" },
  ],
  emptyFileText: "No file chosen",
  uploadButtonText: "Upload file",
};

export const dataCenterCablingData = {
  hero: {
    bannerData: heroData,
    contentWidthLg: "60",
    contentWidth3xl: "60",
    descstyle: "",
    desktopOverlay: true,
    keypointsAfterButtons: true,
    keypointsStyle: "bullet" as const,
    keypointsColumns: 4 as const,
    keypointTextClassName:
      "!text-[18px] !leading-[1.3] !tracking-[-0.03em] font-medium",
  },
  overview: {
    header: overviewHeader,
    image: dataCenterAssets.overview,
    imageAlt: "Network rack with blue patch cords and horizontal cable managers",
    imageCaption: "Patch panels with managers and correct-length cords.",
    services: overviewServices,
    outcomesLabel: "What this means for you",
    outcomes: [
      {
        title: "Faster fault finding",
        description: "Trace any link on the port map before opening a rack.",
      },
      {
        title: "Clear airflow",
        description: "Cables stay out of the paths your cooling depends on.",
      },
      {
        title: "Room to grow",
        description:
          "Spare panel space, fibers and tray capacity for the next racks.",
      },
    ],
  },
  planning: { header: planningHeader, plans: roomPlans },
  standards: {
    header: standardsHeader,
    image: dataCenterAssets.standards,
    imageAlt: "Labeled blue and yellow fiber patch cords in a rack",
    caption: "Labeled fiber patch cords, routed through managers.",
    items: standardsItems,
  },
  delivery: {
    header: deliveryHeader,
    steps: deliverySteps,
    workLabel: "In a live data room",
    liveRules: liveRoomRules,
  },
  handover: {
    header: handoverHeader,
    checklist: handoverChecklist,
    schedule: {
      title: "Example · Port map",
      label: "Handover record",
      columns: ["From", "Location", "To", "Type", "Test"],
      rows: [
        [
          "A03-P42:01",
          "Rack A03, panel U42",
          "B07-P40:01",
          "Fiber · LC",
          "Pass",
        ],
        [
          "A03-P42:02",
          "Rack A03, panel U42",
          "B07-P40:02",
          "Fiber · LC",
          "Pass",
        ],
        ["B07-P38:12", "Rack B07, panel U38", "B07 server 12", "Cat6A", "Pass"],
        ["MDF-F1:04", "Building MDF", "A01-P44:04", "Fiber · OS2", "Pass"],
      ],
      disclaimer:
        "*Illustrative format only, not a GS IT test report or a record of an installed room.",
    },
  },
  pricing: pricingData,
  whyChoose: whyChooseData,
  relatedServices: relatedServicesData,
  faq: faqData,
  contact: contactData,
};
