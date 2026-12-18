// Generated word for word from the design handoff (pages/email-security.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";

export const emailSecurity: CyberSolutionPage = {
  slug: "email-security",
  seo: {
    title: "Email Security Solution & Services Provider in Dubai | GS IT",
    description: "GS IT is an email security provider in Dubai offering managed email security services, email security gateway & encryption solutions that stop phishing, BEC & ransomware.",
    robots: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    ogSiteName: "GS IT - IT Solutions Company Dubai",
    ogLocale: "en_AE",
    ogTitle: "Email Security Solution & Services Provider in Dubai | GS IT",
    ogDescription: "GS IT is an email security provider in Dubai offering managed email security services, email security gateway & encryption solutions that stop phishing, BEC & ransomware.",
    image: "/assets/images/cybersecurity/email-security/email-banner.webp",
    imageWidth: 1672,
    imageHeight: 941,
    imageAlt: "Laptop showing a protected email with blocked phishing, impersonation and suspicious message alerts",
    twitterTitle: "Email Security Solution & Services Provider in Dubai | GS IT",
    twitterDescription: "GS IT is an email security provider in Dubai offering managed email security services, email security gateway & encryption solutions that stop phishing, BEC & ransomware.",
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
    label: "Email Security"
   }
  ],
    tag: "Email Security Solutions Dubai, UAE · Since 2013",
    heading: "Neutralize Mailbox Threats with\nEmail Security Solutions in Dubai",
    highlightLast: 5,
    description: "As a trusted email security provider in Dubai, GS IT delivers a layered email security solution that preemptively blocks advanced phishing, identity impersonation, and ransomware variants before they ever reach an employee inbox.",
    buttons: [
      {
        text: "Request a Free Assessment",
        href: "#assessment",
        outline: false,
      },
      {
        text: `Call ${contactData.phone}`,
        href: contactData.phoneHref,
        outline: true,
      },
    ],
    points: [
      {
        value: `${portfolioData.years}+`,
        desc: "Years of UAE IT Experience",
      },
      {
        value: "Certified",
        desc: "Email Security Engineers",
      },
      {
        value: "Multi-Layer",
        desc: "Email Protection Architecture",
      },
      {
        value: "UAE",
        desc: "Compliant Deployments",
      },
    ],
    image: {
      src: "/assets/images/cybersecurity/email-security/email-banner.webp",
      alt: "Laptop showing a protected email with blocked phishing, impersonation and suspicious message alerts",
      width: 1672,
      height: 941,
    },
  },
  sections: [
    {
      type: "bento",
      head: {
        tag: "Overview",
        heading: "Email Protection Against\nTargeted Mailbox Attacks",
        highlightLast: 3,
        subhead: "Email is the most exploited entry point in modern cyberattacks on UAE businesses. Each threat enters through the same channel your business depends on every day.",
      },
      items: [
        {
          icon: "<path d=\"M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8\"/><path d=\"m3 7 9 6 9-6\"/><path d=\"M19 15v3M19 21v.01\"/>",
          tag: "Threat 01",
          title: "Phishing",
          text: "Fake emails trick staff into typing their passwords on look-alike login pages.",
          fix: {
            label: "How we stop it:",
            text: "AI anti-phishing detection",
          },
        },
        {
          icon: "<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z\"/><path d=\"M14 3v5h5\"/><path d=\"M12 12v4M12 18.5v.01\"/>",
          tag: "Threat 02",
          title: "Malicious Attachments",
          text: "An infected invoice or document is opened and installs ransomware on the device.",
          fix: {
            label: "How we stop it:",
            text: "attachment sandboxing",
          },
        },
        {
          icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z\"/><path d=\"M8 11h8M8 14h5\"/>",
          tag: "Our Solution",
          solution: true,
          title: "GS IT blocks all four",
          muted: "before they reach your inbox.",
          text: "We add a managed security layer to your existing mail setup. Our team runs it for you, so your staff have nothing extra to manage.",
          list: [
            "Works with Microsoft 365, Google Workspace & Exchange",
            "Every email scanned for all four threats",
            "Monitored and tuned by UAE engineers",
          ],
          dark: true,
        },
        {
          icon: "<circle cx=\"9\" cy=\"9\" r=\"6\"/><path d=\"M15.5 9.5A6 6 0 1 1 9.5 15.5\"/>",
          tag: "Threat 03",
          title: "Business Email Compromise (BEC)",
          text: "A scammer poses as your CEO or a supplier and asks finance to pay a fake invoice.",
          fix: {
            label: "How we stop it:",
            text: "impersonation & look-alike domain checks",
          },
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>",
          tag: "Threat 04",
          title: "Domain Spoofing",
          text: "Attackers send emails that look like they come from your company to cheat your customers.",
          fix: {
            label: "How we stop it:",
            text: "SPF, DKIM & DMARC enforcement",
          },
        },
      ],
    },
    {
      type: "stats",
      head: {
        tag: "The Cost of Inaction",
        heading: "What an Unprotected Inbox\nCosts Businesses",
        highlightLast: 2,
        subhead: "Email threats are not abstract risks. The financial and operational damage they cause is measurable and growing faster across the UAE than most regions.",
      },
      items: [
        {
          value: "$122K",
          label: "Average loss per BEC incident",
          source: "FBI IC3 2025 report shows BEC losses topped $3.04B over 24,768 distinct complaints.",
          dark: true,
        },
        {
          value: "+29%",
          label: "BEC attack growth in UAE year-on-year",
          source: "Proofpoint shows UAE is a top target for BEC, with attacks rising 29% year over year.",
        },
        {
          value: "88%",
          label: "Of organizations face spear phishing each year",
          source: "Norton research found 88% of organizations face spear phishing yearly. Most bypass filters.",
        },
        {
          value: "36%",
          label: "Of all data breaches involve phishing",
          source: "The Verizon 2025 DBIR shows phishing remains a leading vector for initial system access.",
        },
        {
          value: "45%",
          label: "Of all global email traffic is spam or malicious",
          source: "In 2025, nearly 45% of global email traffic was spam or malicious, per TechMagic research data.",
        },
        {
          value: "5×",
          label: "Growth in QR-code phishing in 2025",
          source: "Per TechMagic 2025, QR-code phishing grew fivefold in months, evading link scanning tools.",
        },
      ],
    },
    {
      type: "cards",
      variant: "caps",
      head: {
        tag: "Our Email Security Solutions",
        heading: "A Complete Email\nProtection Architecture",
        highlightLast: 2,
        subhead: "Every layer in our email security software solutions targets a specific threat vector. Together they form intelligent email protection solutions that leave no single point of exposure.",
      },
      items: [
        {
          icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z\"/><path d=\"M8 11h8M8 14h5\"/>",
          title: "Email Security Gateway",
          text: "Our email gateway solution filters inbound and outbound traffic at the perimeter, strengthening email server security before messages reach your users.",
        },
        {
          icon: "<path d=\"M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8\"/><path d=\"m3 7 9 6 9-6\"/><path d=\"M19 15v3M19 21v.01\"/>",
          title: "Anti-Phishing Detection",
          text: "AI-trained models catch zero-day phishing and spear phishing campaigns bypassing signature-based filters.",
        },
        {
          icon: "<circle cx=\"9\" cy=\"8\" r=\"4\"/><path d=\"M2 21a7 7 0 0 1 14 0\"/><path d=\"m17 8 4 4M21 8l-4 4\"/>",
          title: "BEC & Impersonation Defense",
          text: "Header analysis and lookalike domain detection flag executive impersonation and vendor fraud attempts.",
        },
        {
          icon: "<path d=\"M21 8 12 3 3 8v8l9 5 9-5V8Z\"/><path d=\"m3 8 9 5 9-5M12 13v8\"/>",
          title: "Attachment Sandboxing",
          text: "Suspicious files are detonated in isolation, blocking ransomware hidden inside documents and archives.",
        },
        {
          icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/><path d=\"M12 14v3\"/>",
          title: "Email Encryption Solutions",
          text: "TLS and S/MIME protocols protect sensitive correspondence in transit and enforce compliance regulations.",
        },
        {
          icon: "<path d=\"m9 12 2 2 4-4\"/><path d=\"M12 3l2.4 1.8 3 .1.9 2.8 2.4 1.8-.9 2.9.9 2.9-2.4 1.8-.9 2.8-3 .1L12 21l-2.4-1.8-3-.1-.9-2.8-2.4-1.8.9-2.9-.9-2.9 2.4-1.8.9-2.8 3-.1Z\"/>",
          title: "SPF / DKIM / DMARC Enforcement",
          text: "Domain authentication stops attackers from spoofing your brand to defraud customers or supply chains.",
        },
        {
          icon: "<path d=\"M22 2 11 13\"/><path d=\"M22 2 15 22l-4-9-9-4 20-7Z\"/>",
          title: "Outbound DLP",
          text: "Policy rules scan outgoing emails for sensitive data, triggering blocks to prevent accidental leakage.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"5\" rx=\"1\"/><path d=\"M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9\"/><path d=\"M10 13h4\"/>",
          title: "Email Continuity & Archiving",
          text: "Mail flows uninterrupted during outages while archiving retains compliance records for legal audits.",
        },
        {
          icon: "<path d=\"M3 3v18h18\"/><path d=\"m7 15 4-4 3 3 6-6\"/>",
          title: "Threat Monitoring & Reporting",
          text: "Dashboards and automated reports give IT teams full visibility into blocked attacks and policy activity.",
        },
      ],
    },
    {
      type: "cards",
      variant: "threats",
      head: {
        tag: "Attack Coverage",
        heading: "Threats Our Email Security\nSolutions Are Built to Stop",
        highlightLast: 5,
        subhead: "From commodity spam to highly targeted fraud, each threat type requires a different detection mechanism. GS IT's layered email security software addresses all of them.",
      },
      items: [
        {
          icon: "<path d=\"M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h8\"/><path d=\"m3 7 9 6 9-6\"/><path d=\"M19 15v3M19 21v.01\"/>",
          title: "Phishing & Spear Phishing",
          text: "Impersonated senders that look legitimate trick staff into handing over their login credentials.",
          fix: {
            label: "How we stop it:",
            text: "AI anti-phishing detection",
          },
        },
        {
          icon: "<circle cx=\"9\" cy=\"9\" r=\"6\"/><path d=\"M15.5 9.5A6 6 0 1 1 9.5 15.5\"/>",
          title: "Business Email Compromise (BEC)",
          text: "Fraudsters pose as executives or suppliers to divert payments to accounts they control.",
          fix: {
            label: "How we stop it:",
            text: "impersonation & domain checks",
          },
        },
        {
          icon: "<path d=\"M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5Z\"/><path d=\"M14 3v5h5\"/><path d=\"M12 12v4M12 18.5v.01\"/>",
          title: "Ransomware via Attachments",
          text: "An infected invoice or document installs ransomware on the device once it is opened.",
          fix: {
            label: "How we stop it:",
            text: "attachment sandboxing",
          },
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>",
          title: "Domain Spoofing",
          text: "Forged sender addresses make attacker emails look like they come from your own company.",
          fix: {
            label: "How we stop it:",
            text: "SPF, DKIM & DMARC enforcement",
          },
        },
        {
          icon: "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>",
          title: "Zero-Day Malicious Links",
          text: "URLs that look safe at delivery are weaponized later, after filters have already passed them.",
          fix: {
            label: "How we stop it:",
            text: "time-of-click URL rewriting",
          },
        },
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M14 14h3v3M21 14v.01M17 21h4v-4M14 18v3\"/>",
          title: "QR Code Phishing (Quishing)",
          text: "QR code images hide malicious links that text-based filters cannot read.",
          fix: {
            label: "How we stop it:",
            text: "QR code image scanning",
          },
        },
      ],
    },
    {
      type: "compare",
      head: {
        tag: "Solution Comparison",
        heading: "Managed Email Security vs.\nDefault Platform Baselines",
        highlightLast: 3,
        subhead: "Default, out-of-the-box filtering in cloud platforms handles common spam reliably. However, establishing strong protection against targeted attacks and maintaining your domain reputation requires dedicated, expert oversight from a specialist email security provider.",
      },
      caption: "Capability",
      label: "GS IT Managed Email Security Services compared with default out-of-the-box filtering",
      columns: [
        {
          label: "GS IT Managed Email Security Services",
          badge: "Recommended",
          short: "GS IT Managed",
        },
        {
          label: "Default Out-of-the-Box Filtering Only",
          short: "Default filtering",
        },
      ],
      rows: [
        {
          label: "Phishing Detection",
          values: [
            {
              text: "AI-trained models proactively hunt zero-day and highly targeted campaigns on day one.",
              check: true,
            },
            {
              text: "Static, signature-based baselines miss novel, targeted phishing campaigns without custom tuning.",
            },
          ],
        },
        {
          label: "BEC Protection",
          values: [
            {
              text: "Automatic, continuous lookalike domain analysis and display-name fraud tracking.",
              check: true,
            },
            {
              text: "Limited BEC protection without advanced premium add-on licensing and deep manual policy setups.",
            },
          ],
        },
        {
          label: "Attachment Safety",
          values: [
            {
              text: "Full sandbox detonation isolates unknown, polymorphic threats before delivery.",
              check: true,
            },
            {
              text: "Basic tier checks rely primarily on known file definitions; zero-day malware can pass through undetected.",
            },
          ],
        },
        {
          label: "Domain Authentication",
          values: [
            {
              text: "Hands-on SPF, DKIM, and DMARC setup with continuous enforcement monitoring.",
              check: true,
            },
            {
              text: "DMARC protocol is left unconfigured or in monitor-only mode by default, allowing spoofing risks.",
            },
          ],
        },
        {
          label: "Outbound DLP",
          values: [
            {
              text: "Ready-to-go custom content rules block or encrypt sensitive data leaks instantly.",
              check: true,
            },
            {
              text: "Requires complex data-classification schemas and top-tier enterprise licensing to deploy effectively.",
            },
          ],
        },
        {
          label: "Ongoing Management",
          values: [
            {
              text: "GS IT handles all tuning, policy adjustments, and threat updates with zero client overhead.",
              check: true,
            },
            {
              text: "All manual configuration, alert tracking, and policy upkeep fall entirely on your internal IT staff.",
            },
          ],
        },
      ],
    },
    {
      type: "steps",
      head: {
        tag: "How We Work",
        heading: "Our Email Security\nImplementation Procedures",
        highlightLast: 2,
        subhead: "Our structured transition strategy adapts directly to your live mail architecture without disrupting active operations. Every deployment combines meticulous technical validation with immediate threat defensive alignment.",
      },
      items: [
        {
          number: "01",
          title: "Environment Assessment",
          description: "We audit your mail platform and email server security to identify gaps in current email protection coverage.",
        },
        {
          number: "02",
          title: "Gateway Configuration",
          description: "Your email security gateway is deployed with active anti-spam and sandboxing policies.",
        },
        {
          number: "03",
          title: "Authentication Enforcement",
          description: "SPF, DKIM and DMARC records configured in enforcement mode to stop spoofing.",
        },
        {
          number: "04",
          title: "Policy Tuning & DLP",
          description: "Detection thresholds and data loss rules calibrated to your compliance needs.",
        },
        {
          number: "05",
          title: "Ongoing Management",
          description: "Handling all threat feeds, policy updates and monitoring with zero overhead.",
        },
      ],
    },
    {
      type: "why",
      head: {
        tag: "Why Choose GS IT",
        heading: "Experience That Makes\nEmail Protection Reliable",
        highlightLast: 3,
        subhead: "Deploying email security software is straightforward. What separates email security providers is configuring it correctly for your environment, keeping it updated and managing it ongoing. That is where GS IT focuses, so there is never a gap in protection.",
      },
      lead: {
        value: `${portfolioData.years}+`,
        title: `${portfolioData.years}+ Years of UAE IT Expertise`,
        text: `${portfolioData.years} years of enterprise deployments across Dubai give us deep insight into regional cyber threat patterns.`,
      },
      items: [
        {
          icon: "<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
          title: "24/7 Monitoring & Managed SOC",
          text: "Our round-the-clock security team actively tracks mailbox anomalies to isolate confirmed zero-day attacks early.",
        },
        {
          icon: "<path d=\"M9 2v6M15 2v6\"/><path d=\"M6 8h12v3a6 6 0 0 1-12 0V8Z\"/><path d=\"M12 17v5\"/>",
          title: "Zero-Disruption Onboarding",
          text: "Advanced protection deployed around active Microsoft 365 or hybrid setups without interrupting any mail flows.",
        },
        {
          icon: "<path d=\"M21 12a9 9 0 0 1-15.5 6.2L3 16\"/><path d=\"M3 12A9 9 0 0 1 18.5 5.8L21 8\"/><path d=\"M21 3v5h-5M3 21v-5h5\"/>",
          title: "Continuous Threat Optimization",
          text: "We optimize policy rules routinely, so your mail configuration adapts perfectly to new global weaponization tactics.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6\"/>",
          title: "Dedicated Incident Response Support",
          text: "Clients bypass long technical support queues because our specialist team instantly remediates critical mail alerts.",
        },
      ],
    },
    {
      type: "cta",
      id: "assessment",
      tag: "Free Gap Assessment",
      heading: "Not sure about the email security\nlayer you need?",
      highlightLast: 3,
      text: "Connect with us to assess your current gaps at no cost and outline a practical path to complete email threat protection for your business.",
      button: {
        text: "Book Your Free Assessment",
        href: "#hero-form",
      },
      checks: [
        "Free Gap Assessment Included",
        "Full Inbound & Outbound Defense",
        "Compliance-Aligned Policy Tuning",
        "Managed Locally by UAE Engineers",
      ],
    },
    {
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions on Email\nSecurity Services & Solutions",
        highlightLast: 4,
        subhead: "",
      },
      items: [
        {
          question: "Do GS IT's email security solutions work with our existing Microsoft 365 environment?",
          answer: "Yes. Our email security gateway integrates directly with Microsoft 365 as a smart host or inline deployment without requiring a mail platform migration. Your existing mailboxes and licenses remain untouched while threat coverage improves significantly from day one.",
        },
        {
          question: "We already have Microsoft Defender for Office 365. Why do we need additional email threat protection?",
          answer: "Defender provides a strong core framework for your cloud ecosystem. Adding a specialized email security layer builds a defense-in-depth strategy, introducing sandboxing, advanced impersonation analysis and outbound DLP.",
        },
        {
          question: "What is the typical deployment timeline for an email security solution for a mid-size business in Dubai?",
          answer: "Most deployments complete within three to five business days. Complex environments with multiple domains or on-premise mail servers may require slightly longer for full policy tuning and domain authentication verification, but basic protection is typically active within the first day.",
        },
        {
          question: "Can GS IT implement a secure email encryption service for regulated data like financial records?",
          answer: "Absolutely. We configure both TLS transport-level encryption and S/MIME or policy-based end-to-end encryption for sensitive communication. Outbound DLP rules can automatically trigger encryption when financial data patterns are detected before sending, reducing human error exposure.",
        },
        {
          question: "How does your anti-phishing protection handle targeted spear-phishing that passes known bad-domain checks?",
          answer: "Our email security services combine behavioral analysis with AI-trained models that examine sender reputation patterns and message content simultaneously. This catches personalized spear-phishing campaigns that have never appeared in threat databases, including attacks that use newly registered or compromised domains.",
        },
        {
          question: "We had a BEC incident recently. Can GS IT help us close the specific gap that allowed it through?",
          answer: "Yes. Post-incident reviews are part of our service. We identify exactly which detection controls were bypassed, apply targeted policy fixes and add impersonation-specific rules to prevent recurrence. DMARC enforcement and lookalike domain monitoring are typically deployed as immediate priorities in these scenarios.",
        },
        {
          question: "Does email archiving come included in the email security solution or is it a separate service?",
          answer: "Archiving is available as a bundled or standalone service depending on the vendor platform selected. We typically recommend combining it with the email security gateway for unified management. Archiving configurations support legal hold, e-discovery and compliance audit requirements specific to UAE regulatory obligations.",
        },
        {
          question: "How does DMARC enforcement protect us and what happens if we do not have it in place?",
          answer: "Without DMARC enforcement, anyone can send email that appears to come from your domain. Criminals use this to defraud your customers or suppliers. DMARC in enforcement mode rejects these messages before delivery and delivers daily forensic reports showing where impersonation attempts are originating from.",
        },
        {
          question: "What reporting does GS IT provide to demonstrate that our email security tools are working?",
          answer: "We provide scheduled executive-level threat summary reports alongside detailed dashboards for your IT team. Reports cover blocked threat volumes, top targeted users, quarantine logs and policy enforcement actions, giving you clear evidence of active protection for stakeholders and compliance audits.",
        },
        {
          question: "Can a small business in Dubai afford professional email security services or is this only for enterprise organizations?",
          answer: "GS IT works with businesses of all sizes across Dubai. Leading email security vendors like Sophos and Barracuda offer scalable licensing that makes enterprise-grade email spam protection and threat detection accessible without huge budgets. We scope deployments based on actual user count and risk profile.",
        },
      ],
    },
  ],
  contact: {
    tag: "Contact Us",
    heading: "Stop Email Threats\nBefore They Reach Inboxes",
    text: "Tell us about your mail platform. Our engineers will review your current protection and show where phishing, BEC and spoofing could still get through, with a clear plan to close each gap.",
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
    formId: "hero-form",
    formTitle: "Request a Free Assessment",
    formSub: "Tell us about your mail setup & an engineer will reach out.",
    select: {
      name: "platform",
      label: "Mail platform",
      options: ["Microsoft 365", "Google Workspace", "On-premise Exchange", "Hybrid", "Other / not sure"],
    },
    submit: "Request a Free Assessment",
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
      "@id": `${SITE}/email-security#webpage`,
      url: `${SITE}/email-security`,
      name: "Email Security Solution & Services Provider in Dubai | GS IT",
      description: "GS IT is an email security provider in Dubai offering managed email security services, email security gateway & encryption solutions that stop phishing, BEC & ransomware.",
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
        url: `${SITE}/assets/images/cybersecurity/email-security/email-banner.webp`,
        width: 1672,
        height: 941,
      },
      breadcrumb: {
        "@id": `${SITE}/email-security#breadcrumb`,
      },
      about: {
        "@id": `${SITE}/email-security#service`,
      },
      mainEntity: {
        "@id": `${SITE}/email-security#service`,
      },
      publisher: {
        "@id": `${SITE}/#organization`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/email-security#breadcrumb`,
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
          name: "Email Security",
          item: `${SITE}/email-security`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/email-security#service`,
      name: "Email Security Solutions in Dubai",
      serviceType: "Email Security Services",
      url: `${SITE}/email-security`,
      description: "Managed email security solution including email security gateway, anti-phishing, BEC defense, attachment sandboxing, email encryption, SPF/DKIM/DMARC enforcement, outbound DLP and email continuity.",
      image: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/cybersecurity/email-security/email-banner.webp`,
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
        "@id": `${SITE}/email-security#webpage`,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Email security solutions",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Email Security Gateway",
              description: "Our email gateway solution filters inbound and outbound traffic at the perimeter, strengthening email server security before messages reach your users.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Anti-Phishing Detection",
              description: "AI-trained models catch zero-day phishing and spear phishing campaigns bypassing signature-based filters.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "BEC & Impersonation Defense",
              description: "Header analysis and lookalike domain detection flag executive impersonation and vendor fraud attempts.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Attachment Sandboxing",
              description: "Suspicious files are detonated in isolation, blocking ransomware hidden inside documents and archives.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Email Encryption Solutions",
              description: "TLS and S/MIME protocols protect sensitive correspondence in transit and enforce compliance regulations.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "SPF / DKIM / DMARC Enforcement",
              description: "Domain authentication stops attackers from spoofing your brand to defraud customers or supply chains.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Outbound DLP",
              description: "Policy rules scan outgoing emails for sensitive data, triggering blocks to prevent accidental leakage.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Email Continuity & Archiving",
              description: "Mail flows uninterrupted during outages while archiving retains compliance records for legal audits.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Threat Monitoring & Reporting",
              description: "Dashboards and automated reports give IT teams full visibility into blocked attacks and policy activity.",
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
          name: "Mobile Device Management Services in Dubai",
          url: `${SITE}/device-management-solutions`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/email-security#faq`,
      isPartOf: {
        "@id": `${SITE}/email-security#webpage`,
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "Do GS IT's email security solutions work with our existing Microsoft 365 environment?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our email security gateway integrates directly with Microsoft 365 as a smart host or inline deployment without requiring a mail platform migration. Your existing mailboxes and licenses remain untouched while threat coverage improves significantly from day one.",
          },
        },
        {
          "@type": "Question",
          name: "We already have Microsoft Defender for Office 365. Why do we need additional email threat protection?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Defender provides a strong core framework for your cloud ecosystem. Adding a specialized email security layer builds a defense-in-depth strategy, introducing sandboxing, advanced impersonation analysis and outbound DLP.",
          },
        },
        {
          "@type": "Question",
          name: "What is the typical deployment timeline for an email security solution for a mid-size business in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most deployments complete within three to five business days. Complex environments with multiple domains or on-premise mail servers may require slightly longer for full policy tuning and domain authentication verification, but basic protection is typically active within the first day.",
          },
        },
        {
          "@type": "Question",
          name: "Can GS IT implement a secure email encryption service for regulated data like financial records?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Absolutely. We configure both TLS transport-level encryption and S/MIME or policy-based end-to-end encryption for sensitive communication. Outbound DLP rules can automatically trigger encryption when financial data patterns are detected before sending, reducing human error exposure.",
          },
        },
        {
          "@type": "Question",
          name: "How does your anti-phishing protection handle targeted spear-phishing that passes known bad-domain checks?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Our email security services combine behavioral analysis with AI-trained models that examine sender reputation patterns and message content simultaneously. This catches personalized spear-phishing campaigns that have never appeared in threat databases, including attacks that use newly registered or compromised domains.",
          },
        },
        {
          "@type": "Question",
          name: "We had a BEC incident recently. Can GS IT help us close the specific gap that allowed it through?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Post-incident reviews are part of our service. We identify exactly which detection controls were bypassed, apply targeted policy fixes and add impersonation-specific rules to prevent recurrence. DMARC enforcement and lookalike domain monitoring are typically deployed as immediate priorities in these scenarios.",
          },
        },
        {
          "@type": "Question",
          name: "Does email archiving come included in the email security solution or is it a separate service?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Archiving is available as a bundled or standalone service depending on the vendor platform selected. We typically recommend combining it with the email security gateway for unified management. Archiving configurations support legal hold, e-discovery and compliance audit requirements specific to UAE regulatory obligations.",
          },
        },
        {
          "@type": "Question",
          name: "How does DMARC enforcement protect us and what happens if we do not have it in place?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Without DMARC enforcement, anyone can send email that appears to come from your domain. Criminals use this to defraud your customers or suppliers. DMARC in enforcement mode rejects these messages before delivery and delivers daily forensic reports showing where impersonation attempts are originating from.",
          },
        },
        {
          "@type": "Question",
          name: "What reporting does GS IT provide to demonstrate that our email security tools are working?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "We provide scheduled executive-level threat summary reports alongside detailed dashboards for your IT team. Reports cover blocked threat volumes, top targeted users, quarantine logs and policy enforcement actions, giving you clear evidence of active protection for stakeholders and compliance audits.",
          },
        },
        {
          "@type": "Question",
          name: "Can a small business in Dubai afford professional email security services or is this only for enterprise organizations?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "GS IT works with businesses of all sizes across Dubai. Leading email security vendors like Sophos and Barracuda offer scalable licensing that makes enterprise-grade email spam protection and threat detection accessible without huge budgets. We scope deployments based on actual user count and risk profile.",
          },
        },
      ],
    },
  ],
};
