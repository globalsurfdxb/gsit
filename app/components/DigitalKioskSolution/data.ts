import { portfolioFormatted } from "@/app/components/common/data";
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "Kiosk Installation · Dubai, UAE · Since 2013",
  heading: "Digital Kiosk Solutions \nfor Every Space & Business",
  highlightLast: 5,
  description: "GS IT executes end-to-end digital kiosk setup across the UAE, handling site preparation, mounting, system integration, and post-launch support. ",
  backgroundImage: "/assets/images/digital-kiosk/banner.jpeg",
  mobbanner: "/assets/images/digital-kiosk/mob-banner.jpeg",
  points: [
    { value: `${portfolioData.years}+ Years`, desc: "Of AV & IT delivery in the UAE" },
    { value: "IP65 Sealing", desc: "Sealed builds for exposed outdoor sites" },
    { value: 'Arabic & English', desc: "Bilingual kiosk interfaces" },
    { value: "Remote Updates", desc: "Change the content without a site visit" }
  ],
  buttons: [
    {
      text: "Explore the solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "/",
    },
    {
      text: "Talk to Kiosk experts",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/",
    },
  ],
};
export const servicesData = {
  tag: "Our Solutions",
  heading: "Digital Kiosk Solutions: \nStreamlining High-Traffic Venues",
  highlightLast: 3,
  subhead: "Our digital kiosk installations streamline daily foot traffic, guest check-ins, and on-site payments automatically.",
servicesData: [
  {
    icon: "/assets/images/icons/step.svg",
    title: "Wayfinding & Directory Kiosks",
    description: "Clear floor-by-floor maps guide visitors smoothly through large commercial sites.",
    href: "#",
    featured: true,
  },
  {
    icon: "DoorClosedLocked",
    title: "Self-Check-In & Registration Kiosks",
    description: "Quick digital arrival workflows register visitors fast and keep your entrances clear.",
    href: "#",
    featured: true,
  },
  {
    icon: "ListOrdered",
    title: "Queue Management Kiosks",
    description: "Automated ticket dispatch connects walk-in guests directly to open service desks.",
    href: "#",
    featured: true,
  },
  {
    icon: "/assets/images/icons/creditcard.svg",
    title: "Payment & Ordering Kiosks",
    description: "Secure card readers process payments and sync data directly with back offices.",
    href: "#",
    featured: true,
  },
  {
    icon: "CloudSun",
    title: "Outdoor & Weather-Sealed Kiosks",
    description: "High-brightness outdoor displays stay clearly visible even in direct Dubai sunlight.",
    href: "#",
    featured: true,
  },
  {
    icon: "Languages",
    title: "Information & Service Kiosks",
    description: "Dual-language touch interfaces give guests quick access to local department info.",
    href: "#",
    featured: true,
  },
],
};
  export const overviewData = {
  tag: "Overview",
  heading: "Interactive Digital Kiosks \n to Simplify Daily Visitor Flow",
  highlightLast: 5 ,
  subhead:
    "GS IT deploys standard touch screen kiosks to help maintain fast transaction speeds across all customer touchpoints.",
 items: [
  {
    type: "card",
    icon: "FileVolume",
    title: "Few Taps to \nFinish a Request",
    description: "Shallow menu depth enables guests to finish routine payments or check-ins with minimal screen taps.",
  },
  {
    type: "card",
    icon: "LayersPlus",
    title: "Modular \nComponent Upgrades",
    description: "A new payment module or scanner goes into the existing unit when the service you offer changes later.",
  },
  {
    type: "image",
    image: "/assets/images/digital-kiosk/overview1.jpeg",
    title: "",
  },
  {
    type: "image",
    image: "/assets/images/digital-kiosk/overview2.jpeg",
    title: "",
  },
  {
    type: "card",
    icon: "Paintbrush",
    title: "Design Matched \nto the Interior",
    description: "The bezel color and body finish are chosen to pair with surrounding wall treatments and lobby furniture.",
  },
  {
    type: "card",
    icon: "Split",
    title: "Standardized \nMulti-Site Rollout",
    description: "Deploying identical configurations across branches gives returning users a familiar interface everywhere.",
  },
],
};
export const whyChooseUsData = {
  tag: "Why Choose Us",
  heading: "In-House Network Setup & \nCustom Kiosk Integration in the UAE",
  highlightLast: 6,
  subhead: "Direct manufacturer ties and local technical teams keep hardware deployment running on schedule.",
  points: [
    { title: "Network & Power Groundwork", description: "In-house cabling teams manage site power runs and data connections before setup." },
    { title: "Public Use Durability Focus", description: "Capacitive screens handle high repeat taps, while resistive glass allows gloved input." },
    { title: "Authorized Hardware Partnerships", description: "Direct factory channels secure genuine commercial panels and shorten lead times." },
    { title: "Outdoor Kiosks Suited to UAE Weather", description: "IP65 dust-tight enclosures with active thermal cooling withstand the UAE climate." },
    { title: "Certified Payment Integration", description: "Engineers configure card terminals and printers aligned with local banking rules." },
    { title: "Custom Software & API Integration", description: "Internal software teams link front-end interface screens to active core databases." },
  ],
};

export const sixFeaturesGridData = {
  tag: "Software & Integration",
  heading: "Centralized Kiosk Software, \nSimplifying Business Workflows",
  highlightLast: 3,
  subhead: "Custom software connects user interface screens to internal tools, maintaining quick daily operations.",
  image: "/assets/images/digital-kiosk/swintegration.jpeg",
  imageAlt: "Self-service kiosk with a welcome screen and boarding pass scanner in an airport terminal",
  leftItems: [
    { title: "Interface & Journey Design", description: "Intuitive screen flows reduce user errors, speeding up transaction times." },
    { title: "Backend Connections", description: "Live webhooks automatically send local kiosk transactions to your CRM." },
  ],
  rightItems: [
    { title: "Bilingual Interfaces", description: "Dual-language support renders RTL typography without screen distortion." },
    { title: "Remote Content Updates", description: "A single network dashboard pushes media changes across all locations." },
  ],
};

export const throwDistanceData = {
  tag: "Versatile Mounting Options",
  heading: "Kiosk Enclosure Formats & \n the Areas They Suit",
  highlightLast: 4 ,
  subhead:
    "Selecting the proper enclosure format ensures your interactive kiosk setup matches your space and foot traffic.",
  tablecolumn: [
  { key: "key1", label: "Enclosure Format" },
  { key: "key2", label: "Typical Screen" },
  { key: "key3", label: "Suited To" },
  { key: "key4", label: "Planning Note" },
],
items: [
  {
    key1: "Freestanding floor unit",
    key2: "32 to 55 inch",
    key3: "Lobbies and mall concourses",
    key4: "Cabling needs a floor core or a surface trunking route",
  },
  {
    key1: "Wall mounted unit",
    key2: "22 to 43 inch",
    key3: "Corridors and lift lobbies",
    key4: "Frees floor space where circulation width is tight",
  },
  {
    key1: "Countertop unit",
    key2: "15 to 27 inch",
    key3: "Reception and service counters",
    key4: "Works for seated and standing users at the same desk",
  },
  {
    key1: "Outdoor sealed enclosure",
    key2: "43 to 75 inch",
    key3: "Entrances and open plazas",
    key4: "Sealed body with active cooling and a high brightness panel",
  },
  {
    key1: "Wall recessed unit",
    key2: "32 to 55 inch",
    key3: "Fit out and new build projects",
    key4: "Needs a wall pocket agreed with the main contractor",
  },
],
cta: { 
  title: "Need custom enclosure formats suited to your space?",
  description:"Share your floor plans or installation requirements with our technical team to plan the right hardware deployment for your facility.",
  button:'Book a consultation',
  background:"bg-[#F5F9FC]", 
}
};

export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Brands We Integrate ",
  highlightLast: 1,
}
// The Bose and Shure files have wide empty margins around the artwork, so they get a 1.5x box to look the same size as the others
const paddedLogoBox = "h-[48px] w-[165px] max-w-full lg:h-[66px] lg:w-[225px] 2xl:h-[78px] 2xl:w-[255px] object-contain mx-auto";
export const partnerslogoData = [
  { src: "/assets/images/partners/bose.svg", alt: "Bose logo", className: paddedLogoBox },
  { src: "/assets/images/partners/jbl-by-harman.webp", alt: "JBL by Harman logo" },
  { src: "/assets/images/partners/shure.svg", alt: "Shure logo", className: paddedLogoBox },
  { src: "/assets/images/partners/sony.webp", alt: "Sony logo" },
];

export const recomData = {
  backgroundImage: "/assets/images/digital-kiosk/cta-banner.jpeg",
  mobbanner: "/assets/images/digital-kiosk/mob-cta.jpeg",
  tag: "",
  heading: "Need expert assistance on your \ndigital kiosk rollout?",
  highlightLast: 9,
  description: "Speak directly with our technical team to discuss hardware options, site requirements, and deployment schedules.",
  points: ["Site Survey with Power & Data Mapping", "Reach Height Against the Access Code", "Enclosure Format Shortlist for Your Floor", "Arabic & English on a Single Build"],
  cta: "Book a consultation",
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on Digital Kiosk Solutions",
  highlightLast: 6,
  faqData: [
    {
      question: "How long does a digital kiosk installation take in Dubai?",
      answer: "A kiosk installation in Dubai typically takes three to six weeks from approved specs to handover. Hardware lead times drive most of the schedule. Sites requiring civil work or wall pockets take longer, as fit-outs must wrap up before hardware placement.",
    },
    {
      question: "What affects the touch screen kiosk price?",
      answer: "Screen size and enclosure design primarily drive the touch screen kiosk price. Integrating peripherals like card readers or printers increases overall costs. Additionally, outdoor models require specialized weather sealing and cooling systems that push pricing higher than indoor units.",
    },
    {
      question: "Can an outdoor digital kiosk handle UAE summer conditions?",
      answer: "Yes, an outdoor digital kiosk handles UAE summers using an IP65-sealed enclosure with active thermal management. Display panels exceeding 2,500 nits maintain clear visibility in direct sunlight. Placing an outdoor interactive kiosk in shaded areas reduces strain on the cooling unit.",
    },
    {
      question: "Do you supply the software or only the hardware?",
      answer: "We supply both components through our digital signage kiosk solutions. Custom interfaces match your service workflow during the kiosk setup phase. If you use an existing booking or record system, we connect directly using supported APIs.",
    },
    {
      question: "Can the kiosk interface run in Arabic and English?",
      answer: "Yes, both languages run natively within the application, featuring proper right-to-left layout support for Arabic. Users select their preferred language on the initial screen. Adding extra languages requires providing translated text files.",
    },
    {
      question: "What happens if a kiosk stops working after installation?",
      answer: "Support depends on your maintenance agreement. Clients with an active AMC receive remote monitoring and scheduled field service. Without an AMC, support ends at handover, and subsequent site visits are billed individually.",
    },
    {
      question: "Can existing screens be converted into interactive digital kiosks?",
      answer: "Yes, adding a touch overlay and compatible mount turns a commercial panel into interactive digital kiosks. Consumer TVs are unsuitable for this conversion because their display panels only support six hours of daily use.",
    },
    {
      question: "How do you setup kiosk hardware in an occupied building?",
      answer: "We schedule the process in phases to prevent disruption to daily operations. Technicians who setup kiosk hardware complete mounting and running cables after business hours. Content configuration and system testing occur quietly the next day.",
    },
    {
      question: "Are digital signage kiosks and self service kiosks the same thing?",
      answer: "No, digital signage kiosks display promotional content to passersby, while self-service units process user inputs and transactions. Certain deployments run both functions together on a single digital kiosks screen.",
    },
    {
      question: "Can kiosks be relocated or repurposed later?",
      answer: "Freestanding units move easily if the new spot offers power and network drops. Wall-mounted or recessed models require wall repairs at the old location. Updating the software changes the kiosk's function without replacing hardware.",
    },
  ],
};

export const WifiServicesData = {
  tag: "Add-On Components",
  heading: "Custom Peripheral Modules: \nOptimizing Interactive Kiosks",
  highlightLast: 3,
  subhead: "Module choice decides what a visitor can complete at touch screen kiosks without reaching a staffed counter.",
  items: [
    { image: "/assets/images/digital-kiosk/add-on-1.jpeg", title: "Card Payment Terminal", description: "Contactless and chip acceptance certified with your acquiring bank in the UAE." },
    { image: "/assets/images/digital-kiosk/add-on-2.jpeg", title: "Receipt & Ticket Printer", description: "Thermal output handles fast token generation and customer transaction slips." },
    { image: "/assets/images/digital-kiosk/add-on-3.jpeg", title: "Barcode & QR Scanner", description: "Optical sensors scan mobile booking codes and printed access passes instantly." },
    { image: "/assets/images/digital-kiosk/add-on-4.jpeg", title: "ID & Passport Reader", description: "Optical extraction captures guest credentials for swift visitor entry workflows." },
    { image: "/assets/images/digital-kiosk/add-on-5.jpeg", title: "Camera & Badge Photo", description: "Privacy-compliant photo capture logs visitor profiles for secure building entry." },
    { image: "/assets/images/digital-kiosk/add-on-6.jpeg", title: "Assistance Call Button", description: "Instant notifications signal floor staff whenever a user requires manual help." },
  ],
};

export const IndustriesHeaderData = {
  tag: "Key Environments",
  heading: "Kiosk Deployments \nSupporting Various Venues",
  highlightLast: 3,
  subhead: "Different commercial facilities require specific physical builds to match unique floor spaces.",
  data: [
    { icon: "ShoppingCart", title: "Retail Chains & Malls", description: "Interactive floor maps help shoppers locate stores quickly.", href: "" },
    { icon: "Handshake", title: "Hospitality & Hotels", description: "Lobby reception screens manage check-ins and concierge info.", href: "" },
    { icon: "Hospital", title: "Healthcare & Clinics", description: "Patient intake and queue token issuance happen at entryways.", href: "" },
    { icon: "Landmark", title: "Government & Public Service", description: "Service centers automate document submission and bill pay.", href: "" },
    { icon: "GraduationCap", title: "Education & Campuses", description: "Digital navigation displays guide students across campus.", href: "" },
    { icon: "Building", title: "Corporate & Office Towers", description: "Fast badge printing speeds up visitor arrivals at reception.", href: "" },
    { icon: "CreditCard", title: "Banking & Finance", description: "Branch locations distribute queue passes for account desks.", href: "" },
  ],
  industryCTA: {
    title: "Your Environment",
    description: "Send your floor layout drawings to customize unit placements.",
    href: "/",
  },
};

export const postdevelopmentData = {
  tag: "Deployment Procedure",
  heading: "Interactive Kiosk Project Rollout Stages",
  highlightLast: 4,
  subhead: "Structured implementation stages prepare physical sites ahead of actual hardware assembly.",
  data: [
    { number: "01", title: "Requirement Review", description: "Core user tasks and target visitor volumes are mapped out during early reviews." },
    { number: "02", title: "Site Survey", description: "Verifying physical power outlets and network cabling prepares the floor space." },
    { number: "03", title: "Hardware & Software Scope", description: "Final technical specifications receive official client sign-off prior to assembly." },
    { number: "04", title: "Build & Configuration", description: "Enclosures are fully assembled in-house and pre-loaded with custom software." },
    { number: "05", title: "Installation & Commissioning", description: "Physical mounting proceeds on site, followed immediately by live system tests." },
    { number: "06", title: "Handover & Training", description: "Staff get full administrative documentation and hands-on operational guidance." },
  ],
};
