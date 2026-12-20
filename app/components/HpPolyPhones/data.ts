import { portfolioData } from "@/app/components/common/data";
import type { FilterCatalogueData } from "@/app/components/common/Sections/FilterCatalogue";
import type { TechMediumTableData } from "@/app/components/common/TableComparison/CompareTable";
import catalogue from "./catalogue.json";

// HP Poly phones category page (/hp-poly-phones), from the HP Poly pages handoff (pages/hp-poly-phones.html).
// catalogue.json holds the 22 product cards and the FAQs as extracted from the handoff page.
// No product pages yet, so every card shows "Enquire" (to the contact page) instead of a product link.

const IMG = "/assets/images/hp-poly";
export const PAGE_PATH = "/hp-poly-phones";
export const CONTACT_URL = "/contact-it-services-dubai";

export const seo = {
  title: "HP Poly Phones Dubai | Edge V, CCX, Trio and Sync | GS IT",
  description:
    "HP Poly phones in Dubai: Edge V and Edge E desk phones, CCX Teams phones, Trio C60 and Sync speakerphones. Supplied and configured by GS IT.",
  image: `${IMG}/hp-poly-phones-og.jpg`,
};

export const bannerData = {
  crumbs: [{ label: "GS IT Store", href: "/" }, { label: "IP Phones" }, { label: "HP Poly" }],
  tag: "HP Poly partner in Dubai",
  heading: "HP Poly Phones\n in Dubai",
  highlightLast: 2,
  description:
    "HP Poly phones for every desk and meeting room in Dubai and the UAE: Edge V, Edge E and CCX desk phones, Trio conference phones, Sync speakerphones and Rove DECT handsets. GS IT supplies them, checks them against your phone system, and provisions every phone before it reaches the desk.",
  backgroundImage: `${IMG}/hp-poly-phones-hero.webp`,
  mobbanner: `${IMG}/hp-poly-phones-mob-banner.jpeg`,
  buttons: [
    { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#catalogue" },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
    { value: `${portfolioData.clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
  ],
};

export const waysData = {
  tag: "Choosing HP Poly phones",
  heading: "Four families,\n one for every way people call",
  highlightLast: 6,
  subhead:
    "Most offices mix them: desk phones at the desks, a conference phone in each room, speakerphones for laptops, and DECT for staff who never sit still.",
  data: [
    {
      kicker: "At the desk",
      title: "Edge and CCX desk phones",
      text: "Edge V and Edge E for open SIP phone systems. CCX for Microsoft Teams, or open SIP with a touchscreen.",
      points: ["From common-area phones to executive sets", "Expansion modules for receptions"],
    },
    {
      kicker: "In the meeting room",
      title: "Trio and Sync",
      text: "A Trio C60 stays in the room and joins calls on its own. A Sync speakerphone plugs into a laptop for any app.",
      points: ["Teams, Zoom and open SIP on the Trio C60", "USB and Bluetooth on Sync"],
    },
    {
      kicker: "On the move",
      title: "Rove DECT",
      text: "Rove handsets and bases give staff a business extension anywhere in the building.",
      points: ["Single-cell and multi-cell bases", "Repeaters for hard-to-reach floors"],
    },
  ],
};

export const catalogueData: FilterCatalogueData = {
  tag: "HP Poly phone range",
  heading: "HP Poly phones\n product range",
  highlightLast: 2,
  subhead: "Every phone below is available through GS IT. Tell us your phone system and we confirm the right model for each role.",
  sidebarTitle: "Filters",
  noun: "products",
  emptyText: "No phones match these filters.",
  groups: [
    {
      key: "type",
      title: "Product type",
      options: [
        { value: "desk", label: "Desk phones" },
        { value: "conf", label: "Conference phones" },
        { value: "spk", label: "Speakerphones" },
        { value: "dect", label: "DECT wireless" },
        { value: "acc", label: "Accessories" },
      ],
    },
    {
      key: "platform",
      title: "Platform",
      options: [
        { value: "sip", label: "Open SIP / IP PBX" },
        { value: "teams", label: "Microsoft Teams" },
        { value: "zoom", label: "Zoom" },
        { value: "usb", label: "USB / Bluetooth" },
      ],
    },
    {
      key: "use",
      title: "Best for",
      options: [
        { value: "exec", label: "Executives and reception" },
        { value: "office", label: "Office desks" },
        { value: "common", label: "Common areas" },
        { value: "frontline", label: "Frontline staff" },
        { value: "rooms", label: "Meeting rooms" },
      ],
    },
  ],
  products: catalogue.products.map((p) => ({
    id: p.id,
    tag: p.tag,
    extraTags: p.pills,
    title: p.title,
    description: p.text,
    image: p.image,
    enquireHref: CONTACT_URL,
    specs: [{ label: "Best for", value: p.bestFor }, ...p.specs],
    filters: { type: p.type, platform: p.platform, use: p.use },
  })),
};

// Used by the page's ItemList structured data
export const itemList = catalogue.products.map((p) => ({ name: p.title, anchor: `#${p.id}`, image: p.image }));

export const featuresData = {
  tag: "Key features",
  heading: "What every HP Poly phone\n has in common",
  highlightLast: 3,
  subhead: "From a common-area handset to an executive media phone.",
  data: [
    {
      icon: "AudioLines",
      title: "HP Poly HD Voice",
      description: "Wideband audio, with NoiseBlockAI and Acoustic Fence on the Edge V family to keep office noise out of calls.",
    },
    {
      icon: "Network",
      title: "Open SIP",
      description: "Edge V, Edge E and most CCX models register to IP PBX and cloud phone systems, and provision in bulk.",
    },
    {
      icon: "MessagesSquare",
      title: "Microsoft Teams options",
      description: "CCX Teams phones and the Trio C60 Teams edition sign in to Teams Phone directly.",
    },
    {
      icon: "Wifi",
      title: "Wi-Fi and Bluetooth",
      description: "Built into many models, so phones go where cabling does not, and pair with headsets and mobiles.",
    },
    {
      icon: "ShieldCheck",
      title: "Security built in",
      description: "Encrypted calls, plus a Trusted Security Module and discreet emergency features on Edge V.",
    },
    {
      icon: "LayoutDashboard",
      title: "Managed with HP Poly Lens",
      description: "Firmware, settings and device health for every phone from one console.",
    },
  ],
};

export const replacedData: TechMediumTableData = {
  tag: "Replaced models",
  heading: "Older Poly and Polycom phones\n and their replacements",
  highlightLast: 3,
  subhead:
    "These models are no longer sold by HP Poly. We quote the current replacement for new desks and replace existing phones in stages.",
  columns: [
    { key: "old", label: "Older model" },
    { key: "now", label: "Current HP Poly replacement" },
    { key: "change", label: "What changes" },
  ],
  rows: [
    { old: "Poly VVX 150 and VVX 250", now: "Edge E100 / E220 or Edge V250", change: "Colour display and Poly noise reduction" },
    {
      old: "Poly VVX 350 and VVX 450",
      now: "Edge E300, E400 or Edge V400 / V450",
      change: "Larger colour screens, Wi-Fi and Bluetooth on selected models",
    },
    { old: "Poly Edge B10 and B20", now: "Edge E100 / E220", change: "Entry-level colour desk phone" },
    { old: "Poly Trio 8800 and Trio 8500", now: "Trio C60", change: "Teams, Zoom and open SIP on one conference phone" },
    { old: "Polycom SoundStation IP series", now: "Trio C60 or Trio 8300", change: "Touch display and Bluetooth" },
  ],
};

export const procedureData = {
  tag: "Deployment procedure",
  heading: "Checked against your phone system\n before a phone ships",
  highlightLast: 4,
  subhead: "We confirm compatibility with your IP PBX, cloud phone platform or Teams Phone first, so every phone works on day one.",
  data: [
    { title: "Requirements", text: "Roles, desk count, rooms and the phone system you run today." },
    { title: "Compatibility check", text: "Model and firmware checked against your IP PBX, cloud platform or Teams." },
    { title: "Proposal", text: "Phone per role, accessories, scope and timeline. Ordering starts on your approval." },
    { title: "Provisioning and install", text: "Bulk provisioning, PoE and network checks, then desk-side installation." },
    { title: "Handover and support", text: "User walkthrough, then a 10-minute remote response on critical issues for IT AMC clients." },
  ],
};

export const AMC_URL = "/it-amc-dubai";

export const faqHeaderData = {
  tag: "FAQs",
  heading: "HP Poly phones\n questions answered",
  highlightLast: 2,
  faqData: catalogue.faq,
};

export const ctaData = {
  tag: "Get started",
  heading: "Get the right HP Poly phone\n for every desk and room",
  highlightLast: 5,
  image: `${IMG}/hp-poly-phones-cta-banner.webp`,
  steps: [
    "Tell us your phone system and how many desks and rooms you need to equip.",
    "We check compatibility and recommend a phone for each role.",
    "You get one proposal. Nothing is ordered until you agree.",
  ],
  button: { text: "Request a proposal", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: CONTACT_URL },
};

export const footNote = "HP, Poly and the Poly logo are trademarks of HP Inc.";
