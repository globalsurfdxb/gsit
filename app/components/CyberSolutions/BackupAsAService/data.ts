// Generated word for word from the design handoff (html/gsit-cybersecurity-handoff/pages/backup-as-a-service.html).
// Images: public/assets/images/backup-as-a-service. Icons: lucide names where lucide has the same icon, otherwise the design's SVG.
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";

const IMG = "/assets/images/backup-as-a-service";
const URL = `${SITE}/backup-as-a-service`;
const TITLE = "Backup as a Service in Dubai | Managed BaaS Provider | GS IT";
const DESCRIPTION =
  "Managed Backup as a Service (BaaS) in Dubai: monitored backups, immutable ransomware-resistant storage, tested restores and agreed RTO and RPO targets for UAE businesses, from GS IT.";
const SHARE_TITLE = "Managed Backup as a Service in Dubai | GS IT";
const SHARE_DESCRIPTION = "Monitored backups, immutable storage, tested restores and agreed RTO and RPO targets for UAE businesses.";
const HERO_ALT = "IT professional checking backup systems on a laptop in a server room";
const FORM = "#get-in-touch";

// Shield with two lines (no matching lucide icon)
const POLICY_ICON = '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z"/><path d="M9 11h6M9 14h4"/>';

export const backupAsAService: CyberSolutionPage = {
  slug: "backup-as-a-service",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT",
    ogLocale: "en_US",
    ogTitle: SHARE_TITLE,
    ogDescription: SHARE_DESCRIPTION,
    image: `${IMG}/backup-as-a-service-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    twitterTitle: SHARE_TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    tag: "Managed Backup as a Service · Dubai, UAE",
    heading: "Backups You Can Actually Restore:\nBackup as a Service in Dubai",
    highlightLast: 6,
    description:
      "GS IT delivers fully managed Backup as a Service, covering scheduled protection, verified restores and on-call support, without adding IT overhead to your team.",
    buttons: [
      { text: "Book a backup assessment", href: FORM, outline: false },
      { text: "Explore what we manage", href: "#offer", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "As a Technology Service Provider in the UAE" },
      { value: "Immutable", desc: "Ransomware-Resistant Storage Options" },
      { value: "SLA-Backed", desc: "Agreed Recovery Timelines" },
      { value: "Monitored", desc: "Backup Health Monitoring & Reporting" },
    ],
    image: { src: `${IMG}/baas-hero.webp`, alt: HERO_ALT, width: 1672, height: 941 },
    // Phone banner (below 768px): replace with the mobile image in public/assets/images/backup-as-a-service/
    mobbanner: `${IMG}/mobile-bnr.jpg`,
  },
  subheadClass: "max-w-[46ch]",
  sections: [
    {
      id: "wwd",
      type: "deliver",
      head: {
        tag: "What we do",
        heading: "Managed Backup as a Service\n(BaaS) for UAE Businesses",
        highlightLast: 4,
        subhead:
          "Backup as a Service shifts the responsibility for data protection to a managed provider, giving your business a reliable off-site copy without running backups internally.",
      },
      card: {
        icon: "ShieldCheck",
        title: "One team accountable",
        muted: "for every backup",
        text: "Backup as a Service is a managed offering in which a provider runs your backup operations and storage, monitors every job and restores your data to agreed recovery targets. GS IT covers the whole lifecycle, instead of separate vendors handing the problem around.",
        link: { text: "Book a backup assessment", href: FORM },
      },
      caption: "How we deliver",
      steps: [
        { icon: POLICY_ICON, meta: "Step 1", title: "Policy design", text: "Backup frequency, retention per workload, storage locations and RTO and RPO targets." },
        { icon: "Calendar", meta: "Step 2", title: "Scheduled backup", text: "Backup agents, schedules, encryption and immutable storage are set up, and jobs run automatically." },
        { icon: "Activity", meta: "Step 3", title: "Monitoring & alerts", text: "A failed job is retried automatically, then raised as an alert or support ticket if the issue continues." },
        { icon: "CircleCheck", meta: "Step 4", title: "Verified restore", text: "Restore tests confirm the data can be recovered, and the results are documented and reported." },
      ],
    },
    {
      id: "problem",
      type: "risks",
      head: {
        tag: "The problem",
        heading: "What Goes Wrong with\nIn-House Backup",
        highlightLast: 2,
        subhead: "Most backup problems stay hidden until the day you need a restore. These are the situations we see most often.",
      },
      items: [
        {
          icon: "FileWarning",
          title: "A File Deleted Weeks Ago",
          text: "A shared folder is deleted and nobody notices for a month, by which time the short-term copies have expired.",
          fix: { label: "How we stop it:", text: "retention set per workload, so older versions stay recoverable" },
        },
        {
          icon: "Bug",
          title: "Ransomware Reaches the Backups",
          text: "Attackers encrypt the servers and the backup copies stored on the same network.",
          fix: { label: "How we stop it:", text: "immutable, isolated backup copies" },
        },
        {
          icon: "Eye",
          title: "A Job That Failed Silently",
          text: "Nightly backups stopped weeks ago and nobody was watching the job reports.",
          fix: { label: "How we stop it:", text: "monitored jobs, automatic retries & alerts" },
        },
        {
          icon: "RefreshCw",
          title: "A Restore That Doesn’t Work",
          text: "The backup exists, but it was never tested, and the restore fails or takes far longer than expected.",
          fix: { label: "How we stop it:", text: "scheduled, documented restore tests" },
        },
        {
          icon: "Server",
          title: "No Off-Site Copy",
          text: "The server and its only backup sit in the same room when the hardware fails or the site is hit.",
          fix: { label: "How we stop it:", text: "off-site backup included in the service" },
        },
        {
          icon: "Mail",
          title: "Cloud Data Assumed Safe",
          text: "Microsoft 365 keeps its service running, but deleted or overwritten mail and files are not always recoverable without a separate backup.",
          fix: { label: "How we stop it:", text: "Microsoft 365 & cloud workload backup" },
        },
      ],
    },
    {
      id: "offer",
      type: "choices",
      columns: 3,
      photo: true,
      head: {
        tag: "What we manage",
        heading: "What GS IT\nManages for You",
        highlightLast: 3,
        subhead: "Every layer of the backup process is managed by our team under one Backup as a Service contract.",
      },
      groups: [
        {
          items: [
            {
              image: { src: `${IMG}/baas-svc3.webp`, alt: "IT engineer monitoring server racks in a data center", width: 900, height: 504 },
              badge: "01",
              title: "Managed Backup Operations",
              text: { text: "End-to-end scheduling and failure handling to help ensure backups happen consistently." },
            },
            {
              image: { src: `${IMG}/baas-svc2.webp`, alt: "Engineer checking backup servers in a data center", width: 900, height: 505 },
              badge: "02",
              title: "Backup Monitoring & Reporting",
              text: { text: "Monitoring and alerts identify backup failures and give you visibility into backup status." },
            },
            {
              image: { src: `${IMG}/baas-svc6.webp`, alt: "Laptop showing a cloud backup screen in an office", width: 900, height: 505 },
              badge: "03",
              title: "Backup Policy & Retention Management",
              text: { text: "Retention tiers are configured per workload, so production and archive data can follow separate requirements." },
            },
            {
              image: { src: `${IMG}/baas-svc1.webp`, alt: "Document being restored from a file drawer and database storage", width: 900, height: 505 },
              badge: "04",
              title: "Data Restore & Recovery Services",
              text: { text: "Restore data at file or application level, with RTO and RPO targets agreed for your requirements and service agreement." },
            },
            {
              image: { src: `${IMG}/baas-svc5.webp`, alt: "Protected cloud storage block on a circuit board", width: 900, height: 505 },
              badge: "05",
              title: "Ransomware-Protected Backup",
              text: { text: "Immutable storage options help protect backup copies against unauthorized changes or deletion." },
            },
            {
              image: { src: `${IMG}/baas-svc4.webp`, alt: "Cloud and database storage illustration", width: 900, height: 505 },
              badge: "06",
              title: "Multi-Environment Backup",
              text: { text: "One service can cover supported backup workloads across cloud and on-premises environments." },
            },
          ],
        },
      ],
    },
    {
      id: "compare",
      type: "compare",
      head: {
        tag: "How BaaS compares",
        heading: "Backup as a Service vs\nTraditional In-House Backup",
        highlightLast: 3,
        subhead: "A side-by-side look at how a managed BaaS solution differs from running your own backup stack.",
      },
      caption: "Comparison",
      label: "Backup as a Service compared with traditional in-house backup",
      columns: [
        { label: "Backup as a Service", badge: "Managed by GS IT", short: "Backup as a Service" },
        { label: "Traditional In-House Backup", short: "Traditional In-House Backup" },
      ],
      rows: [
        {
          label: "Cost Structure",
          values: [
            { text: "Predictable monthly subscription without major upfront hardware investment." },
            { text: "Heavy upfront hardware spend, followed by refresh cycles every few years." },
          ],
        },
        {
          label: "Off-Site Copy",
          values: [
            { text: "Off-site backup can be included as part of the service." },
            { text: "Requires manual tape rotation or a separate off-site backup solution." },
          ],
        },
        {
          label: "Ransomware Resistance",
          values: [
            { text: "Can include immutable storage to help protect backup copies." },
            { text: "Depends on the backup architecture and whether copies are isolated from the production network." },
          ],
        },
        {
          label: "Monitoring",
          values: [
            { text: "Central monitoring and proactive alerts help identify failed backup jobs." },
            { text: "Internal staff must monitor backup systems and review job failures." },
          ],
        },
        {
          label: "Scalability",
          values: [
            { text: "New workloads can be added according to service capacity and the agreed scope." },
            { text: "Additional hardware or storage may be needed as capacity grows." },
          ],
        },
        {
          label: "Recovery Testing",
          values: [
            { text: "Restore testing can be scheduled and documented as part of the service." },
            { text: "Recovery testing depends on internal resources and processes." },
          ],
        },
        {
          label: "Compliance Reporting",
          values: [
            { text: "Backup reports can support audit and compliance documentation." },
            { text: "Reports may need to be compiled manually from internal systems." },
          ],
        },
      ],
      overlap: {
        title: "What BaaS changes for your business",
        // bold lead-in on each line, as in the handoff
        items: [
          ["Predictable monthly costs", " instead of sudden hardware purchases & refreshes"],
          ["Rapid recovery when needed", ", with planned & tested restore processes"],
          ["Audit reports ready on demand", " for reviews & compliance documentation"],
          ["Internal IT time freed up", " from chasing failed backup jobs"],
          ["Ransomware & disaster protection", " through off-site, protected copies"],
          ["Coverage that scales", " as you add systems, data & storage"],
        ].map(([bold, rest]) => ({ text: bold + rest, links: [{ text: bold }] })),
      },
    },
    {
      id: "features",
      type: "cards",
      variant: "threats",
      head: {
        tag: "Service capabilities",
        heading: "Key Features of Every\nBaaS Engagement",
        highlightLast: 2,
        subhead: "The operational features that make a managed backup service reliable when your business needs to recover data.",
      },
      items: [
        { icon: "ShieldCheck", title: "Ransomware Protection", text: "Immutable copies and isolated storage options help protect backup data against unauthorized modification or deletion." },
        { icon: "RefreshCw", title: "Automated Backup Remediation", text: "A failed backup triggers an automatic retry, followed by an alert or support ticket if the issue continues." },
        { icon: "LayoutDashboard", title: "Centralized Management Console", text: "One web portal to manage backup status, policies and retention rules." },
        { icon: "Calendar", title: "Flexible Backup Frequency", text: "Backup frequency is set according to workload requirements and agreed recovery objectives." },
        { icon: "Search", title: "Granular File Search & Recovery", text: "Find and restore individual files without restoring the entire dataset." },
        { icon: "CircleCheck", title: "Backup Verification & Testing", text: "Scheduled recovery tests confirm that backup data can be restored when required." },
        { icon: "Zap", title: "Fast Recovery Options", text: "Restore options are selected according to workload requirements and agreed RTO targets." },
        { icon: "Lock", title: "End-to-End Encryption", text: "Backup data can be encrypted in transit and at rest, depending on the selected backup solution." },
        { icon: "Layers2", title: "Deduplication & Compression", text: "Data optimization reduces storage requirements and bandwidth usage." },
      ],
    },
    {
      id: "recovery",
      type: "platform",
      head: {
        tag: "Recovery objectives",
        heading: "Data Recovery Objectives\n& Service Levels",
        highlightLast: 3,
        subhead: "RPO and RTO define how much data your business can afford to lose and how quickly it needs to be restored.",
      },
      image: { src: `${IMG}/baas-overview.webp`, alt: "Business user transferring files to a cloud backup from a laptop", width: 1000, height: 639 },
      title: "RPO & RTO, agreed for every workload",
      text: "The Recovery Point Objective (RPO) is the maximum amount of recent data you can afford to lose; it decides how often backups run. The Recovery Time Objective (RTO) is the target time to restore access; it decides which restore options you need. We confirm both during onboarding and document them in your service agreement.",
      button: { text: "Book a backup assessment", shortText: "Book an assessment", href: FORM },
      checks: [
        "Targets set per workload, not one size for all",
        "Backup frequency matched to your RPO",
        "Restore options matched to your RTO",
        "Targets documented in the service agreement",
        "Actual targets depend on criticality, data volume & scope",
      ],
    },
    {
      id: "onboarding",
      type: "steps",
      head: {
        tag: "Onboarding",
        heading: "How Onboarding to\nManaged BaaS Works",
        highlightLast: 3,
        subhead: "Timing depends on data volume, the number of environments, network capacity and the complexity of the setup.",
      },
      items: [
        { number: "01", title: "Assessment", description: "We review your data, workloads, environments and network capacity." },
        { number: "02", title: "Policy Design", description: "Backup frequency, retention per workload, storage locations and RTO and RPO targets." },
        { number: "03", title: "Configuration", description: "Backup agents, schedules, encryption, immutable storage and alerts are set up." },
        { number: "04", title: "Initial Backup", description: "The first full copy of each workload is taken and checked." },
        { number: "05", title: "Recovery Testing", description: "A restore test confirms the data can be recovered, and results are documented." },
      ],
    },
    {
      id: "partners",
      type: "partners",
      head: {
        tag: "Technology",
        heading: "Backup Hardware\nBrands We Work With",
        highlightLast: 4,
        subhead: "",
      },
      logos: [
        { src: `${IMG}/baas-logo1.webp`, alt: "Dell logo", width: 227, height: 80 },
        { src: `${IMG}/baas-logo2.webp`, alt: "HP logo", width: 90, height: 91 },
        { src: `${IMG}/baas-logo3.webp`, alt: "Lenovo logo", width: 302, height: 80 },
        { src: `${IMG}/baas-logo4.webp`, alt: "IBM logo", width: 219, height: 80 },
      ],
    },
    {
      id: "why",
      type: "roles",
      head: {
        tag: "Why GS IT",
        heading: "Your Dedicated BaaS\nProvider in Dubai",
        highlightLast: 3,
        subhead: "Managed data backup services that scale as your business grows.",
      },
      items: [
        { dark: true, icon: "CircleCheck", title: "Recovery Tested Every Cycle", text: "Documented restore tests confirm that backed-up files and data can be recovered." },
        { icon: "MapPin", title: "UAE Data Storage Requirements", text: "Storage locations and retention policies are planned around your business and applicable data-residency requirements." },
        { icon: "Clock", title: "SLA-Backed Recovery Targets", text: "RTO and RPO requirements are agreed and documented in the service contract." },
        { icon: "Users", title: "One Team for the Full Lifecycle", text: "The same engineering team handles your policy setup, backup operations and ongoing support." },
        { icon: "ShieldCheck", title: "Ransomware-Resistant Architecture", text: "Immutable backup copies and isolated storage can be built into your backup setup." },
        { icon: "ChartLine", title: "Transparent Reporting Each Month", text: "Backup activity, success metrics and recovery test results are shared through regular reports." },
      ],
    },
    {
      type: "cta",
      id: "contact",
      tag: "Get started",
      heading: "Protect your business data with\nmanaged backup services",
      highlightLast: 3,
      text: "Keep your critical business data protected with a managed backup solution designed around your infrastructure and recovery requirements.",
      button: { text: "Book a backup assessment", href: FORM },
      checks: ["Workload & data review", "Retention & recovery targets", "Immutable storage options", "Tested, documented restores"],
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Data protection & recovery",
        heading: "Related Data Protection\nServices",
        highlightLast: 1,
        subhead: "Backup is one layer. These services cover the rest of your data protection and recovery plan.",
      },
      items: [
        {
          href: "/business-continuity-disaster-recovery-dubai",
          image: `${IMG}/bcdr-related.webp`,
          title: "Business Continuity & Disaster Recovery",
          text: "Keep operations running and bring IT back after an incident.",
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
      left: 5,
      head: {
        tag: "FAQs",
        heading: "Common Questions on\nBackup as a Service",
        highlightLast: 3,
        subhead: `Can’t find your question? Call ${contactData.phone} or email ${contactData.email}.`,
      },
      items: [
        {
          question: "What is Backup as a Service & how does it differ from regular backup?",
          answer:
            "Backup as a Service is a managed offering where a provider runs backup operations and storage for a business. With a regular in-house backup setup, your team buys and maintains the infrastructure and manages backup jobs internally. BaaS in Dubai shifts much of this operational responsibility to a service provider, with agreed recovery targets.",
        },
        {
          question: "Is my data secure with Backup as a Service providers in Dubai?",
          answer:
            "Backup security depends on the provider’s controls and the selected solution. Important safeguards include encryption in transit and at rest, access controls and protected backup copies. Immutable storage can also help prevent backup copies from being modified or deleted during their retention period.",
        },
        {
          question: "What recovery time can I expect from an enterprise Backup as a Service solution?",
          answer:
            "Recovery time depends on the type and volume of data, the backup environment and the recovery method. File-level recovery may be faster than restoring an entire server or application. RTO and RPO targets should be agreed for each workload and documented in the service agreement.",
        },
        {
          question: "How does BaaS protect against ransomware attacks?",
          answer:
            "BaaS can use immutable storage and isolated backup copies to help protect recovery data from ransomware-related modification or deletion. Regular backup monitoring and restore testing are also important to make sure usable recovery copies are available.",
        },
        {
          question: "What kinds of workloads can be covered by managed Backup as a Service?",
          answer:
            "Depending on the selected solution, coverage can include virtual machines, physical servers, databases, files, folders and supported SaaS platforms. Endpoint devices may also be included where business data is stored locally. The backup scope is set during the initial assessment.",
        },
        {
          question: "How are backup retention policies decided for Backup as a Service solutions?",
          answer:
            "Retention is configured for each workload based on business requirements, data importance, recovery needs and applicable retention obligations. Production databases, file shares and archive data may need different backup schedules and retention periods.",
        },
        {
          question: "What is the difference between RTO & RPO?",
          answer:
            "RTO is the target time to restore access to data or systems after an incident. RPO is the maximum amount of recent data a business can afford to lose. RTO relates to recovery time, while RPO relates to how often recoverable backup points are created.",
        },
        {
          question: "How much does Backup as a Service cost in Dubai?",
          answer:
            "Pricing typically depends on the total volume of protected data, the number and type of workloads, retention requirements, storage options and recovery objectives. A BaaS provider can quote after assessing your current data and infrastructure requirements.",
        },
        {
          question: "How long does it take to onboard onto a managed BaaS solution?",
          answer:
            "Onboarding time depends on data volume, the number of environments, network capacity and the complexity of the backup setup. The process generally includes assessment, policy design, configuration, initial backup and recovery testing.",
        },
        {
          question: "What should I look for when comparing the best BaaS providers in the UAE?",
          answer:
            "Look at the provider’s documented RTO and RPO commitments, backup monitoring, retention options, recovery testing, security controls and support arrangements. Check whether immutable storage is included or offered as an option, and ask how often recovery tests are performed and reported.",
        },
      ],
    },
  ],
  // Closing form: photo layout with the copy and next steps over the hero photo
  contact: {
    tag: "Backup assessment",
    heading: "Book a Backup\nAssessment",
    highlightLast: 1,
    text: "Tell us what you need to protect: servers, databases, Microsoft 365 or files. We’ll review your current backups and recommend a managed setup with clear recovery targets.",
    contacts: [
      { label: "Call us", text: contactData.phone, href: contactData.phoneHref },
      { label: "Email us", text: contactData.email, href: contactData.emailHref },
    ],
    formId: "get-in-touch",
    formTitle: "Book a Backup Assessment",
    formSub: "Tell us what you need to protect and we’ll review your current backups.",
    submit: "Book a Backup Assessment",
    image: `${IMG}/baas-hero.webp`,
    narrowForm: true,
    steps: [
      { title: "Review your data & workloads", text: "Volumes, environments and how backups run today." },
      { title: "Agree recovery targets", text: "RTO, RPO and retention for each workload." },
      { title: "Receive a managed BaaS proposal", text: "Scope, storage options and monthly fee." },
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
      description: "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
      url: `${SITE}/`,
      logo: { "@type": "ImageObject", url: `${SITE}/assets/images/logo.svg`, width: 136, height: 41 },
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
      geo: { "@type": "GeoCoordinates", latitude: 25.117789, longitude: 55.390675 },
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
      isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: "GS IT", publisher: { "@id": `${SITE}/#organization` } },
      publisher: { "@id": `${SITE}/#organization` },
      about: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      mainEntity: { "@id": `${URL}#service` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${URL}#primaryimage`,
        url: `${SITE}${IMG}/backup-as-a-service-og.jpg`,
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
        { "@type": "ListItem", position: 2, name: "Cybersecurity", item: `${SITE}/cyber-security-solutions-dubai` },
        { "@type": "ListItem", position: 3, name: "Backup as a Service", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Managed Backup as a Service (BaaS) in Dubai",
      serviceType: "Backup as a Service",
      description:
        "Managed backup operations, monitoring and reporting, retention management, file and application restore with agreed RTO and RPO targets, immutable ransomware-resistant storage and backup across cloud and on-premises environments for businesses in Dubai and the UAE.",
      url: URL,
      image: `${SITE}${IMG}/backup-as-a-service-og.jpg`,
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: { "@id": `${SITE}/#organization` },
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      audience: { "@type": "BusinessAudience", name: "Businesses in Dubai and the UAE" },
      isRelatedTo: [
        { "@type": "Service", name: "Business continuity and disaster recovery", url: `${SITE}/business-continuity-disaster-recovery-dubai` },
        { "@type": "Service", name: "Data loss prevention (DLP)", url: `${SITE}/dlp-solutions` },
        { "@type": "Service", name: "Device and data encryption", url: `${SITE}/device-encryption` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Managed Backup as a Service",
        itemListElement: [
          "Managed Backup Operations",
          "Backup Monitoring & Reporting",
          "Backup Policy & Retention Management",
          "Data Restore & Recovery Services",
          "Ransomware-Protected Backup",
          "Multi-Environment Backup",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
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
