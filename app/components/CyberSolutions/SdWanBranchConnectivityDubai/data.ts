// Generated word for word from the design handoff (pages/sd-wan-branch-connectivity-dubai.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, ROBOTS, ROUTES, SITE_NAME, partnerLogo } from "../shared/it-infrastructure-shared";

const QUOTE = "#sdwan-quote";
const PAGE = `${SITE}${ROUTES.sdWan}`;
const OG = "/assets/images/network-solutions/sd-wan-branch-connectivity-dubai-og.jpg";

export const sdWanBranchConnectivityDubai: CyberSolutionPage = {
  slug: "sd-wan-branch-connectivity-dubai",
  seo: {
    title: "SD-WAN Solutions in Dubai | Branch Connectivity | GS IT",
    description: "SD-WAN in Dubai for multi-branch businesses: WAN design, dual-link failover, MPLS and 4G/5G integration, Cisco, Fortinet, Aruba and Sophos, and managed support.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "SD-WAN & Branch Connectivity in Dubai | GS IT",
    ogDescription: "GS IT designs, installs and supports SD-WAN for businesses with several offices, stores or sites in Dubai, with automatic failover and central management.",
    image: OG,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Diagram of a head office, data center and branch sites connected by an SD-WAN network",
    twitterTitle: "SD-WAN & Branch Connectivity in Dubai | GS IT",
    twitterDescription: "GS IT designs, installs and supports SD-WAN for businesses with several offices, stores or sites in Dubai, with automatic failover and central management.",
  },
  hero: {
    tag: "SD-WAN Dubai",
    heading: "SD-WAN Solutions &\nBranch Connectivity in Dubai",
    highlightLast: 4,
    description:
      "Connect your branches, data centers and cloud services over multiple WAN links, so every office, store and warehouse keeps working when a line fails. GS IT handles SD-WAN solution design, appliance rollout, migration, policy configuration, testing and managed support for multi-site businesses in Dubai.",
    keypoints: [
      "Better branch uptime with dual-link failover",
      "Teams, ERP and card payments come before less urgent traffic",
      "Simpler operations with central policy for every site",
      "Better use of internet, broadband, MPLS and 4G/5G links",
    ],
    buttons: [
      { text: "Request an SD-WAN Assessment", href: QUOTE, outline: false },
      { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "Multi-Site", desc: "Branch connectivity" },
      { value: "Dual-Link", desc: "Automatic failover" },
      { value: "End-to-End", desc: "Design to managed support" },
    ],
    image: {
      src: "/assets/images/network-solutions/sd-wan-branch-connectivity-dubai-hero.webp",
      alt: "Network engineer monitoring branch connectivity across UAE sites on an SD-WAN central console in a Dubai office",
      width: 1856,
      height: 630,
    },
    // Phone banner (below 768px): the social-share image
    mobbanner: OG,
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "why-sd-wan",
      type: "problems",
      head: {
        tag: "Why businesses move to SD-WAN",
        heading: "Why Companies Move From\nMPLS to SD-WAN",
        highlightLast: 3,
        subhead: "Branch networks were built for a head-office data center. Most traffic now goes to the cloud, and every site needs to stay online.",
      },
      problemLabel: "The problem",
      solutionLabel: "With SD-WAN",
      rows: [
        {
          problem: { title: "Your apps moved to the cloud", text: "Microsoft 365, SaaS and cloud ERP now matter more than the head-office server room." },
          solution: { text: "SD-WAN sends trusted cloud traffic straight to the internet from each branch instead of through HQ." },
        },
        {
          problem: { title: "Downtime now stops sales", text: "When a branch line fails, card payments, bookings and orders stop." },
          solution: { text: "SD-WAN moves traffic to a second link automatically, so the site keeps working." },
        },
        {
          problem: { title: "Private-circuit costs grow with every site", text: "MPLS bandwidth is priced per circuit and usually on multi-year terms." },
          solution: { text: "SD-WAN lets you add internet capacity where it fits and keep MPLS only where it earns its place." },
        },
        {
          problem: { title: "New sites need to open faster", text: "Waiting for a fixed circuit can delay an opening." },
          solution: { text: "A new site can start on 4G/5G with a pre-built SD-WAN template and move to fiber when it arrives." },
        },
        {
          problem: { title: "IT can't see or change sites quickly", text: "Configuring routers site by site is slow and error-prone." },
          solution: { text: "SD-WAN shows every link and application in one console and applies a change to all sites at once." },
        },
        {
          problem: { title: "Security differs from branch to branch", text: "Local internet access needs the same protection everywhere." },
          solution: { text: "SD-WAN applies one set of firewall and segmentation rules across every branch." },
        },
      ],
      after: [
        {
          kind: "path",
          title: "Most businesses move in stages, not overnight:",
          items: [
            { kicker: "Today", title: "MPLS or single-line VPN", text: "Central internet gateway, one link per site" },
            { kicker: "Hybrid", title: "MPLS + internet under SD-WAN", text: "Critical traffic on the best path, cloud traffic local" },
            { kicker: "Internet-first", title: "Broadband, DIA and 5G under SD-WAN", text: "MPLS kept only where it is still needed" },
          ],
        },
      ],
    },
    {
      id: "sd-wan-services",
      type: "overview",
      head: {
        tag: "SD-WAN implementation & managed SD-WAN",
        heading: "Our SD-WAN &\nBranch Connectivity Services",
        highlightLast: 3,
        subhead: "One team assesses your sites, builds the network and keeps it running, so connectivity and security are planned together.",
      },
      layout: "side",
      tiles: [
        {
          variant: "light",
          icon: "ScanSearch",
          title: "SD-WAN Assessment & Design",
          dim: "",
          text: ["We map your sites, current links and key applications, then design how each site connects."],
          list: ["Site and link audit", "Application priorities", "Topology and failover design"],
          link: { text: "Compare SD-WAN platforms", href: "#sd-wan-platforms" },
        },
        {
          variant: "light",
          icon: "Router",
          title: "SD-WAN Implementation & Rollout",
          dim: "",
          text: ["We roll out and configure the appliance at each site, migrate from your existing WAN and test every site before it goes live."],
          list: ["Appliance rollout at each site", "Migration in planned phases, pilot first", "Failover and application testing"],
          link: { text: "Hardware, cloud or hybrid deployment", href: "#sd-wan-deployment" },
        },
        {
          variant: "light",
          icon: "Link",
          title: "Connectivity Integration",
          dim: "",
          text: ["We combine broadband, dedicated internet, MPLS and 4G/5G into one network."],
          list: ["Primary and backup link plan per site", "Coordination with your internet providers", "Backup link setup"],
          link: { text: "Compare SD-WAN, MPLS & VPN", href: "#sd-wan-vs-mpls" },
        },
        {
          variant: "light",
          icon: "ShieldCheck",
          title: "Security Integration",
          dim: "",
          text: ["We build encryption, segmentation and branch firewall rules into the design."],
          list: ["Firewall rules at every branch", "Separate staff, POS and guest traffic", "Secure local internet breakout"],
          link: { text: "See how SD-WAN security works", href: "#sd-wan-security" },
        },
        {
          variant: "light",
          icon: "Monitor",
          title: "Centralized Management",
          dim: "",
          text: ["We configure central policy for all sites in one console, with templates and clear change control."],
          list: ["Central policy configuration", "One dashboard for every site", "Change records"],
          link: { text: "See how SD-WAN works", href: "#how-sd-wan-works" },
        },
        {
          variant: "light",
          icon: "Activity",
          title: "Monitoring, Maintenance & Support",
          dim: "",
          text: ["We monitor link and application performance and keep appliances, licences and firmware up to date."],
          list: ["Branch performance monitoring", "Firmware and licence renewals", "Fault handling with providers"],
          link: { text: "Compare support models", href: "#managed-sd-wan" },
        },
      ],
    },
    {
      id: "how-sd-wan-works",
      type: "def",
      head: {
        tag: "What is SD-WAN?",
        heading: "How SD-WAN\nKeeps Branches Connected",
        highlightLast: 3,
        subhead: "SD-WAN watches every link at every site and sends each application down the path that is working best right now.",
      },
      lead: {
        strong: true,
        text: "SD-WAN (software-defined wide area network) is a software layer that connects your offices over several internet and private links at once and chooses the best path for each application.",
      },
      paragraphs: [
        "It connects branches, data centers and cloud services over multiple WAN links, improving resilience, application performance and central policy control. GS IT designs, deploys and supports SD-WAN for multi-site businesses in Dubai.",
      ],
      feats: [
        {
          icon: "Lock",
          title: "Encrypted overlays between sites",
          text: "Branch appliances build encrypted overlays between your offices, data centers and cloud over any internet or private link.",
        },
        { icon: "LayoutGrid", title: "Recognizes your applications", text: "Each edge device identifies traffic such as Microsoft 365, ERP, POS or voice, not just IP addresses." },
        {
          icon: "Activity",
          title: "Checks every link, all the time",
          text: "It measures availability, latency, jitter and packet loss on each path and steers an application across internet, MPLS or 4G/5G links when its path falls below target.",
        },
        {
          icon: "Monitor",
          title: "Managed from one console",
          text: "Policies, templates and firmware for all sites are set centrally. On supported platforms, new sites can be set up from a template.",
        },
      ],
      panel: {
        kind: "health",
        title: "Branch Link Health & App Steering",
        label: "Illustrative example",
        links: [
          {
            name: "Link A · Fiber broadband",
            tag: { text: "Packet loss rising", tone: "amber" },
            stats: [
              { label: "Latency", value: "38 ms" },
              { label: "Jitter", value: "14 ms" },
              { label: "Loss", value: "2.8%" },
            ],
            percent: 58,
            warn: true,
          },
          {
            name: "Link B · Dedicated internet",
            tag: { text: "Healthy", tone: "green" },
            stats: [
              { label: "Latency", value: "9 ms" },
              { label: "Jitter", value: "2 ms" },
              { label: "Loss", value: "0%" },
            ],
            percent: 94,
          },
          {
            name: "Link C · 5G backup",
            tag: { text: "Standby", tone: "blue" },
            stats: [
              { label: "Latency", value: "27 ms" },
              { label: "Jitter", value: "6 ms" },
              { label: "Loss", value: "0.2%" },
            ],
            percent: 80,
          },
        ],
        policy: {
          title: "Where each app is sent now",
          items: [
            { text: "Teams calls & video", tag: { text: "Moved to Link B", tone: "green" } },
            { text: "POS & card payments", tag: { text: "Link B, Link C ready", tone: "green" } },
            { text: "Microsoft 365 & web", tag: { text: "Shared A + B", tone: "blue" } },
            { text: "Guest Wi-Fi", tag: { text: "Link A only", tone: "blue" } },
          ],
        },
        note: "Sample values for illustration. Real targets are set per application during design.",
      },
    },
    {
      id: "sd-wan-vs-mpls",
      type: "blocks",
      head: {
        tag: "SD-WAN vs MPLS",
        heading: "SD-WAN, MPLS or\nInternet VPN?",
        highlightLast: 2,
        subhead: "How the three common ways of connecting branches compare. Real results depend on the links and contracts behind each one.",
      },
      after: [
        {
          kind: "compare",
          compare: {
            caption: "What matters",
            label: "Comparison of internet VPN, MPLS and SD-WAN for connecting branch offices",
            highlight: 2,
            columns: [{ label: "Internet VPN" }, { label: "MPLS" }, { label: "SD-WAN" }],
            rows: [
              {
                label: "How sites connect",
                values: [
                  { text: "Site-to-site IPsec tunnels, usually over one internet line per site" },
                  { text: "The carrier's private IP/MPLS network, kept separate from the public internet" },
                  { text: "An encrypted overlay across two or more links per site, which can include MPLS" },
                ],
              },
              {
                label: "Encryption",
                values: [
                  { text: "Encrypted (IPsec)" },
                  { text: "Not encrypted by default; traffic is separated, not encrypted" },
                  { text: "Encrypted tunnels between sites as standard" },
                ],
              },
              {
                label: "Performance",
                values: [
                  { text: "Best effort, with no control over the internet path" },
                  { text: "Carrier QoS classes and SLAs, where included in the contract" },
                  { text: "Picks the best available path per application from live measurements; it cannot make a poor link better" },
                ],
              },
              {
                label: "When a link fails",
                values: [
                  { text: "Basic failover if a second line and router support it" },
                  { text: "The carrier reroutes inside its network, but a single access line at the site is still a single point of failure" },
                  { text: "Automatic, per application, across all available links at the site" },
                ],
              },
              {
                label: "Cloud & SaaS access",
                values: [
                  { text: "Often sent through head office" },
                  { text: "Usually through a central internet gateway, unless the carrier offers cloud connections" },
                  { text: "Local breakout for trusted apps, or through a cloud security service" },
                ],
              },
              {
                label: "Adding a new site",
                values: [
                  { text: "Configure each device by hand" },
                  { text: "Order a new access circuit; lead times vary by location" },
                  { text: "Template-based setup on supported platforms; can start on 4G/5G" },
                ],
              },
              {
                label: "Visibility & control",
                values: [{ text: "Device by device" }, { text: "Mostly with the carrier" }, { text: "One console with per-site and per-application visibility" }],
              },
              {
                label: "Main cost drivers",
                values: [
                  { text: "Internet lines and firewalls" },
                  { text: "Access circuits and bandwidth per site, usually on multi-year terms" },
                  { text: "Edge devices, subscription licences, internet links and management" },
                ],
              },
            ],
          },
        },
        {
          kind: "note",
          icon: "Info",
          title: "It is not either/or.",
          text: {
            text: "SD-WAN can run over an existing MPLS circuit, and MPLS still suits some latency-sensitive sites. SD-WAN is not automatically cheaper either: the total depends on the links, licences and support you choose, which is why we price each design site by site.",
          },
        },
      ],
    },
    {
      id: "is-sd-wan-right",
      type: "blocks",
      head: {
        tag: "Branch connectivity solutions",
        heading: "Is SD-WAN\nRight for Your Business?",
        highlightLast: 4,
        subhead: "SD-WAN pays off when several sites depend on shared systems. For a single office, a simpler setup is often enough.",
      },
      after: [
        {
          kind: "panels",
          wideFirst: true,
          items: [
            {
              tone: "white",
              title: "SD-WAN is a good fit when",
              checks: [
                "You run two or more sites that depend on shared systems or cloud apps",
                "An outage at one branch stops sales, bookings or operations",
                "Teams calls, ERP or POS suffer when a line is busy or unstable",
                "An MPLS contract is coming up for renewal",
                "You open, move or close sites often",
                "A small IT team has to look after many locations",
              ],
            },
            {
              tone: "tint",
              title: "You may not need SD-WAN yet when",
              dots: [
                "You have one office: a business firewall with dual internet links may be enough",
                "Each site works on its own and shares few central applications",
                "Short outages are acceptable and one stable line meets your needs",
              ],
              text: {
                text: "For a single site, see business firewalls and switching & routing. We'll tell you if a simpler setup will do.",
                links: [
                  { text: "business firewalls", href: ROUTES.ngfw },
                  { text: "switching & routing", href: ROUTES.switching },
                ],
              },
              button: { text: "Request an Assessment", href: QUOTE },
            },
          ],
        },
        {
          kind: "choices",
          title: "Common multi-site businesses we design for",
          columns: 3,
          items: [
            {
              icon: "Store",
              title: "Retail Chains",
              text: { text: "Keep POS, payments and stock systems online in every store." },
              checks: [{ text: "Backup link for card payments" }, { text: "Guest Wi-Fi kept separate", links: [{ text: "Wi-Fi", href: ROUTES.managedWifi }] }],
            },
            {
              icon: "Warehouse",
              title: "Warehouses & Logistics",
              text: { text: "Connect warehouse systems, scanners and cameras across yards and depots." },
              checks: [{ text: "Stable links for WMS and ERP" }, { text: "4G/5G for yards and remote sites" }],
            },
            {
              icon: "Hotel",
              title: "Hotels & Hospitality",
              text: { text: "Link property systems, bookings and back office to head office and the cloud." },
              checks: [{ text: "Guest internet separate from operations" }, { text: "Priority for PMS and booking traffic" }],
            },
            {
              icon: "BriefcaseMedical",
              title: "Healthcare Groups",
              text: { text: "Connect clinics and pharmacies to shared patient and booking systems." },
              checks: [{ text: "Segmented networks for medical devices" }, { text: "Failover for clinical applications" }],
            },
            {
              icon: "Building2",
              title: "Head Office & Branch Offices",
              text: { text: "Give every office the same access to ERP, files, Microsoft 365 and voice." },
              checks: [{ text: "One policy for all offices" }, { text: "Direct, secure cloud access" }],
            },
            {
              icon: "Signal",
              title: "Temporary & Remote Sites",
              text: { text: "Bring construction sites, pop-up stores and new branches online quickly." },
              checks: [{ text: "Start on 4G/5G while fixed lines arrive" }, { text: "Same security as permanent sites" }],
            },
          ],
        },
      ],
    },
    {
      id: "sd-wan-applications",
      type: "table",
      head: {
        tag: "SD-WAN for Microsoft 365, Teams & cloud apps",
        heading: "Better Performance for\nBusiness Applications",
        highlightLast: 2,
        subhead: "SD-WAN treats each application differently, based on what it needs from the network.",
      },
      label: "How SD-WAN handles common business applications",
      columns: ["Application", "What users notice", "How SD-WAN handles it"],
      plainLast: true,
      rows: [
        {
          label: "Microsoft 365 & SaaS",
          cells: ["Slow Outlook, SharePoint and OneDrive at branches", "Identifies Microsoft 365 traffic and sends it out locally instead of through head office"],
        },
        {
          label: "Teams & VoIP",
          cells: [
            "Choppy audio, frozen video and dropped calls",
            "Gives voice and video top priority and keeps them on the path with the lowest delay, jitter and loss. Some platforms add error correction for lossy links",
          ],
        },
        {
          label: "ERP & business systems",
          cells: ["Timeouts and slow screens in SAP, Oracle or Dynamics", "Puts ERP ahead of bulk traffic and uses the best path to your data center or cloud region"],
        },
        {
          label: "POS & payments",
          cells: ["Card terminals that stop when the line fails", "Keeps payment traffic on the healthiest link and fails over to the backup automatically"],
        },
        {
          label: "Azure, AWS & private cloud",
          cells: ["Branch traffic to cloud servers routed the long way", "On supported platforms, a virtual SD-WAN edge in the cloud joins the same encrypted network"],
        },
        {
          label: "Backups & updates",
          cells: ["Large transfers slowing everyone else down", "Limits bandwidth for bulk transfers or moves them to a lower-priority link"],
        },
      ],
    },
    {
      id: "sd-wan-security",
      type: "blocks",
      head: {
        tag: "Secure SD-WAN",
        heading: "SD-WAN Security &\nNetwork Segmentation",
        highlightLast: 2,
        subhead: "Encryption protects traffic between sites. Segmentation and inspection decide what that traffic is allowed to reach.",
      },
      after: [
        {
          kind: "panels",
          items: [
            {
              tone: "white",
              title: "Encrypted Connectivity",
              sub: "How traffic is protected between sites",
              feats: [
                { icon: "Lock", title: "Encrypted tunnels", text: "IPsec tunnels carry traffic between branches, data center and cloud, over any link." },
                { icon: "Router", title: "Trusted devices only", text: "Edge devices authenticate, typically with certificates, before they join the network." },
                { icon: "Cloud", title: "Secure cloud access", text: "Local internet breakout is filtered at the branch or sent through a cloud security service." },
                { icon: "Monitor", title: "Controlled admin access", text: "Role-based logins, multi-factor sign-in where supported, and a record of every change." },
              ],
            },
            {
              tone: "dark",
              title: "Segmentation & Threat Protection",
              sub: "What each type of traffic can reach",
              feats: [
                { icon: "Grid2x2", title: "Separate networks", text: "POS, staff, guest and CCTV traffic stay apart across the whole WAN, not just at one site." },
                { icon: "ShieldCheck", title: "Branch firewall", text: "Firewall, intrusion prevention and web filtering at each site, where the platform includes them." },
                { icon: "Activity", title: "Central logging", text: "Security events from every branch in one place for review and alerts." },
                { icon: "Link", title: "Ready for SASE", text: "Many platforms connect to cloud security services as your needs grow." },
              ],
            },
          ],
        },
        {
          kind: "example",
          table: {
            title: "Sample Segmentation Policy",
            label: "Illustrative example",
            caption: "Example of which network zones can reach which systems",
            columns: ["Zone", "Can reach", "Blocked from"],
            blockLast: true,
            rows: [
              { label: "POS & payments", cells: ["Payment gateway, ERP", "Staff, guest and CCTV networks"] },
              { label: "Staff", cells: ["ERP, Microsoft 365, file servers", "POS systems, CCTV recorders"] },
              { label: "Guest Wi-Fi", cells: ["Internet only", "All internal networks"] },
              { label: "CCTV & IoT", cells: ["Recorder at head office", "Internet and other zones"] },
            ],
          },
          title: "Plan segmentation end to end",
          paragraphs: [
            {
              text: "Zones only work if they continue inside each site. We map them onto the branch switches and Wi-Fi networks, and onto the firewall rules at head office.",
              links: [
                { text: "switches", href: ROUTES.switching },
                { text: "Wi-Fi networks", href: ROUTES.managedWifi },
                { text: "firewall rules", href: ROUTES.ngfw },
              ],
            },
          ],
          rule: "For card payments, segmentation can help reduce the part of the network in scope for PCI DSS. Your assessor decides the final scope.",
        },
      ],
    },
    {
      id: "sd-wan-platforms",
      type: "choices",
      head: {
        tag: "SD-WAN technology partners",
        heading: "Comparing\nSD-WAN Platforms",
        highlightLast: 2,
        subhead: "We evaluate four SD-WAN vendor options against your sites, applications and team, then recommend one.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              title: "Cisco Catalyst SD-WAN / Meraki MX",
              text: { text: "Centralized SD-WAN, security and application-aware path selection." },
              rows: [
                { label: "Management", text: "Catalyst SD-WAN Manager, on-premises or cloud-hosted, or the cloud-only Meraki Dashboard" },
                { label: "Consider it when", text: "You run Cisco or Meraki branch estates", blue: true },
              ],
            },
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              title: "Fortinet FortiGate Secure SD-WAN",
              text: { text: "SD-WAN and next-generation firewall functions in one platform." },
              rows: [
                { label: "Management", text: "FortiManager or FortiGate Cloud" },
                { label: "Consider it when", text: "Your branches need integrated security and WAN control", blue: true },
              ],
            },
            {
              logo: partnerLogo("hpe-aruba-networking-logo.png", "HPE Aruba Networking (Hewlett Packard Enterprise) logo"),
              title: "HPE Aruba Networking EdgeConnect SD-WAN",
              text: { text: "Application-driven WAN optimization and orchestration." },
              rows: [{ label: "Consider it when", text: "You run larger multi-site environments and hybrid WANs", blue: true }],
            },
            {
              logo: partnerLogo("sophos-logo.svg", "Sophos logo"),
              title: "Sophos Firewall (XGS) with SD-WAN",
              text: { text: "Integrated SD-WAN and next-generation firewall with application-aware routing." },
              rows: [
                { label: "Management", text: "Sophos Central" },
                { label: "Consider it when", text: "You want a security-led branch deployment or already use Sophos", blue: true },
              ],
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which platform fits?",
          text: "We confirm the vendor and product after a site survey and a review of WAN availability, security policy and support-SLA requirements.",
          buttons: [{ text: "Request an Assessment", href: QUOTE }],
        },
      ],
    },
    {
      id: "sd-wan-deployment",
      type: "choices",
      head: {
        tag: "SD-WAN deployment models",
        heading: "Hardware, Cloud-Managed\nor Hybrid SD-WAN?",
        highlightLast: 3,
        subhead: "Where your SD-WAN is managed from affects control, rollout speed and what your team looks after.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "HardDrive",
              title: "Hardware-Based",
              text: { text: "Physical edge appliances at each site, managed from software you host." },
              rows: [
                { label: "Managed from", text: "Your data center, for example FortiManager or Catalyst SD-WAN Manager on-premises" },
                { label: "Best for", text: "Organizations that want management and logs on their own servers", blue: true },
                { label: "Keep in mind", text: "You host, update and back up the management platform" },
              ],
            },
            {
              icon: "Cloud",
              title: "Cloud-Managed",
              text: { text: "Edge appliances at each site, managed from the vendor's cloud console." },
              rows: [
                { label: "Managed from", text: "A vendor cloud dashboard, for example Meraki Dashboard, FortiGate Cloud or Sophos Central" },
                { label: "Best for", text: "Fast rollouts, many small sites and lean IT teams", blue: true },
                { label: "Keep in mind", text: "Check where logs and settings are stored, and how sites behave if the console is unreachable" },
              ],
            },
            {
              icon: "Link",
              title: "Hybrid",
              text: { text: "Physical edges at branches plus virtual edges in Azure, AWS or your data center." },
              rows: [
                { label: "Managed from", text: "One console, hosted on-premises or in the cloud" },
                { label: "Best for", text: "Businesses with applications split between the data center and public cloud", blue: true },
                { label: "Keep in mind", text: "More components to design and license; plan the cloud side from the start" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "managed-sd-wan",
      type: "choices",
      head: {
        tag: "Managed SD-WAN services",
        heading: "Who Runs\nYour SD-WAN?",
        highlightLast: 2,
        subhead: "Choose how much of the day-to-day work stays with your team. You can change the model later.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "Activity",
              dark: true,
              title: "Managed by GS IT",
              text: { text: "We run the network day to day." },
              rows: [
                { label: "GS IT handles", text: "Monitoring, changes, firmware and faults with providers" },
                { label: "Your team", text: "Approves changes and reports issues" },
                { label: "Choose this when", text: "You have no in-house network engineer or many sites" },
              ],
            },
            {
              icon: "Link",
              title: "Co-managed",
              text: { text: "Your IT team and GS IT share the work." },
              rows: [
                { label: "GS IT handles", text: "Monitoring, escalations and upgrades" },
                { label: "Your team", text: "Day-to-day policy changes in the console" },
                { label: "Choose this when", text: "You have IT staff but want backup and specialist help" },
              ],
            },
            {
              icon: "FileText",
              title: "Handover to your team",
              text: { text: "We design and build it, then hand it over." },
              rows: [
                { label: "GS IT handles", text: "Design, rollout, documentation and training" },
                { label: "Your team", text: "Running the network after handover" },
                { label: "Choose this when", text: "You have an experienced network team" },
              ],
            },
          ],
        },
      ],
      after: [
        {
          kind: "note",
          icon: "RefreshCw",
          text: {
            text: "Already running a network you want us to look after? See our IT AMC services.",
            links: [{ text: "IT AMC services", href: ROUTES.itAmc }],
          },
        },
      ],
    },
    {
      id: "client-reviews",
      type: "reviews",
      head: { tag: "Client reviews", heading: `Trusted by\n${portfolioFormatted.clients}+ Dubai Businesses`, highlightLast: 3, subhead: "" },
    },
    {
      id: "related-services",
      type: "blocks",
      head: {
        tag: "Related services",
        heading: "The Rest of\nYour Branch Network",
        highlightLast: 3,
        subhead: "SD-WAN connects your sites. These services cover the network inside each one.",
      },
      after: [
        {
          kind: "links",
          columns: 5,
          items: [
            {
              title: "Next-Generation Firewalls",
              text: "Need a firewall at each branch? GS IT supplies and configures next-generation firewalls for head offices and branches, with rules you can manage centrally.",
              href: ROUTES.ngfw,
            },
            {
              title: "IT AMC Services",
              text: "Need ongoing support for your IT network? Our IT annual maintenance contracts cover network devices, servers and users, alongside structured cabling for new sites.",
              href: ROUTES.itAmc,
            },
            { title: "Switching & Routing", text: "Core and access switches, VLANs and routing inside each site", href: ROUTES.switching },
            { title: "Business & Managed Wi-Fi", text: "Staff and guest Wi-Fi for offices, stores and hotels", href: ROUTES.managedWifi },
            { title: "Structured Cabling", text: "Copper and fiber cabling for new and moved sites", href: ROUTES.cabling },
          ],
        },
      ],
    },
    {
      id: "sd-wan-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "SD-WAN\nQuestions",
        highlightLast: 1,
        subhead: `Can’t find your question? Call ${contactData.phone} or email hello@gs-it.ae.`,
      },
      left: 6,
      items: [
        {
          question: "What is SD-WAN and how does it work?",
          answer:
            "SD-WAN (software-defined wide area network) connects branches, data centers and cloud services over multiple WAN links, such as fiber broadband, dedicated internet, MPLS and 4G/5G. Appliances at each site build encrypted overlays, measure each link's availability, latency, jitter and packet loss, and steer each application over the best path, using policies set from one central console.",
        },
        {
          question: "How much does SD-WAN cost in Dubai?",
          answer:
            "Cost depends on the number of sites, the edge device each site needs, licence terms, the internet links you choose and whether you want managed support. Licences are often sold as subscriptions. After a short review of your sites, GS IT sends an itemized proposal covering hardware, licences, installation and support.",
        },
        {
          question: "How long does an SD-WAN implementation take?",
          answer:
            "It depends on the number of sites and how quickly new internet links can be installed. We start with an assessment and one pilot branch to prove the design, then roll out the remaining sites in planned phases, often outside business hours. Your proposal includes a timeline for each phase.",
        },
        {
          question: "Do you offer managed SD-WAN services in Dubai?",
          answer:
            "Yes. After rollout, GS IT can monitor link health and branch performance, apply policy and firmware changes, and handle faults with your internet providers. You can hand us the day-to-day running, share it with your IT team, or run the network yourself after a documented handover.",
        },
        {
          question: "What is the difference between SD-WAN and MPLS?",
          answer:
            "MPLS is a private network service from a carrier, with performance set by contract. It separates traffic from the internet but does not encrypt it by default. SD-WAN is a software layer that runs over any mix of links, including MPLS, encrypts traffic between sites and picks the best path for each application in real time.",
        },
        {
          question: "Can SD-WAN work with our existing MPLS and internet lines?",
          answer:
            "Yes. SD-WAN treats an existing MPLS circuit as one more path, so you do not have to cancel it on day one. Many businesses keep MPLS at critical sites, add internet links under SD-WAN, and decide on each circuit at renewal time, based on how traffic actually uses it.",
        },
        {
          question: "What internet connections does each branch need for SD-WAN?",
          answer:
            "Most branches need at least two links so traffic can fail over. A common setup is fiber broadband or dedicated internet as the primary link and 4G/5G as backup. Lines from two different operators can still share the same building entry or fiber route, so we check the physical path before relying on it.",
        },
        {
          question: "Is SD-WAN secure?",
          answer:
            "SD-WAN encrypts traffic between sites, and many platforms include firewall, intrusion prevention and web filtering at the branch. Security still depends on the design: separating guest, POS and staff traffic, protecting local internet breakout, limiting admin access and keeping firmware current. GS IT plans these rules as part of the SD-WAN design.",
        },
        {
          question: "Do we still need a firewall if we have SD-WAN?",
          answer:
            "Usually, yes. Encryption protects traffic between sites, but it does not inspect it for threats. Some SD-WAN platforms, such as Fortinet FortiGate Secure SD-WAN and Sophos Firewall (XGS), combine SD-WAN and next-generation firewall functions, so one device does both jobs. Others pair the SD-WAN edge with a separate firewall or a cloud security service.",
        },
        {
          question: "What is the difference between SD-WAN and SASE?",
          answer:
            "SD-WAN connects sites and chooses the best path for their traffic. SASE (secure access service edge) combines SD-WAN with cloud-delivered security, such as secure web gateway and zero trust access, so users and branches get the same protection wherever they connect. Many businesses start with SD-WAN and add cloud security later.",
        },
        {
          question: "Which is better for SD-WAN, Fortinet or Cisco?",
          answer:
            "Neither is best for every network. Fortinet FortiGate Secure SD-WAN suits branches that need integrated security and WAN control, while Cisco Catalyst SD-WAN and Meraki MX suit Cisco or Meraki branch estates. We also evaluate HPE Aruba Networking EdgeConnect for larger multi-site and hybrid WANs, and Sophos Firewall (XGS) for security-led, Sophos-standardised branches. We recommend a platform after a site survey and a review of your applications.",
        },
        {
          question: "Will SD-WAN make our internet faster?",
          answer:
            "SD-WAN does not add bandwidth to a link. It makes better use of the links you already have: it sends priority applications over the healthiest path, uses backup links instead of leaving them idle, and moves traffic off a link that starts dropping packets. That usually means fewer dropped calls during link problems.",
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "Next-generation firewall", href: ROUTES.ngfw },
          { text: "Switching & routing", href: ROUTES.switching },
          { text: "Business & managed Wi-Fi", href: ROUTES.managedWifi },
          { text: "IT AMC services in Dubai", href: ROUTES.itAmc },
        ],
      },
    },
  ],
  contact: {
    tag: "SD-WAN service provider in Dubai",
    heading: "Connecting Several Sites?\nLet’s Plan It.",
    highlightLast: 3,
    text: "Tell us how many sites you have, the links at each and the applications that matter most.",
    steps: [
      { title: "We review your sites", text: "A GS IT engineer looks at your locations, links and applications." },
      { title: "We suggest a design", text: "You receive a recommended platform, link mix and pilot site." },
      { title: "You get an itemized proposal", text: "Hardware, licences, links, installation and support, listed separately." },
    ],
    image: "/assets/images/network-solutions/sd-wan-branch-connectivity-cta.webp",
    contacts: CONTACTS,
    formId: "sdwan-quote",
    formTitle: "Request an SD-WAN Assessment",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        "New SD-WAN deployment",
        "Replace or reduce MPLS",
        "Backup links or 5G failover",
        "Connect a new branch",
        "Managed SD-WAN support",
        "Other",
      ],
    },
    engineer: "network engineer",
    messageLabel: "Tell us about your sites",
    messagePlaceholder: "Head office in Business Bay and 8 stores. Each store has one fiber line and card payments drop when it fails.",
    submit: "Request an SD-WAN Assessment",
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
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      sameAs: ["https://twitter.com/gsituae", "https://www.facebook.com/gsituae/", "https://www.linkedin.com/company/gsituae/", "https://www.instagram.com/gsituae/"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: "SD-WAN Solutions in Dubai | Branch Connectivity | GS IT",
      description: "SD-WAN in Dubai for multi-branch businesses: WAN design, dual-link failover, MPLS and 4G/5G integration, Cisco, Fortinet, Aruba and Sophos, and managed support.",
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "GS IT",
        publisher: { "@id": `${SITE}/#organization` },
      },
      publisher: { "@id": `${SITE}/#organization` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE}${OG}`,
        width: 1200,
        height: 630,
      },
      breadcrumb: { "@id": `${PAGE}#breadcrumb` },
      mainEntity: { "@id": `${PAGE}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Network Solutions", item: `${SITE}${ROUTES.networkSolutions}` },
        { "@type": "ListItem", position: 3, name: "SD-WAN & Branch Connectivity", item: PAGE },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${PAGE}#service`,
      name: "SD-WAN and Branch Connectivity Solutions in Dubai",
      serviceType: "SD-WAN design, implementation and managed support",
      description:
        "SD-WAN solution design, appliance rollout, migration, policy configuration, testing and managed support for multi-site businesses in Dubai, covering multi-site WAN design, dual-link failover, application-aware routing, encrypted overlays, central policy, branch security and performance monitoring over internet, broadband, MPLS and 4G/5G links.",
      url: PAGE,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      },
      audience: {
        "@type": "BusinessAudience",
        name: "Businesses with multiple offices, branches or sites in Dubai",
      },
      isRelatedTo: [
        { "@type": "Service", name: "Next-generation firewall", url: `${SITE}${ROUTES.ngfw}` },
        { "@type": "Service", name: "Switching and routing", url: `${SITE}${ROUTES.switching}` },
        { "@type": "Service", name: "Business and managed Wi-Fi", url: `${SITE}${ROUTES.managedWifi}` },
        { "@type": "Service", name: "IT AMC", url: `${SITE}${ROUTES.itAmc}` },
        { "@type": "Service", name: "Structured cabling", url: `${SITE}${ROUTES.cabling}` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SD-WAN services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SD-WAN Assessment & Design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SD-WAN Implementation & Rollout" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Connectivity Integration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Security Integration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Centralized Management" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Monitoring, Maintenance & Support" } },
        ],
      },
      image: `${SITE}${OG}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE}#faq`,
      isPartOf: { "@id": `${PAGE}#webpage` },
      mainEntity: [],
    },
  ],
};
