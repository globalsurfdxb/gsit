import { portfolioData } from "@/app/components/common/data";
// Mobile banner, imported so its size is known at build time: it is also the page's og:image / twitter:image (see page.tsx)
import bannerMobImage from "@/public/assets/images/cybersecurity/bannermob3.jpeg";
export { bannerMobImage };

export const bannerData = {
  tag: "Cybersecurity Solutions in Dubai & UAE",
  heading: "Cybersecurity Services in \n Dubai for Growing Modern Businesses  ",
  highlightLast: 5,
  description: "Stay ahead of threats with GS IT. As a trusted cybersecurity solutions provider, we secure your UAE business with reliable services customized to your specific risk profiles.",
  backgroundImage: "/assets/images/cybersecurity/banner.jpeg",
  backgroundImageAlt: "Hands typing on a laptop below a glowing shield and padlock icon",
  mobbanner: bannerMobImage.src,
  mobbannerAlt: "Hands typing on a laptop below a glowing shield and padlock icon",
  points:[
   { value:"100+", desc:"Cybersecurity solutions deployed"},
   { value:"25+", desc:"Certified security engineers"},
   { value:`${portfolioData.years}+`, desc:"Years securing UAE businesses"},
   { value:"24/7", desc:"Remote support & SOC option"}
  ],
  buttons: [
    {
      text: "See our solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#services",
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
export const UnderstandingData = {
  tag: "Understanding Cybersecurity",
  heading: "Layered Cyber Defense.\n One Trusted Partner.",
  highlightLast: 6,
  subhead: "The UAE is one of the most targeted regions in the Middle East for cyberattacks. Small and mid-sized businesses are frequent targets because they are often easier to breach.",
StatCard : [
  {
    stat: "47%",
    statSuffix: "of UAE SMEs",
    title: "Have faced at least one cyberattack",
    description:
      "Mastercard’s 2025 SME research found that 77% of those hit had to spend time rebuilding trust with customers and partners.",
  },
  {
    stat: "14",
    statSuffix: "Days Median",
    title: "Of hidden attacker access to your systems",
    description:
      "Mandiant’s M-Trends 2026 puts the global median at 14 days, long enough to copy or encrypt business data.",
  },
  {
    stat: "AED 29M+",
    statSuffix: "",
    title: "Average cost of a data breach in the Middle East",
    description:
      "IBM’s 2026 report puts the regional average at $8 million, and the aftermath always costs more than prevention.",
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
    title: "Continuity When Systems Go Down",
    description: "A documented continuity plan gives your team clear steps when critical systems fail.",
    href: "",
  },
   {
    icon: "HardDrive",
    title: "Rapid Data & System Recovery",
    description: "Tested backups and clear recovery targets bring systems and data back fast after an outage.",
    href: "",
  },
   {
    icon: "Clock",
    title: "Ready for the First 24 Hours",
    description: "A clear response playbook guides your team through the critical first 24 hours of a breach.",
    href: "",
  },
   {
    icon: "FileLock",
    title: "Audit-Ready Compliance",
    description: "Regular audits against UAE regulations and global frameworks find gaps before auditors do.",
    href: "",
  },
],

};
export const approachData = {
  tag: "Our Approach",
  heading: "How We Build \n Your Security Posture",
  highlightLast: 3,
  subhead: "We do not sell you tools and leave you to figure it out. Every engagement follows a structured process that starts with understanding your business, not our product catalog.",
 data: [
  {
    "number": "01",
    "title": "Assess",
    "description": "We audit your network, endpoints, email, access controls, and data handling to identify vulnerabilities and understand your organization's real security exposure."
  },
   {
    "number": "02",
    "title": "Design",
    "description": "Assessment results shape a layered security design matched to your risk tolerance."
  },
   {
    "number": "03",
    "title": "Deploy",
    "description": "Cybersecurity solutions and services go live fully tested, with minimal disruption."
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
  subhead: "As one of the established cybersecurity companies in Dubai, GS IT recommends tools only after assessing your risks, and one team stays accountable for your IT and security long after deployment.",
  servicesData : [
  {
    icon: "FileSearchCorner",
    title: "We Start with a Risk Assessment",
    description: "Before recommending anything, we audit your actual environment, so you clearly understand your real risks, not just suggested products.",
    href: "",
    featured: true,
  },
  {
    icon: "Clock",
    title: "24/7 Monitoring Available",
    description: "Our cybersecurity monitoring services keep your environment protected, with real-time threat detection and response.",
    href: "",
    featured: false,
  },
  {
    icon: "Award",
    title: "Vendor-Certified Engineers",
    description: "Our team holds certifications from Fortinet, Sophos, Cisco, and Microsoft, ensuring you work with experts who deeply understand these platforms.",
    href: "",
    featured: false,
  },
  {
    icon: "UsersRound",
    title: "IT Security, One Team",
    description: "Security that is isolated from IT creates blind spots. Because we manage both, our security controls work with your infrastructure, not against it.",
    href: "",
    featured: false,
  },
  {
    icon: "CloudCheck",
    title: "Clear Security Reporting",
    description: "Regular reports show threats found, actions taken, and your current risk level in terms business leaders can act on.",
    href: "",
    featured: false,
  },
  {
    icon: "Headset",
    title: "Flexible Engagement Model",
    description: "Choose one-time audits, managed services, or a full SOC with solutions customized to your needs without unnecessary costs.",
    href: "",
    featured: false,
  },
]
};
export const partnersHeaderData = {
  tag: " Technology Partners",
  heading: "The Tools Behind \n Our Security Stack",
  highlightLast: 3 ,
  subhead: "We are certified partners with established cybersecurity vendors, so your tools are properly configured for your environment."
  };
   export const ctabannermData = {
    // Own files: cta.jpeg / mobcta.jpg are also the fallback CTA for the other cyber security pages
    backgroundImage: "/assets/images/cybersecurity/cyber-security-solutions-cta-banner.webp",
  mobbanner: "/assets/images/cybersecurity/cyber-security-solutions-cta-mob.jpeg",
  tag: "Get expert recommendations",
  heading: "Secure Your Business with GS IT. \n Talk to a Cybersecurity Expert Today. ",
  highlightLast: 13,
  description:"Our experts review your current setup and identify your biggest risks. You get a clear, prioritized list of what to fix first.",
  cta: "Book a consultation",
  ctaHref: "/contact-it-services-dubai",
};
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions",
  highlightLast:3,
 faqData : [
  {
    question: "What are cybersecurity solutions?",
    answer: "Cybersecurity solutions are comprehensive technologies and processes that protect an organization's digital assets, networks, and systems from cyberattacks. These include firewalls, endpoint security, email filtering, and identity controls, as well as strategic services like vulnerability assessments and incident response planning. GS IT’s cybersecurity solutions in Dubai are designed to deliver multiple layers of protection, with real-time threat detection and response.",
    links: [{ text: "endpoint security", href: "/endpoint-security" }, { text: "email filtering", href: "/email-security" }],
  },
  {
    question: "What are the types of cybersecurity?",
    answer: "Cybersecurity covers several areas, each protecting a different part of your business. Network security guards the connections between your systems, while endpoint security protects the laptops and phones your teams use. Identity and data security matter just as much, since many attacks start with a stolen password and end with stolen files. As one of the established cybersecurity service providers in Dubai, GS IT delivers managed security services across all of these areas.",
  },
  {
    question: "What are the types of cybersecurity threats?",
    answer: "The most common cybersecurity threats are phishing and ransomware, along with attacks that exploit unpatched software or stolen credentials. Businesses also face malware, DDoS attacks, and insider misuse that can steal data or halt operations. Each threat targets a different weakness, so a layered defense protects better than any single tool.",
  },
  {
    question: "What are the best cybersecurity practices?",
    answer: "The best cybersecurity practices are multi-factor authentication, prompt software updates, and least privilege access for all accounts. Combined with tested backups and regular phishing training, these habits reduce vulnerabilities and help prevent data breaches effectively.",
    links: [{ text: "multi-factor authentication", href: "/identity-and-access-management-solutions" }, { text: "least privilege access", href: "/privileged-access-management-dubai" }],
  },
  {
    question: "How can I protect my business from cybersecurity threats?",
    answer: "Protecting your business starts with knowing where it is most exposed. A risk assessment shows which systems, accounts, and data need attention. For most companies the first priorities are multi-factor authentication and secure offsite backups, along with a properly configured firewall. Ongoing monitoring and staff training keep that protection current as threats change.",
    links: [{ text: "secure offsite backups", href: "/backup-as-a-service" }, { text: "properly configured firewall", href: "/next-generation-firewall" }],
  },
  {
    question: "Why is cybersecurity protection important for Dubai businesses?",
    answer: "Cybersecurity is essential for Dubai businesses because it protects sensitive data from rising cyberattacks and supports compliance with UAE data protection laws. It also keeps operations running and builds trust with customers. As a global business hub, companies face high risks of ransomware, phishing, and data breaches, which can result in severe financial losses, reputational damage, and legal penalties.",
  },
  {
    question: "What range of cybersecurity services in Dubai does GS IT offer?",
    answer: "GS IT offers cybersecurity services in Dubai that protect networks and devices, as well as user identities and business data. As a cybersecurity service provider in Dubai, we also deliver 24/7 managed security services through our Managed SOC (SOC-as-a-Service). You can start with a single service or let one team manage your full security program, with one point of contact and no separate vendors to coordinate.",
    links: [{ text: "Managed SOC (SOC-as-a-Service)", href: "/soc-as-a-service" }],
  },
  {
    question: "Does GS IT provide cybersecurity support services?",
    answer: "Yes, GS IT provides cybersecurity support services for the systems it deploys, including 24/7 remote support. Our engineers handle policy updates and incident response, and AMC clients get a 10-minute remote response on critical issues.",
    links: [{ text: "AMC clients", href: "/it-amc-dubai" }],
  },
  {
    question: "How can businesses improve their cybersecurity?",
    answer: "Businesses improve their cybersecurity by testing it regularly and acting on what the tests find. Penetration testing (VAPT) and vulnerability scans show where an attacker could get in. Continuous monitoring catches threats that get past your defenses. A yearly review against a framework such as ISO 27001 helps leadership track progress over time.",
    links: [{ text: "Penetration testing (VAPT)", href: "/vapt-testing-services" }, { text: "vulnerability scans", href: "/vulnerability-management" }],
  },
  {
    question: "What exactly does cybersecurity do?",
    answer: "Cybersecurity protects systems, networks, and data from digital threats such as hacking, malware, and unauthorized access. Preventive controls block many attacks outright, and early detection limits the damage from any that get through. Beyond threat protection, strong security keeps sensitive information private and helps organizations meet compliance standards.",
  },
  {
    question: "How long does it take to implement cybersecurity solutions?",
    answer: 'It depends on what is being deployed. A firewall replacement and endpoint rollout for a 30-person office typically takes 2 to 3 weeks. A full SOC onboarding takes 4 to 6 weeks. We will give you a realistic timeline before anything is signed.',
  },
  {
    question: "Does GS IT help with compliance requirements?",
    answer: 'Yes. We understand UAE data protection law (PDPL) and common frameworks like ISO 27001. We can audit your current posture against these standards and implement the controls needed to demonstrate compliance.',
  },
]
};
// Core services section: five categories as tabs, each with its service cards. `icon` keys are in Sections/serviceIcons.tsx.
export const servicesData = {
  tag: "Core Cybersecurity Services",
  heading: "Cyber Risk Coverage\n for Businesses",
  highlightLast: 0,
  subhead:
    "18 services across five areas, each one closing a specific gap in your organization. Start with the area that worries you most, or let us cover all five under one accountable team.",
  note: { text: "Not sure where to start?", link: "Talk to our team", href: "/contact-it-services-dubai", after: "and we will map your gaps first." },
  linkLabel: "Explore service",
  categories: [
    {
      id: "network",
      name: "Network & Application Security",
      title: "Secure the Ways In.",
      description: "Control traffic at your network edge, in the cloud, and in front of the applications your customers and teams rely on.",
      services: [
        { icon: "firewall", title: "Next-Generation Firewall", href: "/next-generation-firewall", text: "Advanced firewall protection that monitors, filters, and blocks cyber threats to keep your network secure." },
        { icon: "cloudFirewall", title: "Cloud Firewall", href: "/cloud-firewall", text: "Firewall protection for your cloud workloads, managed under the same security policies as your office network." },
        { icon: "waf", title: "Web Application Firewall (WAF)", href: "/web-application-firewall-dubai", text: "Shields your websites, portals, and APIs from injection attacks, malicious bots, and traffic floods." },
        { icon: "ai", title: "AI Application Security", href: "/ai-application-security-dubai", text: "Protects the AI tools and apps your teams use from prompt injection, data leakage, and misuse." },
      ],
    },
    {
      id: "endpoint",
      name: "Endpoint & Email Security",
      title: "Protect Every Device & Inbox.",
      description: "Phishing emails and compromised laptops are a common way in. Secure both, wherever your people work.",
      services: [
        { icon: "endpoint", title: "Endpoint Security & EDR", href: "/endpoint-security", text: "Protects laptops, desktops, and servers from malware, ransomware, and unauthorized access, with threat detection and response built in." },
        { icon: "email", title: "Email Security", href: "/email-security", text: "Prevents phishing, spam, and malicious emails from reaching your users and compromising data." },
        { icon: "mdm", title: "Device Management (MDM / UEM)", href: "/device-management-solutions", text: "Enroll, configure, and secure company and personal devices from one console, so business data stays protected on any device." },
      ],
    },
    {
      id: "identity",
      name: "Identity & Access",
      title: "Right People. Right Access.",
      description: "Many breaches use a valid login. Control who gets in, what they can reach, and how they connect from outside the office.",
      services: [
        { icon: "iam", title: "IAM & MFA", href: "/identity-and-access-management-solutions", text: "Controls user access to systems and data with secure authentication, multi-factor authentication, single sign-on, and role-based permissions." },
        { icon: "pam", title: "Privileged Access (PAM)", href: "/privileged-access-management-dubai", text: "Protects the admin accounts attackers target most with approved, time-limited access that is recorded for review." },
        { icon: "remote", title: "Secure Remote Access (VPN / ZTNA)", href: "/secure-remote-access-dubai", text: "Gives remote staff and vendors access to only the apps they need, verified on every connection, without exposing your whole network." },
      ],
    },
    {
      id: "detect",
      name: "Detect & Respond",
      title: "See It Early. Act Fast.",
      description: "Find weaknesses before attackers do, and catch the ones already inside before data moves.",
      services: [
        { icon: "soc", title: "Managed SOC & MDR", href: "/soc-as-a-service", text: "24/7 security monitoring and rapid threat response delivered by cybersecurity experts who investigate and contain threats for you." },
        { icon: "xdr", title: "XDR Solutions", href: "/xdr-solutions-dubai", text: "Connects signals from endpoints and email with network and cloud data in one platform, so an attack shows up as one story." },
        { icon: "vapt", title: "Security Testing (VAPT)", href: "/vapt-testing-services", text: "Controlled attacks on your network and applications that show where an attacker could get in and how to close it." },
        { icon: "vuln", title: "Vulnerability Management", href: "/vulnerability-management", text: "Finds and fixes security weaknesses on a regular schedule, so fewer gaps are left for attackers to exploit." },
      ],
    },
    {
      id: "data",
      name: "Data Protection & Recovery",
      title: "Keep It In. Get It Back.",
      description: "Stop sensitive data leaking out, keep it unreadable if a device goes missing, and restore quickly when something fails.",
      services: [
        { icon: "dlp", title: "Data Loss Prevention (DLP)", href: "/dlp-solutions", text: "Helps stop sensitive data from leaving your business through email, cloud apps, or USB drives. It covers both accidental and deliberate leaks." },
        { icon: "encryption", title: "Device & Data Encryption", href: "/device-encryption", text: "Secures sensitive data on devices and in storage, so it can’t be read if a device is lost or stolen." },
        { icon: "backup", title: "Backup as a Service", href: "/backup-as-a-service", text: "Safeguards critical business data with automated, monitored backups we manage and test for you." },
        { icon: "dr", title: "Disaster Recovery & Business Continuity", href: "/business-continuity-disaster-recovery-dubai", text: "Restores your systems and data quickly after an outage or attack, with defined recovery targets and a plan your team can follow." },
      ],
    },
    // {
    //   id: "compliance",
    //   name: "Compliance & Governance",
    //   title: "Prove Your Controls Work.",
    //   description: "Show regulators, auditors, and clients that your security, data, and AI use meet the rules, with senior leadership to own it.",
    //   services: [
    //     { icon: "grc", title: "Cybersecurity Compliance & GRC", href: "/cybersecurity-compliance-grc", text: "Audits your environment against UAE regulations and international frameworks, and builds the governance needed to stay compliant." },
    //     { icon: "aiGov", title: "AI Governance & Compliance", href: "/ai-governance-compliance", text: "Policies, risk assessments, and controls for how your business uses AI, aligned with UAE guidance and auditable as adoption scales." },
    //     { icon: "privacy", title: "Privacy & Data Protection", href: "/privacy-data-protection", text: "Maps where personal data lives and how it is handled, aligned with UAE data protection law (PDPL)." },
    //     { icon: "vciso", title: "Virtual CISO (vCISO)", href: "/virtual-ciso", text: "Senior security leadership on demand: strategy, board reporting, and risk decisions, without a full-time hire." },
    //   ],
    // },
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
  { src: "/assets/images/cybersecurity/partner-eset.svg", alt: "ESET" },
  { src: "/assets/images/cybersecurity/partner-paloalto.svg", alt: "Palo Alto Networks" },
  { src: "/assets/images/cybersecurity/partner-crowdstrike.svg", alt: "CrowdStrike" },
  { src: "/assets/images/cybersecurity/partner-sentinelone.svg", alt: "SentinelOne" },
  { src: "/assets/images/cybersecurity/partner-mimecast.svg", alt: "Mimecast" },
  { src: "/assets/images/cybersecurity/partner-safetica.svg", alt: "Safetica" },
];

// These logos only appear in the middle slot of the partners row, taking turns there
export const centerPartnerLogos = ["Cisco", "ESET"];
