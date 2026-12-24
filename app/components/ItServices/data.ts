import { ClienteleData } from "../home/data";
import { IndustriesHeaderData } from "../common/data";
import { portfolioFormatted } from "@/app/components/common/data";
import { icons } from "lucide-react";
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "IT Services · Dubai & UAE · Since 2013",
  heading: "Complete IT Services \nfor Dubai Businesses ",
  highlightLast: 3,
  description: `GS IT is a trusted IT service company in Dubai, delivering end-to-end IT services across the UAE backed by ${portfolioData.years}+ years of experience, ${portfolioData.employees}+ experts, and written SLAs.`,
  backgroundImage: "/assets/images/itservice/banner.jpeg",
  mobbanner: "/assets/images/itservice/mobile-banner2.jpeg",
  backgroundImageAlt: "Team meeting around shared desks in a bright open-plan office",
  keypoints: [""],
  buttons: [
    {
      text: "See what we offer",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#what-we-offer",
    },
    {
      text: "Book a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai?source=it-services-dubai",
    },
  ],
};
// Clients header for this page only (the home page keeps its own text)
export const clientsHeaderData = {
  ...ClienteleData,
  subhead: "Our clients include organizations in government, real estate and development, automotive, luxury hospitality and many more.",
};
export const SectionHeaderData = {
  tag: "What We Offer",
  heading: "Your Complete IT Service \nPartner in Dubai ",
  highlightLast: 3,
  subhead: "Every service is delivered by our in-house engineers. As an IT service provider in Dubai, we cover daily support, ongoing maintenance, and IT projects for growing businesses.",
  servicesData : [
  {
    group: "Support & Maintenance",
    icon: "Toolbox",
    title: "Managed IT Services",
    description: "Complete management of your IT infrastructure by certified experts.",
    href: "/managed-it-services-dubai",
    featured: true,
  },
  {
    group: "Support & Maintenance",
    icon: "Cpu",
    title: "IT AMC",
    description: "Predictable IT support with fixed monthly costs and guaranteed response times.",
    href: "/it-amc-dubai",
    featured: false,
  },
  
  {
    group: "Support & Maintenance",
    icon: "Headset",
    title: "On-Call & 24/7 IT Support",
    description: "Our engineers resolve urgent IT issues through on-call support or 24/7 coverage.",
    href: "/oncall-it-support-dubai",
    featured: false,
  }, 
  {
    group: "Support & Maintenance",
    icon: "Waypoints",
    title: "24/7 IT Monitoring (NOC)",
    description: "Round-the-clock monitoring of networks and servers, with issues flagged early.",
    href: "/24-7-it-monitoring-noc-dubai",
    featured: false,
  }, 
  {
    group: "Support & Maintenance",
    icon: "UserPlus",
    title: "IT Outsourcing",
    description: "Specialists take over day-to-day IT, leaving your team free to focus on growth.",
    href: "/it-outsourcing-dubai",
    featured: false,
  },
  {
    group: "Support & Maintenance",
    icon: "UserPlus",
    title: "Resident & On-Site Engineers",
    description: "A dedicated engineer based at your site, plus on-site visits when you need them.",
    href: "/resident-it-engineer-amc",
    featured: false,
  }, 
  {
    group: "Projects & Advisory",
    icon: "MonitorSmartphone",
    title: "New Office IT Setup",
    description: "Reliable IT, fully set up before your team moves into the new office.",
    href: "/new-office-it-setup-dubai",
    featured: false,
  }, 
  {
    group: "Projects & Advisory",
    icon: "MapPinPen",
    title: "IT Relocation",
    description: "Safe relocation of your IT infrastructure with minimal disruption to business operations.",
    href: "/it-relocation",
    featured: false,
  }, 
  {
    group: "Projects & Advisory",
    icon: "UserStar",
    title: "IT Consulting",
    description: "Strategic guidance to align technology with your business goals.",
    href: "/it-consulting",
    featured: false,
  }, 
]
};
export const rightFitData = {
  tag: "Who is this for?",
  heading: "Is GS IT the Right Fit for \nYour Business?",
  highlightLast: 2,
  subhead: "Our services are designed for specific business types and pain points. See if your situation matches before getting in touch. ",
};
// data/businessFitData.ts
export const businessFitData = {
  business: {
    title: "You Are a Great Fit If",
    items: [
      {   description: "You are an SME with 5 to 200 users without a full-time internal IT team " },
      {   description: "You are a regional branch needing on-ground UAE IT services " },
      {   description: "You are scaling up and need an enterprise IT services partner that grows with your business " },
      {   description: "You need corporate IT services across multiple offices with consistent standards across locations " },
      {   description: "You want a single IT service contract covering IT, CCTV, AV systems, and cloud platforms " },
    ],
  },
  challenges: {
    title: "Common Challenges We Solve ",
    items: [
      { description: "Frequent downtime with slow IT response impacting productivity and revenue " },
      { description: "Working with multiple vendors without clear ownership often leads to delays " },
      { description: "Unpredictable IT service costs with no clarity on monthly spend or support scope " },
      { description: "Mixed IT, CCTV, AV, and cloud environments managed by different providers " },
      { description: "Reactive firefighting rather than proactive infrastructure management " },
    ],
  },
};
export const differenceData = {
  tag: "The GS IT difference",
  heading: "Typical IT Service Provider vs GS IT ",
  highlightLast: 2,
  subhead: "Many IT service providers cover the basics and outsource the rest. GS IT manages your full technology environment under one accountable team, so responsibilities stay clear and issues are resolved faster.",
  headers : {
    scenario: "Area of Difference",
    without: "Typical IT Service Provider",
    with: "GS IT ",
  },
   table: [
  {
    scenario: "Breadth of Capability ",
    without: "Covers only core IT while outsourcing specialist services to third parties ",
    with: "Delivers IT, cybersecurity, AV, CCTV, and cloud under one fully managed team "
  },
  {
    scenario: "When Something Breaks",
    without: "Multiple vendors get involved, causing delays and confusion over ownership ",
    with: "One accountable team owns each fix until it is resolved"
  },
  {
    scenario: "Cybersecurity Monitoring",
    without: "Often left to a separate provider or not covered at all",
    with: "Security monitoring available from the same team that supports your IT"
  },
  {
    scenario: "Problem-Solving Approach",
    without: "Reactive: Action starts only after the issue disrupts operations ",
    with: "Proactive: Risks are identified and addressed early to limit business impact"
  },
  {
    scenario: "Response Commitment ",
    without: "Informal promises with inconsistent delivery and unclear accountability ",
    with: "Backed by a written SLA with defined response and resolution commitments "
  },
  {
    scenario: "On-the-Ground Support",
    without: "Primarily remote support with limited local field presence ",
    with: "Local engineers in Dubai, with on-site support available when needed"
  },
  {
    scenario: "Experience & Scale",
    without: "Smaller bench, limited history, and narrower delivery capability ",
    with: `${portfolioData.years}+ years of experience, supporting ${portfolioFormatted.clients}+ UAE businesses with ${portfolioData.employees}+ experts`
  },
]
};
export const whygsData = {
  tag: "Why GS IT",
  heading: "The Right Choice for \n Secure IT Services in Dubai",
  highlightLast: 5,
  subhead: "Problems cost less when preventive measures are taken. GS IT relies on proactive monitoring, in-house engineers, and a single point of accountability across every system.",
  table: [
   {
    icon: "User",
    title: "Single Point of Accountability",
    description: "One team manages your entire IT estate and owns each system end to end, giving you a single contact for any issue.",
    href: "",
  },
   {
    icon: "ShieldCheck",
    title: "100+ Certified Engineers",
    description: "We are Microsoft, Cisco, Sophos, Fortinet, and Huawei certified. The same team that quotes you delivers the work.",
    href: "",
  },
   {
    icon: "FilePenLine",
    title: "SLA-Backed Response Times",
    description: "Every ticket gets a remote response within 0 to 10 minutes. Resolution targets for each priority level are set out in your contract.",
    href: "",
  },
   {
    icon: "BriefcaseBusiness",
    title: `${portfolioData.years}+ Years in the UAE`,
    description: "Deep knowledge of UAE compliance requirements, local infrastructure, and the operational environment of Dubai businesses.",
    href: "",
  },
   {
    icon: "MonitorCloud",
    title: "360° IT, AV, ELV & Cloud Coverage",
    description: "From core IT systems to CCTV, access control, AV, and cloud, everything is managed under one contract and one invoice.",
    href: "",
  },
   {
    icon: "User",
    title: "Proactive, Not Reactive",
    description: "Quarterly audits, security health checks, and backup verification help catch most issues early.",
    href: "",
  },
],

};
export const partnersData = {
  tag: "Our Partners",
  heading: "Certified Technology Alliances",
  highlightLast: 2,
  subhead: "Technology partners whose solutions have proven themselves in real deployments and continue to earn our trust.",
 };
 export const logoData =[
 {  src: "/assets/images/home/partners/client01.svg", alt: "Sophos MSP Partner", width: 88, height: 80 }, 
  { src: "/assets/images/home/partners/client2.svg", alt: "Mimecast",width: 88, height: 80  },
  {
    src: "/assets/images/home/partners/microsoft-partner.png",alt: "Gold Microsoft Partner",width: 88, height: 80 },  
  {
    src: "/assets/images/home/partners/client04.svg",alt: "Dell Technologies Partner",width: 88, height: 80
  },
  { src: "/assets/images/home/partners/client5.svg", alt: "CrowdStrike", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client6.svg", alt: "Logitech", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client7.svg", alt: "Yealink", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client8.svg", alt: "Pelco", width: 88, height: 80 },
  {
    src: "/assets/images/home/partners/client009.svg",alt: "Fortinet Engage Partner Specialization: Secure Networking Firewall", width: 88,   height: 80
  },
  { src: "/assets/images/home/partners/client10.svg", alt: "Bose", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client12.svg", alt: "Barco", width: 88, height: 80 },
  {
    src: "/assets/images/home/partners/client013.svg",
    alt: "Hewlett Packard Enterprise",    width: 88,    height: 80
  },
  { src: "/assets/images/home/partners/client14.svg", alt: "Proofpoint", width: 88, height: 80 },
  {
    src: "/assets/images/home/partners/client15.svg",    alt: "Ubiquiti Networks",    width: 88,    height: 80
  },
  {
    src: "/assets/images/home/partners/client016.svg", alt: "Acronis Gold Service Provider",width: 88,height: 80
  },
  {
    src: "/assets/images/home/partners/client017.svg", alt: "Huawei Authorized Enterprise Partner",width: 88,height: 80
  },
  { src: "/assets/images/home/partners/client18.svg", alt: "Hikvision", width: 88, height: 80 },
  { src: "/assets/images/home/partners/client19.svg", alt: "Cisco", width: 88, height: 80 },

];
  export const ctabannermData = {
    backgroundImage: "/assets/images/itservice/ctabanner.jpeg",
  mobbanner: "/assets/images/itservice/mobctabanner.jpg",
  tag: "Get in Touch",
  heading: "Need Help Choosing \nthe Right IT Service?",
  highlightLast: 4,
  description:"Tell us your requirements and get expert recommendations for the right solution.",
  cta: "Talk to an <uppercase>IT</uppercase> Consultant",
  ctaHref: "/contact-it-services-dubai?source=it-services-dubai",
};
// Industries section for this page only: the "Your Industry" card links to the contact page with this page as source
// Card text for this page only (other pages keep the shared text)
const industryText: Record<string, string> = {
  "Government & Public Sector": "Secure systems aligned with UAE regulations.",
  Healthcare: "Dependable clinical networks, with patient data kept in the UAE.",
  Education: "Campus Wi-Fi ready for heavy use, plus managed staff and student devices.",
  Hospitality: "Reliable guest Wi-Fi and SIRA-compliant CCTV for Dubai hotels and resorts.",
  Retail: "Connected branches and secure checkout systems that keep stores trading.",
  Logistics: "Round-the-clock network uptime for warehouses and operations centers.",
  Industrial: "Durable infrastructure linking plant-floor systems safely with corporate IT.",
  "Your Industry": "Don't see your sector? Tell us about your setup and we will advise on the right support.",
};
export const industriesData = {
  ...IndustriesHeaderData,
  heading: "IT Expertise Matched \n{{to Your Sector}}",
  highlightLast: 3,
  subhead: "Compliance rules and operational demands differ from one sector to the next, and GS IT engineers bring hands-on experience across the UAE's key industries.",
  data: IndustriesHeaderData.data.map((item) => {
    const withText = industryText[item.title] ? { ...item, description: industryText[item.title] } : item;
    return item.title === "Your Industry" ? { ...withText, href: "/contact-it-services-dubai?source=it-services-dubai" } : withText;
  }),
};
// Reviews heading for this page only (the reviews themselves are shared)
export const testimonialsHeader = {
  tag: "Client Reviews",
  heading: "What UAE Businesses \nSay About GS IT",
  highlightLast: 4,
};
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Questions We Get Asked",
  highlightLast: 3,
  faqData: [
    {
      question: "What are IT services?",
      answer: "IT services are the support and management work that keeps a company's devices, networks, and cloud platforms running. Providers usually deliver them under a service level agreement (SLA) and run them through IT service management (ITSM) practices that set priorities and response times.",
    },
    {
      question: "What is the difference between Managed IT Services and an IT AMC?",
      answer: "A Managed IT Service is a fully outsourced partnership where GS IT proactively monitors, manages, and operates your entire IT environment. An IT AMC (Annual Maintenance Contract) is a structured fixed-fee support agreement focused on maintenance, troubleshooting, and SLA-backed response for a defined set of devices. Both come with predictable monthly pricing, and higher plans add a dedicated engineer.",
      links: [
        { text: "Managed IT Service", href: "/managed-it-services-dubai" },
        { text: "IT AMC", href: "/it-amc-dubai" },
      ],
    },
    {
      question: "How quickly can GS IT respond to an IT issue?",
      answer: "GS IT responds remotely within 0 to 10 minutes for all priority levels. Depending on the plan, an engineer is on-site within 1 to 4 hours when a total outage hits a core system, with same-day restoration as the target. Partial outages receive on-site support within 4 to 8 hours. All response times are written into your SLA, not verbal commitments.",
    },
    {
      question: "Do you subcontract any IT work to third parties?",
      answer: "No. Our in-house team, including 100+ certified engineers in Dubai, delivers your services and gives you a single point of accountability with people who know your environment.",
    },
    {
      question: "Can GS IT manage IT, CCTV, AV, and cloud all under one contract?",
      answer: "Yes, this is our core differentiator. GS IT is one of the very few UAE providers that covers core IT and managed cloud platforms alongside CCTV, ELV, and AV systems. Everything runs under a single contract with one SLA and one invoice, so there are no separate vendors to coordinate.",
      links: [
        { text: "managed cloud platforms", href: "/cloud-and-ai-solutions" },
        { text: "ELV", href: "/elv-company-in-dubai" },
        { text: "AV systems", href: "/audio-video-solutions" },
      ],
    },
    {
      question: "How much do IT services cost in Dubai?",
      answer: "The cost of IT services in Dubai depends on the service you choose, along with your number of users and locations. Ongoing support such as managed IT, an IT AMC, or on-call coverage is billed at a fixed monthly fee, while projects like a new office setup or IT relocation are quoted once. Pay-per-incident support is also available for occasional needs. We confirm the exact cost after a free review of your setup.",
    },
    {
      question: "How long does onboarding take?",
      answer: "Onboarding usually takes a few days for support contracts and two to three weeks for full managed IT. A free 30-minute consultation leads to a scoped proposal within 24 hours, and onboarding starts as soon as the contract is signed.",
    },
    {
      question: "What are IT services used for?",
      answer: "IT services keep a business's technology running and its teams working without interruption. Day to day, they handle troubleshooting and network management, while IT service management supports long-term growth through planned upgrades.",
    },
    {
      question: "How do I choose an IT provider?",
      answer: "Start by checking whether the provider puts response times and resolution targets in a written SLA. Look for local engineers who can reach your site quickly, along with experience in your industry. Judge each option on long-term value as well as monthly cost.",
    },
    {
      question: "Do you offer IT services for small businesses and SMEs?",
      answer: "Yes, we support SMEs with 5 to 200 users that need reliable IT support without the cost of a full in-house IT department. Our IT services for small businesses include remote support and network management, along with cybersecurity and cloud solutions. Fixed monthly pricing keeps costs predictable as the business grows. CCTV and AV support can be added to the same contract when needed.",
      links: [
        { text: "remote support", href: "/remote-it-support-dubai" },
        { text: "cybersecurity", href: "/cyber-security-solutions-dubai" },
      ],
    },
    {
      question: "What is included in a typical IT service contract?",
      answer: "A typical IT service contract includes help desk support and system monitoring, along with preventive maintenance and backup management. It also sets out response times and coverage hours for each system, giving both sides clear expectations. At GS IT, these terms are written into an SLA before work begins.",
      links: [{ text: "system monitoring", href: "/24-7-it-monitoring-noc-dubai" }],
    },
    {
      question: "Can GS IT support businesses with multiple offices in the UAE?",
      answer: "Yes, GS IT supports companies with several offices across the UAE under one contract and consistent standards. Each site follows the same SLA, with local engineers covering visits across locations.",
    },
  ],
};
export const diffData = {
  tag: "How It Works",
  heading: "From First Call to \nActive IT Support",
  highlightLast: 3,
  description: "",
  data:[
  {
    "number": "01",
    "title": "Free Consultation",
    "description": "Tell us about your setup, team size, and goals in a short call or connect with us through the contact form.",
    "tag": "DAY 1 · 30 MINUTES"
  },
  {
    "number": "02",
    "title": "Custom Proposal",
    "description": "We send a scoped proposal with a device list, service plan recommendation, and a fixed monthly cost within 24 hours.",
    "tag": "WITHIN 24 HOURS"
  },
  {
    "number": "03",
    "title": "Go Live",
    "description": "Sign the contract and we onboard your team, with a dedicated engineer and portal access ready at go-live.",
    "tag": "Active Within Days"
  }
]
};
