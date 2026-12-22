// Generated word for word from the design handoff (ai-46 ganesh gsit-managed-it-handoff/pages/24-7-it-monitoring-noc-dubai.html).
import type { ManagedItPage } from "@/app/components/ManagedIt/types";
import { SITE } from "@/app/components/common/site";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";

import { BUSINESS_ID } from "@/app/components/common/businessSchema";
const IMG = "/assets/images/24-7-it-monitoring-noc-dubai";
const PATH = "/24-7-it-monitoring-noc-dubai";
const TITLE = "24/7 IT Monitoring & NOC Services in Dubai | GS IT";
// OG and Twitter title and description, from the SEO handoff
const OG_TITLE = "24/7 NOC Monitoring for Dubai Businesses | GS IT";
const OG_DESCRIPTION =
  "Engineers in GS IT’s own NOC watch your network, servers, Microsoft 365 and backups, fix most issues remotely and report it all on a live dashboard.";
const DESCRIPTION =
  "24/7 IT monitoring and managed NOC services in Dubai. GS IT’s in-house NOC watches your network, servers, cloud and backups and fixes most issues remotely.";
const HERO_ALT = "GS IT NOC engineers reviewing network monitoring dashboards next to server racks";
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const GRADIENTS = [
  "linear-gradient(179.92deg, rgba(17, 73, 158, 0.1) 0.07%, rgba(255, 255, 255, 0.1) 109.21%)",
  "linear-gradient(179.93deg, rgba(33, 169, 143, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.92%)",
  "linear-gradient(179.93deg, rgba(156, 203, 59, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 116.15%)",
  "linear-gradient(179.93deg, rgba(230, 62, 49, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.4%)",
];

const FAQS = [
  {
    question: "What is a NOC (network operations center)?",
    answer:
      "A NOC is a team and a set of tools that watches your IT infrastructure continuously, including network devices, servers, internet links and cloud services. It detects problems, sets their priority and starts the response, often before users notice anything is wrong.",
  },
  {
    question: "Is your IT monitoring really 24/7?",
    answer:
      "Yes. GS IT runs its own NOC, staffed by engineers 24/7, including weekends and UAE public holidays, depending on the terms of your active contract. Your proposal sets out who is contacted for each priority.",
  },
  {
    question: "Who runs the NOC?",
    answer:
      "GS IT does. Alerts are handled by our own engineers in our network operations center, backed by L2 and L3 specialists and field engineers who can attend on site. Monitoring is not passed to a third party.",
  },
  {
    question: "What does GS IT monitor?",
    answer:
      "Firewalls, switches, Wi-Fi, internet links and VPNs, physical and virtual servers, storage and backup jobs, Microsoft 365 and Azure service health, printers, websites and SSL certificates, and line-of-business applications. CCTV, NVRs, access control and AV or meeting room devices can be added as well. The exact scope is confirmed in your proposal.",
    links: [
      // in the order they appear in the answer
      { text: "Microsoft 365", href: "/microsoft-365" },
      { text: "access control", href: "/access-control-systems" },
    ],
  },
  {
    question: "Can you monitor multiple sites and branches?",
    answer:
      "Yes. Every site, branch internet link and VPN tunnel can be added to the same NOC and shown on one dashboard, so you see the status of every location in one place. Sites outside Dubai are monitored the same way, and on-site visits are arranged if required.",
    links: [{ text: "branch internet link", href: "/sd-wan-branch-connectivity-dubai" }],
  },
  {
    question: "How is a NOC different from an IT helpdesk?",
    answer:
      "A helpdesk responds when users report problems. A NOC watches systems directly and acts on warning signs, often before users are affected. Many businesses use both: monitoring for the infrastructure, and an IT AMC or helpdesk for user support.",
    links: [{ text: "IT AMC", href: "/it-amc-dubai" }],
  },
  {
    question: "What is the difference between a NOC and a SOC?",
    answer:
      "A NOC focuses on availability and performance, keeping networks, servers and services running. A SOC focuses on security threats. Our NOC passes security-related alerts to our cybersecurity team, and threat detection and response services are scoped separately.",
    links: [{ text: "threat detection and response services", href: "/soc-as-a-service" }],
  },
  {
    question: "How are incidents resolved?",
    answer:
      "An engineer in our NOC confirms the alert, sets its priority by business impact and raises a ticket. Most issues are fixed remotely by the NOC team. Complex issues are escalated to L2 and L3 specialists, and an engineer is dispatched on site if required. Your named contacts are kept informed until the ticket is closed.",
  },
  {
    question: "How are incidents prioritized?",
    answer:
      "Each alert is given a priority based on business impact, from P1 for business-stopping issues such as a site going offline to P4 for informational items such as a capacity trend. Higher priorities are worked on first and trigger faster contact with your team. The priority definitions and response targets for each level are written into your contract.",
  },
  {
    question: "Do you offer SLAs for NOC monitoring?",
    answer:
      "Yes. Service levels for NOC monitoring are agreed in your contract and cover monitoring hours, priority handling, contacts and on-site dispatch. Response targets are not published here because they vary with the scope and contract terms you choose.",
  },
  {
    question: "Do small businesses need a NOC?",
    answer:
      "Small businesses benefit from a NOC whenever a network, server or backup failure would stop work or put business data at risk. For smaller environments, monitoring can be scoped to the few systems that matter most, or combined with an IT AMC.",
  },
  {
    question: "Can you work with our internal IT team?",
    answer:
      "Yes. Alerts and escalations can go to your IT team, to GS IT engineers, or to both, based on the arrangement you choose. Many businesses use managed monitoring as a 24/7 safety net while their own team handles daily support.",
  },
  {
    question: "Do we need to buy monitoring software?",
    answer:
      "No. Monitoring is delivered as a managed service on GS IT’s monitoring platform, and any agent or collector needed on your network is set up during onboarding. If you already run monitoring tools, we can review whether they can be used.",
  },
  {
    question: "Can we see what the NOC sees?",
    answer:
      "Yes. You get a live dashboard in the GS IT client portal showing uptime, alerts and tickets, capacity and patch status for your monitored systems. Recurring issues are also raised in your scheduled service reviews.",
  },
  {
    question: "How long does onboarding take?",
    answer:
      "The onboarding timeline is planned around the size of your environment and documented in your proposal before work begins. It starts with a review of your network, servers and cloud, after which we connect your devices, set thresholds and contacts with you, and tune alerts to cut false alarms.",
  },
  {
    question: "How much does 24/7 IT monitoring cost in Dubai?",
    answer:
      "Cost is based on the number of devices, servers and sites, the systems in scope and how alerts are handled out of hours. NOC monitoring is available as a standalone monthly service, or as part of an IT AMC. You receive a written proposal after we assess your environment.",
  },
];

export const it247MonitoringNocDubai: ManagedItPage = {
  slug: "24-7-it-monitoring-noc-dubai",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    // Share image: the page's mobile banner (its real size and type)
    image: `${IMG}/noc-hero-mobile.webp`,
    imageWidth: 900,
    imageHeight: 897,
    imageAlt: HERO_ALT,
    imageType: "image/webp",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {
    tag: "24/7 IT Monitoring & NOC · Dubai & UAE",
    heading: "24/7 IT Monitoring &\nNOC Services in Dubai",
    highlightLast: 4,
    description:
      "GS IT runs its own network operations center (NOC), staffed by engineers 24/7, for businesses across the UAE. We monitor your network, servers, cloud services, backups and business applications and fix most issues remotely, often before your team notices. A live dashboard keeps uptime, alerts and tickets in view.",
    buttons: [
      { text: "See how alerts are handled", href: "#how-it-works", outline: false },
      { text: "Book a consultation", href: "#get-a-quote", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Serving businesses across the UAE" },
      { value: "24/7", desc: "Monitoring, per your contract terms" },
      { value: "Own NOC", desc: "Staffed by GS IT engineers" },
      { value: "Multi-Layer", desc: "Network, servers, cloud and backups" },
    ],
    image: { src: `${IMG}/noc-hero.webp`, alt: HERO_ALT, width: 1800, height: 1308 },
    mobileImage: { src: `${IMG}/noc-hero-mobile.webp`, alt: HERO_ALT, width: 900, height: 897 },
    tabletImage: `${IMG}/noc-hero-tablet.webp`,
  },
  trustedBy: [
    { src: "/assets/images/clients/tiger-group-logo.svg", alt: "Tiger Group logo" },
    { src: "/assets/images/clients/noon-minutes-logo.svg", alt: "noon Minutes logo" },
    { src: "/assets/images/clients/icbc-logo.svg", alt: "ICBC logo" },
    { src: "/assets/images/clients/innovo-logo.svg", alt: "Innovo logo" },
    { src: "/assets/images/clients/al-futtaim-logo.svg", alt: "Al-Futtaim logo" },
  ],
  sections: [
    {
      type: "intro",
      id: "overview",
      overview: {
        tag: "Overview",
        heading: "A Dedicated NOC\nWatching Over Your IT",
        highlightLast: 4,
        paragraphs: [
          {
            text: "Most businesses overlook minor issues such as a failed backup, a disk running out of space or an internet connection that drops in the evenings. Left unchecked, these warning signs can turn into failures that disrupt daily operations. GS IT’s NOC watches for the signals that come before an outage, so an engineer on shift is already working on the cause while your team is still at their desks.",
          },
          {
            text: "Our IT infrastructure monitoring spans network, servers, backups, cloud and business applications, with CCTV, access control and meeting room devices available as add-ons. Alerts go straight to engineers who can act on them.",
          },
        ],
        images: [
          { src: `${IMG}/noc-engineers-monitoring-video-wall.webp`, alt: "GS IT engineers at their desks in the network operations center, with a monitoring video wall behind them", width: 1400, height: 937 },
          { src: `${IMG}/noc-engineers-handling-alerts.webp`, alt: "GS IT NOC engineers handling monitoring alerts at their workstations", width: 900, height: 506 },
        ],
      },
      benefits: {
        cardHeading: "h3", // SEO: card titles as h3
        head: {
          tag: "",
          heading: "What 24/7 Monitoring Changes for You",
          highlightLast: 3,
          subhead: "Proactive IT monitoring turns surprise outages into planned fixes, so you hear about problems from us, not from your users.",
        },
        cards: [
          {
            icon: "<polyline points=\"22 17 13.5 8.5 8.5 13.5 2 7\"></polyline> <polyline points=\"16 17 22 17 22 11\"></polyline>",
            title: "Less Unplanned Downtime",
            description: "Warning signs handled before they turn into outages.",
            gradient: GRADIENTS[0],
          },
          {
            icon: "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"></path>",
            title: "Faster Incident Response",
            description: "An engineer on shift triages alerts as they arrive, day or night.",
            gradient: GRADIENTS[1],
          },
          {
            icon: "<rect height=\"9\" rx=\"1\" width=\"7\" x=\"3\" y=\"3\"></rect> <rect height=\"5\" rx=\"1\" width=\"7\" x=\"14\" y=\"3\"></rect> <rect height=\"9\" rx=\"1\" width=\"7\" x=\"14\" y=\"12\"></rect> <rect height=\"5\" rx=\"1\" width=\"7\" x=\"3\" y=\"16\"></rect>",
            title: "Clear Visibility",
            description: "Uptime, alerts, capacity and patch status in one live view.",
            gradient: GRADIENTS[2],
          },
          {
            icon: "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"></path>",
            title: "No On-Call Rotation to Build",
            description: "Night, weekend and holiday cover by contract, without extra hires or tools.",
            gradient: GRADIENTS[3],
          },
        ],
        outcome: {
          tag: "The Outcome:",
          title: "Fewer surprises, shorter outages",
          description: "Your team spends less time on emergencies and more on planned work.",
          badges: ["Engineer-staffed NOC", "Remote fixes", "Live dashboard"],
        },
      },
    },
    {
      type: "iconGrid",
      id: "caught-early",
      head: {
        tag: "Issues We Detect",
        heading: "What Our NOC\nSpots Before You Do",
        highlightLast: 4,
        subhead: "Most outages send warning signs first, and our monitoring is set up to catch them early.",
        variant: "stack",
      },
      items: [
        { icon: "<line x1=\"22\" x2=\"2\" y1=\"12\" y2=\"12\"></line> <path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"></path> <line x1=\"6\" x2=\"6.01\" y1=\"16\" y2=\"16\"></line> <line x1=\"10\" x2=\"10.01\" y1=\"16\" y2=\"16\"></line>", title: "Disk Space Running Out", text: "Volume trends warn engineers days before a full disk stops your applications." },
        { icon: "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"></ellipse> <path d=\"M3 12a9 3 0 0 0 5 2.69\"></path> <path d=\"M21 9.3V5\"></path> <path d=\"M3 5v14a9 3 0 0 0 6.47 2.88\"></path> <path d=\"M12 12v4h4\"></path> <path d=\"M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16\"></path>", title: "Backup Job Failed Overnight", text: "Failed or missed backups reach an engineer the same night, long before a restore depends on them." },
        { icon: "<path d=\"M12 20h.01\"></path> <path d=\"M2 8.82a15 15 0 0 1 20 0\"></path> <path d=\"M5 12.859a10 10 0 0 1 14 0\"></path> <path d=\"M8.5 16.429a5 5 0 0 1 7 0\"></path>", title: "Internet Link Degrading", text: "Rising latency or packet loss on your ISP link shows up before calls and cloud apps suffer." },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path>", title: "Firewall Under Strain", text: "High CPU, session limits and failover events point to strain before traffic slows." },
        { icon: "<rect height=\"8\" rx=\"2\" ry=\"2\" width=\"20\" x=\"2\" y=\"2\"></rect> <rect height=\"8\" rx=\"2\" ry=\"2\" width=\"20\" x=\"2\" y=\"14\"></rect> <line x1=\"6\" x2=\"6.01\" y1=\"6\" y2=\"6\"></line> <line x1=\"6\" x2=\"6.01\" y1=\"18\" y2=\"18\"></line>", title: "Server or Service Down", text: "Stopped services, crashed VMs and unreachable hosts trigger an alert for an engineer to investigate." },
        { icon: "<rect height=\"11\" rx=\"2\" ry=\"2\" width=\"18\" x=\"3\" y=\"11\"></rect> <path d=\"M7 11V7a5 5 0 0 1 10 0v4\"></path>", title: "SSL Certificate Expiring", text: "Expiry tracking gives you time to renew SSL certificates before visitors see a browser warning." },
        { icon: "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path>", title: "Microsoft 365 Service Issue", text: "Service health and sign-in alerts show which users are affected and how." },
      ],
      last: { title: "Other systems at risk?", text: "Tell us which ones and we will confirm the signs we can track.", href: "#get-a-quote" },
    },
    {
      type: "comparison",
      footerHeading: "h3", // SEO: footer card titles as h3
      id: "noc-vs-it-support",
      data: {
        header: {
          tag: "NOC vs IT Support",
          heading: "NOC Monitoring or\nTraditional IT Support?",
          highlightLast: 3,
          subhead: "Traditional IT support reacts when someone reports a problem. NOC monitoring watches your systems directly to resolve many issues early, and the two work best when used together.",
        },
        columns: ["ASPECT", "TRADITIONAL IT SUPPORT", "Proactive NOC Monitoring"],
        badge: "Proactive",
        highlight: { title: "NOC Monitoring", sub: "Watches your systems continuously" },
        ariaLabel: "NOC monitoring and traditional IT support comparison",
        rows: [
          { id: "found", coverageArea: "How problems are found", typicalITAMC: { status: "count", text: "Users notice and report them" }, gsIt360: { status: "covered", text: "Detected from monitoring signals" } },
          { id: "starts", coverageArea: "When work starts", typicalITAMC: { status: "count", text: "After users are affected" }, gsIt360: { status: "covered", text: "Often before users notice" } },
          { id: "coverage", coverageArea: "Coverage", typicalITAMC: { status: "count", text: "Usually business hours" }, gsIt360: { status: "covered", text: "Around the clock, by contract" } },
          { id: "focus", coverageArea: "Main focus", typicalITAMC: { status: "count", text: "Users, devices and requests" }, gsIt360: { status: "covered", text: "Infrastructure availability and performance" } },
          { id: "trigger", coverageArea: "Typical trigger", typicalITAMC: { status: "count", text: "A call, email or ticket" }, gsIt360: { status: "covered", text: "An alert, threshold or failed check" } },
          { id: "visibility", coverageArea: "Visibility", typicalITAMC: { status: "count", text: "Ticket updates" }, gsIt360: { status: "covered", text: "Live dashboard of uptime, alerts, capacity and patches" } },
          { id: "best", coverageArea: "Best used", typicalITAMC: { status: "count", text: "For user requests and changes" }, gsIt360: { status: "covered", text: "For infrastructure health, alongside a helpdesk or IT AMC" } },
        ],
        footers: {
          left: { title: "IT Support: User-Focused Service", description: "Centered on your people, with a helpdesk handling user requests, device issues and day-to-day changes." },
          right: { title: "NOC Monitoring: Early Detection", description: "Watches the networks, servers and services your users depend on and acts on warning signs before they spread." },
        },
      },
    },
    {
      type: "tagCards",
      id: "services",
      head: {
        tag: "What We Monitor",
        heading: "Network, Server & Cloud\nMonitoring Services",
        highlightLast: 2,
        subhead: "Our managed NOC services cover the systems your business depends on, with monitoring tuned to your environment and sites across Dubai and the UAE.",
      },
      items: [
        { tag: "Network", title: "Firewalls, Switches & Wi-Fi", description: "Availability, bandwidth, errors, CPU and configuration changes across the network devices in scope." },
        { tag: "Connectivity", title: "Internet Links & VPN", description: "ISP uptime, latency and packet loss, plus site-to-site VPN tunnels between offices." },
        { tag: "Servers", title: "Servers & Virtual Machines", description: "CPU, memory, disk, services and event logs on physical and virtual servers." },
        { tag: "Storage & Backup", title: "Storage, NAS & Backup Jobs", description: "Capacity trends, disk health and the result of every scheduled backup." },
        { tag: "Cloud", title: "Microsoft 365 & Azure", description: "Service health, sign-in issues and Azure resource status for your tenant." },
        { tag: "Applications", title: "Websites & Business Apps", description: "Website availability, SSL certificate expiry and line-of-business application status." },
        { tag: "Office devices", title: "Printers & Office Devices", description: "Printer status and connectivity, so print problems are caught before users call." },
        { tag: "Optional", title: "CCTV, Access Control & AV", description: "NVRs, cameras, access controllers and meeting room devices, added where needed." },
        {
          tag: "Security",
          title: "Security Alerts, Escalated",
          description: "Security-related alerts are passed to our cybersecurity team for investigation. Learn more",
          isDarkTag: true,
          href: "/cyber-security-solutions-dubai",
        },
      ],
      box: {
        title: "How Monitoring Is Scoped",
        text: "Every environment is different. Your proposal sets out:",
        checks: [
          "Devices, servers and sites in scope",
          "Multi-site and branch coverage",
          "Alert thresholds and priority levels",
          "Who is contacted, and when, for each priority",
          "Remote fix, ticket and on-site dispatch rules",
          "Dashboard users and access",
          "Standalone service or part of an IT AMC",
        ],
      },
      cta: {
        title: "Standalone, or with your IT AMC",
        text: "Take NOC monitoring as a standalone monthly service, or add it to an IT AMC for helpdesk and maintenance too. Both begin with an assessment of your current setup.",
        button: { text: "Connect with us", href: "#get-a-quote" },
      },
    },
    {
      type: "steps",
      id: "how-it-works",
      head: {
        tag: "How It Works",
        heading: "From Alert to Resolution",
        highlightLast: 2,
        subhead: "Alerts follow a defined path from detection to closure, with your contacts updated at each stage.",
        variant: "stackRule",
      },
      items: [
        { title: "Onboard & Baseline", text: "We connect your devices, establish baseline performance for each system and agree thresholds and contacts with you." },
        { title: "Watch Continuously", text: "Engineers in our NOC watch availability, performance and capacity across the hours your contract covers." },
        { title: "Triage & Ticket", text: "An engineer confirms each alert, filters out noise, sets the priority and raises a ticket." },
        { title: "Fix, Escalate or Dispatch", text: "Most issues are fixed remotely. Complex ones go to L2 and L3, and a field engineer attends when a fix needs a visit." },
        { title: "Keep You Informed", text: "Your named contacts hear what happened, what is being done and when the ticket is closed." },
        { title: "Report & Review", text: "Your live dashboard shows the outcome. Recurring issues are reviewed with you, as agreed in your proposal." },
      ],
      cards: {
        title: "How Incidents Are Prioritized",
        text: "Every alert gets a priority based on business impact. Response targets for each level are agreed in your contract.",
        items: [
          {
            icon: "<path d=\"M7 18v-6a5 5 0 1 1 10 0v6\"></path> <path d=\"M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z\"></path> <path d=\"M21 12h1\"></path> <path d=\"M18.5 4.5 18 5\"></path> <path d=\"M2 12h1\"></path> <path d=\"M12 2v1\"></path> <path d=\"m4.929 4.929.707.707\"></path> <path d=\"M12 12v6\"></path>",
            title: "P1 · Critical",
            description: "Business stops when a site, core firewall or server goes down. Our engineers act quickly, call your contacts and attend on site if needed.",
            gradient: GRADIENTS[0],
          },
          {
            icon: "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"></path> <path d=\"M12 9v4\"></path> <path d=\"M12 17h.01\"></path>",
            title: "P2 · High",
            description: "A key service is degraded or one site is affected. Handled immediately after any open P1 incidents, with regular updates to your contacts.",
            gradient: GRADIENTS[1],
          },
          {
            icon: "<path d=\"m12 14 4-4\"></path> <path d=\"M3.34 19a10 10 0 1 1 17.32 0\"></path>",
            title: "P3 · Medium",
            description: "Limited impact, such as a disk filling up or a certificate nearing expiry. Fixed within the agreed window, usually with no effect on users.",
            gradient: GRADIENTS[2],
          },
          {
            icon: "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle> <path d=\"M12 16v-4\"></path> <path d=\"M12 8h.01\"></path>",
            title: "P4 · Low",
            description: "Informational items such as capacity trends or pending patches. Scheduled into maintenance or raised in your review.",
            gradient: GRADIENTS[3],
          },
        ],
      },
      box: {
        title: "Need helpdesk support as well?",
        text: "Monitoring looks after your systems. Add an IT AMC for helpdesk, preventive maintenance and contracted response times for your team.",
        button: { text: "View IT AMC plans", href: "/it-amc-dubai" },
        checks: [
          "One ticket history across alerts and user requests",
          "The same engineers already know your setup",
          "Monitoring data shapes your maintenance plan",
          "One partner for IT, AV, ELV and security",
        ],
      },
    },
    {
      type: "comparison",
      footerHeading: "h3", // SEO: footer card titles as h3
      id: "comparison",
      data: {
        header: {
          tag: "The Difference",
          heading: "Managed NOC Services\nCompared With In-House",
          highlightLast: 3,
          subhead: "Building 24/7 monitoring internally means tools, on-call rotations and specialist skills. Managed NOC services give you the coverage without the build.",
        },
        columns: ["ASPECT", "IN-HOUSE MONITORING", "Managed GS IT NOC"],
        badge: "Managed",
        highlight: { title: "GS IT NOC", sub: "Monitored for you" },
        ariaLabel: "In-house monitoring and managed NOC comparison",
        rows: [
          { id: "coverage", coverageArea: "24/7 coverage", typicalITAMC: { status: "not-covered", text: "Needs a night and weekend on-call rotation" }, gsIt360: { status: "covered", text: "Engineer-staffed NOC on your contracted hours" } },
          { id: "tools", coverageArea: "Monitoring tools", typicalITAMC: { status: "count", text: "Bought, set up and maintained by you" }, gsIt360: { status: "covered", text: "Delivered as part of the service" } },
          { id: "alerts", coverageArea: "Alert handling", typicalITAMC: { status: "count", text: "Alerts land in someone’s inbox" }, gsIt360: { status: "covered", text: "Triaged, ticketed and mostly fixed remotely" } },
          { id: "depth", coverageArea: "Specialist depth", typicalITAMC: { status: "count", text: "Limited to your team’s skills" }, gsIt360: { status: "covered", text: "L2 and L3 network, server and cloud engineers" } },
          { id: "leave", coverageArea: "Leave and holidays", typicalITAMC: { status: "not-covered", text: "Gaps when people are away" }, gsIt360: { status: "covered", text: "Team coverage that does not depend on one person" } },
          { id: "sites", coverageArea: "Adding new sites", typicalITAMC: { status: "count", text: "More tools, licenses and people" }, gsIt360: { status: "covered", text: "Added to the same NOC and dashboard" } },
          { id: "turnover", coverageArea: "Staff turnover", typicalITAMC: { status: "count", text: "Knowledge leaves with people" }, gsIt360: { status: "covered", text: "Shared team knowledge and ticket history" } },
          { id: "visibility", coverageArea: "Visibility", typicalITAMC: { status: "count", text: "Built manually, if at all" }, gsIt360: { status: "covered", text: "Live dashboard in your client portal" } },
          { id: "cost", coverageArea: "Cost profile", typicalITAMC: { status: "count", text: "Salaries, tools and training" }, gsIt360: { status: "covered", text: "Monthly service fee, or part of an IT AMC" } },
          { id: "fit", coverageArea: "Best fit", typicalITAMC: { status: "count", text: "Large teams with existing tooling" }, gsIt360: { status: "covered", text: "Businesses that need 24/7 cover without hiring for it" } },
        ],
        footers: {
          left: { title: "When In-House Works", description: "A good fit for businesses that already have monitoring tools, an on-call rotation and senior engineers on staff." },
          right: { title: "When a Managed NOC Fits Better", description: "Best when uptime matters but a 24/7 team of your own does not make sense." },
        },
      },
    },
    {
      type: "gradientCards",
      cardHeading: "h3", // SEO: card titles as h3
      id: "industries",
      head: {
        tag: "Who It's For",
        heading: "Proactive IT Monitoring\nAcross UAE Industries",
        highlightLast: 3,
        subhead: "Monitoring pays off wherever a quiet failure would cost you a working day, a sale or a client.",
      },
      cards: [
        { icon: "<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\"></path> <path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\"></path> <path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\"></path> <path d=\"M10 6h4\"></path> <path d=\"M10 10h4\"></path> <path d=\"M10 14h4\"></path> <path d=\"M10 18h4\"></path>", title: "Multi-Site Businesses", description: "Branch links, VPNs and firewalls across every site, on one dashboard.", gradient: GRADIENTS[0] },
        { icon: "<circle cx=\"8\" cy=\"21\" r=\"1\"></circle> <circle cx=\"19\" cy=\"21\" r=\"1\"></circle> <path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"></path>", title: "Retail & Hospitality", description: "Store networks, POS connectivity and guest Wi-Fi watched through business hours.", gradient: GRADIENTS[1] },
        { icon: "<path d=\"M11 2v2\"></path> <path d=\"M5 2v2\"></path> <path d=\"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1\"></path> <path d=\"M8 15a6 6 0 0 0 12 0v-3\"></path> <circle cx=\"20\" cy=\"10\" r=\"2\"></circle>", title: "Clinics & Healthcare", description: "Servers and links behind booking and patient record systems, watched after hours.", gradient: GRADIENTS[2] },
        { icon: "<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\"></line> <line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\"></line> <line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\"></line> <line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\"></line> <line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\"></line> <polygon points=\"12 2 20 7 4 7\"></polygon>", title: "Finance & Professional Services", description: "File servers, Microsoft 365 and internet links your client work relies on.", gradient: GRADIENTS[3] },
        { icon: "<path d=\"M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z\"></path> <path d=\"M6 18h12\"></path> <path d=\"M6 14h12\"></path> <rect height=\"12\" width=\"12\" x=\"6\" y=\"10\"></rect>", title: "Logistics & Warehousing", description: "Warehouse Wi-Fi and scanner networks monitored through day and night shifts.", gradient: GRADIENTS[0] },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", title: "Growing Teams with Lean IT", description: "While your IT team covers working days, our NOC takes nights, weekends and holidays under your contract terms.", gradient: GRADIENTS[1] },
      ],
      cta: {
        kicker: "Not Sure?",
        title: "Is a NOC right for your size?",
        text: "Tell us about your sites, systems and working hours. We will recommend what to monitor, and whether an IT AMC fits better.",
        button: { text: "Book a consultation", href: "#get-a-quote" },
      },
    },
    {
      type: "checklists",
      id: "included",
      head: {
        tag: "What You Receive",
        heading: "Everything Included in Your NOC Service",
        highlightLast: 3,
        subhead: "Every GS IT NOC contract combines hands-on alert handling with ongoing visibility of your systems.",
      },
      fit: {
        listHeading: "h3", // SEO: "With Every Alert" and "On Your Live Dashboard" as h3
        business: {
          title: "With Every Alert",
          items: [
            { title: "Engineer triage", description: "Confirmed and prioritized by business impact" },
            { title: "A ticket you can track", description: "Raised for every confirmed alert and visible in your portal" },
            { title: "Remote fix or on-site dispatch", description: "Most issues fixed remotely, engineers sent on site if required" },
          ],
        },
        challenges: {
          title: "On Your Live Dashboard",
          type: "check",
          items: [
            { title: "Uptime and availability", description: "By site, device and service" },
            { title: "Capacity trends", description: "Disk, bandwidth and resource growth over time" },
            { title: "Patch status", description: "Patch levels across your monitored systems" },
          ],
        },
        note: {
          title: "A NOC Is Not a SOC",
          description:
            "Our NOC covers availability and performance. Security-related alerts go to our cybersecurity team, and threat detection and response are scoped separately, so the scope of each service is clear before you sign.",
        },
      },
    },
    {
      type: "team",
      id: "why-gs-it",
      head: {
        tag: "Why Choose GS IT",
        heading: "Monitoring Backed by\nEngineers Who Resolve Issues",
        highlightLast: 4,
        subhead:
          "Your alerts are handled in GS IT’s own network operations center, backed by 100+ certified engineers who also design, install and support networks, servers, cloud, AV and ELV systems for businesses across the UAE.",
      },
      // Icons are Lucide names matching the handoff's inline SVGs
      teams: [
        { id: "same-team", title: "One Team for Monitoring & Support", description: "Monitoring engineers work alongside the people who install and support your systems.", icon: "Wrench" },
        { id: "one-roof", title: "IT, AV & ELV Under One Roof", description: "One partner for network, servers, cloud, meeting rooms and security systems.", icon: "Layers" },
        { id: "certified", title: "Certified Engineers", description: "Certified across the networking, security and cloud platforms our NOC monitors.", icon: "BadgeCheck" },
        { id: "scales", title: "Scales With Your Sites", description: "New branches join your existing monitoring setup and reports.", icon: "Building" },
        { id: "access", title: "Access on Your Terms", description: "Monitoring access agreed, documented and reviewed with you.", icon: "Lock" },
        { id: "years", title: `${portfolioData.years}+ Years in the UAE`, description: "Long-term support relationships with UAE businesses.", icon: "Handshake" },
      ],
      accreditation: {
        title: "Certifications & Partner Accreditations",
        subtitle: "GS IT partner accreditations and engineer certifications across the platforms in your environment.",
      },
    },
    {
      type: "reviews",
      id: "reviews",
      head: { tag: "Client Reviews", heading: `Trusted by\n${portfolioFormatted.clients}+ UAE Businesses`, highlightLast: 3, subhead: "" },
    },
    {
      type: "related",
      id: "related",
      head: {
        tag: "Related Services",
        heading: "Complete Your\nSupport Model",
        highlightLast: 2,
        subhead: "Services that extend or complement 24/7 IT monitoring and NOC services.",
      },
      items: [
        { icon: "<path d=\"M12 12h.01\"></path> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"></path> <path d=\"M22 13a18.15 18.15 0 0 1-20 0\"></path> <rect height=\"14\" rx=\"2\" width=\"20\" x=\"2\" y=\"6\"></rect>", title: "IT AMC Services", href: "/it-amc-dubai" },
        { icon: "<path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\"></path> <path d=\"M21 16v2a4 4 0 0 1-4 4h-5\"></path>", title: "On-Call & 24/7 IT Support", href: "/oncall-it-support-dubai" },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <polyline points=\"16 11 18 13 22 9\"></polyline>", title: "Resident & On-Site Engineers", href: "/resident-it-engineer-amc" },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", title: "IT Outsourcing", href: "/it-outsourcing-dubai" },
        { icon: "<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path> <circle cx=\"12\" cy=\"12\" r=\"10\"></circle>", title: "IT Consulting", href: "/it-consulting" },
        { icon: "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"></path> <path d=\"M15 18H9\"></path> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"></path> <circle cx=\"17\" cy=\"18\" r=\"2\"></circle> <circle cx=\"7\" cy=\"18\" r=\"2\"></circle>", title: "IT Relocation", href: "/it-relocation" },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"m9 12 2 2 4-4\"></path>", title: "Cybersecurity Solutions", href: "/cyber-security-solutions-dubai" },
        { icon: "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path>", title: "Cloud Solutions", href: "/cloud-and-ai-solutions" },
      ],
    },
    {
      type: "faq",
      id: "faq",
      head: { tag: "FAQs", heading: "Questions About 24/7 IT Monitoring", highlightLast: 5, subhead: "" },
      items: FAQS,
    },
    {
      type: "callback",
      id: "get-a-quote",
      image: `${IMG}/noc-cta-background.webp`,
      imageRatio: 0.5,
      mobileImage: `${IMG}/noc-cta-background-mobile.webp`,
      mobileImageRatio: 0.997,
      tag: "Get Started",
      heading: "Know About Problems\nBefore Your Users Do",
      highlightLast: 4,
      text: "Short review of your environment · Written proposal with scope and priorities · Standalone service or part of your IT AMC",
      // button: { text: "Get a monitoring proposal", href: "#cb-name" }, // Hidden: the form beside this section is the only action
      form: {
        title: "Request a Call Back",
        titleAs: "p", // SEO: a <p>, not an <h2>
        subtitle: "Tell us about your sites, servers and network. We will suggest what to monitor.",
        submitText: "Submit request",
        fields: [
          { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", half: true },
          { name: "company", label: "Company", type: "text", autoComplete: "organization", half: true },
          { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
          { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
          {
            name: "requirement",
            label: "Requirement details",
            type: "textarea",
            rows: 4,
            placeholder: "Number of sites, servers and network devices, and what you want monitored",
          },
        ],
      },
    },
  ],
  // JSON-LD from the SEO handoff (www.gs-it.ae and staging addresses written with SITE, like the other pages).
  // The FAQPage is rebuilt from the visible FAQ (managedItJsonLd), so it carries the page's US spellings.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: `${SITE}/`,
      name: "GS IT",
      inLanguage: "en-US",
      publisher: { "@id": BUSINESS_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE}${PATH}#webpage`,
      url: `${SITE}${PATH}`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE}/#website` },
      publisher: { "@id": BUSINESS_ID },
      about: { "@id": `${SITE}${PATH}#service` },
      mainEntity: { "@id": `${SITE}${PATH}#service` },
      breadcrumb: { "@id": `${SITE}${PATH}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${SITE}${PATH}#primaryimage`,
        url: `${SITE}${IMG}/24-7-it-monitoring-noc-dubai-og.jpg`,
        contentUrl: `${SITE}${IMG}/24-7-it-monitoring-noc-dubai-og.jpg`,
        width: 1200,
        height: 630,
        caption: HERO_ALT,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}${PATH}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Managed IT Services", item: `${SITE}/managed-it-services-dubai` },
        { "@type": "ListItem", position: 3, name: "24/7 IT Monitoring (NOC)", item: `${SITE}${PATH}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}${PATH}#service`,
      name: "24/7 IT Monitoring and NOC Services in Dubai",
      serviceType: ["24/7 IT monitoring", "Managed NOC services", "Network monitoring", "Server monitoring", "IT infrastructure monitoring"],
      description:
        "GS IT's own engineer-staffed network operations center monitors networks, internet links, servers, storage, backups, Microsoft 365 and Azure, printers, websites and business applications 24/7 under the client's contract terms. Most issues are fixed remotely, engineers are dispatched on site when required, and clients get a live dashboard.",
      url: `${SITE}${PATH}`,
      image: `${SITE}${IMG}/24-7-it-monitoring-noc-dubai-og.jpg`,
      mainEntityOfPage: { "@id": `${SITE}${PATH}#webpage` },
      provider: { "@id": BUSINESS_ID },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      // The "Complete Your Support Model" cards
      isRelatedTo: [
        { "@type": "Service", name: "IT AMC Services", url: `${SITE}/it-amc-dubai` },
        { "@type": "Service", name: "On-Call and 24/7 IT Support", url: `${SITE}/oncall-it-support-dubai` },
        { "@type": "Service", name: "Resident and On-Site Engineers", url: `${SITE}/resident-it-engineer-amc` },
        { "@type": "Service", name: "IT Outsourcing", url: `${SITE}/it-outsourcing-dubai` },
        { "@type": "Service", name: "IT Consulting", url: `${SITE}/it-consulting` },
        { "@type": "Service", name: "IT Relocation", url: `${SITE}/it-relocation` },
        { "@type": "Service", name: "Cybersecurity Solutions", url: `${SITE}/cyber-security-solutions-dubai` },
        { "@type": "Service", name: "Cloud Solutions", url: `${SITE}/cloud-and-ai-solutions` },
      ],
      // The nine cards of the monitoring services section
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "NOC monitoring coverage",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Firewalls, switches and Wi-Fi monitoring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Internet links and VPN monitoring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Servers and virtual machines monitoring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Storage, NAS and backup job monitoring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Microsoft 365 and Azure monitoring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Websites and business apps monitoring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Printers and office devices monitoring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "CCTV, access control and AV monitoring" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Security alert escalation" } },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}${PATH}#faq`,
      isPartOf: { "@id": `${SITE}${PATH}#webpage` },
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};
