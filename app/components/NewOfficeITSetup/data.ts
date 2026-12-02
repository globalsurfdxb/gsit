 import { portfolioData } from "../common/data";

    
 
export const BannerFormItem = {
  tag: "Plan · Build · Integrate · Go-Live",
  heading: "New Office IT Setup in Dubai",
  highlightLast: 3, // "Setup in Dubai" highlighted
  description:
    "Turn your empty floor plan into a connected workspace. GS IT executes your new office setup in Dubai, deploying network, cabling, security, AV, ELV, and cloud as one unified system, so your team can log in and work without delay.",
  backgroundImage: "/assets/images/new-office-it-setup/banner1.jpeg",
  mobbanner: "/assets/images/new-office-it-setup/new-office-mob.jpg",
  buttons: [
    {
      text: "Explore our solutions",
      icon: "ArrowRight",
      bgButton: "bg-primary",
      dark: true,
      href: "#solutions",
    },
    {
      text: "See How We Deliver",
      icon: "ArrowRight",
      bgButton: "bg-transparent",
      dark: false,
      href: "#how-we-work",
      hoverScroll: true,
    },
  ],
  points: [
    { value: "Since 2013", desc: "Operating in Dubai" },
    { value: "75+", desc: "IT & AV engineers" },
    { value: "SIRA-approved", desc: "CCTV & ELV engineers" },
    { value: "IT · AV · ELV", desc: "One project team" },
  ],
  form: {
    title: "Request a Call Back",
    subtitle: "Lets discuss your IT support needs",
    submitText: "Request Call Back",
    userOptions: ["1 - 10", "11 - 25", "26 - 50", "51 - 100", "100+"],
  },
};
 
 export const officeSetupData = {
  tag: "360° Technology Services for Your New Office",
  heading: "One Plan. One Partner.\nEvery Technology Your Office Needs.",
  highlightLast: 5,
  paragraphs: [
    "GS IT delivers the entire IT setup for new offices under one coordinated team. We combine IT infrastructure, networking, cloud, cybersecurity, AV, and ELV systems, including CCTV, access control, and communication, into a single integrated setup.",
    "From structured cabling and endpoint security to meeting room AV, we precisely manage every project phase through planning, supply, installation, testing, and handover. Once live, our ongoing AMC plans protect your workplace with uninterrupted IT operations.",
  ],
  image: "/assets/images/new-office-it-setup/main.jpeg",
  imageAlt: "New Office IT Setup Soutions",
};
export const servicesGridData = {
  tag: "Our Services",
  heading: "Complete IT Services\nfor Your New Office",
  highlightLast: 4,
  subhead:
    "Everything required to transform raw office space into a connected, fully operational workspace, managed by a single partner.",
  cards: [
    {
      title: "Office IT Planning & Design",
      description:
        "We assess your office layout, business needs, and move-in schedule to create a coordinated technology plan.",
      items: [
        "Site Survey & Floor-Plan Review",
        "User & Technology Requirements",
        "IT Infrastructure & System Design",
        "Internet & ISP Coordination",
        "Equipment Selection & Bill of Quantities (BOQ)",
        "Fit-Out Coordination & Project Timeline",
      ],
    },
    {
      title: "Cabling, Racks & Power Infrastructure",
      description:
        "Physical network pathways, server racks, and backup power units are installed in direct coordination with fit-out timelines.",
      items: [
        "Structured Data & Fiber Cabling",
        "Data Outlets & Floor Boxes",
        "Network Racks & Patch Panels",
        "Cable Management & Labeling",
        "UPS & Power Protection",
        "Power & Cooling Coordination",
      ],
    },
    {
      title: "Network, Cloud & Cybersecurity",
      description:
        "Secure access protocols, wireless coverage, and cloud accounts are configured to keep staff connected across all systems.",
      items: [
        "Internet & Network Configuration",
        "Switching & Business Wi-Fi",
        "Firewall & Secure Remote Access",
        "Microsoft 365 & Business Email",
        "User Identity & Access Management",
        "Servers, Storage & Backup",
      ],
    },
    {
      title: "Workplace Devices & Physical Security",
      description:
        "We prepare employee devices, business calling and physical security around your daily office operations.",
      items: [
        "Computers & Laptops",
        "Printers & Shared Devices",
        "Device Management",
        "IP Phones & Business Calling",
        "Biometric Attendance & Intercom",
        "CCTV & Access Control",
      ],
    },
    {
      title: "Meeting Rooms & AV Systems",
      description:
        "Conference rooms are equipped with advanced AV, displays, and wireless sharing setups for seamless media playback and daily board meetings.",
      items: [
        "Meeting Rooms & Boardrooms",
        "Video Conferencing Systems",
        "Displays & Interactive Screens",
        "Microphones, Speakers & Audio Systems",
        "Room Control & Booking Systems",
        "Digital Signage",
      ],
    },
    {
      title: "System Testing & Office Readiness",
      description:
        "Rigorous operational testing across wireless, voice, and security platforms ensure complete functional readiness for your staff.",
      items: [
        "Network & Wi-Fi Coverage Checks",
        "User Login & Application Testing",
        "Phone & Video Conferencing Tests",
        "CCTV & Access Control Validation",
        "Backup & Recovery Testing",
        "Issue Resolution & Acceptance Checks",
      ],
    },
    {
      title: "Training, Handover & Go-Live",
      description:
        "Authorized staff receive system documentation, admin access credentials, and hands-on guidance before official site move-in.",
      items: [
        "Remote & Onsite IT Support",
        "Preventive Maintenance",
        "Network & System Monitoring",
        "Backup & Security Reviews",
        "SLA-Based Support & Escalation",
        "Service Reporting & Account Management",
      ],
    },
    {
      title: "IT AMC & Ongoing Maintenance",
      description:
        "Keep your office supported with maintenance and technical assistance under an agreed scope and SLA.",
      items: [
        "Remote & Onsite IT Support",
        "Preventive Maintenance",
        "Network & System Monitoring",
        "Backup & Security Reviews",
        "SLA-Based Support & Escalation",
        "Service Reporting & Account Management",
      ],
      highlight: true,
      cta: { text: "Explore IT AMC Plans", href: "/it-amc" }, // update href
    },
  ],
};
export const businessEnvironmentsData = {
  tag: "Business Environments",
  heading: "Office IT Setup for Every\nBusiness Size and Structure",
  highlightLast: 4,
  subhead:
    "Whether establishing a standalone workplace or setting up a branch office in Dubai, GS IT delivers technology structured for your scale.",
  data: [
    {
      icon: "Building2",
      title: "Corporate Offices",
      description:
        "Reliable networks, secure Wi-Fi, employee devices, and meeting rooms for everyday productivity.",
    },
    {
      icon: "Globe",
      title: "Regional Offices",
      description:
        "Local office technology aligned with head-office network, cloud, and security standards.",
    },
    {
      icon: "ChartNoAxesCombined",
      title: "Growing Businesses",
      description:
        "Flexible infrastructure with room for additional users, devices, and workspaces as you grow.",
    },
    {
      icon: "Map",
      title: "Multi-Location Businesses",
      description:
        "Consistent IT standards, secure connectivity, and centralized management across offices.",
    },
  ],
};
export const deliveryProcessData = {
  tag: "Our Delivery Process",
  heading: "From Planning\nto Ongoing Support",
  highlightLast: 3,
  subhead:
    "Complete transparency at every phase of our new office IT setup gives leadership total control over launch timelines.",
  data: [
    { icon: "LandPlot", title: "Site Survey", description: "Assess your space and needs",url:""},
    { icon: "PanelsTopLeft", title: "IT Planning & Design", description: "Define systems and layout",url:"" },
    { icon: "Box", title: "Procurement", description: "Source approved equipment",url:"" },
    { icon: "Wrench", title: "Installation", description: "Install cabling and systems",url:"" },
    { icon: "SlidersHorizontal", title: "Configuration & Integration", description: "Connect systems to work together",url:"" },
    { icon: "TextSearch", title: "Testing & Validation", description: "Verify performance and readiness",url:"" },
    { icon: "Handshake", title: "Training, Handover & Go-Live", description: "Prepare your team and launch" ,url:""},
    { icon: "Toolbox", title: "IT AMC & Ongoing Support", description: "Maintain and support your office",url:"#" },
  ],
};
export const whyGsitDeliversData = {
  tag: "Why GS IT",
  heading: "How GS IT Delivers\na Complete Office IT Setup",
  highlightLast: 5,
  subhead:
    "GS IT, GS AV, GS IT Security, and GS Digital operate as a unified team to bring your new office to life. We handle the planning, deployment, and integration of core network infrastructure, AV systems, cybersecurity, ELV, physical security, and business software under a single project plan, coordinated delivery, and one point of contact.",
  cards: [
    {
      logo: "/assets/images/new-office-it-setup/1.svg", // update paths
      logoAlt: "GS.IT",
      title: "IT Infrastructure, Cloud &\nCybersecurity",
      description:
        "Cabling, networks, Wi-Fi, servers, computers, Microsoft 365, firewalls and endpoint protection, configured for your team.",
      gradient: "from-[#E8ECF5]",
    },
    {
      logo: "/assets/images/new-office-it-setup/2.svg",
      logoAlt: "GS.AV",
      title: "Enterprise\nAudio-Visual",
      description:
        "Meeting rooms, boardrooms, conferencing, displays and room controls, integrated for everyday collaboration.",
      gradient: "from-[#E6F5F1]",
    },
    {
      logo: "/assets/images/new-office-it-setup/3.svg",
      logoAlt: "GS.IT Security",
      title: "ELV &\nPhysical Security",
      description:
        "SIRA-approved CCTV, access control and communication systems, planned around your office and security requirements.",
      gradient: "from-[#F4F8E8]",
    },
    {
      logo: "/assets/images/new-office-it-setup/4.svg",
      logoAlt: "GS.Digital",
      title: "Business Apps &\nDigital Solutions",
      description:
        "Business applications, workflow automation, AI tools and digital assets, customized to your organizational requirements.",
      gradient: "from-[#FCE9E9]",
    },
  ],
  footer:
    "From the first floor plan to go-live and ongoing support, our specialists work together to deliver a {{connected workplace}}.",
};
export const clientSuccessData = {
  bgImage: `/assets/images/structured-handover/slider-banner.jpeg`,
  quoteIcon: `/assets/images/structured-handover/invertedcomma.svg`,
 slides: [
  {
    tags: ["Client Success", "Food Retail", "UAE"],
    number: "360°",
    numberLabel: "FULL-SCOPE COVERAGE",
    title: "One Partner.\nFull 360° Service",
    desc: "A leading international food company has trusted GS IT for over 7 years — a dedicated team delivering full 360° coverage across their Dubai offices and warehouse, spanning IT infrastructure, AV, ELV and SIRA-approved support, all under one accountable AMC.",
  },
  {
    tags: ["Client Success", "Government", "UAE"],
    number: "24/7",
    numberLabel: "COMMAND & CONTROL AV",
    title: "Complex AV.\nExperience center",
    desc: "For a UAE government client, GS IT maintains a complete, mission-critical AV environment — including a full command-and-control centre — kept operational around the clock.",
  },
  {
    tags: ["Client Success", "Real estate", "UAE"],
    number: "13",
    numberLabel: "Years | Zero downtime",
    title: "13 Years of IT AMC.\nZero Critical Downtime.",
    desc: "A leading UAE real-estate company has trusted GS IT with their IT AMC for 13 consecutive years — we keep their entire IT environment running with zero critical downtime across every site.",
  },
  {
    tags: ["Client Success", "Retail outlet", "UAE"],
    number: "20+",
    numberLabel: "Outlets Managed",
    title: "20+ Outlets.\nOne IT & ELV Partner",
    desc: "For 5 years, GS IT has run the complete IT and ELV stack for a leading UAE bakery-retail brand — full IT infrastructure and SIRA-approved ELV across the head office and 20+ outlets in Dubai and across the UAE, backed by a dedicated",
  },
],
};
  
   
 
export const recomData = {
    backgroundImage: "/assets/images/new-office-it-setup/ctabanner.jpeg", 
  mobbanner: "/assets/images/new-office-it-setup/mobctabanner.jpg", 
  tag: "",
  heading: "Your team should walk into a new \n office and start working, not wait for \n the IT to catch up.",
  highlightLast: 21,
  description:"Share your floor plan, headcount and move-in date. We will review the space and come back with a scoped plan for the whole technology environment.",
  points:["Floor plan or drawings","Target move-in date","Headcount and growth plan","Equipment you want to reuse"],
  cta: "Plan My office IT setup",
  ctaHref:"#",
  secondaryCta:"See how we Deliver",
  secondaryCtaHref:"#"
 }; 
 
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions ",
  highlightLast:3,
faqData: [
  {
    question: "What does a new office IT setup include?",
    answer:
      "A complete new office IT setup covers planning and design, structured cabling, network switching, Wi-Fi, firewall and internet, servers or cloud services, laptops and other endpoints, IP telephony, meeting-room AV, and CCTV and access control where required. It also includes the configuration, integration, testing, documentation, and handover that turn installed equipment into a working office.",
  },
  {
    question: "What should be planned before setting up IT for a new office?",
    answer:
      "Before setting up office IT in Dubai, plan headcount and growth, the floor plan and desk layout, comms-room location, power and cooling, internet providers, meeting spaces, security zones, the cloud and identity platform, and which existing equipment will be reused. Settling these decisions early ensures the new office IT infrastructure setup accounts for proper cable routes and rack capacity before the fit-out design is frozen.",
  },
  {
    question: "When should we bring an IT partner into a new office project?",
    answer:
      "As early as possible, ideally when the floor plan is still being finalized. Cable containment, floor boxes, comms-room ventilation, and power are far easier to plan when designing an IT setup for new office spaces than trying to retrofit them after ceilings and partitions are built.",
  },
  {
    question: "Who should manage a complete office technology deployment?",
    answer:
      "One accountable partner should manage the entire office technology setup, ideally brought on board before fit-out plans are finalized. That partner owns the architecture, coordinates the specialist trades and signs off end-to-end testing, which closes the integration gaps that occur when cabling, networking, AV, and security are sourced from separate vendors.",
  },
  {
    question: "How long does a new office IT setup take?",
    answer:
      "It depends on office size, the systems involved, equipment lead times, the ISP connection date, and the fit-out program. GS IT confirms a schedule after the site survey and aligns the office IT setup schedule to your target move-in date.",
  },
  {
    question: "What is the cost of setting up branch office IT in Dubai?",
    answer:
      "The cost of setting up branch office IT in Dubai depends on user count, floor area, required hardware redundancy, and specific security or AV standards. When setting up a branch office in Dubai, specialized office IT solutions are tailored to your spatial layout, existing corporate standards, and operational scale.",
  },
  {
    question: "What are the key things required for new office IT setup projects?",
    answer:
      "The primary things required for new office IT setup success include approved floor plans, ISP Internet delivery, structured network cabling, secure rack containment, endpoint hardware, and coordinated project management across all tech trades.",
  },
  {
    question: "What should be tested before an office goes live?",
    answer:
      "An office IT setup Dubai deployment requires rigorous validation: test every cabling point, Wi-Fi coverage across the floor, internet speed and failover, firewall rules, printing, voice calls, video conferencing, CCTV recording, door access, and a full employee sign-in on a real device. Testing should mirror how people will use the office on their first day.",
  },
  {
    question: "What documentation do we receive at handover?",
    answer:
      "A comprehensive handover pack with as-built drawings, rack layouts, the IP and VLAN plan, an asset register, configuration records, and admin credentials delivered securely. This ensures your team or a support partner can manage your new office IT setup smoothly following go-live.",
  },
  {
    question: "Is a new office IT setup different from IT relocation?",
    answer:
      "Yes. A new office setup designs and builds the technology environment for a space, while IT relocation focuses on moving existing equipment and systems with minimal downtime. Many moves need both: a new design for the new space, and a planned move of the equipment worth keeping.",
  },
  {
    question: "Do CCTV systems in a new Dubai office need SIRA approval?",
    answer:
      "Depending on the type of premises, CCTV and security systems in Dubai may need to meet SIRA requirements. GS IT's SIRA-approved engineers design and install CCTV to those requirements where they apply, as part of the same project as the network.",
  },
  {
    question: "What happens after the office goes live?",
    answer:
      "Your in-house team can run the office using the handover pack, or GS IT can continue to support it. Ongoing support is arranged separately, for example through an IT AMC.",
  },
],
};
export const comparisonPartnerData = {
  tag: "Why One Partner",
  heading: "Multiple Vendors vs\nOne Coordinated Partner",
  highlightLast: 3,
  subhead:
    "Specialists across IT, AV, security and business applications, brought together by one project lead.",
  headers: {
    area: "Project Area",
    typical: "Typical IT service provider",
    gsitTitle: "With GS IT",
    gsitSub: "One coordinated team",
    badge: "Recommended",
  },
  rows: [
    { area: "Planning", typical: "Each vendor plans its own scope from its own drawings", gsit: "One architecture for every system, agreed before ordering" },
    { area: "Vendor coordination", typical: "Your team or the fit-out contractor chases each trade", gsit: "One project lead sequences cabling, network, AV and ELV" },
    { area: "Infrastructure", typical: "Racks, power and containment sized for one package", gsit: "Space, power, cooling and containment sized for all systems and growth" },
    { area: "Network", typical: "Configured without knowing what AV, voice or CCTV needs", gsit: "Network designed around every connected device: phones, cameras, AV and Wi-Fi" },
    { area: "AV", typical: "Rooms installed, then found to lack network points or platform integration", gsit: "Rooms designed with network, calendar and video platform from the start" },
    { area: "Security", typical: "Firewall, CCTV and access control treated as unrelated jobs", gsit: "Segmentation, firewall policy, CCTV and access control designed together" },
    { area: "Configuration", typical: "Default settings, mixed naming, scattered credentials", gsit: "One standard for naming, addressing and admin access across systems" },
    { area: "Testing", typical: "Each vendor tests its own equipment", gsit: "End-to-end tests of how people will actually use the office" },
    { area: "Documentation", typical: "Partial, in different formats, sometimes missing", gsit: "One as-built pack: drawings, IP plan, asset register, credentials" },
    { area: "Handover", typical: "Several handovers and unclear ownership of issues", gsit: "One handover, one sign-off, one contact after go-live" },
  ],
  footer:
    "From the first floor plan to go-live and ongoing support, our specialists work together to deliver a {{connected workplace}}.",
};
export const handoverCardsData = {
  tag: "Project Handover",
  heading: "A Complete Handover. A Confident Start.",
  highlightLast: 3,
  subhead:
    "Receive the documentation, secure access and practical guidance to manage your new office.",
  cards: [
    {
      title: "Know Your Office",
      items: [
        {
          title: "As-Built Drawings",
          description: "Cable routes, outlet numbering and rack layouts.",
        },
        {
          title: "IP & Network Plan",
          description: "VLANs, IP ranges, Wi-Fi networks and firewall zones.",
        },
      ],
    },
    {
      title: "Keep Your Records",
      items: [
        {
          title: "Asset Register",
          description: "Device details, serial numbers and warranty dates.",
        },
        {
          title: "Configuration Records",
          description: "Firewall, switching and Microsoft 365 settings.",
        },
      ],
    },
    {
      title: "Take Control",
      items: [
        {
          title: "Secure Admin Access",
          description: "Administrator credentials transferred securely.",
        },
        {
          title: "Test Results",
          description: "Cabling, Wi-Fi, phone and video-meeting checks.",
        },
      ],
    },
    {
      title: "Ready to Operate",
      items: [
        {
          title: "User Training & Guides",
          description: "Staff walkthrough and meeting-room quick guides.",
        },
        {
          title: "Support & Escalation",
          description: "Who to contact and how to escalate an issue.",
        },
      ],
    },
  ],
};



export interface InsightCardItem {
  id: string;
  category: string;
  date: string;
  title: string;
  description: string;
  imageSrc: string;
  linkHref: string;
  isHighlighted?: boolean; // For cards with special button styles (like the dark blue action button on card 1)
}

export const latestInsightsData = {
  header: {
    tag: "LATEST INSIGHTS",
    heading: "Practical IT &\nSecurity Knowledge",
    highlightLast: 2, // Highlights "Security Knowledge"
    subhead: "Guidance from our engineers on keeping your business secure, stable, and future-ready.",
  },
  insights: [
    {
      id: "insight-1",
      category: "CYBER SECURITY",
      date: "13 APR 2026",
      title: "Overcoming Common Video Conferencing Challenges with Advanced Technologies",
      description: "How AI, 4K video, and advanced security features solve common video conferencing problems and boost hybrid team productivity.",
      imageSrc: "/images/insights/cyber-security.jpg",
      linkHref: "#insight-1",
      isHighlighted: true,
    },
    {
      id: "insight-2",
      category: "IT AMC",
      date: "13 APR 2026",
      title: "Why Choose IT AMC Instead of On-Demand IT Support in Dubai?",
      description: "Tired of IT downtime? How an IT AMC in Dubai delivers proactive monitoring and costs to keep your systems stable 24/7.",
      imageSrc: "/images/insights/it-amc.jpg",
      linkHref: "#insight-2",
    },
    {
      id: "insight-3",
      category: "AUDIO VISUAL",
      date: "13 APR 2026",
      title: "Overcoming Common Video Conferencing Challenges with Advanced Technologies",
      description: "How AI, 4K video, and advanced security features solve common video conferencing problems and boost hybrid team productivity.",
      imageSrc: "/images/insights/audio-visual.jpg",
      linkHref: "#insight-3",
    },
  ],
};
