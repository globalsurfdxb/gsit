import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /identity-and-access-management-solutions. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} and {years} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "identity-and-access-management-solutions",
  hero: {
    tag: "IAM & MFA Solutions · Dubai, UAE · Since 2013",
    heading: "Identity & Access Management Solutions \n with MFA & SSO",
    highlightLast: 3,
    description: "GS IT deploys identity and access management, multi-factor authentication and single sign-on that verify every user across cloud and on-premises systems for businesses across the UAE.",
    backgroundImage: "/assets/images/identity-and-access-management-solutions/iam-banner.jpg",
    backgroundImageAlt: "Employee approving a sign-in request on a smartphone with the matching number shown on a laptop",
    mobbanner: "/assets/images/identity-and-access-management-solutions/iam-mob-banner.jpg",
    buttons: [
      {
        text: "Book an Access Review",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#ia-quote",
        hideUrl: true,
      },
      {
        text: "View IAM & MFA Solutions",
        icon: "ArrowRight",
        bgButton: "bg-white",
        dark: false,
        href: "#ia-solutions",
        hideUrl: true,
      },
    ],
    points: [
      {
        value: "{years}+ Years",
        desc: "Securing UAE Businesses",
      },
      {
        value: "MFA + SSO",
        desc: "One Verified Sign-In",
      },
      {
        value: "Cloud & On-Prem",
        desc: "Entra ID and Active Directory",
      },
      {
        value: "UAE-Wide",
        desc: "On-Site Deployment Coverage",
      },
    ],
  },
  sections: [
    {
      id: "ia-overview",
      type: "overview",
      head: {
        tag: "Overview",
        heading: "A Layered Approach\nto Verified Access",
        highlightLast: 3,
        subhead: "",
      },
      paragraphs: [
        "Identity and access management (IAM) is a set of policies and tools that confirms who each user is and controls which systems they can reach. Multi-factor authentication (MFA) adds a second check, such as an app approval or a security key, so a stolen password alone doesn’t open an account. Single sign-on (SSO) lets that one verified login carry across Microsoft 365, your ERP and your cloud apps. GS IT brings this discipline to businesses across Dubai and the wider UAE and makes sure every access request lines up with what a user is actually authorized to use.",
      ],
      callout: {
        text: "Our role is to design and configure identity and access management systems based on how your teams log in day to day. We survey your directories and applications, map roles to Active Directory groups, configure MFA and SSO policies, test them with a pilot group and hand over documented settings. That means connecting single sign-on and multi-factor authentication into one identity and access management system instead of a set of disconnected logins.",
      },
      image: {
        src: "/assets/images/identity-and-access-management-solutions/iam-overview-sign-in.webp",
        alt: "Employee confirming a fingerprint sign-in on a smartphone",
        width: 1600,
        height: 1200,
      },
    },
    {
      id: "ia-problem",
      type: "threats",
      head: {
        tag: "The problem",
        heading: "The Risks of Skipping\nAccess Management",
        highlightLast: 2,
        subhead: "Without structured identity and access management and MFA, small access gaps may turn into real exposure.",
      },
      items: [
        {
          title: "Account Sprawl",
          text: "Unused and orphaned accounts pile up quietly, and each one becomes a possible entry point.",
        },
        {
          title: "Password-Only Logins",
          text: "Microsoft 365, email and VPN accounts protected by a password alone can fall to a single phishing email.",
        },
        {
          title: "MFA Prompt Fatigue",
          text: "Repeated fake push prompts wear users down until someone taps Approve just to stop the alerts.",
        },
        {
          title: "Compliance Exposure",
          text: "Weak access records make it difficult to prove who could reach sensitive data and when.",
        },
        {
          title: "Operational Drag",
          text: "IT staff lose real hours each week resetting passwords and manually granting basic access.",
        },
        {
          title: "Credential Theft",
          text: "A single leaked password can open every system still tied to that one unmanaged login.",
        },
      ],
    },
    {
      id: "ia-pillars",
      type: "cards",
      columns: 4,
      head: {
        tag: "IAM fundamentals",
        heading: "The Four Pillars Behind\nEvery IAM System",
        highlightLast: 3,
        subhead: "Identity and access management in cyber security rests on four functions working together at all times.",
      },
      items: [
        {
          icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"11\" r=\"2.2\"/><path d=\"M5.5 16a3.5 3.5 0 0 1 7 0M14 10h4M14 13h3\"/>",
          title: "Identity Administration",
          text: "Creates and retires digital identities as people join, change roles, or leave.",
        },
        {
          icon: "Lock",
          title: "Authentication",
          text: "Confirms that a person logging in is who they claim to be before granting access.",
        },
        {
          icon: "ShieldCheck",
          title: "Authorization",
          text: "Decides which systems and data a verified user is allowed to reach, and at what level.",
        },
        {
          icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>",
          title: "Auditing",
          text: "Logs every access event so activity can be reviewed during audits or investigations.",
        },
      ],
    },
    {
      id: "ia-factors",
      type: "factors",
      head: {
        tag: "MFA fundamentals",
        heading: "The Three Factors Behind\nMulti-Factor Authentication",
        highlightLast: 2,
        subhead: "MFA asks for proof from at least two different categories, so one stolen secret isn’t enough.",
      },
      items: [
        {
          icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3M12 14v3\"/>",
          title: "Something",
          muted: "You Know",
          text: "A password or PIN, the factor attackers steal most often through phishing and reused credentials.",
        },
        {
          icon: "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2\"/><path d=\"M11 18h2\"/>",
          title: "Something",
          muted: "You Have",
          text: "A phone running an authenticator app, a hardware token or a FIDO2 security key.",
          dark: true,
        },
        {
          icon: "<path d=\"M12 11v4M8.5 7.5A5 5 0 0 1 17 11v2M7 11a5 5 0 0 0 .5 2.2M12 7a4 4 0 0 0-4 4v1c0 2 .6 3.9 1.6 5.5M16 14c0 2.4-.6 4.3-1.4 6\"/>",
          title: "Something",
          muted: "You Are",
          text: "A fingerprint or face scan, checked on the device itself and never sent to the server.",
        },
      ],
      rule: "A second password or a security question is still the same factor, so it doesn’t count as MFA.",
    },
    {
      id: "ia-methods",
      type: "methods",
      head: {
        tag: "MFA methods & SSO",
        heading: "Multi-Factor Authentication\nMethods & Where SSO Fits",
        highlightLast: 5,
        subhead: "SSO cuts the number of logins, and MFA makes the one login that remains much harder to fake.",
      },
      lede: "With SSO, users sign in once to an identity provider such as Microsoft Entra ID, which then vouches for them to each connected app over SAML 2.0 or OpenID Connect. That single login becomes the key to everything, so we always put MFA in front of it. Without MFA, SSO concentrates risk on one password. With weak MFA, it concentrates risk on one text message.",
      caption: "MFA methods differ in how well they hold up against phishing. We match the method to the user and the risk:",
      label: "MFA methods compared by phishing resistance",
      columns: [
        "MFA method",
        "How it works",
        "Phishing resistance",
        "Where we use it",
      ],
      rows: [
        {
          method: "SMS or email code",
          how: "A one-time code arrives by text or email",
          level: {
            text: "Low",
            tone: "low",
          },
          detail: "Codes can be phished or redirected through a SIM swap",
          use: "Fallback only",
        },
        {
          method: "Authenticator app code (TOTP)",
          how: "The app shows a new six-digit code every 30 seconds",
          level: {
            text: "Low to medium",
            tone: "low",
          },
          detail: "A fake login page can still capture the code",
          use: "Where push approval isn’t available",
        },
        {
          method: "Push approval with number matching",
          how: "The user types the number shown on screen into the app",
          level: {
            text: "Medium",
            tone: "mid",
          },
          detail: "Blocks blind approvals, not real-time phishing proxies",
          use: "Default for most staff",
        },
        {
          method: "Hardware OATH token",
          how: "A keyring device shows a rotating code",
          level: {
            text: "Low to medium",
            tone: "low",
          },
          detail: "The same as app codes",
          use: "Staff who can’t use a personal phone",
        },
        {
          method: "FIDO2 security key or passkey",
          how: "The key signs the login only for the genuine site’s domain",
          level: {
            text: "High",
            tone: "high",
          },
          detail: "A look-alike domain gets nothing it can reuse",
          use: "Admins, finance teams & executives",
        },
        {
          method: "Windows Hello for Business or certificate-based sign-in",
          how: "The login is tied to the laptop’s TPM chip plus a PIN or biometric",
          level: {
            text: "High",
            tone: "high",
          },
          use: "Managed company laptops",
        },
      ],
    },
    {
      id: "ia-solutions",
      type: "cards",
      head: {
        tag: "IAM & MFA solutions",
        heading: "Managing Digital Identities\n& System Access",
        highlightLast: 3,
        subhead: "Identity and access management tools that secure sign-ins and close open access points every day.",
      },
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 3v6M12 15v6M3 12h6M15 12h6\"/><circle cx=\"12\" cy=\"3\" r=\"1\"/><circle cx=\"12\" cy=\"21\" r=\"1\"/><circle cx=\"3\" cy=\"12\" r=\"1\"/><circle cx=\"21\" cy=\"12\" r=\"1\"/>",
          title: "Single Sign-On (SSO)",
          text: "One login that carries a verified identity across every application without repeated sign-ins.",
        },
        {
          icon: "<rect x=\"3\" y=\"10\" width=\"10\" height=\"10\" rx=\"2\"/><path d=\"M5.5 10V8a2.5 2.5 0 0 1 5 0v2\"/><rect x=\"15\" y=\"4\" width=\"6\" height=\"11\" rx=\"1.5\"/><path d=\"M17.5 12.5h1\"/>",
          title: "Multi-Factor Authentication (MFA)",
          text: "A second verification step beyond passwords that blocks access even after credentials leak.",
        },
        {
          icon: "<circle cx=\"9\" cy=\"9\" r=\"4\"/><path d=\"M3 21v-1a6 6 0 0 1 9-5.2\"/><circle cx=\"18\" cy=\"15\" r=\"2.5\"/><path d=\"M18 17.5V22M18 20h2\"/>",
          title: "Phishing-Resistant & Passwordless MFA",
          text: "FIDO2 security keys, passkeys and Windows Hello tie each login to the real site, so phishing pages fail.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/><path d=\"M9.5 10.5V9a2.5 2.5 0 0 1 5 0v1.5\"/><rect x=\"9\" y=\"10.5\" width=\"6\" height=\"3.5\" rx=\".8\"/>",
          title: "MFA for VPN, RDP & Legacy Apps",
          text: "RADIUS and agent-based connectors add MFA to VPN gateways, RDP servers and older apps without SAML support.",
        },
        {
          icon: "<path d=\"M4 6h10M4 12h7M4 18h10\"/><circle cx=\"17\" cy=\"6\" r=\"2\"/><circle cx=\"14\" cy=\"12\" r=\"2\"/><circle cx=\"17\" cy=\"18\" r=\"2\"/>",
          title: "Conditional Access Policies",
          text: "Sign-in rules weigh user, device health and location before allowing access or asking for another factor.",
        },
        {
          icon: "<path d=\"M3 12a9 9 0 1 0 3-6.7L3 8\"/><path d=\"M3 3v5h5\"/><path d=\"M12 8v4l3 2\"/>",
          title: "Self-Service Password Reset",
          text: "Staff reset forgotten passwords themselves after an MFA check, which takes those tickets off your helpdesk.",
        },
        {
          icon: "<path d=\"M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z\"/>",
          title: "Identity Governance",
          text: "Rules that decide who gets access to what and pull that access back the moment a role changes.",
        },
        {
          icon: "Network",
          title: "Directory Services & Hybrid Identity",
          text: "A central directory that every application checks before granting entry, synced between Active Directory and Entra ID.",
        },
        {
          icon: "Globe",
          title: "Customer Identity Management",
          text: "Customer identity and access management for logins on client portals and public-facing apps.",
        },
      ],
      note: "Admin password vaulting, session recording and just-in-time admin rights are covered on our Privileged Access Management (PAM) page. VPN and ZTNA design is covered on our Secure Remote Access page.",
      noteLinks: [
        {
          text: "Privileged Access Management (PAM) page",
          href: "/privileged-access-management-dubai",
        },
        {
          text: "Secure Remote Access page",
          href: "/secure-remote-access-dubai",
        },
      ],
    },
    {
      id: "ia-capabilities",
      type: "cards",
      iconLeft: true,
      tint: true,
      head: {
        tag: "Core capabilities",
        heading: "Technologies Determining\nAccess Decisions",
        highlightLast: 2,
        subhead: "Every approved login has already passed through several of these checks in the background.",
      },
      items: [
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 9h4M7 13h10M7 16h6\"/><circle cx=\"16\" cy=\"9\" r=\"1.5\"/>",
          title: "Role-Based Access Control",
          text: "System access links directly to an employee’s job title for cleaner management.",
        },
        {
          icon: "<path d=\"M4 7h16M4 12h16M4 17h16\"/><circle cx=\"8\" cy=\"7\" r=\"2\" fill=\"#fff\"/><circle cx=\"15\" cy=\"12\" r=\"2\" fill=\"#fff\"/><circle cx=\"10\" cy=\"17\" r=\"2\" fill=\"#fff\"/>",
          title: "Attribute-Based Access Control",
          text: "Entry decisions evaluate live variables like department, device type, or location at every sign-in.",
        },
        {
          icon: "Zap",
          title: "Adaptive Authentication",
          text: "Login checks tighten automatically when a request looks unusual, such as a new country or an unmanaged device.",
        },
        {
          icon: "<path d=\"M20 11a8 8 0 0 0-14.3-4.5L4 8\"/><path d=\"M4 3v5h5\"/><path d=\"M4 13a8 8 0 0 0 14.3 4.5L20 16\"/><path d=\"M20 21v-5h-5\"/>",
          title: "Automated Provisioning",
          text: "HR updates trigger account creation or removal through SCIM, the standard user-sync protocol for cloud apps.",
        },
        {
          icon: "Link",
          title: "SAML & OpenID Connect Federation",
          text: "SAML 2.0 and OpenID Connect carry one verified login to Microsoft 365, ERP and SaaS apps.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 10h2v4M12 10h2.5v2H12v2h2.5M18 10h-1.5v4H18M16.5 12H18\"/>",
          title: "Number Matching for Push MFA",
          text: "Push prompts show a code the user must enter, which blocks blind approvals of fake prompts.",
        },
        {
          icon: "Ban",
          title: "Legacy Authentication Blocking",
          text: "Older protocols like POP, IMAP and basic SMTP skip MFA, so policy blocks them after cutover.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M7 13l2 2-2 2M12 17h5\"/>",
          title: "Centralized Policy Management",
          text: "Control and update sign-in policy for every connected application from one admin console.",
        },
        {
          icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>",
          title: "Sign-In Audit Logs",
          text: "Every sign-in, MFA challenge and policy decision gets logged with user, device, location and result.",
        },
      ],
    },
    {
      id: "ia-approach",
      type: "steps",
      head: {
        tag: "Our approach",
        heading: "How We Roll Out\nIAM, MFA & SSO",
        highlightLast: 4,
        subhead: "Policies get designed and tested on a pilot group before any user gets blocked or any new license is bought.",
      },
      items: [
        {
          number: "01",
          title: "Assess",
          description: "We map your directories, applications, sign-in methods and current licenses before you buy any new license or token.",
        },
        {
          number: "02",
          title: "Design",
          description: "We set roles, Conditional Access rules, MFA methods and break-glass emergency accounts on paper, then agree them with you.",
        },
        {
          number: "03",
          title: "Pilot",
          description: "IT and a small user group run the new sign-in flow first, so problems surface before company-wide rollout.",
        },
        {
          number: "04",
          title: "Enforce",
          description: "MFA and SSO switch on in waves, usually outside business hours, with report-only mode before enforcement.",
        },
        {
          number: "05",
          title: "Handover",
          description: "We test joiner, mover and leaver flows, then hand over policy documentation and admin runbooks.",
        },
        {
          number: "06",
          title: "Support",
          description: "Ongoing policy changes and monitoring continue only under an AMC or managed services contract.",
        },
      ],
    },
    {
      id: "ia-handover",
      type: "own",
      head: {
        tag: "After handover",
        heading: "What You Own\nvs What We Manage",
        highlightLast: 4,
        subhead: "Every deployment ends with a tested handover. Ongoing management depends on your support contract.",
      },
      cards: [
        {
          icon: "<circle cx=\"8\" cy=\"15\" r=\"4\"/><path d=\"m10.8 12.2 8.2-8.2M16 7l2 2M14 9l2 2\"/>",
          title: "What you own",
          checks: [
            "The identity platform tenant and its admin accounts",
            "License subscriptions for Microsoft, Fortinet or Cisco Duo",
            "Policy documentation, role maps and admin runbooks",
            "Break-glass account credentials, held by your named owners",
          ],
        },
        {
          icon: "ShieldCheck",
          title: "What we manage",
          badge: "AMC or managed services only",
          dark: true,
          checks: [
            "Policy changes as roles and applications change",
            "Onboarding new applications to SSO",
            "Review of risky sign-ins and MFA alerts",
            "MFA enrollment support for new staff",
          ],
        },
      ],
    },
    {
      id: "ia-platforms",
      type: "providers",
      cols: 3,
      head: {
        tag: "Technology partners",
        heading: "Identity Platforms\nWe Deploy",
        highlightLast: 2,
        subhead: "We size the platform to your directory, licenses and applications, then deploy and configure it.",
      },
      cards: [
        {
          logo: {
            src: "/assets/images/identity-and-access-management-solutions/logo-microsoft.webp",
            alt: "Microsoft logo",
            width: 188,
            height: 40,
          },
          vendor: "Microsoft",
          title: "Microsoft Entra ID",
          blocks: [
            {
              text: "SSO, Conditional Access and passwordless sign-in for businesses already running on Microsoft 365.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/identity-and-access-management-solutions/logo-fortinet.webp",
            alt: "Fortinet logo",
            width: 354,
            height: 40,
          },
          vendor: "Fortinet",
          title: "Fortinet FortiAuthenticator & FortiToken",
          blocks: [
            {
              text: "On-premises MFA, RADIUS and SAML for FortiGate firewalls, VPN and network devices.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/identity-and-access-management-solutions/logo-cisco.webp",
            alt: "Cisco logo",
            width: 76,
            height: 40,
          },
          vendor: "Cisco",
          title: "Cisco Duo",
          blocks: [
            {
              text: "Push MFA and device checks for Windows logon, RDP and mixed-vendor environments.",
            },
          ],
        },
      ],
    },
    {
      id: "ia-sms",
      type: "proc",
      proc: {
        image: {
          src: "/assets/images/identity-and-access-management-solutions/iam-access-review-meeting.webp",
          alt: "IT team reviewing sign-in and MFA settings together on screen",
          width: 1400,
          height: 1150,
        },
        heading: {
          text: "Still Sending\nMFA Codes by SMS?",
          highlightLast: 4,
        },
        text: "We review your current sign-in methods and show which accounts still rely on a password or a text message alone. You get a written plan before any license is bought.",
        buttons: [
          {
            text: "Book an Access Review",
            shortText: "Book a Review",
            href: "#ia-quote",
            outline: false,
            hideUrl: true,
          },
        ],
      },
    },
    {
      id: "ia-why",
      type: "why",
      head: {
        tag: "Why choose us",
        heading: "Securing Identity & Access\nAcross Your Enterprise",
        highlightLast: 3,
        subhead: "What shapes our identity and access management approach for businesses operating across the UAE.",
      },
      lead: {
        icon: "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m8.5 14-1.5 7 5-3 5 3-1.5-7\"/>",
        value: "14+",
        title: "Years of Security Expertise",
        text: "Our engineers have run UAE network and security projects for {years}+ years, including directory and firewall integration.",
      },
      items: [
        {
          icon: "Zap",
          title: "Rollouts Without Disruption",
          text: "We deploy behind the scenes, testing policies in report-only mode before any user gets blocked.",
        },
        {
          icon: "<path d=\"M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z\"/>",
          title: "Vendor-Neutral Integrations",
          text: "We recommend the platform that fits your directory and licenses, not the one that suits our margin.",
        },
        {
          icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>",
          title: "Compliance-Aware Services",
          text: "Access policies and logs get mapped to UAE data protection rules and the controls your auditors check.",
        },
        {
          icon: "Network",
          title: "Access Scoped to Your Structure",
          text: "We align user access rights with real-world internal reporting lines and daily duties.",
        },
      ],
    },
    {
      id: "ia-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions on Identity\n& Access Management Solutions",
        highlightLast: 4,
        subhead: "",
      },
      items: [
        {
          question: "SSO or MFA: which does a business need first?",
          answer: "Most businesses need both SSO and MFA, because SSO reduces how many passwords people use while MFA makes each sign-in harder to fake. If IT spends hours each week on password resets across many SaaS apps, SSO usually brings the quickest relief. If email or VPN accounts face the internet with passwords only, MFA should come first. SSO without MFA carries real risk, since one stolen password then opens every connected app. We usually switch on MFA for Microsoft 365 and remote access in the first phase, then add SSO apps in waves.",
          links: [
            { text: "Microsoft 365", href: "/microsoft-365" },
            { text: "remote access", href: "/secure-remote-access-dubai" },
          ],
        },
        {
          question: "How much does an identity & access management system cost for a UAE business?",
          answer: "Most of the cost of an identity and access management system comes from the number of users, the licensing platform and the number of applications to connect. A small business connecting a handful of cloud applications pays far less than an enterprise managing hundreds of internal systems. Licensing matters early: Conditional Access in Microsoft Entra ID needs P1 licenses, which Microsoft 365 Business Premium already includes. Hardware security keys or tokens add a one-time cost per user when the design calls for them. GS IT gives a fixed project scope only after the initial access review, because that review shows what you already own.",
          links: [
            { text: "Microsoft Entra ID", href: "/microsoft-entra" },
            { text: "Microsoft 365 Business Premium", href: "/microsoft-365-pricing-plans" },
          ],
        },
        {
          question: "How long does an IAM & MFA rollout take?",
          answer: "Most IAM and MFA rollouts for a mid-size business take three to six weeks from discovery through to go-live. Timeframes stretch or shrink depending on how many applications and directories need to connect to the new identity platform. Discovery and policy design happen first, so the system gets configured around real roles before enforcement begins. MFA goes live in waves, with a pilot group and report-only mode before every user gets prompted. Businesses with a simpler environment often move through the process faster than this average.",
        },
        {
          question: "Is SMS still safe to use for MFA?",
          answer: "No, SMS codes are the weakest MFA option, though they still beat a password alone. Text-message codes can be captured on a fake login page or redirected to an attacker’s phone through a SIM swap. The Central Bank of the UAE (CBUAE) Notice 2025/3057 required licensed financial institutions to phase out SMS and email OTP for customer authentication by March 31, 2026. For staff logins, we set authenticator app push with number matching as the default and keep SMS only as a fallback for users with no other option. Admins and finance teams get FIDO2 security keys or passkeys, which a look-alike site can’t reuse.",
        },
        {
          question: "What if some staff can’t use a smartphone for MFA?",
          answer: "Most businesses cover staff without a smartphone with a hardware token or a FIDO2 security key. Hardware OATH tokens show a rotating code on a small keyring device, and both FortiToken and Microsoft Entra ID support them. FIDO2 keys plug into a USB port or tap over NFC and work without a phone at all. On managed company laptops, Windows Hello for Business uses the laptop’s own TPM chip with a PIN or fingerprint. Shared kiosks and front-desk PCs need their own policy, which we agree during the design step, because tokens add a one-time cost per user.",
        },
        {
          question: "Is MFA required for compliance in the UAE?",
          answer: "No, UAE law doesn’t name MFA as a requirement for every private business, but the frameworks that apply to regulated sectors expect strong authentication and clear access records. UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL) requires appropriate technical and organizational security measures, and MFA with access logs is one of the most direct ways to show them. The UAE Information Assurance Regulation, issued through TDRA, has an access control family (T5) for government entities and critical infrastructure operators. Dubai Government entities and critical non-government entities follow the Dubai Electronic Security Center (DESC) Information Security Regulation, which has its own access management domain. DIFC and ADGM free zones have separate data protection laws, so we check which rules apply to you before designing policies.",
        },
        {
          question: "Can we keep our existing Active Directory, tokens & firewalls?",
          answer: "Yes, most existing Active Directory domains stay in place and become the source of identity for the new platform. We sync Active Directory to Microsoft Entra ID or connect it to FortiAuthenticator over LDAP, so users keep their current usernames. Existing hardware tokens can carry over if they support the OATH TOTP or HOTP standard and the new platform accepts them. FortiGate firewalls already in place can send VPN and admin logins for MFA over RADIUS or SAML. We check directory health, firmware versions and current license terms first, because outdated firmware sometimes blocks the integration.",
          links: [
            { text: "FortiGate firewalls", href: "/fortinet-partner-in-dubai" },
          ],
        },
        {
          question: "Does MFA work with VPN, RDP & older applications?",
          answer: "It can, if the VPN gateway, server or application supports RADIUS, SAML or an MFA agent. Most current firewall VPNs, including FortiGate, accept MFA through RADIUS or SAML without replacing the firewall. RDP and Windows logons get MFA through an agent such as Cisco Duo for Windows Logon, while the Microsoft Entra NPS extension adds it to RADIUS-based VPNs and RD Gateway. Older applications that only accept a plain username and password may need an application proxy or an upgrade before MFA can apply.",
          links: [
            { text: "VPN gateway", href: "/secure-remote-access-dubai" },
            { text: "Cisco Duo", href: "/cisco-partner-dubai" },
          ],
        },
        {
          question: "Does an IAM system replace a firewall or antivirus software?",
          answer: "No, an IAM system works alongside a firewall and antivirus software rather than replacing them. A firewall and antivirus software defend the network and devices against outside threats before they get in. Identity and access management instead controls what happens when someone signs in with valid credentials, including stolen ones. MFA on Microsoft 365 and the VPN means a phished password isn’t enough on its own, even when the firewall sees nothing unusual. Since many breaches now involve stolen or misused accounts rather than external attacks alone, these layers work best together.",
          links: [
            { text: "firewall", href: "/next-generation-firewall" },
            { text: "antivirus software", href: "/endpoint-security" },
          ],
        },
        {
          question: "Does GS IT manage the IAM system after deployment is complete?",
          answer: "Yes, GS IT manages the IAM system after deployment, but only for clients under a managed services or AMC contract. A standard deployment project ends with a tested handover and full documentation, including Conditional Access policies, role maps and break-glass account procedures. Businesses without an ongoing contract manage day-to-day policy changes internally using this documentation. Clients who want continued support can add one of our AMC support plans at any stage.",
          links: [
            { text: "managed services", href: "/managed-it-services-dubai" },
            {
              text: "AMC support plans",
              href: "/it-amc-dubai",
            },
          ],
        },
      ],
    },
  ],
  cta: {
    id: "ia-quote",
    image: "/assets/images/identity-and-access-management-solutions/iam-hero-key-cabinet.webp",
    narrowForm: true,
    tag: "",
    heading: "Book an\nAccess Review",
    highlightLast: 2,
    lead: "",
    steps: [
      "Full Identity & Access Review",
      "Clear Policy Recommendation",
      "Transparent Project Scope",
      "Fast Response from Local Engineers",
    ],
    contacts: [
      {
        href: "{phone_href}",
        text: "{phone}",
      },
      {
        href: "mailto:hello@gs-it.ae",
        text: "hello@gs-it.ae",
      },
    ],
    formTitle: "Book an Access Review",
    formSub: "Tell us how your teams sign in today and we’ll come back with a written plan.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "MFA rollout",
        "Single sign-on (SSO)",
        "Phishing-resistant or passwordless MFA",
        "MFA for VPN, RDP or legacy apps",
        "Full IAM review",
        "Other",
      ],
    },
    messageLabel: "Tell us about your environment",
    messagePlaceholder: "About 150 users, Microsoft 365 Business Premium, FortiGate VPN, SMS codes today…",
    submit: "Book an Access Review",
  },
});

export default data;
