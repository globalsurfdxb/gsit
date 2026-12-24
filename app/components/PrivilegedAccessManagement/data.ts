import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /privileged-access-management-dubai. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} and {years} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "privileged-access-management-dubai",
  hero: {
    tag: "Privileged Access Management · Dubai, UAE",
    heading: "Privileged Access Management (PAM)\nSolutions in Dubai",
    highlightLast: 3,
    description: "GS IT helps businesses across the UAE control admin access: passwords stay in a secure vault, admin rights are given only when needed, and every privileged session is recorded.",
    backgroundImage: "/assets/images/privileged-access-management-dubai/pam-hero.webp",
    backgroundImageAlt: "Two IT engineers reviewing privileged account activity on a monitor",
    mobbanner: "/assets/images/privileged-access-management-dubai/Collaborative.jpg",
    mobbannerAlt: "Two IT engineers reviewing privileged account activity on a monitor",
    buttons: [
      {
        text: "Book a Privileged Access Review",
        shortText: "Book a Review",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#ia-quote",
      },
      {
        text: "View PAM Solutions",
        icon: "ArrowRight",
        bgButton: "bg-white",
        dark: false,
        href: "#ia-solutions",
      },
    ],
    points: [
      {
        value: "{years}+ Years",
        desc: "Securing UAE Businesses",
      },
      {
        value: "On-Demand",
        desc: "Admin Rights That Auto-Expire",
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
        heading: "Admin Accounts Hold the Keys\nPAM Decides Who Uses Them",
        highlightLast: 5,
        subhead: "",
      },
      paragraphs: [
        "Privileged access management (PAM) is a set of tools and rules that controls the accounts with admin rights: domain admins, server root accounts, firewall admin logins, database owners and service accounts. Instead of staff knowing these passwords, a PAM vault holds them, opens access for a set task and time, and changes the password afterward. Privileged sessions can be recorded, so you can see what was changed and by whom. PAM sits inside identity and access management, and everyday staff sign-in and MFA are covered on our IAM & MFA page.",
      ],
      paragraphLinks: [
        {
          text: "IAM & MFA page",
          href: "/identity-and-access-management-solutions",
        },
      ],
      callout: {
        text: "The work starts with a hunt for admin passwords: in scheduled tasks, old scripts, shared spreadsheets and vendor accounts nobody disabled. From there, GS IT builds the vault, sets who can request which rights and who approves, connects your servers and network devices, and turns on recording for the sessions your auditors care about.",
      },
      image: {
        src: "/assets/images/privileged-access-management-dubai/pam-overview-vault-request.webp",
        alt: "Engineer with a laptop overseeing server racks in a data center",
        width: 1600,
        height: 1200,
      },
    },
    {
      id: "ia-problem",
      type: "threats",
      head: {
        tag: "The problem",
        heading: "Unmanaged Admin Accounts\nTurn Small Breaches Into Big Ones",
        highlightLast: 6,
        subhead: "Attackers who land on one laptop go looking for admin credentials, because those open everything else.",
      },
      items: [
        {
          title: "Shared Admin Passwords",
          text: "One domain admin password known by five people can’t be traced back to any one of them.",
        },
        {
          title: "Standing Admin Rights",
          text: "IT staff hold full admin rights all day, though most tasks need them for minutes.",
        },
        {
          title: "Forgotten Service Accounts",
          text: "Service account passwords sit unchanged for years inside scripts, scheduled tasks and app config files.",
        },
        {
          title: "Vendor Access Without Oversight",
          text: "Support vendors log in to servers with permanent accounts, and nobody sees what they change.",
        },
        {
          title: "Same Local Admin Password Everywhere",
          text: "One reused local admin password lets an attacker move from one laptop to the rest of your devices.",
        },
        {
          title: "No Record of Admin Actions",
          text: "Without session records, a changed firewall rule or deleted backup job can’t be traced afterward.",
        },
      ],
    },
    {
      id: "ia-solutions",
      type: "cards",
      head: {
        tag: "Solutions",
        heading: "Privileged Access Management Services\nFrom Discovery to Recorded Sessions",
        highlightLast: 5,
        subhead: "Each service closes one way admin access gets abused, and most projects combine several of them.",
      },
      items: [
        {
          icon: "Search",
          title: "Privileged Account Discovery",
          text: "We scan servers, Active Directory and network devices to list the admin and service accounts in use.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"3.5\"/><path d=\"M12 8.5V7M12 17v-1.5M15.5 12H17M7 12h1.5M7 20v1M17 20v1\"/>",
          title: "Credential Vaulting & Rotation",
          text: "Admin passwords, SSH keys and certificates move into an encrypted vault that changes them after each use.",
        },
        {
          icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/><circle cx=\"12\" cy=\"11\" r=\"2.5\" fill=\"currentColor\"/>",
          title: "Session Monitoring & Recording",
          text: "RDP, SSH and web admin sessions get recorded with keystrokes, and a live session can be cut off.",
        },
        {
          icon: "Clock",
          title: "Just-in-Time Admin Access",
          text: "Admins request rights for a set task and time window, with approval, and the rights expire afterward.",
        },
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>",
          title: "Service Account Management",
          text: "Hard-coded passwords in scripts and scheduled tasks get replaced with vault lookups and regular rotation.",
        },
        {
          icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M2 19h20\"/><path d=\"M10 9.5l1.5 1.5L14 8.5\"/>",
          title: "Endpoint Privilege Management",
          text: "Users lose standing local admin rights, while approved apps that need elevation still install and run.",
        },
        {
          icon: "Users",
          title: "Third-Party & Vendor Access",
          text: "Vendors reach only the named servers, through the vault, for an approved window, with the session recorded.",
        },
        {
          icon: "<path d=\"M12 3l9 16H3z\"/><path d=\"M12 10v4M12 17.5v.01\"/>",
          title: "Break-Glass & Emergency Access",
          text: "Emergency admin accounts stay sealed in the vault, with an alert the moment anyone opens one.",
        },
        {
          icon: "SquareCheckBig",
          title: "Privileged Access Reviews",
          text: "On a schedule you set, system owners confirm who still holds admin rights, and stale rights get removed.",
        },
      ],
      note: "Everyday staff sign-in, MFA and SSO are covered on our IAM & MFA page. VPN and ZTNA for remote staff are covered on our Secure Remote Access page.",
      noteLinks: [
        {
          text: "IAM & MFA page",
          href: "/identity-and-access-management-solutions",
        },
        {
          text: "Secure Remote Access page",
          href: "/secure-remote-access-dubai",
        },
      ],
    },
    {
      id: "ia-methods",
      type: "methods",
      head: {
        tag: "Comparison",
        heading: "Built-In Tools or a PAM Vault\nWhat Each Covers",
        highlightLast: 3,
        subhead: "Microsoft’s built-in tools cover part of the problem at low cost. A PAM vault covers the rest.",
      },
      label: "Windows LAPS, Microsoft Entra PIM and a PAM vault compared by coverage",
      columns: [
        "Option",
        "How it works",
        "Coverage",
        "Where used",
      ],
      rows: [
        {
          method: "Windows LAPS",
          how: "Gives each Windows device its own rotating local admin password, stored in Active Directory or Entra ID",
          level: {
            text: "Narrow",
            tone: "low",
          },
          detail: "Windows local admin accounts only, no session recording",
          use: "Every Windows fleet, as a baseline",
        },
        {
          method: "Microsoft Entra PIM",
          how: "Makes Entra ID, Microsoft 365 and Azure admin roles eligible, then active for a set time with approval",
          level: {
            text: "Medium",
            tone: "mid",
          },
          detail: "Microsoft cloud roles only, needs Entra ID P2 or ID Governance licenses",
          use: "Businesses running mainly on Microsoft 365 and Azure",
        },
        {
          method: "PAM vault, such as FortiPAM",
          how: "Holds credentials, opens RDP, SSH and web sessions without showing the password, and records them",
          level: {
            text: "Broad",
            tone: "high",
          },
          detail: "Servers, network devices, databases and vendor access",
          use: "Businesses with on-premises servers, firewalls or regulated data",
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
        heading: "What Happens Behind Each Admin Login\nChecks Before, Records After",
        highlightLast: 4,
        subhead: "These platform features decide whether an admin session starts and what evidence it leaves.",
      },
      items: [
        {
          icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"5\" rx=\"1\"/><rect x=\"14\" y=\"16\" width=\"7\" height=\"5\" rx=\"1\"/><path d=\"M6.5 8v5a2 2 0 0 0 2 2h9V16\"/>",
          title: "Approval Workflows",
          text: "Requests go to a named approver with the reason and ticket number captured before access opens.",
        },
        {
          icon: "<rect x=\"3\" y=\"10\" width=\"10\" height=\"10\" rx=\"2\"/><path d=\"M5.5 10V8a2.5 2.5 0 0 1 5 0v2\"/><rect x=\"15\" y=\"4\" width=\"6\" height=\"11\" rx=\"1.5\"/>",
          title: "MFA Before Vault Access",
          text: "Opening the vault needs MFA from your identity platform, so a stolen password alone can’t reach it.",
        },
        {
          icon: "ShieldCheck",
          title: "Device Trust Checks",
          text: "FortiPAM can require a managed laptop running FortiClient before an admin session starts.",
        },
        {
          icon: "Network",
          title: "Network Device Support",
          text: "Fortinet, Cisco and Juniper devices get vaulted SSH access alongside Windows and Linux servers.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M10 9l5 3-5 3z\"/>",
          title: "Indexed Session Playback",
          text: "Recordings are indexed by user, server and time, so auditors find the right session without watching hours of video.",
        },
        {
          icon: "<path d=\"M7 3h8l4 4v14H7z\"/><path d=\"M15 3v4h4M10 12h6M10 16h6\"/>",
          title: "SIEM & Syslog Forwarding",
          text: "Vault events and session alerts feed your SIEM, next to your firewall and server logs.",
        },
      ],
    },
    {
      id: "ia-sms",
      type: "proc",
      proc: {
        image: {
          src: "/assets/images/privileged-access-management-dubai/pam-account-review-meeting.webp",
          alt: "Employee working securely on a tablet while admin access stays controlled",
          width: 1400,
          height: 1150,
        },
        heading: {
          text: "Who Knows Your Domain\nAdmin Password Today?",
          highlightLast: 3,
        },
        text: "Our discovery run lists each admin and service account, who signs in with it and how old its password is. The findings come as a report you keep, whether or not you go ahead.",
        buttons: [
          {
            text: "Book a Privileged Access Review",
            shortText: "Book a Review",
            href: "#ia-quote",
            outline: false,
          },
        ],
      },
    },
    {
      id: "ia-approach",
      type: "steps",
      columns: 5,
      head: {
        tag: "Our approach",
        heading: "How We Bring Admin Access Under Control\nRiskiest Accounts Ranked First",
        highlightLast: 4,
        subhead: "Admins keep working through every step, because old passwords change only after the vault route is proven.",
      },
      items: [
        {
          number: "01",
          title: "Discover",
          description: "We scan for admin, service and vendor accounts and note who uses each one and from where.",
        },
        {
          number: "02",
          title: "Rank by Risk",
          description: "Accounts get grouped by what they can reach, from domain admin and firewall logins down to single servers.",
        },
        {
          number: "03",
          title: "Vault in Waves",
          description: "Low-risk servers join the vault first, so admins learn the new login flow before critical systems move.",
        },
        {
          number: "04",
          title: "Rotate & Retire",
          description: "Once admins work through the vault, old passwords get rotated and shared accounts get disabled.",
        },
        {
          number: "05",
          title: "Prove It Works",
          description: "We open a break-glass account, replay a recorded session and force a rotation, with your team watching.",
        },
      ],
    },
    {
      id: "ia-why",
      type: "why",
      head: {
        tag: "Why choose us",
        heading: "Why GS IT for PAM\nNo Admin Locked Out, No Script Broken",
        highlightLast: 7,
        subhead: "PAM projects fail when rotation breaks a script or a vault outage locks admins out, so we plan for both.",
      },
      lead: {
        icon: "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m8.5 14-1.5 7 5-3 5 3-1.5-7\"/>",
        value: "14+",
        title: "Years",
        text: "Our engineers have worked on UAE firewalls, servers and directories long enough to know where admin passwords hide.",
      },
      items: [
        {
          icon: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z\"/>",
          title: "Service Accounts Tested Before Rotation",
          text: "Each scripted password change gets tested against its application first, so rotation doesn’t break overnight jobs.",
        },
        {
          icon: "<path d=\"M12 3l9 16H3z\"/><path d=\"M12 10v4M12 17.5v.01\"/>",
          title: "Break-Glass Tested Before Go-Live",
          text: "Emergency access gets tested with your team before any admin password is rotated out of their hands.",
        },
        {
          icon: "<path d=\"M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z\"/>",
          title: "Microsoft Tools First",
          text: "Where Entra PIM and Windows LAPS cover the need, we stop there instead of selling a vault.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M10 9l5 3-5 3z\"/>",
          title: "Recordings Your Auditor Can Use",
          text: "Retention, access to recordings and session reports get set against the privilege controls your auditor checks.",
        },
      ],
    },
    {
      id: "ia-platforms",
      type: "providers",
      cols: 3,
      head: {
        tag: "Platforms",
        heading: "PAM Platforms We Deploy\nSized to What You Already Run",
        highlightLast: 6,
        subhead: "Each platform covers a different part of the job, and many projects combine two of them.",
      },
      cards: [
        {
          logo: {
            src: "/assets/images/privileged-access-management-dubai/logo-fortinet.webp",
            alt: "Fortinet logo",
            width: 354,
            height: 40,
          },
          vendor: "Fortinet",
          title: "Fortinet FortiPAM",
          blocks: [
            {
              text: "Vault, rotation and session recording for servers and network devices, tied into the Fortinet Security Fabric.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/privileged-access-management-dubai/logo-microsoft.webp",
            alt: "Microsoft logo",
            width: 188,
            height: 40,
          },
          vendor: "Microsoft",
          title: "Microsoft Entra PIM & Windows LAPS",
          blocks: [
            {
              text: "Time-limited Microsoft cloud admin roles and rotating local admin passwords inside Microsoft licensing.",
            },
          ],
        },
      ],
    },
    {
      id: "ia-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Privileged Access Management Questions\nAnswered by Our Engineers",
        highlightLast: 4,
        subhead: "",
      },
      items: [
        {
          question: "What is privileged access management (PAM)?",
          answer: "Privileged access management (PAM) is a set of tools and rules that controls accounts with admin rights, such as domain admins, Linux root accounts and firewall admin logins. A PAM platform stores these passwords in an encrypted vault, releases access for a set task and time, rotates the password afterward and records the session. It covers people and also the service accounts that scripts and applications use. Everyday staff sign-in and MFA belong to identity and access management, which PAM sits within.",
        },
        {
          question: "PAM or IAM: which does a business need first?",
          answer: "Most businesses need IAM first and add PAM once admins manage servers, firewalls or regulated data directly. IAM controls how every user signs in, with MFA and SSO, while PAM adds tighter controls only for accounts that can change systems. Common triggers for adding PAM are an audit that asks who used a shared admin account, or an outside vendor that needs access to your servers.",
        },
        {
          question: "How much does privileged access management cost for a UAE business?",
          answer: "Most of the cost of privileged access management comes from the number of privileged users, the number of servers and devices to onboard, and how long session recordings must be kept. Recording storage grows with session length and retention, so a one-year retention rule needs more disk than a short one. A high-availability vault, which keeps admins working if one appliance fails, adds a second appliance or virtual machine to the bill. GS IT quotes a fixed scope after privileged account discovery, because the account count drives most of the effort.",
        },
        {
          question: "How long does a PAM rollout take?",
          answer: "The length of a PAM rollout for a mid-size business is confirmed after privileged account discovery, and depends on how many servers, network devices and service accounts need onboarding. Service accounts take the longest, because each password change has to be tested against the scripts and applications that use it. Servers join the vault in batches, starting with the least critical, so problems surface early. A business with a few servers and no service accounts in scripts moves faster.",
        },
        {
          question: "Is PAM required for compliance in the UAE?",
          answer: "It can be, if your business falls under the UAE Information Assurance Regulation or the Dubai Electronic Security Center (DESC) Information Security Regulation. The UAE Information Assurance Regulation, issued through TDRA, includes control T5.2.2 Privilege Management for government entities and critical infrastructure operators. Dubai Government entities and critical non-government entities follow DESC’s Information Security Regulation, whose access management domain covers privilege management. Auditors under either framework usually ask for three pieces of evidence: a list of privileged accounts, approval records for admin access and session logs. A PAM vault produces all three from one console.",
        },
        {
          question: "Can PAM work with our existing servers, firewalls & Active Directory?",
          answer: "Yes, a PAM vault connects to the servers, network devices and Active Directory you already run without replacing them. FortiPAM supports Windows, Linux and macOS servers, Active Directory accounts and network devices such as Fortinet, Cisco and Juniper. Older systems that only accept Telnet or offer no way to change passwords remotely may need a manual process or an upgrade. We check operating system versions and admin protocols during discovery, before any license is bought.",
        },
        {
          question: "What happens if the PAM system goes down?",
          answer: "Admins keep a way in if break-glass accounts and a backup or high-availability vault are set up before go-live. Break-glass credentials sit sealed outside daily use, held by named owners, and opening them raises an alert. A single vault with no backup and no emergency accounts can lock admins out during an outage. We test both routes with your team during handover.",
        },
        {
          question: "Do vendors need to install anything to use the PAM vault?",
          answer: "No, vendors can work through browser-based sessions, such as web SSH and web RDP, without installing software. FortiPAM opens these sessions from its own portal, so the vendor never sees the server password. Device checks, such as requiring a managed laptop, need FortiClient on the vendor’s machine, which outside vendors often can’t install. For vendors we usually pair browser access with MFA and a fixed time window instead.",
        },
        {
          question: "Can Microsoft Entra PIM replace a PAM tool?",
          answer: "It can, if your admin work happens only in Microsoft 365, Entra ID and Azure. Entra PIM makes those admin roles time-limited and approval-based, and it needs Entra ID P2 or Entra ID Governance licenses. It doesn’t vault passwords for on-premises servers, record RDP or SSH sessions, or manage logins on firewalls and switches. Windows LAPS adds rotating local admin passwords on Windows devices, but not on Linux or network gear. Businesses with on-premises servers or network devices usually need a PAM vault alongside PIM.",
        },
        {
          question: "Does GS IT manage the PAM platform after deployment?",
          answer: "Yes, GS IT manages the PAM platform after go-live, but only under a managed services or AMC contract, and the vault keeps running without one. Without that care, the usual problems are new servers that never get onboarded and failed rotations nobody notices until a login breaks. Our handover pack covers onboarding steps and rotation alerts, so your team can run the vault alone. You can add one of our AMC support plans at any point.",
          links: [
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
    image: "/assets/images/privileged-access-management-dubai/pam-hero.webp",
    narrowForm: true,
    tag: "",
    heading: "Book a Privileged\nAccess Review",
    highlightLast: 2,
    lead: "",
    steps: [
      "List of Every Admin & Service Account",
      "Risk Ranking for Each Account",
      "Fixed Scope After Discovery",
      "Engineers On Site Across the UAE",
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
    formTitle: "Book a Privileged Access Review",
    formSub: "Tell us how your teams sign in today and we’ll come back with a written plan.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "Privileged account discovery",
        "Credential vaulting & rotation",
        "Session recording",
        "Just-in-time admin access",
        "Vendor access",
        "Full PAM review",
        "Other",
      ],
    },
    messageLabel: "Tell us about your environment",
    messagePlaceholder: "About 40 servers, FortiGate firewalls, 3 support vendors, shared domain admin password…",
    submit: "Book a Privileged Access Review",
  },
});

export default data;
