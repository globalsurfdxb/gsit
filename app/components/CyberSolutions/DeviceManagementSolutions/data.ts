// Generated word for word from the design handoff (pages/device-management-solutions.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";

export const deviceManagement: CyberSolutionPage = {
  slug: "device-management-solutions",
  seo: {
    title: "Mobile Device Management Dubai | MDM & UEM Solutions | GS IT",
    description: "GS IT provides mobile device management in Dubai: MDM & UEM solutions for Android, iOS, Windows & Mac, with enrollment, app & compliance management.",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT - IT Solutions Company Dubai",
    ogLocale: "en_AE",
    ogTitle: "Mobile Device Management Dubai | MDM & UEM Solutions | GS IT",
    ogDescription: "MDM services in Dubai for corporate & BYOD devices. Enroll, configure & manage phones, tablets & laptops from one console with GS IT.",
    image: "/assets/images/cybersecurity/device-management-solutions/mdm-mob-banner.jpeg", // share image = mobile banner (was secure-multi-device.jpg, still used further down the page)
    imageWidth: 920,
    imageHeight: 765,
    imageAlt: "Hands holding a smartphone above an open laptop keyboard",
    twitterTitle: "Mobile Device Management Dubai | MDM & UEM Solutions | GS IT",
    twitterDescription: "MDM services in Dubai for corporate & BYOD devices. Enroll, configure & manage phones, tablets & laptops from one console with GS IT.",
  },
  hero: {
    crumbs: [
   {
    label: "Home",
    href: "/"
   },
   {
    label: "Cybersecurity",
    href: "/cyber-security-solutions-dubai"
   },
   {
    label: "Mobile Device Management"
   }
  ],
    tag: "MDM Provider in Dubai, UAE · Since 2013",
    heading: "Mobile Device Management Dubai:\nMDM & UEM Solutions for Businesses",
    highlightLast: 6,
    description: "GS IT is a mobile device management company in Dubai that helps businesses enroll, configure and administer smartphones, tablets and computers from one console. Our mobile device management solutions and unified endpoint management (UEM) services are planned around your devices and ownership model.",
    buttons: [
      {
        text: "Talk to an MDM expert",
        href: "#quote-form",
        outline: false,
      },
      {
        text: "Explore MDM services",
        href: "#offer",
        outline: true,
      },
    ],
    points: [
      {
        value: `${portfolioData.years}+ Years`,
        desc: "Supporting Business IT Across the UAE",
      },
      {
        value: "Every OS",
        desc: "Android, iOS, Windows & macOS Devices",
      },
      {
        value: "One Console",
        desc: "Enrollment, Apps & Policy Control",
      },
      {
        value: "BYOD-Ready",
        desc: "Corporate & Employee-Owned Devices",
      },
    ],
    image: {
      src: "/assets/images/cybersecurity/device-management-solutions/mdm-banner.webp",
      alt: "Hands holding a smartphone above an open laptop keyboard",
      width: 1856,
      height: 765,
    },
    mobbanner: "/assets/images/cybersecurity/device-management-solutions/mdm-mob-banner.jpeg",
  },
  sections: [
    {
      id: "wwd",
      type: "intro",
      head: {
        tag: "What We Do",
        heading: "Manage Your Business Devices\nfrom a Central Platform",
        highlightLast: 4,
        subhead: "",
      },
      image: {
        src: "/assets/images/cybersecurity/device-management-solutions/be-banner.jpg",
        alt: "Employees using a tablet, smartphone and laptop managed from a central device management platform",
        width: 1400,
        height: 596,
      },
      paragraphs: [
        "As teams work across offices, homes and customer locations, organizations need a practical way to enroll devices, apply standard configurations and manage business applications. Managing each device manually can become difficult as the workforce and device estate grow.",
        "GS IT provides device management solutions for businesses in Dubai and across the UAE. We help assess your device environment, identify suitable MDM or UEM capabilities, plan configuration policies and organize deployment around your operational requirements.",
      ],
      note: "The final scope depends on the selected management platform, supported operating systems, device ownership model and required integrations.",
    },
    {
      id: "problem",
      type: "cards",
      variant: "risks",
      head: {
        tag: "The Problem",
        heading: "The Hidden Costs of\nUnmanaged Business Devices",
        highlightLast: 3,
        subhead: "Without corporate mobile device management, device setup and administration become fragmented across teams and locations.",
      },
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1\"/>",
          title: "Inconsistent Device Configuration",
          text: "Devices set up one by one end up with different settings, access rules and app versions.",
          fix: {
            label: "How we solve it:",
            text: "central configuration profiles",
          },
        },
        {
          icon: "<circle cx=\"9\" cy=\"8\" r=\"4\"/><path d=\"M2 21a7 7 0 0 1 14 0\"/><path d=\"M19 8v6M16 11h6\"/>",
          title: "Slow Employee Onboarding",
          text: "Preparing every phone, tablet or laptop by hand adds repetitive work each time someone joins or changes roles.",
          fix: {
            label: "How we solve it:",
            text: "automated device enrollment",
          },
        },
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>",
          title: "Uncontrolled Business Apps",
          text: "Without app management, IT cannot reliably assign approved apps, push updates or remove access when needed.",
          fix: {
            label: "How we solve it:",
            text: "managed apps & MAM",
          },
        },
        {
          icon: "<path d=\"M3 11 12 4l9 7\"/><path d=\"M5 10v10h14V10\"/><path d=\"M10 20v-5h4v5\"/>",
          title: "Devices Outside the Office",
          text: "Remote and field employees need remote mobile device management, not tasks that only work on-site.",
          fix: {
            label: "How we solve it:",
            text: "remote lock, wipe & settings",
          },
        },
        {
          icon: "<rect x=\"6\" y=\"2.5\" width=\"12\" height=\"19\" rx=\"2\"/><path d=\"M6 12h12\"/>",
          title: "Blurred BYOD Boundaries",
          text: "Personal phones used for work need clear lines between company-managed data and private use.",
          fix: {
            label: "How we solve it:",
            text: "work profiles & BYOD policies",
          },
        },
        {
          icon: "<path d=\"M9 6h12M9 12h12M9 18h12\"/><path d=\"M4 6h.01M4 12h.01M4 18h.01\"/>",
          title: "Limited Device Visibility",
          text: "Without a central inventory, it is hard to know which devices are enrolled, assigned and compliant.",
          fix: {
            label: "How we solve it:",
            text: "device inventory & compliance",
          },
        },
      ],
    },
    {
      id: "offer",
      type: "cards",
      variant: "caps",
      head: {
        tag: "What We Offer",
        heading: "MDM & UEM Services\nBuilt for Dubai Businesses",
        highlightLast: 4,
        subhead: "Business device management solutions matched to your workforce, operating systems and device ownership model.",
      },
      items: [
        {
          icon: "<rect x=\"4\" y=\"2.5\" width=\"16\" height=\"19\" rx=\"2\"/><path d=\"M11 18.5h2\"/><path d=\"m9 10 2 2 4-4\"/>",
          title: "Mobile Device Management (MDM)",
          text: "MDM services in Dubai to enroll and administer smartphones and tablets, apply settings and manage device policies from one console.",
        },
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"13\" y=\"3\" width=\"8\" height=\"5\" rx=\"1.5\"/><rect x=\"13\" y=\"10\" width=\"8\" height=\"11\" rx=\"1.5\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"8\" rx=\"1.5\"/>",
          title: "Unified Endpoint Management (UEM)",
          text: "Unified endpoint management in Dubai that brings mobiles, laptops and desktops into one administration approach across operating systems.",
        },
        {
          icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M2 19h20\"/>",
          title: "Corporate Device Management",
          text: "Corporate mobile device management for company-issued devices, with repeatable enrollment, configuration and app assignment.",
        },
        {
          icon: "<circle cx=\"8\" cy=\"8\" r=\"3.5\"/><path d=\"M2 20a6 6 0 0 1 10.5-4\"/><rect x=\"15\" y=\"10\" width=\"6\" height=\"11\" rx=\"1.2\"/>",
          title: "BYOD Management Solutions",
          text: "Clear rules for approved employee-owned devices, keeping business apps and work data separate from personal use.",
        },
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>",
          title: "Mobile Application Management (MAM)",
          text: "Deploy, update and protect approved business apps, including work-app-only control on personal devices where supported.",
        },
        {
          icon: "<path d=\"M7 18a5 5 0 1 1 1.5-9.8A6 6 0 0 1 20 10a4 4 0 0 1-1 8H7Z\"/>",
          title: "Microsoft Intune Deployment",
          text: "Microsoft Intune services in Dubai for Microsoft 365 environments, covering enrollment, configuration profiles, compliance and apps.",
        },
      ],
    },
    {
      id: "compare",
      type: "compare",
      head: {
        tag: "MDM vs. UEM",
        heading: "Choosing the Right\nDevice Management Scope",
        highlightLast: 3,
        subhead: "MDM and UEM are related but cover different scopes. As an MDM provider in Dubai, GS IT helps you match the approach to the devices your employees use and the control your IT team needs.",
      },
      caption: "Area",
      label: "Unified endpoint management compared with mobile device management",
      columns: [
        {
          label: "Unified Endpoint Management (UEM)",
          badge: "Broader coverage",
          short: "UEM",
        },
        {
          label: "Mobile Device Management (MDM)",
          short: "MDM",
        },
      ],
      rows: [
        {
          label: "Devices Covered",
          values: [
            {
              text: "Smartphones, tablets, laptops and desktops from a single console.",
              check: true,
            },
            {
              text: "Mainly smartphones and tablets.",
            },
          ],
        },
        {
          label: "Operating Systems",
          values: [
            {
              text: "Android, iOS/iPadOS, Windows and macOS, depending on the platform.",
              check: true,
            },
            {
              text: "Mobile operating systems such as Android and iOS/iPadOS.",
            },
          ],
        },
        {
          label: "Core Focus",
          values: [
            {
              text: "Unified policies, apps and compliance across every endpoint type.",
              check: true,
            },
            {
              text: "Mobile enrollment, configuration, apps and device policies.",
            },
          ],
        },
        {
          label: "App Management",
          values: [
            {
              text: "Mobile and desktop app deployment, plus MAM for work apps.",
              check: true,
            },
            {
              text: "Mobile app distribution and updates.",
            },
          ],
        },
        {
          label: "Remote Actions",
          values: [
            {
              text: "Lock, retire or wipe across supported device types.",
              check: true,
            },
            {
              text: "Lock, retire or wipe supported mobile devices.",
            },
          ],
        },
        {
          label: "Best Fit",
          values: [
            {
              text: "Hybrid teams working across laptops, desktops and phones.",
              check: true,
            },
            {
              text: "Mobile-first teams using phones and tablets in the field.",
            },
          ],
        },
      ],
    },
    {
      id: "coverage",
      type: "cards",
      variant: "devices",
      head: {
        tag: "Device Coverage",
        heading: "Android, iOS & Windows\nDevice Management",
        highlightLast: 2,
        subhead: "Platform and feature availability varies by management product, operating system version and enrollment method.",
      },
      items: [
        {
          icon: "<rect x=\"5\" y=\"9\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 9a4 4 0 0 1 8 0\"/><path d=\"M9 5 7.5 3M15 5l1.5-2\"/>",
          title: "Android Phones & Tablets",
          text: "Android device management for business phones and tablets.",
        },
        {
          icon: "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"/><path d=\"M11 18.5h2\"/>",
          title: "Apple iPhone & iPad",
          text: "iOS device management for enrolled iPhones and iPads.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
          title: "Windows Laptops & Desktops",
          text: "Windows endpoints managed through a UEM platform.",
        },
        {
          icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M2 19h20\"/>",
          title: "Apple Mac Computers",
          text: "Apple device management for business on macOS.",
        },
        {
          icon: "<circle cx=\"8\" cy=\"8\" r=\"3.5\"/><path d=\"M2 20a6 6 0 0 1 10.5-4\"/><rect x=\"15\" y=\"10\" width=\"6\" height=\"11\" rx=\"1.2\"/>",
          title: "Approved BYOD Devices",
          text: "Personal devices with defined, work-only controls.",
        },
      ],
    },
    {
      id: "services-compared",
      type: "compare",
      head: {
        tag: "How It Fits",
        heading: "Device Management vs.\nEndpoint & Email Security",
        highlightLast: 4,
        subhead: "Device management, endpoint security and email security solve different problems and work best together. In simple terms: MDM manages the device, endpoint security protects it and email security protects the inbox.",
      },
      caption: "Comparison",
      label: "Device management compared with endpoint security and email security",
      columns: [
        {
          label: "Device Management (MDM / UEM)",
          badge: "This service",
          short: "Device Management",
        },
        {
          label: "Endpoint Security & EDR",
          href: "/endpoint-security",
          short: "Endpoint Security",
        },
        {
          label: "Email Security",
          href: "/email-security",
        },
      ],
      rows: [
        {
          label: "Main Purpose",
          values: [
            {
              text: "Configure, manage and control company devices.",
            },
            {
              text: "Protect devices and detect & respond to threats.",
            },
            {
              text: "Protect business email from threats.",
            },
          ],
        },
        {
          label: "Protects or Manages",
          values: [
            {
              text: "Laptops, desktops, mobiles and tablets.",
            },
            {
              text: "Laptops, desktops and servers.",
            },
            {
              text: "Email accounts and incoming/outgoing messages.",
            },
          ],
        },
        {
          label: "Main Functions",
          values: [
            {
              text: "Device enrollment, app deployment, security policies, compliance checks and remote wipe.",
            },
            {
              text: "Malware protection, suspicious activity detection, device isolation and investigation.",
            },
            {
              text: "Phishing protection, malicious attachment scanning, spam filtering and impersonation protection.",
            },
          ],
        },
        {
          label: "Example",
          values: [
            {
              text: "Enforces a screen lock and removes company data from a lost phone.",
            },
            {
              text: "Detects ransomware and isolates the infected laptop.",
            },
            {
              text: "Blocks a phishing email asking an employee to enter their password.",
            },
          ],
        },
        {
          label: "Simple Meaning",
          values: [
            {
              text: "Manage the device",
              strong: true,
            },
            {
              text: "Protect the device",
              strong: true,
            },
            {
              text: "Protect the email",
              strong: true,
            },
          ],
        },
      ],
    },
    {
      id: "flow",
      type: "steps",
      head: {
        tag: "How We Work",
        heading: "How Our MDM Deployment\nWorks in Practice",
        highlightLast: 3,
        subhead: "A structured rollout keeps devices enrolled and configured in line with agreed business requirements, without disrupting daily work.",
      },
      items: [
        {
          number: "01",
          title: "Assess the Device Environment",
          description: "We review device types, operating systems, ownership, user groups and current admin processes.",
        },
        {
          number: "02",
          title: "Plan Platform & Policies",
          description: "We confirm the MDM or UEM approach, enrollment methods, configuration needs and admin roles.",
        },
        {
          number: "03",
          title: "Enroll & Provision Devices",
          description: "Device enrollment and provisioning for the agreed devices, with apps and policies applied.",
        },
        {
          number: "04",
          title: "Handover & Administration",
          description: "We validate the rollout, document the setup and guide your administrators on daily management.",
        },
      ],
    },
    {
      id: "features",
      type: "cards",
      variant: "threats",
      head: {
        tag: "Key Capabilities",
        heading: "Core Device Management\nCapabilities We Configure",
        highlightLast: 3,
        subhead: "What a well-configured MDM or UEM platform lets your IT team do every day.",
      },
      items: [
        {
          icon: "<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
          title: "Device Monitoring & Management",
          text: "Keep a central inventory of enrolled devices with status, ownership and assignment details.",
        },
        {
          icon: "<path d=\"M12 3v12M7 10l5 5 5-5\"/><path d=\"M4 20h16\"/>",
          title: "Device Enrollment & Provisioning",
          text: "Use automated or assisted enrollment so new devices reach employees ready to work.",
        },
        {
          icon: "<path d=\"M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0\"/><circle cx=\"16\" cy=\"6\" r=\"2\"/><circle cx=\"10\" cy=\"12\" r=\"2\"/><circle cx=\"18\" cy=\"18\" r=\"2\"/>",
          title: "Device Configuration Management",
          text: "Push Wi-Fi, email, restrictions and settings without configuring each device by hand.",
        },
        {
          icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z\"/><path d=\"m9 12 2 2 4-4\"/>",
          title: "Device Compliance Management",
          text: "Set compliance rules and flag devices that fall outside policy for administrator review.",
        },
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\" rx=\"1.5\"/>",
          title: "Business App Deployment",
          text: "Assign, update and retire approved business apps for specific users or groups.",
        },
        {
          icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/>",
          title: "Remote Device Management",
          text: "Remote lock, retire or selective/full wipe, where suited to the platform and ownership model.",
        },
      ],
    },
    {
      id: "platform",
      type: "platform",
      head: {
        tag: "Technology Selection",
        heading: "MDM & UEM\nPlatform Assessment",
        highlightLast: 2,
        subhead: "Platforms differ in supported operating systems, enrollment models and features, from Microsoft Intune in Microsoft 365 environments to other UEM tools. We assess your needs before recommending one.",
      },
      image: {
        src: "/assets/images/cybersecurity/device-management-solutions/secure-multi-device.jpg",
        alt: "Device management dashboard shown on a desktop, tablet and smartphone",
        width: 657,
        height: 434,
      },
      title: "What we assess",
      text: "We review these points before recommending a platform, so the solution fits your devices and the way your teams work.",
      checks: [
        "Supported device types & operating systems",
        "Corporate-owned & BYOD requirements",
        "Application deployment needs",
        "Configuration & compliance policies",
        "Cloud or on-premises preferences, where supported",
        "Admin roles, reporting & handover needs",
      ],
    },
    {
      id: "why",
      type: "why",
      head: {
        tag: "Why Choose GS IT",
        heading: "Why Businesses Choose\nGS IT as Their MDM Provider",
        highlightLast: 6,
        subhead: "Device management should fit how your organization works, not force every team into the same deployment model.",
      },
      lead: {
        value: `${portfolioData.years}+`,
        title: `${portfolioData.years}+ Years Delivering IT Projects in the UAE`,
        text: "Based in Dubai since 2013, GS IT delivers MDM solutions in Dubai and device management projects for businesses across the UAE.",
      },
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/>",
          title: "Requirements-Led Planning",
          text: "We start with your device estate, user groups and operating needs before choosing a management scope.",
        },
        {
          icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z\"/><path d=\"M9 11h6M9 14h4\"/>",
          title: "Privacy-Aware BYOD Design",
          text: "Ownership, enrollment and management boundaries are made clear, especially for employee-owned devices.",
        },
        {
          icon: "<path d=\"m2 9 10-5 10 5-10 5L2 9Z\"/><path d=\"M6 11v5c3 2 9 2 12 0v-5\"/>",
          title: "Documented Handover & Training",
          text: "Your administrators receive configuration details and guidance agreed in the project scope.",
        },
        {
          icon: "<path d=\"M3 17l6-6 4 4 8-8\"/><path d=\"M15 7h6v6\"/>",
          title: "Scalable Enterprise Device Management",
          text: "Enterprise device management solutions planned to grow with your device numbers and business needs.",
        },
      ],
    },
    {
      type: "cta",
      id: "contact",
      // Own CTA photo (was the shared cybersecurity/cta.jpeg fallback)
      image: "/assets/images/cybersecurity/device-management-solutions/mdm-cta-banner.webp",
      mobImage: "/assets/images/cybersecurity/device-management-solutions/mdm-cta-mob.jpeg",
      tag: "Get Started",
      heading: "Ready to manage every business device\nfrom one console?",
      highlightLast: 3,
      text: "Tell us about your devices, workforce and admin needs. We will scope mobile device management services in Dubai that fit your setup.",
      button: {
        text: "Request a Consultation",
        href: "#quote-form",
      },
      checks: [
        "Device Environment Review",
        "Platform Matched to Your OS Mix",
        "Privacy-Aware BYOD Policies",
        "Documented Admin Handover",
      ],
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions on\nMobile Device Management",
        highlightLast: 3,
        subhead: "",
      },
      items: [
        {
          question: "What is mobile device management (MDM)?",
          answer: "Mobile device management (MDM) lets an organization's IT team enroll, configure and administer supported smartphones and tablets through a central platform. Depending on the platform and configuration, administrators can apply policies, deploy business apps, review device status and perform remote actions such as lock or wipe.",
        },
        {
          question: "What is the difference between MDM and UEM?",
          answer: "MDM focuses on mobile devices such as smartphones and tablets. Unified endpoint management (UEM) extends central administration across supported device types and operating systems, which can include mobiles, laptops and desktops. Businesses with mixed device estates usually look at UEM solutions or unified endpoint management services.",
        },
        {
          question: "Why do businesses in Dubai use mobile device management?",
          answer: "Mobile device management in Dubai suits teams that often work across offices, client sites and remote locations on a mix of company and personal devices. Mobile device management for businesses centralizes enrollment, configuration, app deployment and compliance, so IT can manage every device consistently without handling each one in person.",
        },
        {
          question: "Can MDM manage company-owned and employee-owned (BYOD) devices?",
          answer: "Yes. MDM platforms can support corporate-owned devices and approved bring-your-own-device (BYOD) models. The available controls depend on the operating system, enrollment method, platform and the organization's privacy requirements.",
        },
        {
          question: "Which devices can be managed through MDM or UEM?",
          answer: "Depending on the platform, supported devices can include Android phones and tablets, Apple iPhones and iPads, Windows computers and macOS devices. Compatibility is confirmed during the solution assessment.",
        },
        {
          question: "What is mobile application management (MAM)?",
          answer: "Mobile application management (MAM) controls business apps and the work data inside them rather than the whole device. It is often used on personal devices, where the company needs to protect work apps without managing the employee's personal content.",
        },
        {
          question: "Can administrators manage devices remotely?",
          answer: "Yes. Remote device management services let authorized administrators apply configurations, review device status and carry out supported remote actions, such as lock, retire or wipe, without handling each device in person.",
        },
        {
          question: "Does MDM let the company see personal data on an employee's phone?",
          answer: "Not necessarily. Visibility and control depend on the operating system, enrollment model and platform. BYOD deployments should define what the organization can manage and what stays private before any device is enrolled.",
        },
        {
          question: "Do you provide Microsoft Intune services in Dubai?",
          answer: "GS IT can assess whether Microsoft Intune suits your environment, particularly if you already use Microsoft 365, and plan a Microsoft Intune deployment covering enrollment, configuration profiles, compliance policies and app assignment. The final platform is confirmed during the assessment.",
        },
        {
          question: "Is mobile device management the same as endpoint security?",
          answer: "No. Mobile device management configures, manages and controls company devices through enrollment, app deployment, security policies, compliance checks and remote wipe. Endpoint security protects laptops, desktops and servers by preventing, detecting and responding to threats such as ransomware. Most businesses use both: MDM manages the device and endpoint security protects it.",
        },
        {
          question: "How is an MDM or UEM solution implemented?",
          answer: "A typical project starts with a review of device types, ownership, users and business needs. The platform and enrollment approach are then selected, policies are configured, devices are enrolled, apps are assigned and administrators are shown how to manage the environment.",
        },
      ],
    },
  ],
  contact: {
    tag: "Contact Us",
    heading: "Start Managing Every Device\nfrom One Console",
    text: "Share your device count, operating systems and ownership model. Our team will recommend an MDM or UEM approach and a clear rollout plan for your business in Dubai and across the UAE.",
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
    formId: "quote-form",
    formTitle: "Talk to an MDM Expert",
    formSub: "Tell us about your devices & we will help scope the right solution.",
    select: {
      name: "Devices",
      label: "Number of devices",
      options: ["1–50", "51–200", "201–1,000", "1,000+", "Not sure"],
    },
    submit: "Request a Consultation",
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
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/logo.svg`,
        width: 136,
        height: 41,
      },
      image: `${SITE}/assets/images/logo.svg`,
      telephone: contactData.phone,
      email: "hello@gs-it.ae",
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
      hasMap: "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:30",
          closes: "17:30",
        },
      ],
      areaServed: [
        {
          "@type": "City",
          name: "Dubai",
        },
        {
          "@type": "Country",
          name: "United Arab Emirates",
        },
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
      "@id": `${SITE}/device-management-solutions#webpage`,
      url: `${SITE}/device-management-solutions`,
      name: "Mobile Device Management Dubai | MDM & UEM Solutions | GS IT",
      description: "GS IT provides mobile device management in Dubai: MDM & UEM solutions for Android, iOS, Windows & Mac, with enrollment, app & compliance management.",
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "GS IT",
        publisher: {
          "@id": `${SITE}/#organization`,
        },
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/cybersecurity/device-management-solutions/mdm-banner.webp`,
        width: 1672,
        height: 941,
      },
      breadcrumb: {
        "@id": `${SITE}/device-management-solutions#breadcrumb`,
      },
      about: {
        "@id": `${SITE}/device-management-solutions#service`,
      },
      mainEntity: {
        "@id": `${SITE}/device-management-solutions#service`,
      },
      publisher: {
        "@id": `${SITE}/#organization`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/device-management-solutions#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cybersecurity",
          item: `${SITE}/cyber-security-solutions-dubai`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Mobile Device Management",
          item: `${SITE}/device-management-solutions`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/device-management-solutions#service`,
      name: "Mobile Device Management Services in Dubai",
      serviceType: "Mobile Device Management (MDM) & Unified Endpoint Management (UEM)",
      alternateName: [
        "MDM Services Dubai",
        "MDM Solutions Dubai",
        "Unified Endpoint Management Dubai",
        "UEM Solutions Dubai",
      ],
      url: `${SITE}/device-management-solutions`,
      description: "MDM and UEM services for businesses: device enrollment and provisioning, configuration and compliance management, mobile application management, BYOD management and remote device management for Android, iOS, Windows and macOS devices.",
      image: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/cybersecurity/device-management-solutions/mdm-banner.webp`,
        width: 1672,
        height: 941,
      },
      provider: {
        "@id": `${SITE}/#organization`,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Dubai",
        },
        {
          "@type": "Country",
          name: "United Arab Emirates",
        },
      ],
      audience: {
        "@type": "BusinessAudience",
        name: "Businesses in Dubai and the UAE",
      },
      mainEntityOfPage: {
        "@id": `${SITE}/device-management-solutions#webpage`,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Device Management Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mobile Device Management (MDM)",
              description: "MDM services in Dubai to enroll and administer smartphones and tablets, apply settings and manage device policies from one console.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Unified Endpoint Management (UEM)",
              description: "Unified endpoint management in Dubai that brings mobiles, laptops and desktops into one administration approach across operating systems.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Corporate Device Management",
              description: "Corporate mobile device management for company-issued devices, with repeatable enrollment, configuration and app assignment.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "BYOD Management Solutions",
              description: "Clear rules for approved employee-owned devices, keeping business apps and work data separate from personal use.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mobile Application Management (MAM)",
              description: "Deploy, update and protect approved business apps, including work-app-only control on personal devices where supported.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Microsoft Intune Deployment",
              description: "Microsoft Intune services in Dubai for Microsoft 365 environments, covering enrollment, configuration profiles, compliance and apps.",
            },
          },
        ],
      },
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Endpoint Security Solution in Dubai",
          url: `${SITE}/endpoint-security`,
        },
        {
          "@type": "Service",
          name: "Email Security Solutions in Dubai",
          url: `${SITE}/email-security`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/device-management-solutions#faq`,
      isPartOf: {
        "@id": `${SITE}/device-management-solutions#webpage`,
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "What is mobile device management (MDM)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mobile device management (MDM) lets an organization's IT team enroll, configure and administer supported smartphones and tablets through a central platform. Depending on the platform and configuration, administrators can apply policies, deploy business apps, review device status and perform remote actions such as lock or wipe.",
          },
        },
        {
          "@type": "Question",
          name: "What is the difference between MDM and UEM?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "MDM focuses on mobile devices such as smartphones and tablets. Unified endpoint management (UEM) extends central administration across supported device types and operating systems, which can include mobiles, laptops and desktops. Businesses with mixed device estates usually look at UEM solutions or unified endpoint management services.",
          },
        },
        {
          "@type": "Question",
          name: "Why do businesses in Dubai use mobile device management?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mobile device management in Dubai suits teams that often work across offices, client sites and remote locations on a mix of company and personal devices. Mobile device management for businesses centralizes enrollment, configuration, app deployment and compliance, so IT can manage every device consistently without handling each one in person.",
          },
        },
        {
          "@type": "Question",
          name: "Can MDM manage company-owned and employee-owned (BYOD) devices?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. MDM platforms can support corporate-owned devices and approved bring-your-own-device (BYOD) models. The available controls depend on the operating system, enrollment method, platform and the organization's privacy requirements.",
          },
        },
        {
          "@type": "Question",
          name: "Which devices can be managed through MDM or UEM?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Depending on the platform, supported devices can include Android phones and tablets, Apple iPhones and iPads, Windows computers and macOS devices. Compatibility is confirmed during the solution assessment.",
          },
        },
        {
          "@type": "Question",
          name: "What is mobile application management (MAM)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Mobile application management (MAM) controls business apps and the work data inside them rather than the whole device. It is often used on personal devices, where the company needs to protect work apps without managing the employee's personal content.",
          },
        },
        {
          "@type": "Question",
          name: "Can administrators manage devices remotely?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Remote device management services let authorized administrators apply configurations, review device status and carry out supported remote actions, such as lock, retire or wipe, without handling each device in person.",
          },
        },
        {
          "@type": "Question",
          name: "Does MDM let the company see personal data on an employee's phone?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Not necessarily. Visibility and control depend on the operating system, enrollment model and platform. BYOD deployments should define what the organization can manage and what stays private before any device is enrolled.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide Microsoft Intune services in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GS IT can assess whether Microsoft Intune suits your environment, particularly if you already use Microsoft 365, and plan a Microsoft Intune deployment covering enrollment, configuration profiles, compliance policies and app assignment. The final platform is confirmed during the assessment.",
          },
        },
        {
          "@type": "Question",
          name: "Is mobile device management the same as endpoint security?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. Mobile device management configures, manages and controls company devices through enrollment, app deployment, security policies, compliance checks and remote wipe. Endpoint security protects laptops, desktops and servers by preventing, detecting and responding to threats such as ransomware. Most businesses use both: MDM manages the device and endpoint security protects it.",
          },
        },
        {
          "@type": "Question",
          name: "How is an MDM or UEM solution implemented?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "A typical project starts with a review of device types, ownership, users and business needs. The platform and enrollment approach are then selected, policies are configured, devices are enrolled, apps are assigned and administrators are shown how to manage the environment.",
          },
        },
      ],
    },
  ],
};
