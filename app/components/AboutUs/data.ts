import { portfolioData } from "@/app/components/common/data";
// Add this export to your page's data.ts
export const aboutIntroData = {
  tag: "About GS IT · Since 2013 · Dubai, UAE",
  heading: "Your IT Partner for Every\nTechnology Layer",
  highlightLast: 2,
  subhead:
    "From designing your infrastructure to securing it and keeping it running, GS IT handles every technology need UAE businesses have with a single accountable team built to see it through.",
  services: ["Infrastructure.", "Security.", "Cloud. AV."],
  badge: { icon: "ShieldCheck", text: "SIRA Approved Vendor" },
  button: {
    text: "Discover our Story",
    icon: "ArrowRight",
    bgButton: "bg-primary",
    dark: true,
    href: "/about-us",
  },
  // employee-001.png ... employee-114.png in /public/assets/images/about/employees/.
  // The first 12 keep the design's order; the rest follow, and the collage scrolls up through all of them.
  team: (() => {
    const first = [5, 6, 4, 7, 3, 8, 9, 2, 10, 1, 12, 11];
    const rest = Array.from({ length: 114 }, (_, i) => i + 1).filter((n) => !first.includes(n));
    return [...first, ...rest].map((n) => `/assets/images/about/employees/employee-${String(n).padStart(3, "0")}.png`);
  })(),
};

export const drivesData = {
  tag: "What Drives Us",
  heading: "What Drives Us",
  highlightLast: 2,
  subhead:
    "We Are Not Here To Upsell Technology.  We Are Here To Tell You What You Actually Need Across Every System, Domain, And Challenge",
  items: [
    { icon: "Lock", title: "Secure by Design", description: "Security is our first priority; built into every single technology layer we deploy." },
    { icon: "Zap", title: "Responsive & Reliable", description: "Fast support with strict SLAs, clear escalation, and defined response times." },
    { icon: "Handshake", title: "One Accountable Partner", description: "Trade chaotic, constant repair bills for a transparent, monthly rate." },
    { icon: "TrendingUp", title: "Focused on Business Outcomes", description: "Over 150 IT experts, from 24/7 helpdesk to dedicated engineers." },
  ],
};

export const visionData = {
  tag: "Vision and Mission",
  heading: "Where We Are Heading",
  highlightLast: 3,
  items: [
    { icon: "Binoculars", title: "Our {{Vision}}", description: "To be known in the UAE for the systems we built and kept running, not for our size." },
    { icon: "Target", title: "Our {{Mission}}", description: "To be the first company UAE businesses call for any technology need, and to earn that by giving straight advice and staying responsible long after handover." },
  ],
};

export const valuesData = {
  tag: "Our Values",
  heading: "Our Values",
  highlightLast: 1,
  items: [
    { icon: "LaptopMinimalCheck", title: "Comprehensive AMC", description: "We recommend what your business actually needs after proper site assessments." },
    { icon: "Star", title: "Proactive", description: "Our team resolves system issues before they can impact your daily business operations." },
    { icon: "Target", title: "Precise", description: "Every implementation is executed to your exact needs and specifications without error." },
    { icon: "HeartHandshake", title: "Transparent", description: "All project scopes, timelines, and expenses are fully finalized prior to signing contracts." },
    { icon: "ShieldUser", title: "Responsible", description: "Our engineers own accountability for your system from the initial scope through support." },
    { icon: "SearchCheck", title: "Committed", description: "We focus on building long-term corporate partnerships through reliable project delivery." },
  ],
};

export const teamData = {
  tag: "Our People",
  heading: "The Team Behind the Work",
  highlightLast: 0,
  subhead:
    "Engineers, programmers and support staff across IT, security, cloud and AV.\nEach discipline has its own specialists, certified on the systems they install.",
  slides: [
    { src: "/assets/images/about/team-christmas.webp", alt: "GS IT team Christmas group photo with Santa hats" },
    { src: "/assets/images/about/team-1.jpeg", alt: "GS IT team at Dubai Marina at night" },
    { src: "/assets/images/about/team-2.jpeg", alt: "Team in traditional dress outside the office" },
    { src: "/assets/images/about/team-3.jpeg", alt: "Team group photo on the lawn" },
    { src: "/assets/images/about/team-4.jpeg", alt: "Colleagues at an indoor gathering" }, 
  ],
  stats: [
    { value: "150+", desc: "Certified specialists across IT, cloud, security & AV" },
    { value: "24/7", desc: "Remote helpdesk always-on-support" },
    { value: "L1–L3", desc: "Tiered engineers with right expertise" },
    { value: "UAE", desc: "Compliance-aligned with SIRA, TDRA & more" },
  ],
};


export const companiesData = {
  tag: "Four divisions. Deep expertise in each.",
  heading: "GS Group\nof Companies",
  highlightLast: 1,
  subhead:
    "GS Group brings four specialist divisions under one roof, each independently certified and also built to cross-collaborate on complex technology challenges.",
  items: [
    {
      logo: { src: "/assets/images/about/gs-it.svg", alt: "GS IT", width: 108, height: 32 },
      color: "#114A9F",
      title: "IT Infrastructure & Managed Services",
      description: "Managed IT, cloud, network solutions & helpdesk in UAE. The team behind your tech.",
    },
    {
      logo: { src: "/assets/images/about/gs-av.svg", alt: "GS AV", width: 124, height: 32 },
      color: "#1FA58A",
      title: "Audio Visual Integration",
      description: "Boardroom, auditorium & command center design. Fully tested setups with training.",
    },
    {
      logo: { src: "/assets/images/about/gs-security.svg", alt: "GS IT Security", width: 227, height: 32 },
      color: "#9ACA3C",
      title: "Physical Security Systems",
      description: "CCTV & access control solutions. Compliant with SIRA & UAE regulatory standards.",
    },
    {
      logo: { src: "/assets/images/about/gs-digital.svg", alt: "GS Digital", width: 147, height: 32 },
      color: "#E03A34",
      title: "Digital Transformation",
      description: "One team handles your entire brand growth from web creation to active marketing.",
    },
  ],
};

export const clientsData = {
  tag: "Clients",
  heading: "Trusted by 1,500+\nUAE Organisations",
  highlightLast: 2,
  stats: [
    { value: "98%", label: "of clients stay with us" },
    { value: "4.8/5", label: "Google rating", icon: "/assets/images/about/google.svg" },
    { value: `${portfolioData.years}+ years`, label: "of clients stay with us" },
  ],
  logos: [
    { src: "/assets/images/about/dubai-municipality.svg", alt: "Dubai Municipality", width: 190, height: 107 },
    { src: "/assets/images/about/emaar.svg", alt: "Emaar", width: 190, height: 107 },
    { src: "/assets/images/about/dubai-holding.svg", alt: "Dubai Holding", width: 190, height: 107 },
    { src: "/assets/images/about/bvlgari.svg", alt: "Bvlgari", width: 190, height: 107 },
    { src: "/assets/images/about/mercedes-benz.svg", alt: "Mercedes-Benz", width: 190, height: 107 },
    { src: "/assets/images/about/nakheel.svg", alt: "Nakheel", width: 190, height: 107 },
  ],
};
export const ctaData = {
  tag: "Contact",
  heading: "Tell us what \nyou're working on",
  highlightLast: 7,
  text: "Share what you know so far, even if the scope isn't defined yet.",
  steps: [
    "Send the form. A few lines about your sites or systems are enough.",
    "A specialist for the relevant area reviews your enquiry.",
    "We contact you to suggest next steps, such as a call or an assessment.",
  ],
  image: "/assets/images/home/cta.jpg",
  form: {
    title: "Send an enquiry",
    sub: "Fields marked * are required.",
    serviceLabel: "Service",
    servicePlaceholder: "Choose an option",
    services: [
      "Managed IT",
      "Cloud & AI",
      "Cybersecurity",
      "IT Infrastructure",
      "Audio Visual",
      "ELV & Surveillance",
      "Not sure yet",
    ],
    serviceHelp:
      'Not sure which service you need? Choose "Not sure yet" and a specialist will review your enquiry and suggest next steps.',
    messageLabel: "Message",
    messagePlaceholder: "Sites, systems, timeline or the problem you want to solve",
    submitText: "Contact Us",
    note: "We only use your details to reply to this enquiry.",
    doneText: "Thank you. A GS IT specialist will review your enquiry and contact you shortly.",
  },
};