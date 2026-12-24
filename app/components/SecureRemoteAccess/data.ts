import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { CyberPageData } from "@/app/components/CyberServices/types";

// Page content for /secure-remote-access-dubai. Head tags and JSON-LD are in ./seo.ts.
// fillPortfolio fills the {phone} / {phone_href} and {years} tokens.
const data = fillPortfolio<CyberPageData>({
  slug: "secure-remote-access-dubai",
  hero: {
    tag: "Secure Remote Access · Dubai, UAE",
    heading: "Secure Remote Access (VPN & ZTNA)\nSolutions in Dubai",
    highlightLast: 3,
    description: "GS IT helps businesses across the UAE give staff safe access from anywhere: a business VPN, zero trust network access (ZTNA), or both, with every device checked first.",
    backgroundImage: "/assets/images/secure-remote-access-dubai/sra-hero.webp",
    backgroundImageAlt: "Employee working on a laptop over a secure business VPN connection",
    mobbanner: "/assets/images/secure-remote-access-dubai/mobile-bnr.jpg",
    mobbannerAlt: "Employee working on a laptop over a secure business VPN connection",
    buttons: [
      {
        text: "Book a Remote Access Review",
        shortText: "Book a Review",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#ia-quote",
      },
      {
        text: "View Remote Access Solutions",
        shortText: "View Solutions",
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
        value: "App-Level",
        desc: "Access, Not the Whole Network",
      },
      {
        value: "Device-Checked",
        desc: "Before Each Connection",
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
        heading: "Work From Anywhere\nWithout Opening Your Network to Everyone",
        highlightLast: 6,
        subhead: "",
      },
      paragraphs: [
        "Secure remote access is the set of tools that lets staff reach company apps and files from home, client sites or abroad without exposing those systems to the internet. A VPN does this with an encrypted tunnel into the office network. Zero trust network access (ZTNA) goes further: it checks the user and the laptop on each connection, then opens a path to one approved app only. Most businesses run a mix of both while they move apps across.",
      ],
      callout: {
        text: "GS IT looks first at what your remote staff actually open each day, and where those apps live: on an office server, in a data center or in the cloud. We then set up IPsec VPN or ZTNA on your FortiGate or Sophos firewall, add device checks, tune split tunneling so Microsoft 365 traffic doesn’t detour through the office, and test from real home connections before rollout.",
      },
      image: {
        src: "/assets/images/secure-remote-access-dubai/sra-overview-home-worker.webp",
        alt: "Smiling support team member with a headset working at her desk",
        width: 1600,
        height: 1200,
      },
      imageTop: true,
    },
    {
      id: "ia-problem",
      type: "threats",
      head: {
        tag: "The problem",
        heading: "Remote Access Set Up in a Hurry\nLeaves Gaps Attackers Find",
        highlightLast: 4,
        subhead: "Many VPNs were switched on quickly for remote work and never revisited, and that’s where the weak points sit.",
      },
      items: [
        {
          title: "VPN That Opens the Whole Network",
          text: "One stolen VPN login can reach every server on the office network, not only the app needed.",
        },
        {
          title: "Unpatched VPN Gateways",
          text: "Internet-facing VPN gateways are a favorite attack target, and one missed firmware update leaves them exposed.",
        },
        {
          title: "Unmanaged Home Laptops",
          text: "Personal laptops with no antivirus or updates connect straight into your network over the VPN.",
        },
        {
          title: "Slow Cloud Apps",
          text: "Full-tunnel VPNs send Microsoft 365 traffic through the office first, so Teams calls and file sync crawl.",
        },
        {
          title: "Shared VPN Accounts",
          text: "One VPN login shared by a team means you can’t tell who connected or cut off one person.",
        },
        {
          title: "No Record of Who Connected",
          text: "Without connection logs tied to users and devices, you can’t see who reached which system last night.",
        },
      ],
    },
    {
      id: "ia-solutions",
      type: "cards",
      head: {
        tag: "Solutions",
        heading: "Secure Remote Access Solutions\nVPN, ZTNA & Everything Between",
        highlightLast: 5,
        subhead: "We set up the access model that fits your apps, then tighten it as you move more of them to ZTNA.",
      },
      items: [
        {
          icon: "<rect x=\"2\" y=\"9\" width=\"5\" height=\"6\" rx=\"1\"/><rect x=\"17\" y=\"9\" width=\"5\" height=\"6\" rx=\"1\"/><path d=\"M7 12h10\"/><path d=\"M10 10l-1.5 2 1.5 2M14 10l1.5 2-1.5 2\"/>",
          title: "Remote Access VPN Design",
          text: "IPsec VPN on your FortiGate or Sophos firewall, sized for your user count and set with split tunneling.",
        },
        {
          icon: "<path d=\"M4 7h13l-3-3M20 17H7l3 3\"/>",
          title: "SSL VPN to IPsec Migration",
          text: "FortiClient users move from SSL VPN tunnel mode to IPsec, with new profiles pushed to laptops in advance.",
        },
        {
          icon: "<circle cx=\"5\" cy=\"12\" r=\"2.5\"/><rect x=\"15\" y=\"4\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"15\" y=\"15\" width=\"6\" height=\"5\" rx=\"1\" stroke-dasharray=\"2 2\"/><path d=\"M7.5 12h3.5V6.5H15\"/>",
          title: "Zero Trust Network Access (ZTNA)",
          text: "Users reach only the named apps they’re allowed, after identity and device checks, instead of the whole network.",
        },
        {
          icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M2 19h20\"/><path d=\"M10 9.5l1.5 1.5L14 8.5\"/>",
          title: "Device Posture Checks",
          text: "Laptops must show current updates, antivirus and disk encryption before a connection opens.",
        },
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 9h18M6.5 6.5h.01M9 6.5h.01\"/>",
          title: "Clientless Browser Access",
          text: "Contractors open approved internal web apps from a browser, with no software to install on their laptop.",
        },
        {
          icon: "<rect x=\"2\" y=\"4\" width=\"7\" height=\"6\" rx=\"1\"/><rect x=\"15\" y=\"14\" width=\"7\" height=\"6\" rx=\"1\"/><path d=\"M9 7h4a2 2 0 0 1 2 2v5M9 8.5h3\"/>",
          title: "Site-to-Site & Branch VPN",
          text: "Encrypted tunnels link branches, warehouses and data centers, with failover across two internet links.",
        },
      ],
      note: "User accounts, MFA and SSO are covered on our IAM & MFA page. Admin and vendor sessions to servers are covered on our Privileged Access Management page.",
      noteLinks: [
        {
          text: "IAM & MFA page",
          href: "/identity-and-access-management-solutions",
        },
        {
          text: "Privileged Access Management page",
          href: "/privileged-access-management-dubai",
        },
      ],
    },
    {
      id: "ia-methods",
      type: "methods",
      head: {
        tag: "Comparison",
        heading: "VPN or ZTNA\nWhich Fits the Way Your Teams Work",
        highlightLast: 7,
        subhead: "Both encrypt the connection. The difference is how much of your network a user can reach once connected.",
      },
      label: "Remote access VPN, ZTNA and both together compared by access level",
      columns: [
        "Option",
        "How it works",
        "Access level",
        "Where used",
      ],
      rows: [
        {
          method: "Remote access VPN (IPsec)",
          how: "Builds an encrypted tunnel from the laptop to the firewall, then the user joins the office network",
          level: {
            text: "Broad",
            tone: "high",
          },
          detail: "Whole subnets unless firewall rules narrow it",
          use: "File shares, older desktop apps, small teams",
        },
        {
          method: "ZTNA",
          how: "Checks user and device on each connection, then opens a path to one app only",
          level: {
            text: "Narrow",
            tone: "low",
          },
          detail: "One application at a time",
          use: "Web apps, RDP and SSH to named servers, contractors",
        },
        {
          method: "VPN and ZTNA together",
          how: "ZTNA for apps it supports, with VPN kept for the few that need full network access",
          level: {
            text: "Mixed",
            tone: "mid",
          },
          detail: "Narrowing as apps move",
          use: "Most businesses partway through a move to ZTNA",
        },
      ],
    },
    {
      id: "ia-sms",
      type: "proc",
      proc: {
        image: {
          src: "/assets/images/secure-remote-access-dubai/sra-ssl-vpn-mobile.webp",
          alt: "Employee checking company apps on her phone on a city street at night",
          width: 1400,
          height: 1150,
        },
        heading: {
          text: "Is Your FortiGate\nStill Running SSL VPN?",
          highlightLast: 4,
        },
        text: "FortiOS 7.6.3 and later no longer include SSL VPN tunnel mode, and recent firmware turns automatic upgrades on by default. We check your firewall version and plan the move to IPsec or ZTNA before an update cuts staff off.",
        buttons: [
          {
            text: "Book a Remote Access Review",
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
        heading: "How We Move Remote Access\nOne Team & One App at a Time",
        highlightLast: 8,
        subhead: "Staff keep working throughout, because the old VPN stays on until the new route is proven.",
      },
      items: [
        {
          number: "01",
          title: "Map Who Needs What",
          description: "We list remote users, the apps each one opens and where those apps live, office or cloud.",
        },
        {
          number: "02",
          title: "Check the Firewall",
          description: "Firmware version, VPN mode, licenses and internet link capacity get checked before any design work.",
        },
        {
          number: "03",
          title: "Pilot With One Team",
          description: "One department moves to the new VPN or ZTNA setup first, and their feedback shapes the rollout.",
        },
        {
          number: "04",
          title: "Move App by App",
          description: "Apps switch to ZTNA one at a time, while the VPN stays available as a fallback.",
        },
        {
          number: "05",
          title: "Close the Old Door",
          description: "Once every user has moved, the old SSL VPN portal and unused firewall rules get switched off.",
        },
      ],
    },
    {
      id: "ia-why",
      type: "why",
      head: {
        tag: "Why choose us",
        heading: "Why GS IT for Remote Access\nUpgrades Planned, Access Kept",
        highlightLast: 4,
        subhead: "Remote access breaks most often during firmware changes and rushed migrations, so we plan around both.",
      },
      lead: {
        icon: "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"m8.5 14-1.5 7 5-3 5 3-1.5-7\"/>",
        value: "14+",
        title: "Years",
        text: "Our engineers have configured VPNs on UAE firewalls long enough to know which settings break on the next upgrade.",
      },
      items: [
        {
          icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4M9 10l2 2 4-4\"/>",
          title: "Firmware Planned, Not Forced",
          text: "We check each firewall’s upgrade path so remote access survives the next FortiOS or Sophos release.",
        },
        {
          icon: "<path d=\"M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z\"/><path d=\"M9 3v15M15 6v15\"/>",
          title: "Apps Mapped Before Rules",
          text: "Access rules follow the apps your teams use today, not a copy of old VPN groups.",
        },
        {
          icon: "<circle cx=\"6\" cy=\"19\" r=\"2\"/><circle cx=\"18\" cy=\"5\" r=\"2\"/><path d=\"M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8\"/>",
          title: "Fallback Kept During Migration",
          text: "The VPN stays available until each ZTNA app is proven, so nobody loses access mid-change.",
        },
        {
          icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5v.01\"/>",
          title: "Tested From Real Home Connections",
          text: "We test from home internet and mobile hotspots, where remote access problems actually show up.",
        },
      ],
    },
    {
      id: "ia-platforms",
      type: "providers",
      cols: 3,
      head: {
        tag: "Platforms",
        heading: "Remote Access Platforms We Deploy\nBuilt Into Firewalls You May Own",
        highlightLast: 6,
        subhead: "Most of our remote access projects run on the firewall already in your rack.",
      },
      cards: [
        {
          logo: {
            src: "/assets/images/secure-remote-access-dubai/logo-fortinet.webp",
            alt: "Fortinet logo",
            width: 354,
            height: 40,
          },
          vendor: "Fortinet",
          title: "Fortinet FortiGate & FortiClient",
          blocks: [
            {
              text: "IPsec VPN and Universal ZTNA, with FortiClient EMS sharing each laptop’s security status with the firewall.",
            },
          ],
        },
        {
          logo: {
            src: "/assets/images/secure-remote-access-dubai/logo-sophos.webp",
            alt: "Sophos logo",
            width: 421,
            height: 40,
          },
          vendor: "Sophos",
          title: "Sophos Firewall & Sophos ZTNA",
          blocks: [
            {
              text: "IPsec and SSL VPN through Sophos Connect, plus a ZTNA gateway built into the firewall.",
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
        heading: "Secure Remote Access Questions\nAnswered by Our Engineers",
        highlightLast: 4,
        subhead: "",
      },
      items: [
        {
          question: "What is secure remote access?",
          answer: "Secure remote access is a set of tools that lets staff reach company apps and files from outside the office without exposing those systems to the internet. It usually combines an encrypted connection, through a VPN or ZTNA, with checks on who the user is and whether their device is safe. The aim is that a stolen password or an infected home laptop can’t reach your internal systems on its own. User accounts and MFA themselves are part of identity and access management.",
          links: [
            {
              text: "identity and access management",
              href: "/identity-and-access-management-solutions",
            },
          ],
        },
        {
          question: "VPN or ZTNA: which is better for a business?",
          answer: "Most businesses end up using both: ZTNA for the apps it supports and a VPN for the few that need full network access. ZTNA suits web apps, RDP and SSH to named servers, and contractors, because each user reaches only the apps they’re allowed. A VPN still fits file shares, older desktop apps that expect to sit on the office network, and very small teams with simple needs. The right split depends on how many of your apps can sit behind ZTNA today.",
        },
        {
          question: "Is it legal to use a VPN for business in the UAE?",
          answer: "Yes, businesses in the UAE can use VPNs for legitimate work, such as staff connecting to company systems. The UAE telecoms regulator, now TDRA, has stated that companies may use VPNs in their normal operations. Federal Decree-Law No. 34 of 2021 on Combating Rumours and Cybercrimes, Article 10, penalizes using a VPN or a false IP address to commit or hide a crime, with fines of AED 500,000 to AED 2,000,000. Using a VPN to reach blocked services, such as unlicensed calling apps, is also an offense. This is general information, not legal advice.",
        },
        {
          question: "How much does a secure remote access setup cost?",
          answer: "Most of the cost of a secure remote access setup comes from the number of remote users, whether your current firewall can carry the load, and whether you add ZTNA licenses. Remote access VPN is part of the Sophos Firewall base license, while Fortinet’s Universal ZTNA needs a FortiClient EMS license per endpoint or user. Site-to-site links and a second internet line for failover add to the scope. GS IT quotes after a firewall and VPN health check, because the existing hardware decides most of the cost.",
        },
        {
          question: "How long does a move from VPN to ZTNA take?",
          answer: "The length of a VPN to ZTNA move for a mid-size business is confirmed after the firewall and VPN health check, and depends on how many apps need to sit behind ZTNA. Web apps and RDP servers move fastest, while older desktop apps can take longer or stay on the VPN. A straight upgrade of an existing VPN, such as SSL VPN to IPsec, is shorter because the apps don’t change. A pilot team goes first, so the rest of the rollout runs on tested settings.",
        },
        {
          question: "Our FortiGate uses SSL VPN. Do we need to change it?",
          answer: "Yes, if your FortiGate will run FortiOS 7.6.3 or later, because that release removed SSL VPN tunnel mode, which FortiClient uses. Fortinet says existing SSL VPN tunnel settings are not carried over during the upgrade, so users lose access unless you migrate first. The replacement is IPsec VPN, which can run on TCP port 443, or ZTNA. Automatic firmware upgrades are on by default from FortiOS 7.4.5 and 7.6.1, so we check that setting during the health check.",
        },
        {
          question: "Can we keep our existing firewall for ZTNA?",
          answer: "Yes, most current FortiGate and Sophos firewalls can act as the ZTNA gateway, so ZTNA rarely needs new hardware. On Fortinet, the FortiGate works with FortiClient EMS, which reports each laptop’s security status to the firewall. Sophos Firewall includes a built-in ZTNA gateway from version 19.5 MR3. Older or entry-level models may lack the memory or features for your user count, and FortiGate 90G and smaller G-series models don’t support SSL VPN at all.",
        },
        {
          question: "Does secure remote access help with UAE compliance?",
          answer: "It can, if remote access is limited by role, protected with MFA and logged against named users and devices. Auditors working to the UAE Information Assurance Regulation or the Dubai Electronic Security Center (DESC) Information Security Regulation usually ask who can connect remotely, from which devices, and where the logs are kept. Cloud-delivered ZTNA services route traffic through the vendor’s points of presence, so check where those sit if your data must stay in the UAE. A firewall-based ZTNA gateway keeps that traffic on your own equipment.",
        },
        {
          question: "Does ZTNA replace our firewall?",
          answer: "No, ZTNA runs on or alongside your firewall rather than replacing it. On FortiGate and Sophos, the firewall itself acts as the ZTNA gateway that checks users and devices before opening an app. The same firewall still filters internet traffic, runs site-to-site VPNs and protects the office network. Replacing the firewall only makes sense if it’s too old to run ZTNA for your user count.",
        },
        {
          question: "Does GS IT support remote access after setup?",
          answer: "Yes, GS IT supports remote access after setup under an AMC or managed services contract. That covers firmware upgrades that change VPN behavior, certificate renewals before they expire, and adding new users and apps to ZTNA. Without a contract, your team handles these using the handover documents we provide. You can add one of our AMC support plans at any point.",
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
    image: "/assets/images/secure-remote-access-dubai/sra-hero.webp",
    narrowForm: true,
    tag: "",
    heading: "Book a Remote\nAccess Review",
    highlightLast: 2,
    lead: "",
    steps: [
      "Firewall & VPN Health Check",
      "Clear VPN-or-ZTNA Recommendation",
      "Fixed Scope Before Work Starts",
      "UAE-Based Engineers on Rollout Day",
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
    formTitle: "Book a Remote Access Review",
    formSub: "Tell us how your teams sign in today and we’ll come back with a written plan.",
    select: {
      name: "Service",
      label: "What do you need?",
      empty: "Select a service",
      options: [
        "Remote access VPN",
        "SSL VPN to IPsec migration",
        {
          label: "Zero trust network access (ZTNA)",
          value: "ZTNA",
        },
        "Device posture checks",
        {
          label: "Site-to-site & branch VPN",
          value: "Site-to-site VPN",
        },
        "Firewall & VPN health check",
        "Other",
      ],
    },
    messageLabel: "Tell us about your environment",
    messagePlaceholder: "About 80 remote staff, FortiGate on SSL VPN, Microsoft 365, 2 branches…",
    submit: "Book a Remote Access Review",
  },
});

export default data;
