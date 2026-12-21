import { ClienteleData } from "../home/data";
import { IndustriesHeaderData } from "../common/data";
import { portfolioFormatted } from "@/app/components/common/data";
import { icons } from "lucide-react";
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "IT Services · Dubai, UAE · Since 2013",
  heading: "Complete IT Services \nfor Dubai Businesses ",
  highlightLast: 3,
  description: `GS IT is a trusted IT service company in Dubai that delivers end-to-end IT services backed by ${portfolioData.years}+ years of experience, ${portfolioData.employees}+ certified engineers, and written SLAs.`,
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
      text: "talk to an IT consultant",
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
  subhead: "Every service is delivered by our in-house engineers. As an IT service provider in Dubai, we take full ownership of your technology environment from day one. Choose ongoing support and maintenance, such as managed IT or an IT AMC, or one-off projects and advice, such as new office IT setup, IT relocation and IT consulting.",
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
    title: "IT Support - On-Call & 24/7",
    description: "Get help with urgent IT issues through on-call support or 24/7 coverage.",
    href: "/oncall-it-support-dubai",
    featured: false,
  }, 
  {
    group: "Support & Maintenance",
    icon: "Waypoints",
    title: "24/7 IT Monitoring (NOC)",
    description: "Monitor networks and servers around the clock and flag issues early.",
    href: "/24-7-it-monitoring-noc-dubai",
    featured: false,
  }, 
  {
    group: "Support & Maintenance",
    icon: "UserPlus",
    title: "IT Outsourcing",
    description: "Let our specialists manage your IT while you focus on growing your business.",
    href: "/it-outsourcing-dubai",
    featured: false,
  },
  {
    group: "Support & Maintenance",
    icon: "UserPlus",
    title: "Resident & On-Site Engineers",
    description: "Get a dedicated engineer at your site or arrange on-site support when you need it.",
    href: "/resident-it-engineer-amc",
    featured: false,
  }, 
  {
    group: "Projects & Advisory",
    icon: "MonitorSmartphone",
    title: "New Office IT Setup",
    description: "Launch your new office with a fully ready and reliable IT environment.",
    href: "/new-office-it-setup-dubai",
    featured: false,
  }, 
  {
    group: "Projects & Advisory",
    icon: "MapPinPen",
    title: "IT Relocation",
    description: "Move your IT infrastructure safely with minimal disruption to business operations.",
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
    title: "You are a Great Fit If... ",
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
      { description: "Mixed IT, CCTV, AV and cloud environments managed by different providers " },
      { description: "Reactive firefighting rather than proactive infrastructure management " },
    ],
  },
};
export const differenceData = {
  tag: "The GS IT difference",
  heading: "Typical IT Service Provider vs GS IT ",
  highlightLast: 2,
  subhead: "Most IT service providers handle only the basics and outsource the rest. GS IT manages every layer of your technology environment under one accountable team, so nothing slips between vendors, responsibilities stay clear, and issues get resolved faster.",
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
    scenario: "When Something Breaks & Cybersecurity Monitoring ",
    without: "Multiple vendors get involved, causing delays and confusion over ownership ",
    with: "One accountable team handles the issue end to end, with security monitoring and escalation under the same SLA"
  },
  {
    scenario: "Problem Solving Approach ",
    without: "Reactive: Action starts only after the issue disrupts operations ",
    with: "Proactive: Risks are identified and addressed before they impact the business "
  },
  {
    scenario: "Response Commitment ",
    without: "Informal promises with inconsistent delivery and unclear accountability ",
    with: "Backed by a written SLA with defined response and resolution commitments "
  },
  {
    scenario: "On the Ground Support ",
    without: "Primarily remote support with limited local field presence ",
    with: "Local engineers in Dubai, with onsite support available whenever required "
  },
  {
    scenario: "Experience and Scale ",
    without: "Smaller bench, limited history, and narrower delivery capability ",
    with: `${portfolioData.years}+ years of experience, supporting ${portfolioFormatted.clients}+ UAE businesses with 150+ specialists`
  },
]
};
export const whygsData = {
  tag: "Why GS IT",
  heading: "The Trusted Choice for \n Secure IT Services in Dubai",
  highlightLast: 5,
  subhead: "Most providers react to problems. GS IT prevents them through proactive monitoring, in-house engineers, and a single point of accountability across every system.",
  table: [
   {
    icon: "User",
    title: "Single Point of Accountability",
    description: "One team manages your entire IT estate. No vendor confusion, no blame shifting, and no gaps in responsibility. You always know exactly who owns what.",
    href: "",
  },
   {
    icon: "ShieldCheck",
    title: "150+ In-House Certified Engineers",
    description: "We are Microsoft, Cisco, Sophos, Fortinet, and Huawei certified. The same team that quotes you delivers the work.",
    href: "",
  },
   {
    icon: "FilePenLine",
    title: "Written SLA. Not Verbal Promises",
    description: "Critical issues are handled with a remote response time of 0 to 2 minutes. Every commitment is in writing in your contract with penalties if we miss.",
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
    description: "Quarterly audits, security system health checks, backup verification, and security monitoring. We catch issues before they cost you.",
    href: "",
  },
],

};
export const partnersData = {
  tag: " Trusted Technology Alliances",
  heading: "Technology Partners",
  highlightLast: 1 ,
  subhead: "The vendors whose technology we deploy, and who certify our engineers to deploy it.",
 };
 export const logoData =[
 {  src: "/assets/images/home/partners/client01.svg", alt: "Sophos MSP Partner", width: 88, height: 80 }, 
  { src: "/assets/images/home/partners/client2.svg", alt: "Mimecast",width: 88, height: 80  },
  {
    src: "/assets/images/home/partners/client03.svg",alt: "Gold Microsoft Partner",width: 88, height: 80 },  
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
  tag: "Get expert recommendations",
  heading: "Not Sure Which IT Service Fits \nYour Business? ",
  highlightLast: 8,
  description:"Tell us your requirements and get expert recommendations for the right solution within minutes.",
  cta: "Talk to an <uppercase>IT</uppercase> Consultant",
  ctaHref: "/contact-it-services-dubai?source=it-services-dubai",
};
// Industries section for this page only: the "Your Industry" card links to the contact page with this page as source
export const industriesData = {
  ...IndustriesHeaderData,
  data: IndustriesHeaderData.data.map((item) =>
    item.title === "Your Industry" ? { ...item, href: "/contact-it-services-dubai?source=it-services-dubai" } : item,
  ),
};
export const faqHeaderData = {
  tag: "QUESTIONS WE GET ASKED",
  heading: "Frequently Asked Questions",
  highlightLast:3,
 faqData : [
  {
    question: "What are IT services?",
    answer: "IT services are the support, maintenance, management and project work that keep a company's computers, servers, networks, cloud platforms and security running. At GS IT, they include managed IT, IT AMC, on-call and 24/7 support, NOC monitoring, IT outsourcing, resident engineers, new office IT setup, IT relocation and IT consulting for businesses in Dubai and across the UAE, with response times written into an SLA.",
  },
  {
    question: " What is the difference between Managed IT Services and an IT AMC?",
    answer: 'A Managed IT Service is a fully outsourced partnership where GS IT proactively monitors, manages, and operates your entire IT environment. An IT AMC (Annual Maintenance Contract) is a structured fixed-fee support agreement focused on maintenance, troubleshooting, and SLA-backed response for a defined set of devices. Both include dedicated engineers and predictable monthly pricing.',
    links: [
      { text: "Managed IT Service", href: "/managed-it-services-dubai" },
      { text: "IT AMC", href: "/it-amc-dubai" },
    ],
  },
  {
    question: "How quickly can GS IT respond to an IT issue?",
    answer: 'For critical issues with complete business outage or security incidents, we provide a 0 to 2 minute remote response with immediate escalation to a senior engineer and priority onsite dispatch. High-priority issues (server or network down) receive a 0 to 5 minute remote response and 30 min to 1 hour onsite dispatch. All response times are written into your SLA, not verbal commitments.',
  },
  {
    question: " Do you subcontract any IT work to third parties?",
    answer: 'No. All services are delivered by our in-house team of 150+ certified engineers based in Dubai. We never subcontract; you always have a single point of accountability with a consistent team that knows your environment and history.',
  },
  {
    question: "Can GS IT manage IT, CCTV, AV, and cloud all under one contract?",
    answer: 'Yes, this is our core differentiator. GS IT covers Core IT Infrastructure, ELV & Physical Security (CCTV, access control, biometrics), AV & Meeting Room Systems, and Managed Cloud Platforms, all under a single contract, one SLA, and one invoice. This eliminates vendor fragmentation entirely.',
    links: [
      { text: "ELV & Physical Security", href: "/elv-company-in-dubai" },
      { text: "AV & Meeting Room Systems", href: "/audio-video-solutions" },
      { text: "Managed Cloud Platforms", href: "/cloud-and-ai-solutions" },
    ],
  },
  {
    question: " How much do IT services cost in Dubai?",
    answer: 'IT AMC plans start from AED 1,300/month for small teams (5 to 15 users), AED 1,600/month for growing businesses (15 to 40 users), and AED 4,650/month for complex or multi-site environments with 24/7 SLA. Final pricing is scoped after a free device audit based on your user count, SLA tier, compliance needs, and number of locations. All prices exclude 5% UAE VAT.',
  },
  {
    question: " How long does onboarding take?",
    answer: 'Most clients go from first call to active IT service within 48 hours. The process is: a free 30-minute consultation call → scoped proposal within 24 hours → contract sign and onboarding, with portal access and your dedicated engineer active from day one.',
  },
  {
    question: "What is the use of IT Services?",
    answer: "IT services map, manage, and secure a company's technology infrastructure, including cloud solutions, cybersecurity, and data management, to enhance productivity, enable digital transformation, and ensure business continuity. They provide expert support for daily operations like troubleshooting and support long-term growth through planned upgrades and infrastructure management.",
  },
  {
    question: "How do I choose an IT provider?",
    answer: 'Choosing an IT provider involves assessing their security standards, proactive 24/7 monitoring, industry experience, and scalability. Define your specific needs (e.g., cloud, security, helpdesk) and prioritize providers offering clear Service Level Agreements (SLAs), good communication, and positive references. Evaluate providers based on value rather than just cost to ensure long-term, strategic partnership.',
  },
  {
    question: "Do you offer IT services for small businesses and SMEs?",
    answer: 'Yes, we specialize in IT services for small businesses and SMEs that need reliable support without the cost of a full in-house IT department. Our services include remote support, network management, cybersecurity protection, cloud solutions, and ongoing IT service management. We design scalable solutions that grow with your business, making it easier to control costs while maintaining secure and efficient systems.',
    links: [
      { text: "remote support", href: "/remote-it-support-dubai" },
      { text: "cybersecurity protection", href: "/cyber-security-solutions-dubai" },
    ],
  },
  {
    question: "What is included in a typical IT service contract?",
    answer: 'A standard IT service contract typically includes help desk support, system monitoring, maintenance, cybersecurity protection, backup management, and regular performance checks. It also defines response times, service coverage, and responsibilities, ensuring clear accountability and predictable support. This structured approach helps businesses maintain stable IT operations while avoiding unexpected downtime and repair costs.',
    links: [
      { text: "system monitoring", href: "/24-7-it-monitoring-noc-dubai" },
    ],
  },
]
};
export const diffData = {
  tag: "The GS IT Difference",
  heading: "From First Call to Live IT \n Service in Just 48 Hours",
  highlightLast: 5,
  description: "No lengthy procurement. No complex onboarding. Most clients are fully supported within two business days.",
  data:[
  {
    "number": "01",
    "title": "Free Consultation",
    "description": "Call us or send an enquiry. We discuss your setup, team size, and goals. No obligation, no hard sell, no sales pitch.",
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
    "description": "Sign the contract, onboard your team, and your dedicated engineer begins supporting your business, and your portal access will be ready from day one.",
    "tag": "ACTIVE WITHIN 48 HOURS"
  }
]
};
