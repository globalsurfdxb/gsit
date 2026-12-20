import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { FeatureGridData } from "@/app/components/CiscoProduct/Sections/FeatureGrid";
import type { ProcedureDataType } from "@/app/components/common/Sections/ProcedureSteps";
import type { CtaDataType } from "@/app/components/common/Sections/BarcoCta";
import type { KpiTrustData } from "@/app/components/MaxhubPartnerDubai/Sections/KpiTrust";
import { CT_IMG as IMG, CT_CATEGORY } from "@/app/components/ClevertouchProduct/products/shared";
import type { CategoryCardsData } from "./Sections/CategoryCards";

// Clevertouch partner page (/clevertouch-partner-dubai), from the Clevertouch handoff
// (pages/clevertouch-partner-dubai/index.html)
const CONTACT_URL = "/contact-it-services-dubai";

export const seo = {
  title: "Authorized Clevertouch Partner in Dubai | GS IT",
  description:
    "GS IT is an Authorized Clevertouch Partner in Dubai, supplying, installing and configuring Clevertouch interactive displays for schools and businesses.",
  image: `${IMG}/teacher-in-front-of-a-class-with-a-clevertouch-interactive.jpg`,
  // Share image: the page's mobile banner
  ogImage: `${IMG}/clevertouch-partner-dubai-mob-banner.jpeg`,
};

export const bannerData: FeatureItem = {
  badge: { label: "Authorized Clevertouch Partner", logo: `${IMG}/authorized-clevertouch-partner.png`, alt: "Authorized Clevertouch Partner" },
  tag: "Authorized Clevertouch Partner, Dubai",
  heading: "Your Clevertouch Partner\n for Interactive Displays, UAE",
  highlightLast: 4,
  description:
    "Discover Clevertouch interactive displays with GS IT, an Authorized Clevertouch Partner in Dubai. We supply, install and configure them for educators and business leaders across the UAE.",
  backgroundImage: seo.image,
  mobbanner: seo.ogImage,
  buttons: [
    { text: "Book a free consultation", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: CONTACT_URL },
    { text: "View the range", icon: "", bgButton: "bg-white", dark: false, href: "#range" },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "in business" },
    { value: `${portfolioFormatted.clients}+`, desc: "clients" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists across disciplines" },
    { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
  ],
};

export const whyClevertouchData: BentoData = {
  tag: "Why Clevertouch",
  heading: "Meetings & Lessons,\n Made Interactive by Touch",
  highlightLast: 4,
  subhead:
    "Clevertouch makes interactive touchscreens for classrooms and boardrooms in affordable, mid-range and premium tiers. Most current models run Android with built-in apps for whiteboarding, screen sharing and signage.",
  data: [
    {
      variant: "photo",
      image: `${IMG}/teacher-and-pupil-writing-on-a-clevertouch-display-during-a.jpg`,
      alt: "Teacher and pupil writing on a Clevertouch display during a geography lesson",
      title: "Multi-User Writing",
      dim: "Up to 50 touch points",
      text: ["Most models in our range support 50 touch points, so a group can write on the screen together. Palm rejection works on supported models."],
    },
    {
      variant: "dark",
      big: "Up to 50",
      title: "devices can connect wirelessly to a Pro Series 3 display",
      dim: "",
      text: ["Clevershare mirrors personal devices to the display without cables, with up to nine shown at once."],
      note: "The Clevershare app itself is free.",
    },
    {
      variant: "light",
      title: "Google EDLA Certified",
      dim: "Google Play on the screen",
      text: ["Certified models run Google Play apps without a separate computer, including Google Classroom on supported models."],
      chips: ["CORE", "Pro Series 3", "IMPACT Lux 2", "LUX for Enterprise 2", "Clevertouch Edge"],
      note: "Five models in our range hold it.",
    },
  ],
};

export const rangeData: CategoryCardsData = {
  tag: "Product categories",
  heading: "Clevertouch Solutions\n Available Through GS IT",
  highlightLast: 4,
  subhead: "Choose a category to explore the latest Clevertouch models we offer.",
  items: [
    {
      image: `${IMG}/clevertouch-pro-series-3-interactive-display.webp`,
      alt: "Clevertouch Pro Series 3 interactive display",
      kicker: "Classrooms & Meeting Rooms · Up to 98 in",
      title: "Interactive Displays",
      text: "Clevertouch touchscreens with built-in apps support teaching and meetings.",
      href: CT_CATEGORY,
    },
    {
      image: `${IMG}/clevertouch-cl-touch-totem-freestanding-kiosks.jpg`,
      alt: "Clevertouch CL Touch Totem freestanding kiosks",
      kicker: "Public Spaces · 55 & 65 in",
      title: "Digital Signage & Kiosks",
      text: "Clevertouch kiosks and signage displays keep users informed in public spaces.",
      href: "/digital-signage-solutions",
    },
  ],
};

export const includedData: FeatureGridData = {
  tag: "Software & standards",
  heading: "What Comes With\n a Clevertouch Display",
  highlightLast: 3,
  subhead: "Clevertouch Technologies is a division of Boxlight and supplies its solutions in over 80 countries.",
  data: [
    {
      icon: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
      title: "A Single Software Family",
      description: "Clevertouch provides LYNX Whiteboard for lessons, Clevershare for screen sharing and CleverLive for signage.",
      outcome: "Staff learn one consistent set of tools.",
    },
    {
      icon: '<rect x="9" y="3" width="6" height="5" rx="1"/><rect x="3" y="16" width="6" height="5" rx="1"/><rect x="15" y="16" width="6" height="5" rx="1"/><path d="M12 8v4M6 16v-4h12v4"/>',
      title: "Central Display Control",
      description: "CleverMDM lets IT teams control, monitor and troubleshoot their Clevertouch displays from anywhere.",
      outcome: "Fewer trips to each room are needed.",
    },
    {
      icon: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>',
      title: "Upgrades Over the Air",
      description: "Software upgrades reach displays over the air, which extends the life of the hardware.",
      outcome: "Panels stay in service for longer.",
    },
    {
      icon: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
      title: "Energy-Saving Design",
      description: "All Clevertouch interactive displays have built-in energy-reduction features, backed by a company Carbon Reduction Plan.",
      outcome: "Lower power use supports green targets.",
    },
    {
      icon: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19 13 11"/>',
      title: "Recycling at End of Life",
      description: "Packaging is fully recyclable, manuals are digital, and old units can be bought back for recycling in relevant regions.",
      outcome: "Disposal has a clear route.",
    },
    {
      icon: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 8 5-3 5 3-1.5-8"/>',
      title: "Four Recognised Certifications",
      description: "The company is certified to ISO 9001, ISO 14001 and ISO 27001, and holds Cyber Essentials.",
      outcome: "Supplier checks are easier to complete.",
    },
  ],
};

export const servicesData: FeatureGridData = {
  tag: "What GS IT delivers",
  heading: "Our Role in Your\n Clevertouch Installation",
  highlightLast: 2,
  subhead: "We handle the practical work that gets Clevertouch displays on your walls, connected and ready for your teams to use.",
  columns: 4,
  data: [
    {
      icon: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>',
      title: "Display Supply",
      description: "New units are supplied for each approved room.",
    },
    {
      icon: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
      title: "Mounting & Programming",
      description: "AV engineers install the displays and set up the apps.",
    },
    {
      icon: '<path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8 15.5a5.5 5.5 0 0 1 8 0"/><circle cx="12" cy="19" r="1"/>',
      title: "Network Preparation",
      description: "IT engineers prepare the wired and wireless connections.",
    },
    {
      icon: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
      title: "Licence & Warranty Tracking",
      description: "Reminders go out before licences or warranties expire.",
    },
  ],
};

export const procedureData: ProcedureDataType = {
  tag: "Deployment procedure",
  heading: "Step-by-Step Project Roadmap",
  highlightLast: 2,
  subhead: "A demo comes before the proposal, so you can test a model in person.",
  data: [
    { title: "Room Assessment", text: "Engineers note wall type, power, data points and seating." },
    { title: "Solution Design", text: "Model, screen size and mounting height are chosen per room." },
    { title: "Live Demo", text: "Your team sees the recommended display working in person." },
    { title: "Approval & Supply", text: "Hardware is supplied once you sign off on the proposal." },
    { title: "Installation & Handover", text: "Panels are mounted, connected and tested before handover." },
  ],
};

export const whyData: KpiTrustData = {
  tag: "Why GS IT",
  heading: "What Sets GS IT Apart\n as a Clevertouch Partner",
  highlightLast: 4,
  subhead:
    "With specialists in IT, AV, ELV, cyber security and physical security, GS IT plans each display together with the network and security systems it relies on.",
  kpis: [
    {
      icon: '<path d="M3 9 12 4l9 5-9 5z"/><path d="M7 11v5c3 2 7 2 10 0v-5"/>',
      title: "Education & Business Projects",
      text: "We advise educators and business leaders on classroom and meeting room models.",
    },
    {
      icon: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
      title: "Warranty Claims Managed",
      text: "While units are under manufacturer warranty, GS IT manages claims and replacements with Clevertouch.",
    },
    {
      icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
      title: "Display Upkeep by AMC",
      text: "Clients with an AMC receive firmware updates, help with user queries and fault resolution.",
    },
  ],
  trust: [
    { value: "98%", label: "client retention" },
    { value: "CTS & ANP", label: "AVIXA-certified AV engineers" },
    { value: `${portfolioData.employees}+`, label: "in-house specialists across disciplines" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Questions About\n Clevertouch Displays",
  highlightLast: 2,
  faqData: [
    {
      question: "Which Clevertouch model suits a school classroom?",
      answer:
        "CORE, Pro Series 3 and IMPACT Lux 2 all suit classrooms, and the choice mostly comes down to budget and features. CORE and Pro Series 3 are the everyday options, and Pro Series 3 adds a 98 inch size for larger rooms. IMPACT Lux 2 is the mid-range classroom model, with NFC profiles for teachers.",
    },
    {
      question: "Which model works best for video meetings?",
      answer:
        "Clevertouch Edge is the most direct fit. Its built-in Sony 4K camera tracks voices and faces during a call. LUX for Enterprise 2 supports bring-your-own-meeting and bring-your-own-device setups.",
    },
    {
      question: "Can a Clevertouch display run Windows?",
      answer:
        "Yes, on some models. LUX for Enterprise 2 accepts an optional Windows 11 OPS PC module, and Clevertouch Edge can switch between Android and PC mode. Clevertouch SECURE offers an optional Windows OPS PC that can run your own build and image.",
    },
    {
      question: "Is GS IT an Authorized Clevertouch Partner?",
      answer: "Yes. GS IT is an Authorized Clevertouch Partner in Dubai and supplies, installs and configures Clevertouch displays across the UAE.",
    },
    {
      question: "Is Clevertouch software included?",
      answer:
        "Yes, Clevertouch apps come with the displays, but licence terms vary by model. CORE includes CleverLive, LYNX Whiteboard, CleverMDM and CleverShare at no extra cost, while Pro Series 3 comes with a one-year CleverMDM licence. We confirm what is included in your proposal and remind you before any licence expires.",
    },
    {
      question: "How long is the Clevertouch warranty?",
      answer:
        "Clevertouch's standard warranty on interactive displays is five years from purchase, and IMPACT Lux 2, Pro Series 3, LUX for Enterprise 2 and Clevertouch Edge can be covered for up to seven years, depending on the version. Terms vary by region, so we confirm the cover for your order in the UAE in our proposal. Commercial and digital signage displays carry three years. While units are under manufacturer warranty, GS IT manages claims and replacements with Clevertouch.",
    },
    {
      question: "How is the price of a project worked out?",
      answer:
        "The price is based on the models, screen sizes, quantity and installation work in each room. You receive a proposal with the costs after the room assessment and demo.",
    },
    {
      question: "What does the Annual Maintenance Contract include?",
      answer:
        "The AMC covers firmware updates, user queries and fault resolution, with a 10-minute remote response on critical issues. It is optional. Licence and warranty tracking, renewals and warranty claims are part of our standard service.",
    },
  ],
};

export const ctaData: CtaDataType = {
  tag: "Get started",
  heading: "Bring Clevertouch\n Into Your Classrooms & Offices",
  highlightLast: 5,
  image: `${IMG}/clevertouch-partner-dubai-cta-banner.webp`,
  steps: [
    "Tell us about your rooms and how they are used.",
    "Our engineers assess the site and arrange a demo.",
    "You review a proposal before anything is supplied.",
  ],
  button: { text: "Book a free consultation", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: CONTACT_URL },
};
