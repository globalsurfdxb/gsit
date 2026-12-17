import { portfolioData } from "@/app/components/common/data";
 
export const bannerData = {
  tag: "Cyber Security Solutions in Dubai & UAE ",
  heading: "Cyber Security Services in \n Dubai for Growing Modern Businesses  ",
  highlightLast: 5,
  description: "Stay ahead of threats with GS IT. As a trusted cybersecurity solutions provider, we secure your UAE business with reliable services customized to your specific risk profiles.",
  backgroundImage: "/assets/images/cybersecurity/banner.jpeg", 
  mobbanner: "/assets/images/cybersecurity/bannermob3.jpeg", 
  points:[
   { value:"100+", desc:"Cybersecurity solutions deployed"},
   { value:"25+", desc:"Certified security engineers"},
   { value:`${portfolioData.years}+`, desc:"Years securing UAE businesses"},
   { value:"24/7", desc:"Monitoring & threat response"}
  ],
  buttons: [
    {
      text: "See Our Solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#services",
    },
    {
      text: "Get Free Consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/",
    },
  ],
};   
export const UnderstandingData = {
  tag: "Understanding Cybersecurity",
  heading: "Complete Cyber Defense.\n One Trusted Partner",
  highlightLast: 3,
  subhead: "The UAE is one of the most targeted regions in the Middle East for cyberattacks. Small and mid-sized businesses are hit just as often as large enterprises because they are easier to breach.",
StatCard : [
  {
    stat: "78%",
    statSuffix: "of UAE SMBs",
    title: "Experienced a security incident in the past 2 years",
    description:
      "Phishing, ransomware, and credential theft are the most common entry points, and most succeed because the right controls were not in place.",
  },
  {
    stat: "21",
    statSuffix: "Days Average",
    title: "Before a breach is even detected",
    description:
      "Without continuous monitoring, attackers sit inside your network for weeks before anyone notices. By then, data has already moved.",
  },
  {
    stat: "AED 4M+",
    statSuffix: "",
    title: "Average cost of a data breach in the UAE",
    description:
      "Between recovery costs, legal exposure, and reputational damage, the aftermath of a breach is always more expensive than preventing it.",
  },
]
};

export const coreData = {
  tag: "CORE CYBERSECURITY SERVICES ",
  heading: "Total Cyber Risk \n Coverage for Businesses ",
  highlightLast: 3, 
  subhead: "These are GS IT's dedicated cybersecurity solutions each one addressing a specific threat surface in your organization. ",
  headers : {
    scenario: "Area of Difference",
    without: "Typical IT Service Provider",
    with: "GS IT ",
  },
    offerData : [
  {
    "icon": "ShieldCheck",
    "title": "Next Gen Firewall ",
    "description": "Advanced firewall protection that monitors, filters, and blocks cyber threats to keep your network secure. ",
    "href": "#"
  }, 
  {
    "icon": "LockKeyhole",
    "title": "Endpoint Security ",
    "description": "Protects laptops, desktops, and servers from malware, ransomware, and unauthorized access. ",
    "href": "#"
  }, 
  {
    "icon": "MailCheck",
    "title": "Email Security ",
    "description": "Prevents phishing, spam, and malicious emails from reaching your users and compromising data. ",
    "href": "#"
  }, 
  {
    "icon": "/assets/images/icons/soc.svg",
    "title": "SOC as a Service ",
    "description": "24/7 security monitoring and rapid threat response delivered by cybersecurity experts. ",
    "href": "#"
  }, 
  {
    "icon": "/assets/images/icons/enc.svg",
    "title": "Device Encryption ",
    "description": "Secures sensitive data on devices to prevent unauthorized access if lost or stolen. ",
    "href": "#"
  }, 
  {
    "icon": "KeySquare",
    "title": "Vulnerability Management ",
    "description": "Continuously identify and fix security weaknesses before they can be exploited. ",
    "href": "#"
  }, 
  {
    "icon": "DatabaseBackup",
    "title": "Data Backup and Protection ",
    "description": "Safeguards critical business data with structured backups and recovery solutions for continuous business continuity. ",
    "href": "#"
  }, 
  {
    "icon": "ScanEye",
    "title": "Identity & Access Management ",
    "description": "Controls user access to systems and data with secure authentication and permissions. ",
    "href": "#"
  }, 
  {
    "icon": "MonitorSmartphone",
    "title": "Enterprise Mobility ",
    "description": "Enables secure access to business data and applications from mobile devices anywhere. ",
    "href": "#"
  }, 
]
   
};
export const businessData = {
  tag: "Business Resilience",
  heading: "Recover as \n Well as You Defend",
  highlightLast: 4, 
  subhead: "Security is not just about stopping attacks, it is also about making sure your business can get back up quickly when the unexpected happens.",
  table: [
   {
    icon: "Route",
    title: "Business Continuity Planning",
    description: "A documented plan, so your team knows exactly what to do when critical systems go down, keeping operations running even under pressure.",
    href: "",
  }, 
   {
    icon: "HardDrive",
    title: "Disaster Recovery Solutions",
    description: "Rapid restoration of your systems, data, and services after any failure from hardware faults to ransomware with defined recovery time targets.",
    href: "",
  }, 
   {
    icon: "Clock",
    title: "Incident Response Planning",
    description: "When a breach happens, the first 24 hours matter most. We help you build a clear response playbook, so your team is not making decisions under panic.",
    href: "",
  }, 
   {
    icon: "FileLock",
    title: "Security Compliance Auditing",
    description: "We audit your environment against UAE regulatory requirements and international frameworks identifying gaps before regulators or auditors do.",
    href: "",
  }, 
],
 
};
export const approachData = {
  tag: "Our Approach",
  heading: "How We Build \n Your Security Posture",
  highlightLast: 3, 
  subhead: "We do not sell you tools and leave you to figure it out. Every engagement follows a structured process that starts with understanding your business, not our product catalogue.",
 data: [
  {
    "number": "01",
    "title": "Assess",
    "description": "We audit your network, endpoints, email, access controls, and data handling to identify vulnerabilities and understand your organization's real security exposure."
  }, 
   {
    "number": "02",
    "title": "Design",
    "description": "Based on what we find, we design a layered security architecture that fits your business size, industry, and risk tolerance rather than a generic template."
  }, 
   {
    "number": "03",
    "title": "Deploy",
    "description": "We implement cyber security solutions and services with minimal disruption, ensuring systems are tested, documented, and supported with clear guidance for your team."
  }, 
   {
    "number": "04",
    "title": "Monitor & Improve",
    "description": "We continuously monitor systems, respond to threats, and review security posture to stay aligned with evolving risks."
  }, 
],
 
};
export const whyGsitData = {
  tag: "Why GS IT ",
  heading: "Why Businesses \n Stay with Us ",
  highlightLast: 3,
  subhead: "As one of the leading cyber security companies in Dubai, GS IT approaches cybersecurity differently from a typical vendor or reseller. ",
  servicesData : [
  {
    icon: "FileSearchCorner",
    title: "We Start with a Risk Assessment",
    description: "With active certifications covering Azure, Microsoft 365, and security, our cloud architects follow best practices and licensing standards during deployment.",
    href: "",
    featured: true,
  },
  {
    icon: "Clock",
    title: "24/7 Monitoring Included",
    description: "IT deployment experience across Dubai and the UAE have equipped us with a strong understanding of local business needs, compliance, and telecom systems.",
    href: "",
    featured: false,
  },  
  {
    icon: "Award",
    title: "Vendor Certified Engineers",
    description: "Real-time cloud monitoring with guaranteed SLA response times. Our remote and on-site teams proactively resolve issues before they impact your operations.",
    href: "",
    featured: false,
  },  
  {
    icon: "UsersRound",
    title: "IT Security, One Team",
    description: "Every environment is designed around your specific workloads, team size, security needs, and growth requirements. We don't deliver one-size-fits-all packages.",
    href: "",
    featured: false,
  },  
  {
    icon: "CloudCheck",
    title: "Plain Language Reporting",
    description: "Pay-as-you-go and subscription options let you adopt cloud at your pace, scaling investment in line with business growth without unexpected billing surprises.",
    href: "",
    featured: false,
  },  
  {
    icon: "Headset",
    title: "Flexible Engagement Model",
    description: "As trusted cloud service providers in Dubai, we manage the full cloud infrastructure lifecycle from planning to support with a dedicated and accountable team.",
    href: "",
    featured: false,
  },  
]
};
export const partnersHeaderData = {
  tag: " Technology Partners",
  heading: "The Tools Behind \n Our Security Stack",
  highlightLast: 3 ,
  subhead: "We are certified partners with the world's leading cybersecurity vendors, so you get enterprise-grade tools, properly configured."
  };
   export const ctabannermData = {
    backgroundImage: "/assets/images/cybersecurity/cta.jpeg", 
  mobbanner: "/assets/images/cybersecurity/mobcta.jpg", 
  tag: "Get expert recommendations",
  heading: "Secure Your Business with GS IT. \n Talk to a Cybersecurity Expert Today. ",
  highlightLast: 13,
  description:"Start with a free security assessment. We will review your current setup, identify your biggest risks, and tell you exactly what needs to be fixed and in what order.",
  cta: "Get Free Assessment", 
}; 
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions",
  highlightLast:3,
 faqData : [
  {
    question: "What are cybersecurity solutions?",
    answer: "Cybersecurity solutions are comprehensive technologies and processes that protect an organization's digital assets, networks, and systems from cyberattacks. These include firewalls, endpoint security, email filtering, and identity controls, as well as strategic services like vulnerability assessments and incident response planning. GS IT’s cybersecurity solutions in Dubai are designed to deliver multiple layers of protection, with real-time threat detection and response.",
  },  
  {
    question: "What are the types of cybersecurity?",
    answer: 'As one of the established cybersecurity service providers in Dubai, GS IT offers a comprehensive suite of managed security services including next-gen firewalls, endpoint security, email security, device encryption, vulnerability management, identity & access management, enterprise mobility, and SOC as a Service. Our solutions are tailored to each client’s specific industry, risk profile, and compliance requirements, ensuring a protection strategy that scales with your business.',
  },  
  {
    question: "What are the types of cybersecurity threats?",
    answer: 'Cyber threats include malware, phishing, ransomware, DDoS attacks, and unauthorized access attempts designed to steal data or disrupt systems. These attacks target individuals and organizations, causing financial and operational damage. Protection requires strong passwords, multi-factor authentication, regular updates, security training, and advanced cybersecurity tools to ensure safe digital environments.',
  },  
  {
    question: "What are the best cybersecurity practices?",
    answer: 'Top cybersecurity best practices include using multi-factor authentication, strong unique passwords, and regular software updates. Organizations should back up data, train employees on phishing risks, apply least privilege access, and secure networks with firewalls and encryption. These measures help protect systems, reduce vulnerabilities, and prevent data breaches and cyberattacks effectively.',
  },  
  {
    question: "How can I protect my business from cybersecurity threats?",
    answer: 'Protect your business from cyber threats by implementing multi-factor authentication, strong passwords, and regular employee training on phishing awareness. Keep all software updated, perform secure offsite data backups, and use firewalls and encrypted Wi-Fi. Apply least privilege access controls and conduct regular risk assessments to identify vulnerabilities and strengthen overall cybersecurity resilience effectively.',
  },  
  {
    question: "Why is cybersecurity protection important for Dubai businesses?",
    answer: 'Cybersecurity is essential for Dubai businesses to protect sensitive data from rising cyber-attacks, ensure regulatory compliance with UAE data protection laws, maintain operations, and build trust with customers. As a global business hub, companies face high risks of ransomware, phishing, and data breaches, which can result in severe financial losses, reputational damage, and legal penalties.',
  },  
  {
    question: "What range of cybersecurity services in Dubai does GS IT offer?",
    answer: 'GS IT is a cybersecurity service provider in Dubai offering 24/7 managed security services to protect your business infrastructure. Our solutions include SOC-as-a-Service, next-generation firewalls, endpoint security, identity and access management, email security, and vulnerability management. We ensure continuous threat detection, proactive response, and regulatory compliance to keep your systems secure and resilient.',
  },  
  {
    question: "Does GS IT provide cybersecurity support services?",
    answer: 'Yes, GS IT provides comprehensive cybersecurity services for businesses to protect againstmodern threats. Our solutions include endpoint security, next-generation firewalls, email security, and data backup and protection. With centralized cloud management and IT security strategies, we ensure strong defense, continuous monitoring, and reliable protection for your business systems and sensitive data.',
  },  
  {
    question: "How can businesses improve their cybersecurity?",
    answer: 'Businesses can improve cybersecurity by implementing multi-factor authentication (MFA), enforcing strong password policies, keeping systems updated, and training employees to recognize phishing attacks. Regular data backups, secure network configurations, and continuous monitoring further strengthen protection against cyber threats and reduce security risks effectively.',
  },  
  {
    question: "What exactly does cybersecurity do?",
    answer: 'Cybersecurity protects systems, networks, and data from digital threats such as hacking, malware, and unauthorized access. It works by detecting risks, preventing attacks, and responding to incidents to ensure business continuity and data safety. It also safeguards sensitive information, secures communication channels, and helps organizations maintain privacy, trust, and compliance with security standards.',
  },  
  {
    question: "How long does it take to implement cybersecurity solutions?",
    answer: 'It depends on what is being deployed. A firewall replacement and endpoint rollout for a 30-person office typically takes 2 to 3 weeks. A full SOC onboarding takes 4 to 6 weeks. We will give you a realistic timeline before anything is signed.',
  },  
  {
    question: "Do GS IT help with compliance requirements?",
    answer: 'Yes. We understand UAE data protection regulations, PDPL, and common frameworks like ISO 27001. We can audit your current posture against these standards and implement the controls needed to demonstrate compliance.',
  },   
]
};
// Core services section: six categories as tabs, each with its service cards. `icon` keys are in Sections/serviceIcons.tsx.
export const servicesData = {
  tag: "Core Cybersecurity Services",
  heading: "Total Cyber Risk\n Coverage for Businesses",
  highlightLast: 3,
  subhead:
    "22 services across six areas, each one closing a specific gap in your organization. Start with the area that worries you most, or let us cover all six under one accountable team.",
  note: { text: "Not sure where to start?", link: "Book a security assessment", href: "#contact", after: "and we will map your gaps first." },
  linkLabel: "Explore service",
  categories: [
    {
      id: "network",
      name: "Network & Application Security",
      title: "Secure Every Way In",
      description: "Control traffic at your network edge, in the cloud, and in front of the applications your customers and teams rely on.",
      services: [
        { icon: "firewall", title: "Next-Generation Firewall", href: "/next-generation-firewall", text: "Advanced firewall protection that monitors, filters, and blocks cyber threats to keep your network secure." },
        { icon: "cloudFirewall", title: "Cloud Firewall", href: "/cloud-firewall", text: "Firewall protection for your cloud workloads, managed under the same security policies as your office network." },
        { icon: "waf", title: "Web Application Firewall (WAF)", href: "/web-application-firewall", text: "Shields your websites, portals, and APIs from injection attacks, malicious bots, and traffic floods." },
        { icon: "ai", title: "AI Application Security", href: "/ai-application-security", text: "Protects the AI tools and apps your teams use from prompt injection, data leakage, and misuse." },
      ],
    },
    {
      id: "endpoint",
      name: "Endpoint & Email Security",
      title: "Protect Every Device and Inbox",
      description: "Phishing emails and compromised laptops are the most common ways in. Secure both, wherever your people work.",
      services: [
        { icon: "endpoint", title: "Endpoint Security & EDR", href: "/endpoint-security", text: "Protects laptops, desktops, and servers from malware, ransomware, and unauthorized access, with threat detection and response built in." },
        { icon: "email", title: "Email Security", href: "/email-security", text: "Prevents phishing, spam, and malicious emails from reaching your users and compromising data." },
        { icon: "mdm", title: "Device Management (MDM / UEM)", href: "/device-management-solutions", text: "Enrol, configure, and secure company and personal devices from one console, so business data stays protected on any device." },
      ],
    },
    {
      id: "identity",
      name: "Identity & Access",
      title: "Right People. Right Access.",
      description: "Most breaches use a valid login. Control who gets in, what they can reach, and how they connect from outside the office.",
      services: [
        { icon: "iam", title: "IAM & MFA", href: "/iam-mfa", text: "Controls user access to systems and data with secure authentication, multi-factor sign-in, and role-based permissions." },
        { icon: "pam", title: "Privileged Access (PAM)", href: "/privileged-access-management", text: "Locks down admin accounts, the credentials attackers want most, with approved, time-limited, and recorded access." },
        { icon: "remote", title: "Secure Remote Access (VPN / ZTNA)", href: "/secure-remote-access", text: "Gives remote staff and vendors access to only the apps they need, verified on every connection, without exposing your whole network." },
      ],
    },
    {
      id: "detect",
      name: "Detect & Respond",
      title: "See It Early. Act Fast.",
      description: "Find weaknesses before attackers do, and catch the ones already inside before data moves.",
      services: [
        { icon: "soc", title: "Managed SOC & MDR", href: "/soc-as-a-service", text: "24/7 security monitoring and rapid threat response delivered by cybersecurity experts who investigate and contain threats for you." },
        { icon: "xdr", title: "XDR Solutions", href: "/xdr-solutions-dubai", text: "Connects signals from endpoints, email, network, and cloud in one platform, so an attack shows up as one story, not scattered alerts." },
        { icon: "vapt", title: "Security Testing (VAPT)", href: "/vapt-testing-services", text: "Controlled attacks on your network and applications that show exactly where an attacker could get in, and how to close it." },
        { icon: "vuln", title: "Vulnerability Management", href: "/vulnerability-management", text: "Continuously identify and fix security weaknesses before they can be exploited." },
      ],
    },
    {
      id: "data",
      name: "Data Protection & Recovery",
      title: "Keep It In. Get It Back.",
      description: "Stop sensitive data leaking out, keep it unreadable if a device goes missing, and restore quickly when something fails.",
      services: [
        { icon: "dlp", title: "Data Loss Prevention (DLP)", href: "/data-loss-prevention", text: "Stops sensitive data leaving your business through email, cloud apps, or USB, whether by accident or on purpose." },
        { icon: "encryption", title: "Device & Data Encryption", href: "/device-data-encryption", text: "Secures sensitive data on devices and in storage, so it stays unreadable if lost or stolen." },
        { icon: "backup", title: "Backup as a Service", href: "/backup-as-a-service", text: "Safeguards critical business data with automated, monitored backups we manage and test for you." },
        { icon: "dr", title: "Disaster Recovery & Business Continuity", href: "/disaster-recovery-business-continuity", text: "Rapid restoration of your systems and data after any failure, with defined recovery targets and a plan your team can follow." },
      ],
    },
    {
      id: "compliance",
      name: "Compliance & Governance",
      title: "Prove Your Controls Work.",
      description: "Show regulators, auditors, and clients that your security, data, and AI use meet the rules, with senior leadership to own it.",
      services: [
        { icon: "grc", title: "Cybersecurity Compliance & GRC", href: "/cybersecurity-compliance-grc", text: "We audit your environment against UAE regulatory requirements and international frameworks, then build the governance to stay compliant." },
        { icon: "aiGov", title: "AI Governance & Compliance", href: "/ai-governance-compliance", text: "Policies, risk assessments, and controls for how your business uses AI, aligned with UAE guidance and auditable as adoption scales." },
        { icon: "privacy", title: "Privacy & Data Protection", href: "/privacy-data-protection", text: "Maps where personal data lives and how it is handled, aligned with UAE data protection law (PDPL)." },
        { icon: "vciso", title: "Virtual CISO (vCISO)", href: "/virtual-ciso", text: "Senior security leadership on demand: strategy, board reporting, and risk decisions, without a full-time hire." },
      ],
    },
  ],
};

export type ServicesData = typeof servicesData;

// Technology partner logos for this page
export const TechnologyAlliancesData = [
  { src: "/assets/images/cybersecurity/partner10.svg", alt: "Cisco" },
  { src: "/assets/images/cybersecurity/partner15.svg", alt: "Microsoft" },
  { src: "/assets/images/cybersecurity/partner8.svg", alt: "Sophos" },
  { src: "/assets/images/cybersecurity/partner17.svg", alt: "Proofpoint" },
  { src: "/assets/images/cybersecurity/partner7.svg", alt: "Fortinet" },
];
