// GS IT has delivered in the UAE since 2013. Years in business counts 2013 as year one
// (14 in 2026) and goes up by one each January.
export const FOUNDED_YEAR = 2013;

// clients and projects are written with the thousands separator, as shown on the site ("1,500").
export const portfolioData = {
  years: String(new Date().getFullYear() - FOUNDED_YEAR + 1),
  clients: "1,500",
  employees: "150",
  projects: "4,500",
  google_score: "4.8",
  av_engineers: "15",  
};

// The same counts with thousands separators, for use in text: `${portfolioFormatted.clients}+ clients` → "1,500+ clients".
// JSON data files use the {clients_formatted}, {employees_formatted} and {projects_formatted} tokens instead.
const withCommas = (n: string) => Number(n.replace(/,/g, "")).toLocaleString("en-US");
export const portfolioFormatted = {
  clients: withCommas(portfolioData.clients),
  employees: withCommas(portfolioData.employees),
  projects: withCommas(portfolioData.projects),
};

// GS IT contact details used across pages. Change the number here and every page follows.
// JSON data files use the {phone} and {phone_href} tokens instead (filled by fillPortfolio).
export const contactData = {
  phone: "+971 4 578 6518", // as displayed
  phoneTel: "+97145786518", // digits only, for building links
  phoneHref: "tel:+97145786518",
  email: "hello@gs-it.ae",
  emailHref: "mailto:hello@gs-it.ae",
  address: [
    "GS IT (Global Surf IT Infrastructure)",
    "SIT Tower, Dubai Silicon Oasis",
    "P.O. Box 13653, Dubai, UAE",
  ],
  hours: [
    "Monday – Friday: 8:30am to 5:30pm",
    "Remote Support: Available 24/7",
  ],
};
export const statsData = [
  {
    value: `${portfolioData.years}+`,
    label: "Years",
    description: "Serving the UAE businesses",
  },
  {
    value: `${portfolioData.clients}+`,
    label: "Clients",
    description: "From SMEs to enterprises",
  },
  {
    value: `${portfolioData.employees}+`,
    label: "Experts",
    description: "Fast, focused & certified",
  },
  {
    value: `${portfolioData.projects}+`,
    label: "Projects",
    description: "Delivered across sectors",
  },
];

export const TechnologyAlliancesData = [
  { src: "/assets/images/elv/pa1.svg", alt: "" },
  { src: "/assets/images/elv/pa2.svg", alt: "" },
  { src: "/assets/images/elv/pa3.svg", alt: "" },
  { src: "/assets/images/elv/pa4.svg", alt: "" },
  { src: "/assets/images/elv/pa5.svg", alt: "" },
];
export const ClienteleData = [
  { src: "/assets/images/home/org/org1.svg", alt: "" },
  { src: "/assets/images/home/org/org2.svg", alt: "" },
  { src: "/assets/images/home/org/org3.svg", alt: "" },
  { src: "/assets/images/home/org/org4.svg", alt: "" },
  { src: "/assets/images/home/org/org5.svg", alt: "" },
  { src: "/assets/images/home/org/org6.svg", alt: "" },
  { src: "/assets/images/home/org/org7.svg", alt: "" },
  { src: "/assets/images/home/org/org8.svg", alt: "" },
  { src: "/assets/images/home/org/org9.svg", alt: "" },
  { src: "/assets/images/home/org/org10.svg", alt: "" },
  { src: "/assets/images/home/org/org11.svg", alt: "" },
  { src: "/assets/images/home/org/org12.svg", alt: "" },
  { src: "/assets/images/home/org/org13.svg", alt: "" },
  { src: "/assets/images/home/org/org14.svg", alt: "" },
  { src: "/assets/images/home/org/org15.svg", alt: "" },
  { src: "/assets/images/home/org/org16.svg", alt: "" },
  { src: "/assets/images/home/org/org17.svg", alt: "" },
  { src: "/assets/images/home/org/org18.svg", alt: "" },
  { src: "/assets/images/home/org/org19.svg", alt: "" },
  { src: "/assets/images/home/org/org20.svg", alt: "" },
  { src: "/assets/images/home/org/org21.svg", alt: "" },
  { src: "/assets/images/home/org/org22.svg", alt: "" },
  { src: "/assets/images/home/org/org23.svg", alt: "" },
  { src: "/assets/images/home/org/org24.svg", alt: "" },
  { src: "/assets/images/home/org/org25.svg", alt: "" },
  { src: "/assets/images/home/org/org26.svg", alt: "" },
  { src: "/assets/images/home/org/org27.svg", alt: "" },
  { src: "/assets/images/home/org/org28.svg", alt: "" },
  { src: "/assets/images/home/org/org29.svg", alt: "" },
];

export const testimonialsData = {
  Header: {
    tag: "Client Reviews",
    heading: "Trusted by \n 1,500+ UAE Businesses",
    highlightLast: 3,
  },
  review: [
    {
      image: "/assets/images/home/us.jpg",
      name: "Mark Jestony Catolos",
      role: "AV & Theatre Technical Team, Raha International School",
      companyLogo: "/assets/images/icons/review2.svg",
      quote:
        "From the initial site visit to final commissioning, GS IT delivered a flawless audiovisual setup on schedule. Our IB Diploma Drama & Theatre facility at Raha International School is now fully equipped with state-of-the-art lighting and sound infrastructure.",
    },
    {
      image: "/assets/images/home/us.jpg",
      name: "Likhitha Sudarsanan",
      role: "Jr. IT Administrator- ARAB EXPO",
      companyLogo: "/assets/images/icons/review1.svg",
      quote:
        "GS IT has been excellent in supporting our company. The supporting engineers, have been very responsive, professional, and helpful. Their dedication and timely support have made a real positive impact on our operations. We truly appreciate their efforts and highly recommend their services.",
    },
    {
      image: "/assets/images/home/us.jpg",
      name: "Sreejesh Sasikumar",
      role: "Senior IT Manager -Chestertons",
      companyLogo: "/assets/images/icons/review3.svg",
      quote:
        "GS IT has proven to be an invaluable partner, far beyond the role of a mere vendor. They proactively address potential issues before they escalate, and swiftly manage any arising problems with remarkable efficiency. Special recognition goes to onsite support and the entire support engineering team for their outstanding responsiveness and meticulous attention to detail. Their unwavering dedication ensures smooth operations and exceptional service. Highly recommended.",
    },
  ],
};
export const TrustedbyData = [
  { src: "/assets/images/itamc/client1.svg", alt: "INB" },
  { src: "/assets/images/itamc/client2.svg", alt: "American School" },
  { src: "/assets/images/itamc/client3.svg", alt: "MultiBank Group" },
  { src: "/assets/images/itamc/client4.svg", alt: "Bayara" },
  { src: "/assets/images/itamc/client5.svg", alt: "Emaar" },
  { src: "/assets/images/itamc/client6.svg", alt: "Dubai Holding" },
  { src: "/assets/images/itamc/client7.svg", alt: "Dubai Municipality" },
  { src: "/assets/images/itamc/client8.svg", alt: "Pullman Hotels and Resorts" },
  { src: "/assets/images/itamc/client9.svg", alt: "Swiss International" },
  { src: "/assets/images/itamc/client10.svg", alt: "Dubai Health Authority" },
  { src: "/assets/images/itamc/client11.svg", alt: "Thumbay" },
  { src: "/assets/images/itamc/client12.svg", alt: "Sobha Construction" },
];

export const partnersData = [
  { src: "/assets/images/home/partners/client1.svg", alt: "" },
  { src: "/assets/images/home/partners/client2.svg", alt: "" },
  { src: "/assets/images/home/partners/client3.svg", alt: "" },
  { src: "/assets/images/home/partners/client4.svg", alt: "" },
  { src: "/assets/images/home/partners/client5.svg", alt: "" },
  { src: "/assets/images/home/partners/client6.svg", alt: "" },
  { src: "/assets/images/home/partners/client07.svg", alt: "" },
  { src: "/assets/images/home/partners/client8.svg", alt: "" },
  { src: "/assets/images/home/partners/client9.svg", alt: "" },
  { src: "/assets/images/home/partners/client10.svg", alt: "" },
  { src: "/assets/images/home/partners/client12.svg", alt: "" },
  { src: "/assets/images/home/partners/client13.svg", alt: "" },
  { src: "/assets/images/home/partners/client14.svg", alt: "" },
  { src: "/assets/images/home/partners/client15.svg", alt: "" },
  { src: "/assets/images/home/partners/client16.svg", alt: "" },
  { src: "/assets/images/home/partners/client17.svg", alt: "" },
  { src: "/assets/images/home/partners/client18.svg", alt: "" },
  { src: "/assets/images/home/partners/client19.svg", alt: "" },
];
export const IndustriesHeaderData = {
  tag: "Industries we serve",
  heading: "IT That Understands {{Your Sector}}",
  highlightLast: 4,
  subhead:
    "As an active presence on the ground, we know the IT realities of the UAE's key industries including compliance pressures, operational demands, and the things that can't go wrong.",
  data: [
    {
      icon: "Landmark",
      title: "Government & Public Sector",
      description: "Secure infrastructure designed for UAE compliance standards.",
      href: "",
    },
    {
      icon: "Hospital",
      title: "Healthcare",
      description: "Reliable connectivity and patient data residency support.",
      href: "",
    },
    {
      icon: "GraduationCap",
      title: "Education",
      description: "High-density campus networks and device management.",
      href: "",
    },
    {
      icon: "Handshake",
      title: "Hospitality",
      description: "Secure guest Wi-Fi and CCTV systems, with SIRA compliance for Dubai properties.",
      href: "",
    },
    {
      icon: "HandCoins",
      title: "Retail",
      description: "Multi-branch syncing and secure POS architecture.",
      href: "",
    },
    {
      icon: "Van",
      title: "Logistics",
      description: "High-availability networks for 24/7 operations centers.",
      href: "",
    },
    {
      icon: "Factory",
      title: "Industrial",
      description: "Rugged infrastructure bridging OT and corporate IT.",
      href: "",
    },
  ],
  industryCTA: {
    title: "Your Industry",
    description: `Don't see yours? ${portfolioData.clients}+ clients across every sector. Let's talk.`,
    href: "/contact-it-services-dubai",
  },
};

// Client success slider (New office IT setup, Switching handover and IT AMC pages)
export const clientSuccessData = {
  bgImage: `/assets/images/structured-handover/slider-banner.jpeg`,
  quoteIcon: `/assets/images/structured-handover/invertedcomma.svg`,
  slides: [
    {
      tags: ["Client Success", "Food Industry", "UAE"],
      number: "360°",
      numberLabel: "FULL-SCOPE COVERAGE",
      title: "One Partner.\nFull 360° Service",
      desc: "An established international food company has trusted GS IT for over 7 years, with a dedicated team delivering full 360° coverage across their Dubai offices and warehouse. This spans IT infrastructure, AV, ELV and SIRA-approved CCTV under one accountable AMC.",
    },
    {
      tags: ["Client Success", "Government", "UAE"],
      number: "24/7",
      numberLabel: "COMMAND & CONTROL AV",
      title: "Mission-Critical AV.\nAlways Operational.",
      desc: "For a UAE government client, GS IT maintains a complete, mission-critical AV environment. This includes a full command-and-control center kept operational around the clock.",
    },
    {
      tags: ["Client Success", "Real estate", "UAE"],
      number: `${portfolioData.years}`,
      numberLabel: "Years | IT AMC Partner",
      title: `${portfolioData.years} Years of IT AMC.\nStable Operations Across Sites.`,
      desc: `A leading UAE real-estate company has trusted GS IT with their IT AMC for ${portfolioData.years} consecutive years. GS IT keeps their IT environment stable and supported across every site.`,
    },
    {
      tags: ["Client Success", "Retail outlet", "UAE"],
      number: "20+",
      numberLabel: "Outlets Managed",
      title: "20+ Outlets.\nOne IT & ELV Partner",
      desc: "For 5 years, GS IT has run the complete IT and ELV stack for a well-known UAE bakery-retail brand. A dedicated AMC engineer supports IT infrastructure and ELV systems across the head office and 20+ outlets in the UAE. Outlets in Dubai also run SIRA-approved CCTV.",
    },
  ],
};
