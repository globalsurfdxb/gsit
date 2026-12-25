import { portfolioFormatted } from "@/app/components/common/data";
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "WI-FI 6/6E/7 DEPLOYMENT · DUBAI, UAE",
  heading: "Scalable Wi-Fi Solutions in Dubai for \n Modern Workplaces",
  highlightLast: 3,
  description: "GS IT designs and deploys secure, scalable wireless networks across UAE, built for high-density environments, outdoor coverage, and enterprise-grade performance.",
  backgroundImage: "/assets/images/wi-fi-solutions/banner.jpeg",
  mobbanner: "/assets/images/wi-fi-solutions/mob-banner.jpeg",
  backgroundImageAlt: "Smiling professional working on a laptop in a bright office",
  points: [
    { value: `${portfolioData.years}+`, desc: "Years in IT Deployment" },
    { value: "Wi-Fi 6/6E/7", desc: "Future-ready solutions" },
    { value: 'Secure', desc: "Access & policy control" },
    { value: "UAE", desc: "Indoor & outdoor coverage" }
  ],
  buttons: [
    {
      text: "Explore our solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#our-solutions",
      hideUrl: true,
    },
    {
      text: "Connect with <uppercase>W</uppercase>i-<uppercase>F</uppercase>i experts",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    },
  ],
};

export const servicesData = {
  tag: "What We Fix",
  heading: "Major Wi-Fi \n Challenges We Solve",
  highlightLast: 3,
  subhead: "Dubai's complex buildings, dense commercial environments, and extreme heat make basic consumer routers unreliable. These are the issues our professional Wi-Fi setup resolves.",
servicesData: [
  {
    icon: "AlignHorizontalSpaceAround",
    title: "Patchy Coverage & Dead Zones",
    description: "Consumer APs fail in large spaces, so we provide complete signal coverage across all areas.",
    href: "#",
    featured: true,
  },
  {
    icon: "SignalHigh",
    title: "Network Instability Under Load",
    description: "We build networks that stay stable during peak usage, preventing crashes when traffic spikes.",
    href: "#",
    featured: true,
  },
  {
    icon: "ShieldQuestion",
    title: "Weak Security Controls",
    description: "Our teams deliver isolated, policy-driven segments that successfully protect every user type.",
    href: "#",
    featured: true,
  },
  {
    icon: "Users",
    title: "Fragmented Management",
    description: "We consolidate multiple configurations into a unified, easy-to-control operational framework.",
    href: "#",
    featured: true,
  },
  {
    icon: "Layers",
    title: "Limited Multi-Service Support",
    description: "Modern operations need networks that handle data, CCTV cameras, and IoT devices without congestion.",
    href: "#",
    featured: true,
  },
  {
    icon: "Cast",
    title: "Roaming Drops Across APs",
    description: "We steer devices to the nearest signal dynamically, preventing drops as people walk.",
    href: "#",
    featured: true,
  },
],
};


export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Our Technology Partners ",
  highlightLast: 1,
}
export const partnerslogoData = [
  { src: "/assets/images/wi-fi-solutions/partner1.svg", alt: "Synology" },
  { src: "/assets/images/wi-fi-solutions/partner2.svg", alt: "Buffalo" },
  { src: "/assets/images/wi-fi-solutions/partner3.svg", alt: "QNAP" },
  { src: "/assets/images/wi-fi-solutions/partner4.svg", alt: "NetApp" },
  { src: "/assets/images/wi-fi-solutions/partner5.svg", alt: "Hewlett Packard Enterprise" },
];





export const recomData = {
  backgroundImage: "/assets/images/wi-fi-solutions/ctabanner.jpeg",
  mobbanner: "/assets/images/wi-fi-solutions/mob-ctabanner.jpg",
  tag: "",
  heading: "Ready to switch to professional Wi-Fi \n solutions for network stability? ",
  highlightLast: 11,
  description: "Connect with GS IT for expert Wi-Fi installation in Dubai. We handle everything from design and deployment to ongoing support, backed by SLA commitments.",

  cta: "Book your free consultation",
  ctaHref: "/contact-it-services-dubai",
};



export const industriesData = {
  tag: "INDUSTRIES WE SERVE  ",
  heading: "Wi-Fi Solutions for \n Every Industry Across UAE",
  highlightLast: 4,
  subhead:
    "GS IT deploys Wi-Fi solutions across the UAE's major sectors to meet high client density and cloud-based workflow requirements.",
  data: [
    {
      icon: "Handshake",
      title: "Hospitality",
      description: "Wi-Fi for hotel guests, digital check-in & IoT locks.",
      href: "",
    },
    {
      icon: "Building",
      title: "Commercial",
      description: "Stable network for business apps & busy office floors.",
      href: "",
    },
    {
      icon: "GraduationCap",
      title: "Education",
      description: "Scalable networks for e-learning platforms & devices.",
      href: "",
    },
    {
      icon: "Hospital",
      title: "Healthcare",
      description: "Secure Wi-Fi protects patient records & communication.",
      href: "",
    },
    {
      icon: "Landmark",
      title: "Government",
      description: "Secure, high-availability Wi-Fi for CCTV and IoT.",
      href: "",
    },
    {
      icon: "MapPinHouse",
      title: "Residential",
      description: "Wi-Fi for multiple residents, IoT, & shared amenities.",
      href: "",
    },
    {
      icon: "ShoppingCart",
      title: "Retail",
      description: "Unified network for POS systems, kiosks, & displays.",
      href: "",
    },
  ],

  industryCTA: {
    title: "Your Industry",
    description: `${portfolioFormatted.clients}+ clients across all sectors—we've got you covered.`,
    href: "/contact-it-services-dubai",
  },
};
 export const overviewData = {
  tag: "Overview",
  heading: "Wi-Fi Built for \n Business-Grade Connectivity",
  highlightLast: 2 ,
  subhead:
    "GS IT steps in to design and deliver secure and scalable wireless networks across the UAE. Our business Wi-Fi solutions are characterized by local engineers, precise planning, scalable designs, and end-to-end support.",
 items: [
  {
    type: "image",
    image: "/assets/images/wi-fi-solutions/overview1.jpeg",
    alt: "Man smiling at his phone beside a window, with Wi-Fi signal icons over a city view",
    title: "",
  },
  {
    type: "card",
    icon: "Grid2x2",
    title: "Precise Signal Mapping Before Setup",
    description: "Technicians map exact signal coverage across your building, sizing access points precisely to space needs.",
  },
  {
    type: "card",
    icon: "UserCog",
    title: "One Team from Survey to Support",
    description: "GS IT engineers handle surveys, cabling, mounting, setup, and support without relying on outside subcontractors.",
  },
  {
    type: "card",
    icon: "ThermometerSnowflake",
    title: "Engineered for UAE Conditions",
    description: "Designs withstand local concrete, high heat, dust, and TDRA mandates where consumer hardware usually fails.",
  },
  {
    type: "card",
    icon: "Network",
    title: "Scales Without a Complete Rebuild",
    description: "Centralized policies let new floors or branch offices join your current network without full platform rebuilds.",
  },
  {
    type: "image",
    image: "/assets/images/wi-fi-solutions/overview2.jpeg",
    alt: "Man in a light blue shirt on a phone call, holding a tablet beside a large office window",
    title: "",
  },
],
};
 export const serverChoicesData = {
  tag: "IMPACT WE DELIVER ",
  heading: "Advantages of \n Business Wi-Fi Solutions ",
  highlightLast: 3 ,
  subhead:
    "The right Wi-Fi partner delivers more than connectivity. Here is what businesses across Dubai consistently gain after a structured Wi-Fi setup from GS IT. ",
 items: [
  {
    type: "card",
    icon: "Grid2x2X",
    title: "Remove Weak Zones",
    description: "Expert RF modeling and professional AP placement eliminate dead spots for uniform facility coverage.",
  },
  {
    type: "card",
    icon: "Rocket",
    title: "Boost Device Speeds",
    description: "Planned network designs and capacity assessments prevent congestion to support bandwidth-heavy apps.",
  },
  {
    type: "card",
    icon: "Globe",
    title: "Reduce Network Drops",
    description: "Cleaner channels combined with stable roaming and optimal AP power minimize daily device disruptions.",
  },
  {
    type: "card",
    icon: "GlobeLock",
    title: "Better Network Security",
    description: "Multi-layered protection secures vital business data and internal company operations from cyberattacks.",
  },
  {
    type: "card",
    icon: "UserCheck",
    title: "Lower IT Workload",
    description: "Managed Wi-Fi services relieve your in-house engineering team by handling manual troubleshooting tasks.",
  },
  {
    type: "card",
    icon: "Split",
    title: "Cross-Building Roaming",
    description: "Unified infrastructure keeps users fully connected across floors without experiencing dropped sessions.",
  },
],
};
export const usecaseData = {
  tag: "Our Solutions ",
  heading: "Wi-Fi Solutions \n Customized to Your Needs ",
  highlightLast: 4,
  subhead:
    "From lightweight SMB setups to enterprise-grade wireless networks, our Wi-Fi packages in Dubai are designed to match any environment and scale with your business.",

 cardsitem: [
  {
    id: "retail-store-security",
    titleLine1: "Managed Wi-Fi Solutions",
    titleLine2: "",
    description: "Predictable monthly fee covers remote Wi-Fi monitoring and updates under a single SLA.",
    image: "/assets/images/wi-fi-solutions/solution1.jpeg",
    highlighted: false,
    url: "/managed-wifi-solutions-dubai",
  },
  {
    id: "educational-institutions",
    titleLine1: "Enterprise & Campus Wi-Fi Solutions",
    titleLine2: "",
    description: "Unified infrastructure manages high-density traffic across large multi-floor campuses.",
    image: "/assets/images/wi-fi-solutions/solution2.jpeg",
    highlighted: false,
    url: "/enterprise-wifi-solutions",
  },
  {
    id: "residential-buildings",
    titleLine1: "Villa & Large Home Wi-Fi Solutions",
    titleLine2: "",
    description: "Professional AP installation for multi-floor villas, large homes, and outdoor spaces",
    image: "/assets/images/wi-fi-solutions/solution3.jpeg",
    highlighted: false,
    url: "/villa-wifi-solutions",
  },
  {
    id: "corporate-office-spaces",
    titleLine1: "Hotel & Hospitality Wi-Fi Solutions",
    titleLine2: "",
    description: "High-density coverage for guest rooms, lobbies, and events with branded portal access.",
    image: "/assets/images/wi-fi-solutions/hospitality-wifi.jpeg",
    highlighted: false,
    url: "/hospitality-wifi-solutions",
  },
],
};
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on Business Wi-Fi Solutions",
  highlightLast: 6,
  faqData: [
  {
    question: "Why do organizations in Dubai need advanced Wi-Fi solutions?",
    answer: "Dubai's complex buildings, dense commercial environments, and extreme heat make basic routers unreliable. Advanced wireless internet in Dubai means stable coverage, smooth operations, stronger security, and consistent performance. GS IT delivers the best Wi-Fi solutions with scalable designs, centralized management, 24/7 support, and local maintenance, which are fully customized to each business's environment and requirements.",
  },
  {
    question: "What is the typical Wi-Fi cost in Dubai for a business network?",
    links: [{ text: "cabling needs", href: "/wifi-cabling" }],
    answer: "The Wi-Fi price in Dubai for a business setup depends on network size, density, cabling needs, and security requirements. GS IT offers flexible, cost effective Wi Fi solutions with transparent pricing after an initial assessment, so you know the budget before any work begins.",
  },
  {
    question: "How quickly can you install a new Wi-Fi network in the UAE?",
    answer: "Most Wi-Fi installation Dubai projects complete within a short timeline post-survey. Smaller setups can often be done as same day Wi-Fi installation for urgent needs, while larger facilities need extended RF planning for full indoor and outdoor coverage. GS IT manages the entire process with minimum disruption.",
  },
  {
    question: "Is your support available 24/7 across Dubai and the UAE?",
    links: [{ text: "AMC", href: "/it-amc-dubai" }, { text: "managed Wi-Fi", href: "/managed-wifi-solutions-dubai" }],
    answer: "Yes. AMC and managed Wi-Fi clients receive 24/7 remote support with health checks, monitoring, and alerts. This guarantees immediate response to wireless internet UAE issues, especially for operations running beyond standard hours. Preventive monitoring keeps your network consistently operational.",
  },
  {
    question: "What makes GS IT a reliable Wi-Fi company in Dubai?",
    answer: "GS IT is recognized for professional Wi-Fi solutions because we design enterprise-grade networks built for the city's unique challenges. Our Wi-Fi technicians in Dubai bring structured design, centralized management, and local on-site maintenance along with same day Wi-Fi installation for urgent business needs when required.",
  },
  {
    question: "How is office Wi-Fi different from standard home setup?",
    links: [{ text: "home setups", href: "/villa-wifi-solutions" }],
    answer: "Office Wi-Fi solutions handle more users, heavier applications, and stricter security needs than home setups. They rely on multiple APs, strategic design, and centralized control to keep every device stable. This is why businesses need professional wireless internet solutions rather than consumer-grade equipment.",
  },
  {
    question: "How does managed Wi-Fi work?",
    links: [{ text: "managed Wi-Fi services", href: "/managed-wifi-solutions-dubai" }],
    answer: "Under managed Wi-Fi services, GS IT handles configuration, monitoring, updates, and troubleshooting. This reduces IT workload considerably while keeping networks optimized for high-density environments. It is ideal for businesses looking for reliable Wi-Fi solutions in Dubai without the stress of daily maintenance.",
  },
  {
    question: "Do you provide wi-fi solutions for multi-floor offices in Dubai?",
    links: [{ text: "commercial Wi-Fi network solutions", href: "/enterprise-wifi-solutions" }],
    answer: "Yes. We provide commercial Wi-Fi network solutions built for multi-floor offices with high device usage. Using smart AP placement and advanced RF tuning, we guarantee dead zone elimination and network continuity. These deployments help businesses achieve a unified wireless network infrastructure that operates consistently across floors, meeting productivity and mobility needs.",
  },
  {
    question: "Is cloud-managed Wi-Fi an option for my business?",
    links: [{ text: "multi-site businesses", href: "/sd-wan-branch-connectivity-dubai" }],
    answer: "Yes. Cloud-managed Wi-Fi enables centralized monitoring, remote configuration, and automated updates. It simplifies management while improving performance in Wi-Fi solutions for multi-site businesses. Companies using cloud control can easily manage the network from anywhere and experience stronger lifecycle oversight.",
  },
  {
    question: "Can your solutions scale as our business expands?",
    answer: "Yes. Our wireless internet UAE deployments are designed with scalable architecture that grows with your business. Whether you are adding floors, employees, or new devices, the network expands without impacting ongoing operations or requiring a rebuild of the existing infrastructure.",
  },
  {
    question: "Can you design Wi-Fi for large facilities with high user density?",
    links: [{ text: "educational campuses", href: "/enterprise-wifi-solutions" }],
    answer: "Yes. We design smart Wi-Fi systems for large facilities like logistics centers, commercial buildings, educational campuses, and event spaces. Careful AP placement, RF planning, and load distribution prevent overloads and enable consistent, long-range performance under high-demand conditions.",
  },
  {
    question: "Can GS IT fix weak signals and dead zones in an existing building?",
    answer: "Absolutely. GS IT analyzes floor plans, material obstructions, and interference reasons to implement targeted adjustments that improve coverage. Through dead zone elimination and professional AP installation, your unified wireless network infrastructure gains stronger consistency over every business corner.",
  },
],
};

export const BridgingData = {
  tag: "After Handover",
  heading: "What You Own and \n What We Manage",
  highlightLast: 3,
  subhead: "Your Wi-Fi hardware, admin access and documentation stay with you. GS IT manages monitoring, support and changes when you choose an AMC or managed Wi-Fi plan.",
 headers: {
  scenario: "What You Own",
  with: "What We Manage (AMC/Managed Services)",
},
table: [
  {
    scenariotitle: "The hardware",
    scenario: "Fully owned by you with warranties directly registered in your name.",
    withtittle: "24/7 remote support",
    with: "Round-the-clock technical assistance backed by guaranteed response and resolution timeframes (SLAs).",
  },
  {
    scenariotitle: "Admin access",
    scenario: "Full administrator privileges and credentials to manage your dashboard directly.",
    withtittle: "Proactive monitoring",
    with: "Real-time system monitoring to detect and fix issues before users notice or report them.",
  },
  {
    scenariotitle: "Documentation",
    scenario: "Complete records of AP placement, cabling, configurations, and test results.",
    withtittle: "Firmware and changes",
    with: "Off-hours updates, maintenance, and network adjustments (moves, adds, changes).",
  },
  {
    scenariotitle: "The right to leave",
    scenario: "Switch providers without needing to rebuild your network infrastructure.",
    withtittle: "On-site attendance",
    with: "Across Dubai and the wider UAE, with capacity reviews as you grow.",
  },
],
cta:{
  title: "Prefer to leave network maintenance to the experts?",
  description:"Maintain a fast and secure Wi-Fi network with GS IT's proactive monitoring and guaranteed SLAs.",
  button:'Get in touch',
  href: "/contact-it-services-dubai",
  background:"bg-[#F5F9FC]",
}
};
 export const  longtermValueData = {
  tag: "Core Features ",
  heading: "What Comes \n Standard in Each Installation",
  highlightLast: 4,
  image: "/assets/images/server-and-storage/main.jpeg",
  subhead: "The technologies that define every installation of Wi-Fi solution in Dubai.",

 cards: [
  {
    id: "high-density-support",
    titleLine1: "High-Density",
    titleLine2: "Support",
    description: "Smart load balancing and radio management easily handle thousands of active user devices.",
  },
  {
    id: "smart-bandwidth-control",
    titleLine1: "Smart",
    titleLine2: "Bandwidth Control",
    description: "Dynamic QoS policies and traffic shaping prioritize business-critical applications without lag.",
  },
  {
    id: "wifi-6-7-ready",
    titleLine1: "Wi-Fi",
    titleLine2: "6/7 Ready",
    description: "Advanced OFDMA and high PHY rates deliver highly scalable network speeds for future gear.",
  },
  {
    id: "segmented-security",
    titleLine1: "Segmented",
    titleLine2: "Security",
    description: "Guest isolation and strict access controls protect corporate data across all connected devices.",
  },
  {
    id: "cloud-dashboard",
    titleLine1: "Cloud",
    titleLine2: "Dashboard",
    description: "A single centralized interface gives you complete real-time analytics and visibility anywhere.",
  },
  {
    id: "zero-touch-deployment",
    titleLine1: "Zero-Touch",
    titleLine2: "Deployment",
    description: "Pre-configured access points initialize automatically, reducing on-site installation time.",
  },
],
};
export const whyChooseUsData = {
  tag: "Why Choose Us",
  heading: "Certified Technicians. \n Custom UAE Deployments.",
  highlightLast: 3,
  subhead: `Businesses across Dubai and the UAE trust GS IT for professional Wi-Fi setup because we combine regional expertise with structured, standards-driven deployment practices.`,
  points: [
    {
      title: "UAE Market Expertise",
      description: "Deploying Wi-Fi solutions in Dubai means our designs fit regional layouts and compliance rules.",
    },
    {
      title: "End-to-End Support",
      description: "From site surveys to final reporting, our internal team covers your complete Wi-Fi services workflow.",
    },
    {
      title: "Certified Wi-Fi Technicians",
      description: "Holding top vendor credentials, our Wi-Fi technicians in Dubai manage specialized network setups.",
    },
    {
      title: "Business & IT Aligned",
      description: "We analyze user density and workflow demands with your IT staff before building the network.",
    },
    {
      title: "All-in-One Wi-Fi Partner",
      description: "Routing, switching, security, and cabling are handled by one Wi-Fi company to ease vendor tracking.",
    },
    {
      title: "SLA-Backed Support",
      description: "Managed packages feature fixed response windows and resolution commitments for steady uptime.",
    },
  ],
}
export const postdevelopmentData = {
  tag: "How We Deploy ",
  heading: "The Professional \n Wi-Fi Implementation Process in Dubai",
  highlightLast: 5,
  subhead:
    "At GS IT, we follow a structured and locally informed process that guarantees every Wi-Fi installation in Dubai meets the performance requirements of the specific industry.",
data: [
  {
    number: "01",
    title: "Survey",
    description: "On-site floor plan surveys and user density analysis help locate your coverage gaps.",
  },
  {
    number: "02",
    title: "Design",
    description: "We document precise AP counts, security rules, and hardware models for the BOQ.",
  },
  {
    number: "03",
    title: "Deploy",
    description: "Certified team runs structured cabling, installs mounts, and connects core switches.",
  },
  {
    number: "04",
    title: "Validate",
    description: "RF tuning, heat map verification, and load tests guarantee full speed across zones.",
  },
  {
    number: "05",
    title: "Handover",
    description: "We deliver complete network documentation, floor maps, and admin access rights.",
  },
  {
    number: "06",
    title: "Support",
    description: "An AMC or Managed Wi-Fi plan unlocks 24/7 remote monitoring and on-site support.",
    url: "/managed-wifi-solutions-dubai"
  },
],
};
export const wstartData = {
  tag: "Where We Start ",
  heading: "Every Wi-Fi Design \n Begins with RF Analysis",
  highlightLast: 4,
  subhead:
    "Wi-Fi uses radio waves that concrete walls, floor slabs, and metal racking may block. With GS IT, an engineer attends your site, measures how your building affects coverage, and designs the Wi-Fi network around those readings.",
  secondtitle:"What Our \n Engineers Measure",
data: [
  {
    number: "01",
    title: "Floor Plan & Usage Study",
    description: "Pre-visit, we record user counts, devices, and apps, plus study your floor plans, walls, and ceiling heights.",
  },
  {
    number: "02",
    title: "An Engineer-Led Site Survey",
    description: "Live readings taken room by room with professional survey kit, at desk height where the devices are kept.",
  },
  {
    number: "03",
    title: "RF Layout Preparation",
    description: "The survey readings help determine accurate access point counts, channels, and AP placement locations.",
  },
],
servicesData: [

  {
    icon: "Wifi",
    title: "Signal & Obstacles",
    description: "Signal strength and loss caused by walls or glass at desk height.",
    href: "#",
    featured: true,
  }, {
    icon: "AudioLines",
    title: "Noise & Interference",
    description: "Radio noise and channel overlap from nearby networks or local equipment.",
    href: "#",
    featured: true,
  },
  {
    icon: "Signal",
    title: "Capacity & Infrastructure",
    description: "Bandwidth for peak user density alongside available cabling and PoE limits.",
    href: "#",
    featured: true,
  },
  {
    icon: "ArrowRightLeft",
    title: "Mobility & Roaming",
    description: "Maps signal overlap and handover points to keep moving devices connected.",
    href: "#",
    featured: true,
  },
],
cta:{
  title: "Get your site surveyed with certified Wi-Fi engineers.",
  description:"At GS IT, we measure exact RF conditions and deliver customized AP layouts before you buy hardware.",
  button:'Book your site survey',
  href: "/contact-it-services-dubai",
  background:"bg-[#F5F9FC]",

}
};

