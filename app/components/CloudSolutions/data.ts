import { portfolioFormatted } from "@/app/components/common/data";
 import { portfolioData } from "../common/data";

export const bannerData = {
    backgroundImage: "/assets/images/cloud-solutions/banner.jpeg", 
  backgroundImageAlt: "Business professional working on a laptop in a modern office",
  mobbanner: "/assets/images/cloud-solutions/mob-cloud2.jpeg", 
  mobbannerAlt: "Business professional using a laptop alongside documents and digital devices",
  tag: "CLOUD & AI SOLUTIONS · DUBAI & UAE · 14+ YEARS",
  heading: "Innovative Cloud & AI\nSolutions for Dubai Businesses",
  highlightLast: 4,
  description: "As a cloud service provider in Dubai, GS IT deploys Azure and Microsoft environments with automated backup and recovery, secure workload management and AI tools like Microsoft Copilot for businesses across the UAE.",
  keypoints: ["Microsoft Certified Experts", "Hybrid Cloud Support", "Security-First Architecture", "Minimal Downtime Focus"],
  buttons: [
    {
      text: "See our solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#solutions",
    },
    {
      text: "Get a cloud assessment",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    },
  ],
};
export const issuesData = {
    tag: "OVERVIEW",
    heading: "Smarter\nCloud & AI Infrastructure",
    highlightLast: 3,
    desc:"<p>Cloud computing solutions are secure, internet-based systems that let you store data and run applications without relying on physical, on-site servers.</p><p>They suit SMBs, enterprises and multi-branch businesses that need reliable access and room to scale. Many businesses in Dubai still face slow systems, backup failures and rising IT costs. GS IT solves these issues with cloud services across the UAE, built on Microsoft platforms, virtual desktops and secure storage. Moving to business cloud solutions simplifies system management and gives teams secure remote access from any location. A well-managed cloud also prepares your business to adopt AI tools such as Microsoft Copilot and automated workflows.</p>",
    cta:"At GS IT, we deliver managed cloud services and cloud AI solutions that perform reliably at peak demand and simplify how businesses handle infrastructure, security and daily operations."
    };
export const SectionHeaderData = {
  tag: "THE PROBLEM",
  heading: "What Businesses Face\nWithout a Clear Cloud & AI Strategy",
  highlightLast: 6,
  subhead: "Many Dubai businesses still run on traditional IT setups and manual processes, with scattered data and no disaster recovery plan. Here is how it affects them:",
  servicesData : [
  {
    icon: "CircleDollarSign",
    title: "High On-Premises IT Costs",
    description: "Physical servers and hardware refreshes drain IT budgets without adding scalability.",
    href: "#",
    featured: true,
  },
  {
    icon: "TrendingDown",
    title: "Data Exposure & Potential Loss",
    description: "Without automated cloud backup solutions, ransomware or human error can erase key data.",
    href: "#",
    featured: false,
  },  
  {
    icon: "ShieldAlert",
    title: "Unplanned Downtime",
    description: "A single server failure can halt operations for days when no disaster recovery plan is in place.",
    href: "#",
    featured: false,
  },  
  {
    icon: "Clock",
    title: "Time Lost to Manual Work",
    description: "Staff lose hours to approvals, data entry and reports that a cloud automation solution could handle.",
    href: "#",
    featured: false,
  },  
  {
    icon: "KeyRound",
    title: "Security & Compliance Gaps",
    description: "Data left without cloud network security controls creates risk under UAE data regulations.",
    href: "#",
    featured: false,
  },  
  {
    icon: "Bot",
    title: "Unmanaged AI Use",
    description: "Staff turn to unapproved AI tools, putting company data outside your security controls.",
    href: "#",
    featured: false,
  },  
]
};
export const OurSolutionsData = {
  tag: "OUR SOLUTIONS",
  heading: "Cloud & AI Services\nCustomized to Your Business",
  highlightLast: 4, 
  subhead: "Our IT cloud services in Dubai cover the productivity tools, AI and infrastructure your business runs on, all managed under one support agreement.",
  headers : {
    scenario: "Area of Difference",
    without: "Typical IT Service Provider",
    with: "GS IT ",
  },
    offerData : [
  // Microsoft
  {
    "icon": "ShieldPlus",
    "title": "Microsoft 365",
    "description": "We license, set up and migrate email, files and Teams with security policies configured for your organization.",
    "href": "/microsoft-365",
    "category": "Microsoft"
  },
  // Microsoft
  {
    "icon": "ShieldCheck",
    "title": "Microsoft Security",
    "description": "Identity protection, device compliance checks and threat detection guard your users and cloud apps.",
    "href": "/microsoft-365-security",
    "category": "Microsoft"
  },
  // Microsoft
  {
    "icon": "Cloud",
    "title": "Azure Cloud",
    "description": "Your workloads run on Azure virtual machines and platform services that our engineers deploy and monitor.",
    "href": "/azure-cloud-solutions",
    "category": "Microsoft"
  },
  // AI & Automation
  {
    "icon": "Sparkles",
    "title": "Microsoft Copilot",
    "description": "We handle Copilot licensing and readiness checks, then support the rollout as teams start drafting and summarizing in Microsoft 365.",
    "href": "/microsoft-copilot",
    "category": "AI & Automation"
  },
  // AI & Automation
  {
    "icon": "Bot",
    "title": "AI Agents & Automation",
    "description": "Routine work like approvals, requests and data entry moves to custom AI agents and automated workflows.",
    "href": "/ai-agents-automation",
    "category": "AI & Automation"
  },
  // Infrastructure & Hosting
  {
    "icon": "RefreshCw",
    "title": "Cloud Migration",
    "description": "Servers, files and applications move to the cloud in phases after a readiness assessment, keeping disruption low.",
    "href": "/cloud-migration",
    "category": "Infrastructure & Hosting"
  },
  // Infrastructure & Hosting
  {
    "icon": "MonitorSmartphone",
    "title": "Desktop as a Service (DaaS)",
    "description": "Your staff opens secure cloud desktops from any device, hosted in UAE regions and managed by our team.",
    "href": "/desktop-as-a-service",
    "category": "Infrastructure & Hosting"
  },
  // Infrastructure & Hosting
  {
    "icon": "GlobeCheck",
    "title": "Web Hosting",
    "description": "Business website hosting across shared, VPS, dedicated or cloud servers with migration and support.",
    "href": "/web-hosting",
    "category": "Infrastructure & Hosting"
  },
]
};
export const networkData = {
  tag: "CLOUD VS. ON-PREMISES",
  heading: "Cloud Infrastructure vs.\nTraditional On-Premises",
  highlightLast: 2, 
  subhead: "For Dubai businesses considering cloud adoption, here's how a managed cloud environment compares with maintaining traditional on-premises IT infrastructure.",
  headers : {
    scenario: "Aspect",
    without: "Traditional On-Premises",
    with: "Managed Cloud (GS IT) ",
  },
   table: [ 
  {
    scenario: "Infrastructure Cost",
    without: "Large upfront capital investment in servers and networking hardware ",
    with: "Pay-as-you-go or subscription pricing with no hardware purchases or refresh cycles"
  },  
  {
    scenario: "Remote Access",
    without: "Limited to office VPN; remote access is complex and often slow",
    with: "Secure access from any device, any location globally"
  },  
  {
    scenario: "Scalability",
    without: "Scaling requires new hardware procurement and weeks of lead time",
    with: "Scale resources up or down in minutes as business needs change"
  },  
  {
    scenario: "Disaster Recovery",
    without: "Recovery depends on physical backup tapes or a secondary site, which makes recovery slow",
    with: "Automated failover; defined RTO/RPO with cloud-based replication"
  },  
  {
    scenario: "Security Updates",
    without: "Manual patching requires IT involvement and scheduled maintenance windows",
    with: "Patches and updates applied on a managed schedule with little or no downtime"
  },  
  {
    scenario: "Data Backup",
    without: "Manual or scheduled tape backups are often inconsistent and untested",
    with: "Automated daily backups with encrypted off-site cloud storage"
  },  
  {
    scenario: "Collaboration",
    without: "Collaboration requires separate tools; file sharing is slow and version-dependent",
    with: "Real-time document sharing, video, and messaging from one platform"
  },  
  {
    scenario: "AI Readiness",
    without: "Data on local servers is harder to connect to AI assistants and automation tools",
    with: "Microsoft 365 data is ready for Copilot and AI workflows, with user permissions kept in place"
  },
  {
    scenario: "Ongoing Maintenance",
    without: "Requires dedicated internal IT team or outsourced support contracts",
    with: "Managed by GS IT, with little internal IT overhead for cloud infrastructure"
  },   
  
],
 
};

export const approachData = {
  tag: "OUR APPROACH",
  heading: "How We Deploy Your\nCloud & AI Environment",
  highlightLast: 4,
  subhead: "As a cloud solution provider, GS IT follows an approach focused on clarity, controlled execution and long-term performance across business environments in Dubai.",
 data: [
  {
    "number": "01",
    "title": "Assessment & Planning",
    "description": "We audit your IT setup and AI readiness to design a customized cloud roadmap."
  }, 
   {
    "number": "02",
    "title": "Design & Procurement",
    "description": "Secure cloud environments, licenses and permissions are set up before data moves."
  }, 
   {
    "number": "03",
    "title": "Migration & Deployment",
    "description": "A phased transfer keeps downtime to a minimum when your systems cut over."
  }, 
   {
    "number": "04",
    "title": "Monitoring & Support",
    "description": "Monitoring, updates and support continue after launch under a managed contract."
  }, 
], 
};
export const CoreFeaturesData = {
  tag: "BUSINESS IMPACT",
  heading: "Real Business Benefits of\nCloud Adoption",
  highlightLast: 2, 
  subhead: "Adopting cloud solutions in Dubai improves flexibility, reduces operational strain, and supports consistent growth without heavy infrastructure investment.",
  table: [
   {
    icon: "ShieldCheck",
    title: "Eliminate Hardware Overheads",
    description: "Shift spending from CapEx to OpEx by replacing on-site servers with cloud resources, and pay only for what your business uses.",
    href: "",
  },
  {
    icon: "HouseWifi",
    title: "Work from Anywhere, Securely",
    description: "Staff reach files, apps and virtual desktops securely from any device or location, which makes hybrid work easier to support.",
    href: "",
  }, 
  {
    icon: "Handshake",
    title: "Always-On Business Continuity",
    description: "Automated backups, failovers, and disaster recovery keep disruption low during unexpected hardware failures.",
    href: "",
  }, 
  {
    icon: "Columns3Cog",
    title: "Enterprise-Grade Security",
    description: "Advanced encryption, multi-factor authentication, and threat detection protect vital business data across your cloud access points.",
    href: "",
  }, 
  {
    icon: "Scaling",
    title: "Scale Instantly with Your Business",
    description: "Add users, storage, or compute power in minutes. Cloud infrastructure easily grows alongside your expanding teams or branches.",
    href: "",
  }, 
  {
    icon: "HatGlasses",
    title: "Improved Team Productivity",
    description: "Unified collaboration tools, real-time co-authoring and AI assistants like Copilot reduce workflow friction, helping teams finish projects faster.",
    href: "",
  }, 
],
 
};
export const IndustriesHeaderData = {
  tag: "WHO WE SERVE",
  heading: "Cloud Solutions for\nEvery UAE Industry",
  highlightLast: 3,
  subhead: "We deploy cloud solutions for UAE organizations of every size, customizing each setup to the operational and compliance needs of its sector.",
 data : [
  {
    icon: "LandPlot",
    title: "Real Estate & Construction",
    description: "Centralized cloud storage connecting multiple project sites.",
    href: "",
  },
  {
    icon: "Hospital",
    title: "Healthcare",
    description: "Protecting patient data with encrypted storage aligned with UAE health data rules.",
    href: "",
  },
  {
    icon: "Landmark",
    title: "Finance & Banking",
    description: "Secure cloud setups with leak protection and AI-assisted invoicing.",
    href: "",
  },
  {
    icon: "Handshake",
    title: "Hospitality",
    description: "Cloud PMS integration and AI chatbots for guest inquiries and bookings.",
    href: "",
  },
  {
    icon: "HandCoins",
    title: "Retail & E-Commerce",
    description: "Scalable hosting for online stores and cloud ERP during peak sales.",
    href: "",
  },
  {
    icon: "GraduationCap",
    title: "Education",
    description: "Delivering virtual desktop labs and digital learning platforms.",
    href: "",
  },
  {
    icon: "Clapperboard",
    title: "Technology & Media",
    description: "Azure DevOps pipelines and scalable media storage for production teams.",
    href: "",
  },
],
industryCTA : {
  title: "Your Industry",
  description: `Don't see yours? ${portfolioFormatted.clients}+ clients across every sector. Let's talk.`,
  href: "/contact-it-services-dubai",
}
};
export const whyGsitData = {
  tag: "WHY CHOOSE GS IT",
  heading: "Microsoft Certified.\nUAE Cloud & AI Experts.",
  highlightLast: 5,
  subhead: "Our cloud solutions in Dubai are built on deep Microsoft platform knowledge, regional expertise, and a delivery process that prioritizes your business continuity throughout the transition. As an IT and AI solution company, we also guide teams through safe, practical AI adoption.",
  servicesData : [
  {
    icon: "ShieldCheck",
    title: "Certified Microsoft Partner",
    description: "Our cloud architects hold active Azure, Microsoft 365 and security certifications and follow licensing standards on each deployment.",
    href: "#",
    featured: true,
  },
  {
    icon: "BriefcaseBusiness",
    title: `${portfolioData.years}+ Years UAE IT Experience`,
    description: "More than 14 years of delivering IT and cloud solutions to UAE offices has given us a strong understanding of local business needs, compliance and telecom systems.",
    href: "#",
    featured: false,
  },  
  {
    icon: "Binoculars",
    title: "24/7 Monitoring & Support",
    description: "Around-the-clock monitoring lets our remote and on-site teams spot issues early and respond within the SLA times agreed in your contract.",
    href: "#",
    featured: false,
  },  
  {
    icon: "Cloud",
    title: "Customized Cloud Architecture",
    description: "Each environment is designed around your workloads, team size, security needs and growth plans, never as a one-size-fits-all package.",
    href: "#",
    featured: false,
  },  
  {
    icon: "Sparkles",
    title: "AI & Automation Expertise",
    description: "Our team delivers AI business solutions such as Copilot rollouts and custom AI agents, with access permissions and testing built in.",
    href: "#",
    featured: false,
  },  
  {
    icon: "ArrowDownAZ",
    title: "End-to-End Project Delivery",
    description: "As trusted cloud service providers in Dubai, we manage the full cloud lifecycle from planning to support with one accountable team.",
    href: "#",
    featured: false,
  },  
]
};
export const partnersHeaderData = {
  tag: "TECHNOLOGY PARTNERS",
  heading: "Trusted Technology\nAlliances",
  highlightLast: 1 
  }; 
 export const TechnologyAlliancesData = [
  { src: "/assets/images/logo/partner1.svg", alt: "" },
  { src: "/assets/images/logo/partner2.svg", alt: "" },
  { src: "/assets/images/logo/partner3.svg", alt: "" },
  { src: "/assets/images/logo/partner4.svg", alt: "" },
  { src: "/assets/images/logo/partner5.svg", alt: "" },
  { src: "/assets/images/logo/partner6.svg", alt: "" },
  { src: "/assets/images/logo/partner7.svg", alt: "" },
  { src: "/assets/images/logo/partner8.svg", alt: "" },
  { src: "/assets/images/logo/partner9.svg", alt: "" },
  { src: "/assets/images/logo/partner10.svg", alt: "" }, 
  { src: "/assets/images/logo/partner12.svg", alt: "" }, 
  { src: "/assets/images/logo/partner13.svg", alt: "" }, 
  { src: "/assets/images/logo/partner14.svg", alt: "" }, 
  { src: "/assets/images/logo/partner15.svg", alt: "" },  
];

export const recomData = {
    backgroundImage: "/assets/images/cloud-solutions/cta.jpeg", 
  backgroundImageAlt: "Business professionals discussing cloud and AI solutions during a consultation",
  mobbanner: "/assets/images/cloud-solutions/mobcta.jpg", 
  tag: "GET EXPERT RECOMMENDATIONS",
  heading: "Unsure where to start\nwith cloud and AI?",
  description: "Connect with GS IT for a free cloud and AI consultation. We evaluate your current setup and recommend the most effective strategy, accommodating your budget and business needs.",
  ctaHref: "/contact-it-services-dubai",
  highlightLast: 4,
  cta: "Book your consultation",
  points:['Free Cloud & AI Consultation','Cost-Aligned Solutions','Customized Cloud Strategy','Certified Cloud Engineers'  ]
}; 
 

export const faqHeaderData = {
  tag: "FAQS",
  heading: "Common Questions & Answers on\nCloud & AI Solutions",
  highlightLast: 4,
 faqData : [
  {
    question: "How do cloud and AI solutions enhance business productivity?",
    answer: "Cloud AI solutions improve productivity by reducing manual work and giving teams real-time access to data and applications. AI assistants like Microsoft Copilot also help staff draft documents and summarize meetings faster. Our IT cloud services in Dubai include collaboration platforms and monitoring that keep operations running smoothly.",
    links: [{ text: "Microsoft Copilot", href: "/microsoft-copilot" }],
  },
  {
    question: "Are cloud and AI solutions secure for business data?",
    answer: "Yes, cloud and AI solutions offer strong protection when built with proper controls. We apply encryption, access control and monitoring, and AI tools like Copilot follow the same user permissions. As reliable cloud service providers in Dubai, we design systems that align with compliance needs while keeping data protected and accessible across environments.",
  },
  {
    question: "What are the cost benefits of using cloud services?",
    answer: "Cloud services reduce IT costs by removing the need for hardware and regular maintenance. Businesses pay only for what they use, making scaling easier. With managed cloud services and usage monitoring, costs become easier to forecast. This model supports growth without heavy upfront investment or infrastructure expenses.",
  },
  {
    question: "How do cloud solutions support business continuity?",
    answer: "Cloud solutions in Dubai support business continuity through backup systems, failover setups, and recovery tools. Our cloud backup services keep data available during outages. Remote access allows teams to continue work without interruption, helping maintain operations during system failures or unexpected disruptions.",
    links: [{ text: "cloud backup services", href: "/backup-as-a-service" }],
  },
  {
    question: "What is the typical time taken for a cloud solution installation?",
    answer: "Timelines vary based on system size and complexity. Smaller setups like email migration are completed quickly, while larger business cloud solutions take more time. We plan each stage carefully and share clear timelines with the goal of reducing disruption during the transition.",
    links: [{ text: "email migration", href: "/microsoft-365-migration-service" }],
  },
  {
    question: "What support does GS IT offer after cloud implementation?",
    answer: "Our cloud IT services in Dubai include ongoing support covering monitoring, maintenance, and updates. Our team identifies and resolves issues in advance to avoid future disruptions. Regular optimization keeps systems efficient and secure. As one of the reliable cloud companies in Dubai, we help maintain long-term performance, security, and stability.",
  },
  {
    question: "Can GS IT integrate our existing applications with cloud and AI solutions?",
    answer: "Yes, we connect existing systems with cloud-based infrastructure using proven integration methods. AI agents can also link to supported business applications such as CRM, ERP and helpdesk tools. This approach lets businesses keep their current tools while adopting cloud and AI solutions.",
  },
  {
    question: "Does GS IT provide cloud and AI training for staff?",
    answer: "Yes, we provide structured training to help teams use cloud technology and AI solutions for business effectively. Sessions focus on practical use and daily workflows. Staff can adapt quickly with guided learning and support, allowing them to work confidently with new systems and tools.",
  },
  {
    question: "Is it possible to migrate existing systems to the cloud without disruptions?",
    answer: "Disruption can be kept to a minimum by migrating in phases. As experienced cloud service providers in UAE markets, we test systems before moving them and plan each step carefully. Backup and rollback options are included, allowing businesses to shift to the cloud with minimal interruption.",
  },
  {
    question: "Can small businesses benefit from cloud and AI services?",
    answer: "Small businesses benefit from cloud solutions by reducing upfront costs and avoiding heavy infrastructure investments. Starting with Copilot for a few users or one automated workflow lets them adopt AI at their own pace. We also offer cloud backup solutions for small businesses, with automated backups, secure storage, and quick recovery options to keep critical data protected and accessible.",
  },
  {
    question: "Can GS IT help us adopt AI tools like Microsoft Copilot?",
    answer: "Yes, we handle Microsoft Copilot licensing, readiness checks and rollout support for businesses using Microsoft 365. Before rollout, our team reviews data permissions so Copilot only surfaces information each user is allowed to see. Short training sessions help staff use it for drafting, summarizing and meeting notes. Copilot works best when email and files are already stored in Microsoft 365, so cloud migration is often the first step.",
    links: [
      { text: "Microsoft 365", href: "/microsoft-365" },
      { text: "cloud migration", href: "/cloud-migration" },
    ],
  },
  {
    question: "What business tasks can AI agents and automation handle?",
    answer: "AI agents and automated workflows can take on routine tasks such as approvals, data entry, invoice processing and customer inquiries. Like all our AI solutions in Dubai, each workflow is configured with access permissions and approval steps and tested before it goes live.",
  },
]
};
 
export const cloudSolutionsData ={
    tag: "DATA BACKUP & PROTECTION",
  heading: "Protect Your Business\nData at Every Layer",
  highlightLast: 4,
  subhead: "Data loss, ransomware, and unplanned outages are operational realities. Our security services protect the cloud Dubai businesses rely on at every layer, from real-time DLP monitoring to full disaster recovery planning.",
 
 data:[ {
    title: "DLP Solution",
    description: "Sensitive data stays protected as we track and block unauthorized leaks across your cloud apps.",
    icon: "/assets/images/cloud-solutions/sec1.svg",
    href: "/dlp-solutions",
    featured: true
  },
  {
    title: "Business Continuity Plan",
    description: "We prepare a continuity plan with you that lets essential cloud operations continue through outages.",
    icon: "/assets/images/cloud-solutions/sec2.svg",
    href: "/business-continuity-disaster-recovery-dubai",
    featured: false
  },
  {
    title: "Disaster Recovery Solutions",
    description: "Automated cloud failover lets us restore your systems and data quickly after a disruption.",
    icon: "/assets/images/cloud-solutions/sec3.svg",
    href: "/business-continuity-disaster-recovery-dubai",
    featured: false
  },
  {
    title: "Backup as a Service (BaaS)",
    description: "Our team automates your cloud backups and handles system recovery when you need it.",
    icon: "/assets/images/cloud-solutions/sec4.svg",
    href: "/backup-as-a-service",
    featured: false
  }
]
};