 import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "IT Infrastructure · Dubai & UAE · Since 2013",
  heading: "Reliable & Ready to Scale \n IT Infrastructure Services in Dubai ",
  highlightLast: 5,
  description:
    "GS IT deploys and supports the network, cabling and server systems that keep a growing business in the UAE connected. We build these setups for daily reliability and steady performance. ",
  backgroundImage: "/assets/images/it-infrastructure/it-infrastructure.jpg",
  backgroundImageAlt:
    "Modern office workspace with employees using connected computer systems",
  mobbanner: "/assets/images/it-infrastructure/it-infra-mob.jpeg",
  mobbannerAlt:
    "Modern office workspace with employees using connected computer systems",
  points: [
    {
      value: `${portfolioData.years}+ Years `,
      desc: "Hands-on infrastructure experience",
    },
    { value: `Full Coverage`, desc: "Network, server and communications layers" },
    { value: `Multi-Sector`, desc: "Corporate, healthcare, retail and more" },
    { value: `UAE Wide`, desc: "Projects delivered across the Emirates " },
  ],
  buttons: [
    {
      text: "View our solutions ",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#infrastructure-solutions",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    },
  ],
};

export const strugglingIssuesData= {
  heading: "Struggling with \n These Issues?",
  highlightLast: 2,
  ctaText: "Solve them with GS IT",
  ctaHref: "/contact-it-services-dubai",
  issues: [
    {
      icon: "/assets/images/it-infrastructure/icon1.svg",
      text: "Network outages your users discover before the IT team does",
    },
    {
      icon: "/assets/images/it-infrastructure/icon2.svg",
      text: "Infrastructure designed years ago but never properly reassessed",
    },
    {
      icon: "/assets/images/it-infrastructure/icon3.svg",
      text: "Legacy cabling limiting the performance of modern systems",
    },
    {
      icon: "/assets/images/it-infrastructure/icon4.svg",
      text: "Servers struggling under workloads they were never sized for",
    },
    {
      icon: "/assets/images/it-infrastructure/icon5.svg",
      text: "Cloud apps running slowly due to unoptimized WAN architecture",
    },
    {
      icon: "/assets/images/it-infrastructure/icon6.svg",
      text: "Juggling multiple vendors while core issues remain unresolved",
    },
  ],
};


export const ITArchitectureData = {
  tag: "OVERVIEW",
  heading: "Advanced IT Architecture for \n Modern Businesses",
  highlightLast: 2,
  subhead:
    `GS IT has spent over ${portfolioData.years} years supporting IT infrastructure in Dubai, working with businesses across the UAE on projects of different sizes. Our IT infrastructure solutions and services span core networking and cabling to server, storage and business communications.`,
  items: [
    {
      type: "image",
      image: "/assets/images/it-infrastructure/mains1.jpg",
      alt: "Open-plan business office with network-connected workstations",
      title: "",
    },
    {
      type: "card",
      icon: "ShieldCheck",
      title: "Certified Across \nLeading Platforms",
      description:
        "Our engineers hold certifications across major networking, cloud and security platforms.",
    },
    {
      type: "card",
      icon: "HeartHandshake",
      title: "Long-Standing \nPresence in the UAE",
      description:
        `${portfolioData.years}+ years of IT expertise in the UAE comes with supplier ties, permit familiarity and compliance awareness.`,
    },
    {
      type: "card",
      icon: "HeartHandshake",
      title: "One Team from \nScoping to Handover",
      description:
        "The engineers who scope your project remain responsible throughout installation, testing and final delivery.",
    },
    {
      type: "card",
      icon: "BriefcaseBusiness",
      title: "Confidentiality on \nEach Engagement",
      description:
        "Business systems, credentials and internal data are handled with strict confidentiality throughout the project.",
    },
    {
      type: "cta",
      title: "Explore IT \nInfrastructure Consulting",
      description:
        "Strategic guidance on network design, capacity planning and infrastructure optimization as your business grows.",
      href: "/it-consulting",
    },
  ],
};
export const whyGsitData = {
  tag: "The Problem",
  heading: "When Your Infrastructure \n Needs a Closer Review",
  highlightLast: 4,
  subhead: "Signs that often point toward the need for professional IT infrastructure services in Dubai.",
  servicesData : [
  {
    icon: "TriangleAlert",
    title: "Frequent Downtime",
    description: "Repeated outages usually trace back to aging switches or damaged, poorly terminated cabling.",
    href: "#",
    featured: true,
  },
  {
    icon: "/assets/images/it-infrastructure/load.svg",
    title: "Slow File Access",
    description: "Delayed access to shared drives often signals a storage issue or local network congestion.",
    href: "#",
    featured: false,
  },
  {
    icon: "Cable",
    title: "Patchwork Cabling",
    description: "Unlabeled wires and mixed cable types turn simple troubleshooting into total chaos.",
    href: "#",
    featured: false,
  },
  {
    icon: "WifiSync",
    title: "Weak Wi-Fi Signals",
    description: "Weak signal in certain parts of the office usually points to poor access point placement.",
    href: "#",
    featured: false,
  },
  {
    icon: "/assets/images/it-infrastructure/charge.svg",
    title: "App Crashes & Lag",
    description: "Legacy server gear struggles under the weight of modern, resource-heavy applications.",
    href: "#",
    featured: false,
  },
  {
    icon: "ChartColumnIncreasing",
    title: "Scaling Bottlenecks",
    description: "Adding new staff or devices without a proper plan strains network capacity over time.",
    href: "#",
    featured: false,
  },
]
};
export const infrastructureData = {
  tag: "Our IT Infrastructure Solutions ",
  heading: "The Core Layers \n We Design, Deploy & Support",
  highlightLast: 5,
  subhead:
    "Networks, servers and business communications: the three layers most business systems depend on. We design, install and support all three as one connected infrastructure.",
  cta: {
    title: "Looking for a specific IT infrastructure solution? ",
    description:
      "Our scope extends beyond the services featured here. Contact our team to discuss your requirements and the support available.",
    button: "Get in touch",
    href: "/contact-it-services-dubai",
    background: "bg-[#F5F9FC]",
  },
  cardData: [
    {
      id: "1",
      label: "Network & Connectivity",
      cards: [
        {
          id: "business-enterprise",
          titleLine1: "Business & Enterprise Network Solutions",
          titleLine2: "",
          description:
            "Switching, Wi-Fi, SD-WAN, VPN and security planned as one network, for a single office or multiple branches.",
          image: "/assets/images/it-infrastructure/business-enterprise-network-solutions.jpeg",
          alt: "Business & Enterprise Network Solutions",
          highlighted: true,
          url: "/network-solutions",
        },
        {
          id: "structured-cabling",
          titleLine1: "Structured Cabling",
          titleLine2: "",
          description:
            "Cat6, Cat6A and fiber installed to ANSI/TIA-568 and ISO/IEC 11801 standards, Fluke tested and documented at handover.",
          image: "/assets/images/it-infrastructure/cabling1.jpeg",
          alt: "Organized network patch panels and Ethernet cabling in an IT rack",
          highlighted: true,
          url: "/structured-cabling-company",
        },
        {
          id: "switching-routing",
          titleLine1: "Switching & Routing",
          titleLine2: "",
          description:
            "Core switches and edge routers configured for reliable uptime and consistent speed.",
          image: "/assets/images/it-infrastructure/switching-routing.jpg",
          alt: "Hand plugging a blue fiber patch cable into a network switch port",
          highlighted: true,
          url: "/switching-and-routing-solutions",
        },
        {
          id: "business-managed-wi-fi",
          titleLine1: "Business & Managed Wi-Fi",
          titleLine2: "",
          description:
            "Wi-Fi 6/6E with RF surveys, guest isolation and central management for planned coverage across each floor.",
          image: "/assets/images/it-infrastructure/networking4.jpeg",
          alt: "Technician connecting an Ethernet cable to a wireless router",
          highlighted: true,
          url: "/managed-wifi-solutions-dubai",
        },
        {
          id: "sd-wan-branch-connectivity",
          titleLine1: "SD-WAN & Branch Connectivity",
          titleLine2: "",
          description:
            "Intelligent traffic steering and secure links between branches, without costly MPLS dependency.",
          image: "/assets/images/it-infrastructure/networking.jpg",
          alt: "Laptop displaying connected network security concepts",
          highlighted: true,
          url: "/sd-wan-branch-connectivity-dubai",
        },
        {
          id: "iot-solutions",
          titleLine1: "IoT Solutions",
          titleLine2: "",
          description:
            "Segmented networks that connect sensors, smart meters and building systems, kept separate from core business systems.",
          image: "/assets/images/it-infrastructure/physical.jpg",
          alt: "Connected smart building devices and IoT control interface",
          highlighted: true,
          url: "/iot-services",
        },
      ],
    },
    {
      id: "2",
      label: "Servers & Storage",
      cards: [
        {
          id: "server-solutions",
          titleLine1: "Server Solutions",
          titleLine2: "",
          description:
            "Rack and tower servers sized to your workloads, with headroom to grow.",
          image: "/assets/images/it-infrastructure/server3.jpeg",
          highlighted: true,
          url: "/server-and-storage",
        },
        {
          id: "nas-san-storage",
          titleLine1: "NAS & SAN Storage",
          titleLine2: "",
          description:
            "Centralized storage with synchronized access, simpler backups and room to scale.",
          image: "/assets/images/it-infrastructure/server1.jpeg",
          highlighted: true,
          url: "/nas-solutions",
        },
        {
          id: "virtualization",
          titleLine1: "Virtualization",
          titleLine2: "",
          description:
            "Run more workloads on fewer servers, with failover that helps keep applications online.",
          image: "/assets/images/it-infrastructure/virtualization.webp",
          highlighted: true,
          url: "/virtualization",
        },
      ],
    },
    {
      id: "3",
      label: "Unified Communications",
      cards: [
        {
          id: "ip-telephony-pbx",
          titleLine1: "IP Telephony & PBX",
          titleLine2: "",
          description:
            "On-premises IP PBX and desk phones that bring calls, extensions and voicemail into one system.",
          image: "/assets/images/it-infrastructure/physical3.jpeg",
          highlighted: true,
          url: "/ip-phone-solutions",
        },
        {
          id: "cloud-pbx",
          titleLine1: "Cloud PBX",
          titleLine2: "",
          description:
            "A hosted phone system your team uses from the office, at home or on mobile.",
          image: "/assets/images/ip-phone/overview1.jpeg",
          highlighted: true,
          url: "/cloud-pbx-dubai",
        },
        {
          id: "call-contact-center-solutions",
          titleLine1: "Call & Contact Center Solutions",
          titleLine2: "",
          description:
            "Call queues, IVR, recording and reporting, so customer calls reach the right person.",
          image: "/assets/images/call-center-solutions/core-capabilities.jpeg",
          highlighted: true,
          url: "/call-center-solutions",
        },
      ],
    },
  ],
};
export const BridgingData = {
  tag: "Bridging the Gaps",
  heading: "Infrastructure Gaps \n That Slow Businesses Down",
  highlightLast: 4,
  subhead: "Most infrastructure problems start small and go unaddressed until they affect daily work. An experienced IT infrastructure management company like GS IT closes these gaps with planning, documentation and the right equipment.",
  headers : {
    scenario: "Common Gap",
    without: "What It Leads To",
    with: "How GS IT Approaches It ",
  },
   table: [
  {
    scenario: "Cabling installed in phases with no single plan",
    without: "Runs become hard to trace and slow to repair",
    with: "A structured cabling plan mapped before installation starts"
  },
  {
    scenario: "Network sized for an old headcount",
    without: "Congestion grows as staff and devices increase",
    with: "Capacity planned around current and expected usage"
  },
  {
    scenario: "Equipment sourced without a documented spec",
    without: "Mixed hardware makes future upgrades harder",
    with: "Equipment selected against a clear written project scope"
  },
  {
    scenario: "Storage with no backup or mirroring plan",
    without: "A single failure can mean permanent data loss",
    with: "Backup and synchronized storage planned together, with copies kept off-site"
  },
  {
    scenario: "Wi-Fi access points added only after complaints",
    without: "Coverage gaps appear in meeting rooms and corners",
    with: "Wireless coverage planned across the full floor plan"
  },
  {
    scenario: "No rack labeling or as-built documentation",
    without: "Troubleshooting takes longer with every technician change",
    with: "Rack layouts and cable maps handed over at project close"
  },
  {
    scenario: "Server room without a cooling or power plan",
    without: "Hardware runs hotter and fails sooner than expected",
    with: "Physical space assessed for airflow, power and rack fit"
  },
  {
    scenario: "Office expansion planned without infrastructure input",
    without: "Moves get delayed waiting on cabling and network work ",
    with: "Cabling and network work planned ahead of the move date "
  }
]
};
export const approachData = {
  tag: "Our Approach",
  heading: "Structured Site Engineering & \n Infrastructure Delivery",
  highlightLast: 2,
  subhead:
    "As one of the established IT infrastructure companies in Dubai, we plan installations around your working hours to limit disruption.",
  data: [
    {
      number: "01",
      title: "Site Assessment",
      description:
        "A walkthrough of the space confirms the layout, existing systems and what the business needs.",
    },
    {
      number: "02",
      title: "Design & Planning",
      description:
        "Our engineers draft a detailed layout covering cable paths, rack space and equipment.",
    },
    {
      number: "03",
      title: "Procurement & Sourcing",
      description:
        "We source genuine hardware and materials against the approved design.",
    },
    {
      number: "04",
      title: "Installation & Testing",
      description:
        "Racks, switches and cabling are set up on site, followed by certification and performance testing.",
    },
    {
      number: "05",
      title: "Handover & Documentation",
      description:
        "Your team receives final cable maps, network configurations and warranty documents.",
    },
    {
      number: "06",
      title: "Ongoing Support & Maintenance ",
      description:
        "Optional AMC coverage maintains the infrastructure and resolves issues as they arise.",
    },
  ],
};
export const trackRecordData = {
  tag: "Built for the UAE",
  heading: "Compliance with \n UAE Infrastructure Realities",
  highlightLast: 3,
  subhead:
    "Local standards, regulations and carrier conditions shape how we design and deploy IT infrastructure in Dubai.",
  stats: [
    {
      title: "Global Cabling Standards",
      description:
        "Cabling and testing follow ANSI/TIA-568 and ISO/IEC 11801, alongside TDRA building telecom specifications for UAE projects.",
    },
    {
      title: "UAE Data Residency Awareness",
      description:
        "Storage and hosting are planned around your data residency needs.",
    },
    {
      title: "SIRA-Certified CCTV Installations",
      description:
        "GS IT is SIRA-certified for CCTV installation across Dubai.",
    },
    {
      title: "Carrier-Ready Connectivity",
      description:
        "Connectivity designs account for du and e& (Etisalat), the primary carriers serving UAE offices.",
    },
  ],
};
  export const partnersData = {
  tag: " Our Partners",
  heading: "Trusted \n Technology Alliances",
  highlightLast: 2 ,
  };
  export const logoData= [
  { src: "/assets/images/structured-cabling/partner1.svg", alt: "Belden" },
  { src: "/assets/images/structured-cabling/partner2.svg", alt: "D-Link" },
  { src: "/assets/images/structured-cabling/partner3.svg", alt: "Panduit" },
  { src: "/assets/images/structured-cabling/partner4.svg", alt: "Fluke" },
  { src: "/assets/images/structured-cabling/partner5.svg", alt: "Norden" },
  { src: "/assets/images/structured-cabling/partner6.svg", alt: "Legrand" },
  { src: "/assets/images/structured-cabling/partner7.svg", alt: "R&M" },
  { src: "/assets/images/structured-cabling/partner8.svg", alt: "Siemon" },
  { src: "/assets/images/structured-cabling/partner9.svg", alt: "Schneider Electric" },
  { src: "/assets/images/structured-cabling/partner10.svg", alt: "CommScope" },
]  ;
export const whygsData = {
  tag: "Why Choose Us",
  heading: "Custom Engineering & \n Execution for Modern IT Networks ",
  highlightLast:5,
  subhead: "Our work as an IT infrastructure solutions provider in Dubai combines careful site surveys, clean installation and long-term support that keeps business operations running smoothly.",
  whygs:[
  {
    "title": "Planning Before Purchase",
    "description": "Thorough site walkthroughs and cable mapping happen prior to hardware procurement.",
    "url":""
  },
  {
    "title": "Vendor-Neutral Approach",
    "description": "We recommend hardware based on technical fit and your workplace needs.",
    "url":""
  },
  {
    "title": "Fixed Scope, Clear Pricing",
    "description": "Each project is priced against a written scope, so costs are clear before work begins.",
    "url":""
  },
  {
    "title": "UAE Standards & Site Knowledge",
    "description": "UAE regulations and on-site realities influence every engineering decision on the project.",
    "url":""
  },
  {
    "title": "Complete Handover Documentation",
    "description": "Final handovers feature full rack diagrams, detailed cable schematics and access details.",
    "url":""
  },
  {
    "title": "SLA-Backed Expert Assistance",
    "description": "Ongoing support and maintenance available via SLA-backed AMC and managed services.",
    "url":""
  },
]
};
export const recomData = {
  backgroundImage:
    "/assets/images/it-infrastructure/it-infrastructure-cta.jpg",
  mobbanner: "/assets/images/it-infrastructure/mobctabanner.jpg",
  tag: "Get Started",
  heading: "Let's Discuss \n What Your Infrastructure Needs. ",
  highlightLast: 7,
  description:
    "Connect with GS IT to walk through your setup and figure out where to begin. ",
  cta: "Connect with experts ",
  ctaHref: "/contact-it-services-dubai",
  points: [
    "No-cost site evaluation",
    "Room to scale as you grow",
    "Pricing matched to scope",
    "Configs and cable maps provided",
  ],
};
export const BusinessImpactData = {
  tag: "Related Services",
  heading: "Beyond Core \n IT Infrastructure Services",
  highlightLast: 3,
  subhead: "From regular maintenance to office moves, these services support continuous business operations and connectivity. ",
  table: [
   {
    icon: "Toolbox",
    title: "IT AMC Services",
    description: "A fixed annual contract covers preventive maintenance and issue resolution.",
    href: "/it-amc-dubai",
  },
   {
    icon: "/assets/images/icons/grid.svg",
    title: "Managed IT Services",
    description: "GS IT manages daily IT operations and resolves issues before they escalate.",
    href: "/managed-it-services-dubai",
  },
   {
    icon: "Handshake",
    title: "IT Outsourcing Solutions",
    description: "An outsourced technical partner that takes over day-to-day IT responsibilities for your business.",
    href: "/it-outsourcing-dubai",
  },
   {
    icon: "MapPinSearch",
    title: "IT Infrastructure Relocation",
    description: "Planned moves of hardware, cabling and network equipment to your new workspace.",
    href: "/it-relocation",
  },
],

};
export const faqHeaderData = {
  tag: "Questions We Get Asked",
  heading: "Common Questions on \n IT Infrastructure Solutions",
  highlightLast:7,
 faqData : [
  {
    question: "How long does office cabling take with IT infrastructure services in Dubai?",
    answer: 'Most single-floor office cabling projects take three to four working days, including testing. Timelines depend on office size, point count and existing cable runs. Large-scale IT infrastructure solutions in Dubai, covering multiple floors or buildings can extend over several weeks.',
  },
  {
    question: "Can GS IT redesign an existing network without replacing everything?",
    answer: 'In many cases, the network can be redesigned around hardware that still performs well. GS IT reviews each component and rebuilds only the parts causing performance issues, keeping IT infrastructure optimization practical without unnecessary hardware expenses.',
  },
  {
    question: "Do you provide IT infrastructure support services after installation is complete?",
    answer: 'Yes, ongoing IT infrastructure support is available through a separate IT AMC or a managed IT services agreement. Standard installation projects include testing and a handover period only. Businesses that need continuous IT infrastructure support services can add that coverage separately.',
    links: [{ text: "IT AMC", href: "/it-amc-dubai" }],
  },
  {
    question: "What is included in an IT infrastructure consulting engagement?",
    answer: 'Our IT infrastructure consulting services include a review of your current network, a design and capacity plan and ongoing guidance as the business expands. The review highlights inefficiencies and areas to improve, and its findings guide layout and equipment choices well beyond the first installation.',
    links: [{ text: "IT infrastructure consulting services", href: "/it-consulting" }],
  },
  {
    question: "How do you decide between structured cabling and wireless setups for an office?",
    answer: 'The choice depends on device density, building layout and the kind of flexibility the space needs. Wired connections generally suit fixed desks and heavy data transfer. Wireless setups work well for shared spaces and areas where running cable is difficult.',
    links: [{ text: "Wireless setups", href: "/managed-wifi-solutions-dubai" }],
  },
  {
    question: "Can a small business benefit from IT infrastructure outsourcing services?",
    answer: 'Yes, especially when no dedicated IT team is in place. Smaller businesses often rely on IT infrastructure outsourcing services to run their network and day-to-day IT, while larger teams may only need support for specific projects.',
    links: [{ text: "IT infrastructure outsourcing services", href: "/it-outsourcing-dubai" }],
  },
  {
    question: "What happens during a site assessment before a project starts?",
    answer: 'A site assessment covers existing cabling, available rack space and current network performance. The findings help decide the design plan and equipment list for the project. Most IT infrastructure management services start with this step, whatever the project size.',
  },
  {
    question: "Can existing servers be integrated into a new network design?",
    answer: 'In most cases, yes. Existing servers are assessed for compatibility with new switching and storage components. Older hardware nearing end of life is flagged in the assessment report with the reason for replacement.',
    links: [{ text: "switching", href: "/switching-and-routing-solutions" }],
  },
  {
    question: "Do you work with businesses moving to a new office space?",
    answer: 'Yes, office relocation is one of the most common project types we handle. As one of the IT infrastructure companies in Dubai with relocation experience, GS IT plans cabling and network equipment before the move date to avoid delays. Early preparation helps IT infrastructure solutions in Dubai stay on schedule during a relocation.',
    links: [{ text: "office relocation", href: "/it-relocation" }],
  },
  {
    question: "How is IT infrastructure management different from basic IT support?",
    answer: 'Basic IT support usually covers day-to-day user issues like devices and software. IT infrastructure management solutions focus on the underlying network, cabling and server systems those devices depend on. Knowing the difference helps businesses choose IT infrastructure management companies that match their operational needs.',
  },
]
};
