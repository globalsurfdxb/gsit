// Generated word for word from the design handoff (html/gsit-cybersecurity-handoff/pages/business-continuity-disaster-recovery-dubai.html).
// Images: public/assets/images/business-continuity-disaster-recovery-dubai. Icons: lucide names where lucide has the same icon, otherwise the design's SVG.
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { enquiryHref } from "@/app/components/common/Sections/enquiry";

const SLUG = "business-continuity-disaster-recovery-dubai";
const IMG = `/assets/images/${SLUG}`;
const URL = `${SITE}/${SLUG}`;
const NAME = "Business Continuity & Disaster Recovery";
const TITLE = "Business Continuity & Disaster Recovery Dubai | GS IT";
const DESCRIPTION =
  "GS IT provides business continuity and disaster recovery solutions in Dubai: BCP consulting, IT disaster recovery and DRaaS. Book a BCDR assessment.";
const SHARE_DESCRIPTION = "BCP consulting, IT disaster recovery and DRaaS for businesses in Dubai. Book a BCDR assessment.";
const HERO_ALT = "IT team reviewing recovery dashboards in a modern office meeting room";
const OG_IMAGE = `${IMG}/${SLUG}-og.jpg`;
const FORM = "#get-in-touch";
// Form tabs: each service CTA opens the form on its own tab
const TABS = [
  { value: "bcp", label: "Business Continuity Planning (BCP)", title: "Get a Business Continuity & Disaster Recovery Assessment" },
  { value: "disaster-recovery", label: "Disaster Recovery", title: "Get a Business Continuity & Disaster Recovery Assessment" },
  { value: "draas", label: "Disaster Recovery as a Service (DRaaS)", title: "Get a Business Continuity & Disaster Recovery Assessment" },
];

// No matching lucide icon: shield with two lines, and three linked nodes
const POLICY_ICON = '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="M9 11h6M9 14h4"/>';
const NETWORK_ICON =
  '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="19" r="2.5"/><circle cx="19" cy="19" r="2.5"/><path d="M12 7.5v4M12 11.5 6.5 17M12 11.5l5.5 5.5"/>';

// "With a BCDR plan:" line with its bold phrase
const plan = (bold: string, rest: string) => ({ label: "With a BCDR plan:", text: { text: `${bold}${rest}`, links: [{ text: bold }] } });

export const businessContinuityDisasterRecovery: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots:
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT",
    ogLocale: "en_US",
    ogTitle: TITLE,
    ogDescription: SHARE_DESCRIPTION,
    image: OG_IMAGE,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    twitterTitle: TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    tag: "Business Continuity & Disaster Recovery · Dubai, UAE",
    heading:
      "Stay Running Through Any Disruption:\nBusiness Continuity & Disaster Recovery Solutions in Dubai",
    highlightLast: 8,
    description:
      "A server fails, a cyber attack locks your files or a key system goes offline. GS IT provides business continuity and disaster recovery solutions that keep essential work going and bring your IT systems back, with a plan built around how your business actually works.",
    buttons: [
      { text: "Get a BCDR assessment", href: FORM, outline: false },
      { text: "Explore our services", href: "#offer", outline: true },
    ],
    points: [
      {
        value: `${portfolioData.years}+ Years`,
        desc: "IT & Security Services Across the UAE",
      },
      {
        value: "BCP + DR",
        desc: "Continuity Planning & IT Recovery, One Team",
      },
      { value: "RTO & RPO", desc: "Agreed for Every Critical Function" },
      { value: "Tested", desc: "Recovery Tests & Continuity Exercises" },
    ],
    image: {
      src: `${IMG}/bcdr-hero.webp`,
      alt: HERO_ALT,
      width: 1672,
      height: 941,
    },
    // Phone banner (below 768px): replace with the mobile image in public/assets/images/business-continuity-disaster-recovery-dubai/
    mobbanner: `/assets/images/business-continuity-disaster-recovery-dubai/mobile-bnr.webp`,
  },
  sections: [
    {
      id: "wwd",
      type: "deliver",
      head: {
        tag: "What we do",
        heading: "What Are Business Continuity &\nDisaster Recovery Solutions?",
        highlightLast: 3,
        subhead:
          "Business continuity and disaster recovery (BCDR) keeps your critical operations running during a disruption and restores your IT systems, applications and data afterwards.",
      },
      card: {
        icon: "ShieldCheck",
        title: "One plan for people,",
        muted: "processes & IT systems",
        text: "Business continuity looks after people, processes and essential business functions. Disaster recovery looks after technology and IT infrastructure. GS IT brings both together, from the first assessment through to planning, implementation and ongoing recovery support.",
        link: { text: "Get a BCDR assessment", href: FORM },
      },
      caption: "How we deliver",
      steps: [
        {
          icon: "Search",
          meta: "Step 1",
          title: "Assess & analyze business impact",
          text: "We review your operations, IT infrastructure and risks, then identify critical functions, their dependencies and the real cost of downtime.",
        },
        {
          icon: "Target",
          meta: "Step 2",
          title: "Define recovery objectives",
          text: "We agree RTO and RPO targets for each critical business function and IT workload.",
        },
        {
          icon: "UserCheck",
          meta: "Step 3",
          title: "Design, implement & document",
          text: "We build continuity procedures and the disaster recovery setup, document every step and assign responsibilities.",
        },
        {
          icon: "RefreshCw",
          meta: "Step 4",
          title: "Test & review",
          text: "We run continuity exercises and recovery tests, review the results and fix any gaps before a real incident does.",
        },
      ],
    },
    {
      id: "compare",
      type: "compare",
      highlight: -1,
      head: {
        tag: "Understanding your recovery needs",
        heading: "Business Continuity vs Disaster\nRecovery vs Backup",
        highlightLast: 3,
        subhead:
          "These three are often confused, but each does a different job. Backup keeps copies of your data, disaster recovery brings your IT systems back, and business continuity keeps the business itself running while that happens.",
      },
      caption: "Aspect",
      label: "Business continuity, disaster recovery and backup compared",
      columns: [
        { label: "Backup" },
        { label: "Disaster Recovery" },
        { label: "Business Continuity" },
      ],
      rows: [
        {
          label: "Main Purpose",
          values: [
            { text: "Keep recoverable copies of data" },
            { text: "Restore IT systems and services" },
            { text: "Keep essential business operations running" },
          ],
        },
        {
          label: "Scope",
          values: [
            { text: "Files, databases and workloads" },
            { text: "Servers, applications and infrastructure" },
            { text: "People, processes, suppliers and communication" },
          ],
        },
        {
          label: "Focus",
          values: [
            { text: "Data protection and restore" },
            { text: "Technology recovery" },
            { text: "Operational continuity" },
          ],
        },
        {
          label: "Recovery Targets",
          values: [
            { text: "Backup frequency and retention" },
            { text: "Agreed RTO and RPO" },
            { text: "Recovery priorities for critical functions" },
          ],
        },
        {
          label: "Typical Activities",
          values: [
            { text: "Scheduled backups and restore tests" },
            { text: "Replication, recovery and failover testing" },
            {
              text: "Business impact analysis, continuity planning and exercises",
            },
          ],
        },
      ],
      overlap: {
        title: "A complete resilience strategy usually needs all three",
        items: [
          {
            text: "Backup gives you data to recover, through our managed backup services",
            links: [
              { text: "managed backup services", href: "/backup-as-a-service" },
            ],
          },
          "Disaster recovery gives you a tested way to restore IT services",
          "Business continuity sets out how essential work carries on in the meantime",
        ],
      },
    },
    {
      id: "problem",
      type: "risks",
      head: {
        tag: "Why business continuity matters",
        heading: "Is Your Business Ready for\nan Unexpected Disruption?",
        highlightLast: 3,
        subhead:
          "Most disruptions don’t come with a warning. Without a clear continuity and recovery plan, businesses face longer downtime, lost data and confusion at the worst possible moment. Here’s what a plan changes.",
      },
      items: [
        {
          icon: "Server",
          title: "Unexpected IT Downtime",
          text: "A server, application or network failure can cut off access to the systems your team relies on every day.",
          fix: plan(
            "less downtime",
            ", because recovery priorities and procedures are set before you need them.",
          ),
        },
        {
          icon: "FileText",
          title: "No Recovery Plan",
          text: "Without written recovery steps, valuable time is lost working out how to get back up and running.",
          fix: plan(
            "a faster, calmer response",
            ", with responsibilities and recovery steps agreed in advance.",
          ),
        },
        {
          icon: "Database",
          title: "Data Loss",
          text: "Accidental deletion, corrupted systems or a cyber attack can leave important business data out of reach.",
          fix: plan(
            "better data recovery",
            ", with critical business information backed up and recoverable.",
          ),
        },
        {
          icon: "Users",
          title: "Unclear Responsibilities",
          text: "When nobody knows who does what, the response slows down and mistakes happen.",
          fix: plan(
            "clear roles",
            ", so employees and response teams know what they are responsible for.",
          ),
        },
        {
          icon: "TriangleAlert",
          title: "Operational Disruption",
          text: "Staff, customers, suppliers and day-to-day processes all feel the impact when critical services go down.",
          fix: plan(
            "stronger resilience",
            " against infrastructure failures, cyber incidents and other surprises.",
          ),
        },
        {
          icon: "Clock",
          title: "Recovery Uncertainty",
          text: "Without agreed recovery targets and testing, you can’t say how long recovery will take or how much data could be lost.",
          fix: plan(
            "visibility of readiness",
            ", with documented RTO and RPO targets and test records that show how ready you really are.",
          ),
        },
      ],
    },
    {
      id: "offer",
      type: "services",
      head: {
        tag: "Our services",
        heading: "Business Continuity & Disaster\nRecovery Services We Provide",
        highlightLast: 4,
        subhead:
          "We help with both sides of resilience: planning how your business keeps working, and the technical work of getting IT systems back, with managed recovery through DRaaS.",
      },
      items: [
        {
          image: {
            src: `${IMG}/bcdr-bcp.webp`,
            alt: "Business team reviewing a continuity plan in a meeting",
            width: 682,
            height: 439,
          },
          title: "Business Continuity Planning (BCP) Services",
          paragraphs: [
            "A business continuity plan tells your team how to keep essential work going during a disruption. We identify your critical business functions, assess operational risks and put clear procedures in place.",
          ],
          button: {
            text: "Discuss your business continuity requirements",
            shortText: "Get a consultation",
            href: enquiryHref("bcp"),
          },
          list: [
            {
              title: "Business Impact Analysis (BIA)",
              text: "Find out which business functions matter most, what they depend on and what an interruption would cost. This sets your recovery priorities.",
            },
            {
              title: "Risk Assessment & Gap Analysis",
              text: "Review likely disruption scenarios and your current safeguards, and pinpoint where extra continuity measures are needed.",
            },
            {
              title: "Business Continuity Strategy & Policy",
              text: "Document your continuity strategy, policy, roles and escalation steps, shaped around how your business operates.",
            },
            {
              title: "Crisis Communication Planning",
              text: "Agree who tells employees, stakeholders and partners what, and when, during a disruption.",
            },
            {
              title: "Business Continuity Management & Review",
              text: "Keep the plan current with regular reviews, governance and continuity exercises as your business changes.",
            },
          ],
        },
        {
          image: {
            // src: `${IMG}/bcdr-dr-cloud.webp`,
            src: `${IMG}/Cloud.jpg`,
            alt: "Cloud recovery connecting business systems across a city",
            width: 1000,
            height: 639,
          },
          title: "Disaster Recovery Solutions",
          paragraphs: [
            "Disaster recovery gets your critical IT systems, applications and data back after an infrastructure failure, cyber incident or other disruption. GS IT designs and implements recovery across on-premises, cloud and hybrid environments.",
          ],
          button: {
            text: "Explore disaster recovery solutions",
            shortText: "Get a consultation",
            href: enquiryHref("disaster-recovery"),
          },
          list: [
            {
              title: "Cloud & Hybrid Disaster Recovery",
              text: "Plan recovery for critical workloads across on-premises and cloud environments, with the right secondary infrastructure in place.",
            },
            {
              title: "System & Application Recovery",
              text: "Set recovery priorities and procedures for business-critical servers, applications, databases and workloads.",
            },
            {
              title: "Microsoft 365 & Google Workspace Backup",
              text: "Protect email, files and collaboration data with independent backup, so you can restore it if it is deleted, corrupted or encrypted. This is about getting your data back, not keeping Microsoft or Google services online during their own outages.",
            },
            {
              title: "Ransomware Recovery Planning",
              text: "Prepare recovery steps that use protected backup copies and, where the chosen solution supports it, isolated environments to restore systems safely.",
            },
            {
              title: "Failover & Failback Planning",
              text: "Define how critical workloads move to a recovery environment and how they return to the primary environment once it is stable.",
            },
          ],
        },
        {
          image: {
            src: `${IMG}/bcdr-draas.webp`,
            alt: "Managed cloud service connecting business devices and applications",
            width: 1000,
            height: 737,
          },
          title: "Disaster Recovery as a Service (DRaaS)",
          paragraphs: [
            "DRaaS gives you disaster recovery as a managed service. It suits businesses that don’t want to run their own secondary site or manage the full recovery setup in-house. Depending on your architecture and the agreed scope, GS IT can help with:",
          ],
          note: {
            label: "Best for:",
            text: "Businesses that want a managed approach to IT disaster recovery, especially those with limited in-house recovery infrastructure or staff.",
          },
          button: {
            text: "Get a DRaaS consultation",
            shortText: "Get a consultation",
            href: enquiryHref("draas"),
          },
          checks: [
            "Recovery environment planning & setup",
            "Workload replication",
            "Recovery runbooks",
            "Replication monitoring & alerts",
            "Scheduled recovery & failover testing",
            "Failback planning & support",
          ],
        },
      ],
    },
    {
      id: "options",
      type: "compare",
      head: {
        tag: "Service options",
        heading:
          "Choose the Right Business Continuity\n& Disaster Recovery Service",
        highlightLast: 5,
        subhead:
          "We scope each engagement around your current IT environment, operational priorities and recovery goals.",
      },
      caption: "Comparison",
      label:
        "Business continuity and disaster recovery service options compared",
      columns: [
        { label: "Complete BCDR Program", badge: "Most complete" },
        { label: "BCP Consulting" },
        { label: "Managed Disaster Recovery" },
      ],
      rows: [
        {
          label: "Best For",
          values: [
            {
              text: "Businesses that want continuity and IT recovery managed as one program",
            },
            {
              text: "Businesses that need a structured business continuity plan",
            },
            {
              text: "Businesses that need a clear plan to restore critical IT systems",
            },
          ],
        },
        {
          label: "Scope Can Include",
          values: [
            {
              text: "BCP and DR planning, business impact and risk assessment, recovery architecture and objectives, testing, ongoing review",
            },
            {
              text: "Business impact analysis, risk assessment, continuity strategy and policy, roles and communication, continuity exercises",
            },
            {
              text: "DR architecture, replication planning, recovery runbooks, RTO and RPO definition, recovery testing and monitoring (where included)",
            },
          ],
        },
        {
          label: "Key Deliverables",
          values: [
            {
              text: "Integrated BCDR documentation, recovery procedures, test records",
            },
            {
              text: "Business continuity plan, BIA report, agreed test records",
            },
            {
              text: "Disaster recovery plan, recovery procedures, agreed test records",
            },
          ],
        },
      ],
      overlap: {
        title: "What drives the cost of each option",
        items: [
          "Number of business functions & IT workloads in scope",
          "Your RTO & RPO targets",
          "Recovery infrastructure: on-premises, cloud or hybrid",
          "How much ongoing management you need",
        ],
      },
    },
    {
      id: "who",
      type: "audience",
      head: {
        tag: "Who it’s for",
        heading: "Business Continuity Services\nfor Businesses of Every Size",
        highlightLast: 5,
        subhead:
          "We scope BCDR around your most critical functions and IT systems, and work within your resources.",
      },
      items: [
        {
          dark: true,
          icon: "Users",
          title: "SMEs",
          text: "Start with the most critical functions & systems.",
        },
        {
          icon: NETWORK_ICON,
          title: "Multi-Site Businesses",
          text: "Branches, shared systems & dependencies.",
        },
        {
          icon: "Cloud",
          title: "Cloud & Hybrid IT",
          text: "On-premises, cloud or a mix of both.",
        },
        {
          icon: POLICY_ICON,
          title: "Regulated Organizations",
          text: "Sector-specific continuity obligations.",
        },
        {
          icon: "UserCheck",
          title: "Lean IT Teams",
          text: "Managed recovery through DRaaS.",
        },
      ],
    },
    {
      id: "features",
      type: "cards",
      variant: "threats",
      head: {
        tag: "Recovery capabilities",
        heading: "Key Capabilities of Our\nBCDR Solutions",
        highlightLast: 2,
        subhead:
          "Planning, recovery technology and clear documentation, so your team knows exactly what to do when something goes wrong.",
      },
      items: [
        {
          icon: "Clock",
          title: "Recovery Time Objective (RTO)",
          text: "The maximum acceptable time to restore a system or business function after an interruption.",
        },
        {
          icon: "Database",
          title: "Recovery Point Objective (RPO)",
          text: "The maximum acceptable data loss, measured in time, for each workload or business function.",
        },
        {
          icon: "Cloud",
          title: "Cloud & Hybrid Recovery",
          text: "Recovery environments planned for on-premises, cloud and hybrid workloads.",
        },
        {
          icon: "Copy",
          title: "Workload Replication",
          text: "Up-to-date recovery copies of selected systems and workloads.",
        },
        {
          icon: "RefreshCw",
          title: "Failover & Failback Procedures",
          text: "Written steps for switching to the recovery environment and returning to normal operations.",
        },
        {
          icon: "Database",
          title: "Protected Backup Integration",
          text: "Your backup and recovery arrangements built into the wider disaster recovery strategy.",
        },
        {
          icon: "CircleCheck",
          title: "Recovery Testing & Validation",
          text: "Tests that find gaps and check your agreed recovery targets can be met.",
        },
        {
          icon: "Phone",
          title: "Crisis Communication & Escalation",
          text: "Clear responsibilities and communication steps for handling a disruption.",
        },
      ],
    },
    {
      id: "why",
      type: "roles",
      head: {
        tag: "Your IT recovery partner",
        heading:
          "Why Choose GS IT for Business\nContinuity & Disaster Recovery in Dubai?",
        highlightLast: 5,
        subhead:
          "Good BCDR takes more than backup software. GS IT brings operational planning and technical recovery together.",
      },
      items: [
        {
          dark: true,
          icon: "Target",
          title: "Business-Focused Planning",
          text: "We start with your critical business functions and dependencies, not the technology.",
        },
        {
          icon: "Search",
          title: "Assessment-Based Approach",
          text: "Recommendations based on your existing IT environment, risks and recovery needs.",
        },
        {
          icon: "Clock",
          title: "Defined Recovery Objectives",
          text: "RTO and RPO targets that match the priority of each function and workload.",
        },
        {
          icon: "Cloud",
          title: "On-Premises, Cloud & Hybrid",
          text: "Recovery planned around the infrastructure and technologies you already use.",
        },
        {
          icon: "RefreshCw",
          title: "Testing & Review",
          text: "Documented procedures and agreed testing uncover gaps before a real incident does.",
        },
        {
          icon: "Link",
          title: "One IT Partner",
          text: "Continuity and recovery connected with managed IT, cloud, cybersecurity and Backup as a Service.",
        },
      ],
    },
    {
      type: "cta",
      id: "contact",
      tag: "Get started",
      heading: "Not sure which service\nyou need?",
      highlightLast: 2,
      text: "Tell us about your business and IT environment. We’ll assess your continuity and recovery needs and recommend a practical scope.",
      button: { text: "Talk to GS IT", href: FORM },
      image: `${IMG}/Collaborative Discussion in a Modern Office.png`,
      checks: [
        "Business impact & risk review",
        "Realistic RTO & RPO targets",
        "Recovery strategy for your environment",
        "Clear scope & quotation",
      ],
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Data protection & recovery",
        heading: "Related Data Protection\nServices",
        highlightLast: 1,
        subhead:
          "BCDR keeps the business running and brings IT back. These services protect the data itself.",
      },
      items: [
        {
          href: "/backup-as-a-service",
          image: `${IMG}/baas-related.webp`,
          title: "Backup as a Service",
          text: "Managed, monitored backups with tested restores.",
        },
        {
          href: "/dlp-solutions",
          image: `${IMG}/dlp-related.webp`,
          title: "Data Loss Prevention (DLP)",
          text: "Stop sensitive data leaving the business.",
        },
        {
          href: "/device-encryption",
          image: `${IMG}/encryption-related.webp`,
          title: "Device & Data Encryption",
          text: "Keep data on lost or stolen devices unreadable.",
        },
      ],
    },
    {
      id: "faq",
      type: "faq",
      left: 6,
      head: {
        tag: "FAQs",
        heading: "Business Continuity & Disaster\nRecovery FAQs",
        highlightLast: 2,
        subhead: `Can’t find your question? Call ${contactData.phone} or email ${contactData.email}.`,
      },
      items: [
        {
          question:
            "What is the difference between a business continuity plan & a disaster recovery plan?",
          answer:
            "A business continuity plan keeps essential business operations running during a disruption. A disaster recovery plan restores IT systems, applications and data. Together, they help a business prepare for and recover from unexpected incidents.",
        },
        {
          question:
            "What do business continuity & disaster recovery services include?",
          answer:
            "They typically include business impact analysis, risk assessment, continuity planning, disaster recovery architecture, RTO and RPO definition, recovery procedures and testing. The exact scope depends on your business and IT requirements.",
        },
        {
          question: "What is Disaster Recovery as a Service (DRaaS)?",
          answer:
            "DRaaS is a managed form of IT disaster recovery. Selected workloads are replicated to a recovery environment run by a service provider, so you don’t need to operate your own secondary recovery infrastructure.",
        },
        {
          question:
            "What is the difference between backup & disaster recovery?",
          answer:
            "Backup makes copies of your data so it can be restored. Disaster recovery uses planned procedures and recovery infrastructure to bring IT systems and services back after an incident. Backup is an important part of most disaster recovery strategies, but on its own it is not a recovery plan.",
        },
        {
          question: "What are RTO & RPO in disaster recovery?",
          answer:
            "RTO (Recovery Time Objective) is the target time to restore a system or business function. RPO (Recovery Point Objective) is the maximum acceptable data loss, measured in time. Both are set according to your business priorities and technical requirements.",
        },
        {
          question:
            "Can disaster recovery help a business recover from ransomware?",
          answer:
            "Yes. A disaster recovery strategy supports ransomware recovery through protected backups, tested recovery procedures and isolated restore environments. It does not prevent an attack, and it cannot guarantee that every affected system will be restored.",
        },
        {
          question:
            "How much do business continuity & disaster recovery services cost in Dubai?",
          answer:
            "Cost depends on the number of business functions and IT workloads in scope, your RTO and RPO targets, the recovery infrastructure and how much ongoing management you need. GS IT assesses your requirements first, then prepares a clear scope and quotation.",
        },
        {
          question:
            "How long does it take to implement a disaster recovery solution?",
          answer:
            "It depends on your IT environment, the number of workloads, the recovery architecture and testing needs. We confirm a timeline once we have assessed the systems and services that need protection.",
        },
        {
          question: "How often should a BCDR plan be tested?",
          answer:
            "Test often enough to match your business risks, any regulatory or contractual requirements and the pace of change in your IT environment. Schedule recovery tests and continuity exercises regularly, and test again after any significant change.",
        },
        {
          question:
            "Does GS IT provide business continuity & disaster recovery for SMEs?",
          answer:
            "Yes. We scope BCDR for small and medium-sized businesses as well as larger organizations, starting with the most critical business functions and IT systems and working within your resources.",
        },
        {
          question:
            "Can GS IT create a disaster recovery plan for our existing IT infrastructure?",
          answer:
            "Yes. We build disaster recovery plans around existing on-premises, cloud and hybrid environments. The scope depends on your current infrastructure, critical workloads, backup setup and recovery objectives.",
        },
        {
          question:
            "Is business continuity planning mandatory for businesses in the UAE?",
          answer:
            "It depends on your sector, the regulations that apply to you and the authorities you report to. Some regulated organizations have specific continuity and recovery obligations. Check which requirements apply to your business and get appropriate compliance advice.",
        },
      ],
    },
  ],
  // Closing form: photo layout with the copy and next steps over the hero photo
  contact: {
    tag: "BCDR assessment",
    heading: "Prepare Your Business\nfor the Unexpected",
    highlightLast: 3,
    text: "A disruption affects more than your IT systems. It can stop operations, delay services and shake customer confidence. Work with GS IT to assess your continuity and recovery needs and build a practical plan for your business.",
    contacts: [
      {
        label: "Call us",
        text: contactData.phone,
        href: contactData.phoneHref,
      },
      {
        label: "Email us",
        text: contactData.email,
        href: contactData.emailHref,
      },
    ],
    formId: "get-in-touch",
    formTitle: "Get a Business Continuity & Disaster Recovery Assessment",
    formSub:
      "Tell us about your business and IT environment, and we’ll scope the right plan.",
    tabs: TABS,
    noDefaultTab: true,
    submit: "Get a BCDR Assessment",
    image: `${IMG}/bcdr-hero.webp`,
    narrowForm: true,
    steps: [
      {
        title: "Understand your recovery requirements",
        text: "Identify critical systems & dependencies.",
      },
      {
        title: "Set realistic RTO & RPO targets",
        text: "Matched to each business function & workload.",
      },
      {
        title: "Discuss the right recovery strategy",
        text: "For your IT environment.",
      },
    ],
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      alternateName: "GS IT (Global Surf IT Infrastructure)",
      slogan: "One Partner. Every Layer of Your IT.",
      description:
        "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
      url: `${SITE}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/logo.svg`,
        width: 136,
        height: 41,
      },
      image: `${SITE}/assets/images/logo.svg`,
      telephone: contactData.phone,
      email: contactData.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        postalCode: "13653",
        addressCountry: "AE",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 25.117789,
        longitude: 55.390675,
      },
      hasMap:
        "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:30",
          closes: "17:30",
        },
      ],
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      sameAs: [
        "https://twitter.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.instagram.com/gsituae/",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "GS IT",
        publisher: { "@id": `${SITE}/#organization` },
      },
      publisher: { "@id": `${SITE}/#organization` },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      mainEntity: { "@id": `${URL}#service` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: `${SITE}${OG_IMAGE}`,
        width: 1200,
        height: 630,
        caption: HERO_ALT,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cybersecurity",
          item: `${SITE}/cyber-security-solutions-dubai`,
        },
        { "@type": "ListItem", position: 3, name: NAME, item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Business Continuity & Disaster Recovery Solutions in Dubai",
      serviceType: "Business continuity and disaster recovery",
      description:
        "Business continuity planning, business impact analysis, risk assessment, IT disaster recovery across on-premises, cloud and hybrid environments, Disaster Recovery as a Service (DRaaS), RTO and RPO definition and recovery testing for businesses in Dubai and the UAE.",
      url: URL,
      image: `${SITE}${OG_IMAGE}`,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: { "@id": `${SITE}/#organization` },
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      },
      audience: {
        "@type": "BusinessAudience",
        name: "Businesses in Dubai and the UAE",
      },
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Backup as a Service",
          url: `${SITE}/backup-as-a-service`,
        },
        {
          "@type": "Service",
          name: "Data loss prevention (DLP)",
          url: `${SITE}/dlp-solutions`,
        },
        {
          "@type": "Service",
          name: "Device and data encryption",
          url: `${SITE}/device-encryption`,
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Business continuity and disaster recovery services",
        itemListElement: [
          "Business Continuity Planning (BCP) Services",
          "Disaster Recovery Solutions",
          "Disaster Recovery as a Service (DRaaS)",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      // mainEntity is rebuilt from the visible FAQ by solutionJsonLd, so the two always match
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      isPartOf: { "@id": `${URL}#webpage` },
      mainEntity: [],
    },
  ],
};
