// Generated word for word from the design handoff (html/gsit-cybersecurity-handoff/pages/device-encryption.html).
// Images: public/assets/images/device-encryption. Icons: lucide names where lucide has the same icon, otherwise the design's SVG.
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";

const SLUG = "device-encryption";
const IMG = `/assets/images/${SLUG}`;
const URL = `${SITE}/${SLUG}`;
const NAME = "Device & Data Encryption";
const TITLE = "Device Encryption Solutions in Dubai | Full Disk & Data Encryption | GS IT";
const DESCRIPTION =
  "Device encryption solutions in Dubai: full-disk, file and folder, mobile and USB encryption with central management, compliance reporting and technical support for UAE businesses.";
const SHARE_TITLE = "Device Encryption Solutions in Dubai | GS IT";
const SHARE_DESCRIPTION = "Full-disk, file, mobile and USB encryption for UAE businesses, with central management, compliance reporting and technical support.";
const HERO_ALT = "Business manager reviewing encrypted files on a tablet in a Dubai office";
const OG_IMAGE = `${IMG}/${SLUG}-og.jpg`;
const FORM = "#get-in-touch";

// No matching lucide icon: gear with spokes, file with a warning mark, USB drive
const GEAR_ICON =
  '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>';
const FILE_ICON = '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z"/><path d="M14 3v5h5"/><path d="M12 12v4M12 18.5v.01"/>';
const USB_ICON = '<path d="M9 2h6v6H9z"/><rect x="7" y="8" width="10" height="14" rx="2"/><path d="M11 4.5h.01M13 4.5h.01"/>';

const stop = (text: string) => ({ label: "How we stop it:", text });

export const deviceEncryption: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots:
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT",
    ogLocale: "en_US",
    ogTitle: SHARE_TITLE,
    ogDescription: SHARE_DESCRIPTION,
    image: OG_IMAGE,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    twitterTitle: SHARE_TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    tag: "Device encryption solutions · Dubai, UAE",
    heading: "Lost Laptop, Locked Data:\nDevice Encryption Solutions in Dubai",
    highlightLast: 5,
    description:
      "Data on business devices is at constant risk, especially when laptops, phones or drives are lost or stolen. GS IT encrypts that data so it stays unreadable to anyone without the right credentials, and lets you see every device’s status from one console.",
    buttons: [
      { text: "Request a consultation", href: FORM, outline: false },
      { text: "See encryption types", href: "#types", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "IT & Security Services in the UAE" },
      { value: "Every Device Type", desc: "Laptops, Desktops, Mobile & USB" },
      { value: "One Console", desc: "Policies, Status & Recovery Keys" },
      { value: "Dubai-Based", desc: "Setup, Changes & Troubleshooting" },
    ],
    image: {
      src: `${IMG}/encryption-hero.webp`,
      alt: HERO_ALT,
      width: 1672,
      height: 941,
    },
    // Phone banner (below 768px): replace with the mobile image in public/assets/images/device-encryption/
    mobbanner: `${IMG}/encryption.jpg`,
  },
  sections: [
    {
      id: "wwd",
      type: "deliver",
      head: {
        tag: "What we do",
        heading: "Device Encryption Services\nfor Businesses in Dubai",
        highlightLast: 4,
        subhead:
          "We implement and manage encryption across your business devices, configured around your device types, operating systems and existing IT environment.",
      },
      card: {
        icon: "Lock",
        title: "Data that stays unreadable,",
        muted: "even off the premises",
        text: "Device encryption converts the data stored on a device into an encoded format that can only be read with the right authentication credentials or encryption key. Even if a laptop, phone or drive falls into the wrong hands, its data stays protected, while access stays simple for authorized users.",
        link: { text: "Request a consultation", href: FORM },
      },
      caption: "How we deliver",
      steps: [
        {
          icon: "Search",
          meta: "Step 1",
          title: "Device & environment assessment",
          text: "We review your laptops, desktops, mobile devices and storage to understand encryption requirements and compatibility.",
        },
        {
          icon: "SlidersHorizontal",
          meta: "Step 2",
          title: "Solution selection & policy configuration",
          text: "We choose suitable encryption technology, then define policies, authentication requirements, key management and administrator access.",
        },
        {
          icon: "Download",
          meta: "Step 3",
          title: "Deployment & verification",
          text: "We deploy encryption across the agreed devices, then verify encryption status, access controls and recovery procedures.",
        },
        {
          icon: GEAR_ICON,
          meta: "Step 4",
          title: "Ongoing management & support",
          text: "We help monitor encryption status, review policies and manage configurations as your IT environment changes.",
        },
      ],
    },
    {
      id: "problem",
      type: "bento",
      risk: true,
      head: {
        tag: "The problem",
        heading: "A Company Laptop Is Lost.\nWhat Happens Next?",
        highlightLast: 3,
        subhead:
          "Without encryption, a lost or stolen device is a data breach waiting to happen. With it, the device is just hardware.",
      },
      items: [
        {
          icon: "Laptop",
          tag: "Risk 01",
          title: "Drive Is Readable",
          text: "Anyone who removes the drive can read the files stored on it.",
          fix: stop("full-disk encryption"),
        },
        {
          icon: FILE_ICON,
          tag: "Risk 02",
          title: "Client & Financial Data Copied",
          text: "Confidential records can be copied straight off the device.",
          fix: stop("file & folder encryption"),
        },
        {
          icon: "ShieldCheck",
          tag: "With device encryption",
          solution: true,
          title: "Data stays unreadable",
          muted: "without the right credentials.",
          text: "Files, apps and system data are protected, and the device’s encryption status is on record for review.",
          list: [
            "Unreadable without credentials or keys",
            "Recovery keys held centrally",
            "Status reports ready for review",
          ],
          dark: true,
        },
        {
          icon: USB_ICON,
          tag: "Risk 03",
          title: "Lost USB Drives",
          text: "Files on misplaced or unauthorized drives are exposed.",
          fix: stop("USB & removable storage encryption"),
        },
        {
          icon: "Eye",
          tag: "Risk 04",
          title: "No Idea What Was Exposed",
          text: "Without status records, you can’t tell what was on the device.",
          fix: stop("central encryption status & reports"),
        },
      ],
    },
    {
      id: "types",
      type: "audience",
      columns: 4,
      head: {
        tag: "Encryption types",
        heading: "Types of Device\nEncryption Solutions",
        highlightLast: 2,
        subhead:
          "Four ways to encrypt business data, matched to the device and how sensitive the information is.",
      },
      items: [
        {
          dark: true,
          icon: "Laptop",
          title: "Full Disk Encryption",
          text: "Encrypts the entire drive, including the operating system, applications and user files. Used for laptops & desktops.",
        },
        {
          icon: "Folder",
          title: "File & Folder Encryption",
          text: "Encrypts selected files and folders that hold confidential information. Used for sensitive files & folders.",
        },
        {
          icon: "Smartphone",
          title: "Mobile Device Encryption",
          text: "Protects information on supported smartphones and tablets for remote and traveling staff.",
        },
        {
          icon: USB_ICON,
          title: "USB & Removable Storage",
          text: "Secures USB drives and other removable media when they’re misplaced or misused.",
        },
      ],
    },
    {
      id: "compare",
      type: "compare",
      head: {
        tag: "Which do you need?",
        heading: "Full-Disk Encryption\nvs File Encryption",
        highlightLast: 3,
        subhead:
          "The choice depends on whether you need to protect a whole device or specific sensitive information. Many businesses use both.",
      },
      caption: "Comparison",
      label: "Full-disk encryption compared with file and folder encryption",
      columns: [
        {
          label: "Full-Disk Encryption",
          badge: "Every business laptop",
          short: "Full-Disk Encryption",
        },
        {
          label: "File & Folder Encryption",
          short: "File & Folder Encryption",
        },
      ],
      rows: [
        {
          label: "What It Protects",
          values: [
            {
              text: "The entire drive: operating system, applications and all stored files",
            },
            {
              text: "Selected files and folders that hold sensitive information",
            },
          ],
        },
        {
          label: "Best For",
          values: [
            { text: "Laptops and computers that could be lost or stolen" },
            { text: "Specific confidential data, by sensitivity" },
          ],
        },
        {
          label: "Protects When",
          values: [
            { text: "The device is lost, stolen or its drive is removed" },
            { text: "Files are stored, transferred or shared" },
          ],
        },
        {
          label: "Typical Use",
          values: [
            { text: "Every business laptop and desktop" },
            { text: "Finance, HR and client records" },
          ],
        },
      ],
      overlap: {
        title: "Why many businesses use both",
        items: [
          "Full-disk protects the device if it’s lost",
          "File encryption protects data once it leaves the device",
          "Both are managed from one console",
          "Policies set by data sensitivity",
        ],
      },
    },
    {
      id: "features",
      type: "cards",
      variant: "threats",
      head: {
        tag: "Capabilities",
        heading: "Device Encryption\nFeatures We Deliver",
        highlightLast: 3,
        subhead:
          "What your IT team gets once encryption is deployed and managed centrally.",
      },
      items: [
        {
          icon: "Lock",
          title: "Disk Encryption",
          text: "Keeps files, applications and system information on business laptops and desktops unreadable without the required authentication.",
        },
        {
          icon: "LayoutDashboard",
          title: "Centralized Control",
          text: "Manage encryption policies, monitor device encryption status and oversee supported endpoints from a single console.",
        },
        {
          icon: "Eye",
          title: "Device Visibility",
          text: "See the encryption status of supported devices and spot those that need encryption or policy attention.",
        },
        {
          icon: "ClipboardList",
          title: "Compliance Reporting",
          text: "Encryption status records and reports that support internal security reviews and applicable data protection requirements.",
        },
        {
          icon: "FileLock",
          title: "Secure File & Removable Media Encryption",
          text: "Encrypt selected files, folders and supported removable storage so information stays protected when it is transferred or shared.",
        },
        {
          icon: "Zap",
          title: "Simplified Deployment",
          text: "Roll out encryption policies with a structured approach designed to minimize disruption to everyday work.",
        },
      ],
    },
    {
      id: "why",
      type: "roles",
      head: {
        tag: "Why choose us",
        heading: "Why Choose GS IT for\nDevice Encryption in Dubai?",
        highlightLast: 4,
        subhead:
          "Encryption that fits your devices and your team, with support after it goes live.",
      },
      items: [
        {
          dark: true,
          icon: "Target",
          title: "Business-Focused Encryption Solutions",
          text: "We recommend encryption based on your devices, data protection requirements and existing IT environment.",
        },
        {
          icon: "LayoutDashboard",
          title: "Centralized Device Management",
          text: "Manage supported encrypted endpoints from central admin tools, with better visibility and control for IT teams.",
        },
        {
          icon: "House",
          title: "Protection for Distributed Teams",
          text: "Secure business information on devices used in the office, at home and on the move.",
        },
        {
          icon: "ListChecks",
          title: "Structured Implementation",
          text: "Assessment, configuration, testing and verification for a smooth rollout.",
        },
        {
          icon: "UserCheck",
          title: "Technical Support",
          text: "Help with encryption configuration, device management and ongoing technical requirements within the agreed scope.",
        },
        {
          icon: "TrendingUp",
          title: "Scalable Security",
          text: "Encrypt your current devices and extend coverage as your workforce and IT environment grow.",
        },
      ],
    },
    {
      type: "cta",
      id: "contact",
      tag: "Get started",
      heading: "Are your laptops, phones &\ndrives protected?",
      highlightLast: 2,
      image: `${IMG}/Smiling-Professional.png`,
      text: "GS IT helps businesses in Dubai encrypt stored information and see the encryption status of every endpoint.",
      button: { text: "Request a consultation", href: FORM },
      checks: [
        "Full-disk & endpoint encryption",
        "Laptop & mobile device protection",
        "Removable storage encryption",
        "Centralized encryption management",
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
          "Encryption protects stored data. DLP controls where it goes, and backup brings it back.",
      },
      items: [
        {
          href: "/dlp-solutions",
          image: `${IMG}/dlp-related.webp`,
          title: "Data Loss Prevention (DLP)",
          text: "Stop sensitive data leaving the business.",
        },
        {
          href: "/backup-as-a-service",
          image: `${IMG}/baas-related.webp`,
          title: "Backup as a Service",
          text: "Managed, monitored backups with tested restores.",
        },
        {
          href: "/device-management-solutions",
          image: `${IMG}/mdm-banner.webp`,
          title: "Device Management (MDM)",
          text: "Enroll, configure and secure laptops and mobile devices centrally.",
        },
      ],
    },
    {
      id: "faq",
      type: "faq",
      left: 5,
      head: {
        tag: "FAQs",
        heading: "Frequently Asked Questions\nAbout Device Encryption",
        highlightLast: 3,
        subhead: `Can’t find your question? Call ${contactData.phone} or email ${contactData.email}.`,
      },
      items: [
        {
          question: "What is device encryption?",
          answer:
            "Device encryption converts readable data stored on a device into an encoded format that can only be accessed with the appropriate authentication credentials or encryption key. It helps protect information on laptops, desktops, smartphones and other supported devices against unauthorized access.",
        },
        {
          question: "Why is device encryption important for businesses?",
          answer:
            "Businesses store confidential information on devices employees use every day. If a laptop, smartphone or storage drive is lost or stolen, unencrypted information may be exposed. Device encryption protects stored data by making it unreadable without the required credentials.",
        },
        {
          question: "How does device encryption work?",
          answer:
            "Device encryption uses cryptographic algorithms and encryption keys to convert readable information into an encoded format. When an authorized user accesses the device, the data is decrypted so it can be used normally. The encryption method and authentication process depend on the selected solution and device.",
        },
        {
          question: "What types of devices should be encrypted?",
          answer:
            "Businesses should consider encrypting laptops, desktops, smartphones, tablets and removable storage devices that store or access confidential information. The right coverage depends on the type of data handled, how devices are used and the organization’s security requirements.",
        },
        {
          question:
            "What is the difference between full-disk encryption & file encryption?",
          answer:
            "Full-disk encryption protects the entire storage drive, including the operating system, applications and stored files. File encryption protects selected files or folders. The choice depends on whether an organization needs protection across an entire device or for specific sensitive information.",
        },
        {
          question:
            "Does device encryption protect data if a laptop is stolen?",
          answer:
            "Yes. Full-disk encryption helps prevent unauthorized users from accessing the information stored on a protected laptop. Protection depends on correct encryption configuration, authentication controls and how the device is accessed.",
        },
        {
          question: "Can device encryption affect device performance?",
          answer:
            "Encryption can have some effect on performance, depending on the hardware, operating system and encryption method. Modern devices often support hardware-assisted encryption, which helps reduce the performance impact during everyday use.",
        },
        {
          question: "Can encrypted devices be managed centrally?",
          answer:
            "Yes. Supported encryption platforms provide central management that lets IT administrators monitor encryption status, manage policies and oversee encryption keys or recovery procedures.",
        },
        {
          question: "How can businesses implement device encryption?",
          answer:
            "Implementation typically involves assessing devices and operating systems, selecting a suitable encryption platform, configuring policies, deploying encryption and verifying protection. GS IT helps businesses plan and implement device encryption based on their IT environment and requirements.",
        },
        {
          question: "Does GS IT provide device encryption services in Dubai?",
          answer:
            "Yes. GS IT helps businesses in Dubai and across the UAE with device encryption solution selection, deployment, configuration and technical support. The exact service scope depends on the selected platform and organizational requirements.",
        },
      ],
    },
  ],
  // Closing form: photo layout with the copy and next steps over the hero photo
  contact: {
    tag: "Get in touch",
    heading: "Protect Your Business Devices\n& Confidential Data",
    highlightLast: 3,
    text: "Tell us how many laptops, phones and drives your team uses and what data they hold. We’ll recommend the right encryption and how to manage it.",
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
    formTitle: "Request a Consultation",
    formSub:
      "Tell us about your devices and we’ll recommend the right encryption.",
    submit: "Request a Consultation",
    image: `${IMG}/encryption-hero.webp`,
    narrowForm: true,
    steps: [
      {
        title: "Device & environment assessment",
        text: "Device types, operating systems and current protection.",
      },
      {
        title: "Solution & policy recommendation",
        text: "Encryption type, authentication and key management.",
      },
      {
        title: "Deployment plan & quote",
        text: "Scope, timeline and support, itemized.",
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
      name: "Device Encryption Solutions in Dubai",
      serviceType: "Device and data encryption",
      description:
        "Assessment, solution selection, policy configuration, deployment, testing and ongoing management of full-disk, file and folder, mobile device and USB encryption, with centralized management and compliance reporting, for businesses in Dubai and the UAE.",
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
          name: "Data loss prevention (DLP)",
          url: `${SITE}/dlp-solutions`,
        },
        {
          "@type": "Service",
          name: "Backup as a Service",
          url: `${SITE}/backup-as-a-service`,
        },
        {
          "@type": "Service",
          name: "Device management",
          url: `${SITE}/device-management-solutions`,
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Device encryption solutions",
        itemListElement: [
          "Full Disk Encryption",
          "File & Folder Encryption",
          "Mobile Device Encryption",
          "USB & Removable Storage Encryption",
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
