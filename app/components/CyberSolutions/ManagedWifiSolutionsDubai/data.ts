// Generated word for word from the design handoff (pages/managed-wifi-solutions-dubai.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { CONTACTS, ROBOTS, ROUTES, SITE_NAME, WIFI_CLIENT_LOGOS, partnerLogo } from "../shared/it-infrastructure-shared";

const QUOTE = "#wifi-quote";

// Icons from the design's SVG sprite (24×24 outline)
const I = {
  layers: '<path d="M12 4l9 5-9 5-9-5z"/><path d="M3 14l9 5 9-5"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  tool: '<rect x="3" y="12" width="18" height="7" rx="2"/><path d="M7 15.5h.01M10 15.5h.01M14 15.5h3M8 12l-2-6M16 12l2-6"/>',
  server: '<rect x="4" y="3.5" width="16" height="7" rx="1.5"/><rect x="4" y="13.5" width="16" height="7" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>',
  wifiOff: '<path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/><path d="M3 3l18 18"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V8a4 4 0 018 0v2.5M12 14.5v2"/>',
  apps: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.5-.8-1.5-1.2-2.8-1.2-1.7 0-2.8.8-2.8 2 0 2.8 5.8 1.4 5.8 4.1 0 1.2-1.2 2-3 2-1.4 0-2.5-.5-3-1.4M12 6.5V8M12 16v1.5"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M7 13l3-3 2.5 2L17 8"/>',
  office: '<path d="M4 21V5l8-2v18M12 8h8v13M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2M2.5 21h19"/>',
  hotel: '<path d="M5 21V4h14v17M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4M3 21h18"/>',
  health: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M12 9v7M8.5 12.5h7M9 5V3.5h6V5"/>',
  store: '<path d="M4 9.5V20h16V9.5M3 5h18l-1.5 4.5a2.5 2.5 0 0 1-4.5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-4.5 0z"/><path d="M10 20v-5h4v5"/>',
  cap: '<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  warehouse: '<path d="M3 20V9l9-5 9 5v11"/><path d="M7 20v-7h10v7M7 15.5h10M7 18h10"/>',
  gov: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  arrowUr: '<path d="M7 17L17 7M8 7h9v9"/>',
  cloud: '<path d="M7 18h10a4 4 0 00.6-7.95A6 6 0 006.2 9.1 4.5 4.5 0 007 18z"/>',
  route: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 6c5 0 5 6 10 6M7 18c5 0 5-6 10-6"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2"/>',
  sliders: '<path d="M5 4v6M5 14v6M12 4v3M12 11v9M19 4v9M19 17v3"/><path d="M3 10h4M10 7h4M17 13h4"/>',
  chart: '<path d="M4 20h16"/><path d="M7 16v-4M12 16V7M17 16v-6"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z"/>',
  pulse: '<path d="M3 12h4l2.5-6 4 12 2.5-6H21"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
};

// Step number in place of an icon (numbered delivery steps)
const N = (n: string) => `<text x="12" y="16.5" text-anchor="middle" font-size="14" font-weight="500" fill="currentColor" stroke="none">${n}</text>`;

const OG_IMAGE = "/assets/images/network-solutions/managed-wifi-dubai-og.jpg";

export const managedWifiSolutionsDubai: CyberSolutionPage = {
  slug: "managed-wifi-solutions-dubai",
  seo: {
    title: "Managed Wi-Fi Dubai | Business Wi-Fi Solutions | GS IT",
    description: "Managed Wi-Fi in Dubai for offices, hotels, retail and warehouses. GS IT surveys, designs, deploys and monitors secure business Wi-Fi under an SLA.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "Managed Wi-Fi Solutions in Dubai | GS IT",
    ogDescription: "Secure, consistent business Wi-Fi for employees, guests, voice devices and operational systems, designed, deployed and monitored by GS IT.",
    image: OG_IMAGE,
    imageWidth: 920,
    imageHeight: 765,
    imageAlt: "Business professional working on a laptop over managed office Wi-Fi",
    twitterTitle: "Managed Wi-Fi Solutions in Dubai | GS IT",
    twitterDescription: "Secure, consistent business Wi-Fi for employees, guests, voice devices and operational systems, designed, deployed and monitored by GS IT.",
  },
  hero: {
    tag: "Managed Wi-Fi Dubai",
    heading: "Completely Managed\nWi-Fi Solutions for Businesses in Dubai",
    highlightLast: 6,
    description:
      "Through managed Wi-Fi services in Dubai, GS IT gives your business a fully operated wireless network with secure, consistent coverage for employees, guests, voice devices and operational systems. Our engineers handle design, deployment, security and day-to-day monitoring under a structured SLA.",
    keypoints: [
      "Site survey and coverage heatmap before any hardware is chosen",
      "Separate, authenticated networks for staff, guests and devices",
      "One dashboard for every access point and site",
      "24/7 monitoring with response targets set in your SLA",
    ],
    buttons: [
      { text: "Get a Free Wi-Fi Consultation", href: QUOTE, outline: false },
      { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "Survey-Led", desc: "Access point placement" },
      { value: "Controller or Cloud", desc: "Central management" },
      { value: "24/7", desc: "Remote monitoring" },
    ],
    image: {
      src: "/assets/images/network-solutions/managed-wifi-dubai-hero.webp",
      alt: "Business professional working on a laptop over managed office Wi-Fi in Dubai",
      width: 1856,
      height: 765,
    },
    mobbanner: "/assets/images/network-solutions/managed-wifi-dubai-mob-banner.jpeg",
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: WIFI_CLIENT_LOGOS, small: true },
    {
      id: "overview",
      type: "overview",
      head: {
        tag: "Overview",
        heading: "Managed Wi-Fi Services,\nDesigned and Run for You",
        highlightLast: 5,
        subhead: "One GS IT team surveys, designs, installs and then operates your business Wi-Fi, so you deal with one partner from the first heatmap to day-to-day support.",
      },
      layout: "side",
      tiles: [
        {
          variant: "photo",
          image: "/assets/images/network-solutions/managed-wifi-monitoring-dashboard.webp",
          alt: "Network engineer monitoring a managed Wi-Fi dashboard with a coverage heatmap in an open-plan office",
          title: "",
          dim: "",
          text: [],
        },
        {
          variant: "light",
          icon: I.layers,
          title: "Design to Delivery",
          dim: "",
          text: ["From predictive or onsite RF site surveys to controller- or cloud-managed deployment, we build your wireless connectivity end to end."],
        },
        {
          variant: "light",
          icon: I.target,
          title: "Coverage That Holds",
          dim: "",
          text: ["Heatmap-driven access point placement reduces dead zones and keeps signal quality consistent across your floors."],
        },
        {
          variant: "light",
          icon: I.tool,
          title: "Long-Term Support",
          dim: "",
          text: ["GS IT's 24/7 remote monitoring and SLA-defined responses keep your network running without straining your internal IT team."],
        },
        {
          variant: "light",
          icon: I.server,
          title: "Future-Ready Infrastructure",
          dim: "",
          text: ["Wi-Fi 6, 6E and 7 access points handle higher device density and scale as your business grows."],
        },
        {
          variant: "photo",
          image: "/assets/images/network-solutions/managed-wifi-business-team.webp",
          alt: "Business team reviewing work on a laptop over a managed wireless network",
          title: "",
          dim: "",
          text: [],
        },
      ],
    },
    {
      id: "wifi-challenges",
      type: "grid",
      head: {
        tag: "The problem",
        heading: "Wi-Fi Management\nChallenges Faced by Businesses",
        highlightLast: 4,
        subhead: "Unmanaged wireless networks create friction long before they cause a full outage. These are the issues our managed Wi-Fi solutions in Dubai resolve.",
      },
      columns: 3,
      items: [
        { icon: I.wifiOff, title: "Frequent Downtime", description: "Unexpected outages disrupt work. Proactive monitoring helps GS IT spot faults early." },
        { icon: I.target, title: "Dead Zones & Patchy Coverage", description: "Strategic access point placement and heatmap design fix the poor RF planning that limits signal range." },
        { icon: I.lock, title: "Security Vulnerabilities", description: "Role-based SSIDs, user and device authentication and access controls separate employee, guest and IoT traffic to protect internal data." },
        { icon: I.apps, title: "High-Density Congestion", description: "Capacity planning and Wi-Fi 6/7 access points keep performance steady under heavy device loads." },
        { icon: I.coin, title: "Unpredictable IT Costs", description: "Subscription models turn surprise maintenance and ageing hardware bills into fixed monthly expenses." },
        { icon: I.monitor, title: "Lack of Unified Control", description: "Controller or cloud dashboards replace tedious one-by-one access point management with a single, high-visibility interface." },
      ],
    },
    {
      id: "industries",
      type: "grid",
      head: {
        tag: "Industries we serve",
        heading: "Managed Wireless Networks\nfor Diverse Sectors",
        highlightLast: 3,
        subhead: "High-demand environments across the UAE rely on GS IT for wireless networks that hold up under tough conditions and growing device loads.",
      },
      columns: 4,
      items: [
        { icon: I.office, title: "Commercial", description: "Centralised management supports density-based, multi-floor access point deployment." },
        { icon: I.hotel, title: "Hospitality", description: "Property-wide roaming and automated guest portals reduce IT overhead." },
        { icon: I.health, title: "Healthcare", description: "Isolated guest access protects clinical systems and telemetry equipment." },
        { icon: I.store, title: "Retail", description: "Dedicated branch Wi-Fi keeps POS terminals and inventory tools online." },
        { icon: I.cap, title: "Education", description: "Custom content controls and campus Wi-Fi handle high student density." },
        { icon: I.warehouse, title: "Warehousing & Logistics", description: "Industrial access points maintain coverage through high metal racks and open bays." },
        { icon: I.gov, title: "Government & Public Sector", description: "Strict network segmentation and access point policies isolate sensitive data." },
        // The design links the whole card to the enquiry form; here the title and "Let's talk." link there
        {
          icon: I.arrowUr,
          dark: true,
          title: "Your Industry",
          description: `Don't see yours? ${portfolioFormatted.clients}+ clients across every sector.`,
          link: { text: "Let's talk.", href: QUOTE },
        },
      ],
    },
    {
      id: "wifi-features",
      type: "overview",
      head: {
        tag: "Key features",
        heading: "Maximise Uptime & Speed with\nManaged Wireless Networks",
        highlightLast: 3,
        subhead: "The technical capabilities built into the managed Wi-Fi services GS IT delivers across Dubai and the UAE.",
      },
      layout: "row",
      tiles: [
        { variant: "light", icon: I.cloud, title: "Cloud-Based Management", dim: "", text: ["One central controller or cloud dashboard gives visibility and policy control across every site."] },
        { variant: "light", icon: I.target, title: "Complete Coverage Design", dim: "", text: ["Predictive or onsite surveys and RF planning deliver strong, consistent indoor and outdoor signal."] },
        { variant: "light", icon: I.route, title: "Seamless Roaming", dim: "", text: ["Access points are planned and tuned together, so users and voice devices stay connected as they move between floors and areas."] },
        { variant: "light", icon: I.key, title: "Secure User Access", dim: "", text: ["Role-based SSIDs, user and device authentication and network isolation keep guests, users and IoT data apart."] },
        { variant: "light", icon: I.sliders, title: "Smart Traffic Control", dim: "", text: ["QoS policies prioritise voice and video calls over less critical traffic."] },
        { variant: "light", icon: I.chart, title: "High-Density Performance", dim: "", text: ["Wi-Fi 6, 6E and 7 access points can serve hundreds of concurrent devices, depending on model and design."] },
        { variant: "light", icon: I.globe, title: "Branded Guest Wi-Fi", dim: "", text: ["Custom portals offer secure guest logins, company branding and visitor insights."] },
        { variant: "light", icon: I.pulse, title: "24/7 Proactive Monitoring", dim: "", text: ["Continuous monitoring and usage visibility help catch errors and traffic spikes early."] },
      ],
    },
    {
      id: "business-impact",
      type: "overview",
      head: {
        tag: "Business impact",
        heading: "Less Network Friction,\nEfficient Operations",
        highlightLast: 2,
        subhead: "A professionally managed wireless network does more than fix connectivity. Here is the difference it makes to your operations.",
      },
      layout: "side",
      tiles: [
        { variant: "light", icon: I.pulse, title: "High Availability & Uptime", dim: "", text: ["SLA-backed commitments and proactive monitoring reduce disruptions."] },
        { variant: "light", icon: I.apps, title: "Improved Team Productivity", dim: "", text: ["Stable, responsive Wi-Fi lets your staff work without constant network drops."] },
        { variant: "light", icon: I.tool, title: "Reduced IT Workload", dim: "", text: ["GS IT handles configurations and updates, so your internal team can focus on core priorities."] },
        { variant: "light", icon: I.coin, title: "Predictable Monthly Expenses", dim: "", text: ["Managed Wi-Fi bundles your ongoing network needs into a single, fixed monthly fee."] },
        { variant: "light", icon: I.layers, title: "Scalable Across Locations", dim: "", text: ["Centralised provisioning lets you add new sites or access points without re-engineering."] },
        { variant: "light", icon: I.shield, title: "Stronger Network Security", dim: "", text: ["Segmentation and strict access policies help protect your critical business data."] },
      ],
    },
    // Two panels of numbered steps (the step number drawn in the feature chip)
    {
      id: "wifi-delivery",
      type: "blocks",
      head: {
        tag: "Step-by-step delivery",
        heading: "From Assessment to\nActive Management",
        highlightLast: 2,
        subhead: "Our managed Wi-Fi delivery in Dubai combines precise site surveys, custom heatmaps and 24/7 monitoring.",
      },
      after: [
        {
          kind: "panels",
          items: [
            {
              tone: "white",
              title: "Plan and build",
              feats: [
                { icon: N("01"), title: "Site Survey & RF Mapping", text: "Engineers carry out a predictive or onsite survey, mapping signals and checking interference to build precise coverage heatmaps." },
                {
                  icon: N("02"),
                  title: "Design & Capacity Planning",
                  text: "The Wi-Fi architecture is matched to user density and real bandwidth needs, and the brand and platform are confirmed against PoE budget, coverage requirements, security policy and support-SLA needs.",
                },
                { icon: N("03"), title: "Controller or Cloud Setup", text: "Centralised controller or cloud dashboards, role-based SSIDs and user and device authentication are configured for remote policy control." },
                { icon: N("04"), title: "Pilot Testing & Validation", text: "Wi-Fi performance is tested under real conditions before the final rollout." },
              ],
            },
            {
              tone: "white",
              title: "Secure, hand over and run",
              feats: [
                { icon: N("05"), title: "Full Deployment", text: "Access points are installed where the survey places them, covering indoor and outdoor areas." },
                { icon: N("06"), title: "Security & Segmentation", text: "VLAN segmentation and role-based access isolate employee data from guest zones." },
                { icon: N("07"), title: "Training & Documentation", text: "Handover sessions and documentation help your staff handle minor faults." },
                { icon: N("08"), title: "Monitoring & Optimisation", text: "After go-live, GS IT provides proactive monitoring and regular network and RF optimisation." },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "whats-included",
      type: "table",
      head: {
        tag: "What's included",
        heading: "Who Does What in\nManaged Wi-Fi",
        highlightLast: 2,
        subhead: "A clear split of work, so you know what GS IT runs and what stays with your team. The final scope is written into your proposal and SLA.",
      },
      label: "Responsibilities of GS IT and of your business in a managed Wi-Fi service",
      columns: ["Area", "GS IT", "Your team"],
      plainLast: true,
      rows: [
        { label: "Survey & design", cells: ["Predictive or onsite survey, heatmaps, capacity plan and platform recommendation", "Floor plans, site access and your list of users, devices and priority areas"] },
        { label: "Installation & setup", cells: ["Access point installation, SSIDs, authentication, guest portal and segmentation", "Approval of the design and access policies"] },
        { label: "Monitoring & faults", cells: ["24/7 monitoring, fault response within your SLA targets and RF optimisation", "Reporting issues users see on site and giving engineers access when a visit is needed"] },
        { label: "Changes & updates", cells: ["Firmware updates, policy and guest-setting changes, and regular policy reviews", "Requests for new users, sites or rules"] },
        { label: "Hardware issues", cells: ["Diagnosis and warranty escalation with the manufacturer", "Keeping equipment in place and powered"] },
        { label: "Internet lines", cells: ["Coordination with your provider when Wi-Fi faults trace back to the line", "Your internet service contract"] },
        { label: "Reporting", cells: ["Regular network health and usage reports", "Reviewing reports and approving recommended changes"] },
      ],
    },
    {
      id: "managed-vs-self-managed",
      type: "blocks",
      head: {
        tag: "Operational comparison",
        heading: "Managed Wi-Fi vs\nSelf-Managed Wi-Fi",
        highlightLast: 2,
        subhead: "Running Wi-Fi in-house carries hidden operational risks. See how fully managed Wi-Fi compares.",
      },
      after: [
        {
          kind: "compare",
          compare: {
            caption: "Aspect",
            label: "Comparison of self-managed Wi-Fi and managed Wi-Fi from GS IT",
            highlight: 1,
            columns: [{ label: "Self-Managed Wi-Fi" }, { label: "Managed Wi-Fi (GS IT)" }],
            rows: [
              {
                label: "Fault Response",
                values: [
                  { text: "Depends on internal IT availability. Faults outside office hours usually wait until the next working day." },
                  { text: "24/7 monitoring flags faults, including outside business hours, and GS IT responds within the targets in your SLA." },
                ],
              },
              {
                label: "Compliance Records",
                values: [
                  { text: "The business is fully responsible for meeting requirements and keeping records." },
                  { text: "Content filtering, user identity logging and data retention can be configured to your policy and documented for audits, depending on platform and licence." },
                ],
              },
              {
                label: "Brand Relationships",
                values: [
                  { text: "Hardware is usually sourced through resellers. Warranty claims and manufacturer escalations are handled by the business itself." },
                  { text: "GS IT works with wireless hardware manufacturers on warranty, support escalation and hardware replacement." },
                ],
              },
              {
                label: "Downtime Accountability",
                values: [
                  { text: "Resolution depends on who is available at the time. There is no external obligation on how quickly a fault gets fixed." },
                  { text: "GS IT's response and resolution targets are written into your SLA, whenever the fault occurs." },
                ],
              },
              {
                label: "Policy Maintenance",
                values: [
                  { text: "Without a dedicated owner, access rules and guest settings can stay unchanged for long periods, even as staff, devices and usage change." },
                  { text: "GS IT reviews and updates access policies, guest settings and segmentation rules as your business and network usage change." },
                ],
              },
              {
                label: "Cost Visibility",
                values: [
                  { text: "Costs include engineer salaries, hardware replacement, downtime losses and support." },
                  { text: "A single, predictable monthly fee covers monitoring, support and management." },
                ],
              },
              {
                label: "Visibility & Reporting",
                values: [
                  { text: "Visibility exists only if someone builds and maintains a monitoring setup. Most self-managed networks have no structured reporting." },
                  { text: "GS IT provides regular network health reports, usage analytics and performance summaries, so you always have a clear picture of your wireless network." },
                ],
              },
              {
                label: "Network Expertise Required",
                values: [
                  { text: "Needs a qualified network engineer in-house, a significant and ongoing salary commitment in Dubai." },
                  { text: "None on your side. GS IT's engineers handle technical decisions and ongoing tuning." },
                ],
              },
            ],
          },
        },
        {
          kind: "band",
          title: "Have an existing wireless setup that needs professional oversight?",
          text: "Our team can assess your current network, identify gaps and recommend the right managed approach.",
          buttons: [{ text: "Connect With Us", href: QUOTE }],
        },
      ],
    },
    {
      type: "logos",
      label: "Wi-Fi Partners",
      small: true,
      logos: [
        partnerLogo("cisco-logo.svg", "Cisco logo"),
        partnerLogo("hpe-logo.png", "HPE logo"),
        partnerLogo("fortinet-logo.svg", "Fortinet logo"),
        partnerLogo("ubiquiti-unifi-logo.png", "Ubiquiti UniFi logo"),
        partnerLogo("omada-tp-link-logo.png", "Omada by TP-Link logo"),
        partnerLogo("huawei-logo.png", "Huawei logo"),
      ],
    },
    {
      id: "wifi-brands",
      type: "choices",
      head: {
        tag: "Wi-Fi brands in Dubai",
        heading: "Compare\nBusiness Wi-Fi Brands",
        highlightLast: 3,
        subhead: "Every brand below is delivered as a fully managed business Wi-Fi solution. We recommend the platform after the site survey, once coverage, security policy and support needs are clear.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              title: "Cisco Managed Wi-Fi",
              text: { text: "Enterprise-grade business Wi-Fi with cloud or controller-based management and strong policy control." },
              rows: [
                { label: "Management", text: "Cloud dashboard or on-premise wireless controller" },
                { label: "Key capabilities", text: "Role-based access, guest Wi-Fi, location and usage analytics" },
                { label: "Best for", text: "Business-critical wireless and existing Cisco networks", blue: true },
              ],
            },
            {
              logo: partnerLogo("hpe-logo.png", "HPE logo"),
              title: "HPE Aruba Networking Wi-Fi",
              text: { text: "Cloud-managed business Wi-Fi that scales from a single office to multi-site enterprises." },
              rows: [
                { label: "Management", text: "Aruba Central cloud platform or a simple app-based setup" },
                { label: "Key capabilities", text: "AI-driven RF tuning, identity-based access, guest Wi-Fi" },
                { label: "Best for", text: "Growing businesses that want scalable, cloud-run Wi-Fi", blue: true },
              ],
            },
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              title: "Fortinet Secure Wi-Fi",
              text: { text: "Business Wi-Fi managed from the firewall, so wireless and network security share one policy." },
              rows: [
                { label: "Management", text: "Wireless controller built into FortiGate" },
                { label: "Key capabilities", text: "Security inspection, segmentation and Wi-Fi in one console" },
                { label: "Best for", text: "Businesses that want Wi-Fi and branch security managed together", blue: true },
              ],
            },
            {
              logo: partnerLogo("ubiquiti-unifi-logo.png", "Ubiquiti UniFi logo"),
              title: "Ubiquiti UniFi Wi-Fi",
              text: { text: "Cost-effective business Wi-Fi with centralised management across indoor and outdoor areas." },
              rows: [
                { label: "Management", text: "UniFi cloud console for one or many sites" },
                { label: "Key capabilities", text: "Remote management, guest portal, indoor and outdoor coverage" },
                { label: "Best for", text: "SMB, hospitality and multi-site deployments", blue: true },
              ],
            },
            {
              logo: partnerLogo("omada-tp-link-logo.png", "Omada by TP-Link logo"),
              title: "TP-Link Omada Wi-Fi",
              text: { text: "Centrally managed business Wi-Fi with guest portal and seamless roaming." },
              rows: [
                { label: "Management", text: "Omada controller on site or Omada Cloud" },
                { label: "Key capabilities", text: "Captive portal, seamless roaming, centralised policy" },
                { label: "Best for", text: "Budget-conscious SMB, retail and hospitality sites", blue: true },
              ],
            },
            {
              logo: partnerLogo("huawei-logo.png", "Huawei logo"),
              title: "Huawei eKit Wi-Fi",
              text: { text: "SMB-focused business Wi-Fi with simplified deployment and easy day-to-day management." },
              rows: [
                { label: "Management", text: "eKit cloud app or local controller" },
                { label: "Key capabilities", text: "Quick deployment, guest access, remote monitoring" },
                { label: "Best for", text: "SMB and mid-size sites that want easy-to-manage Wi-Fi", blue: true },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "grid",
      head: {
        tag: "Why choose us",
        heading: "Proactive Wireless Management\nfor UAE Businesses",
        highlightLast: 3,
        subhead: `Backed by ${portfolioData.years}+ years of UAE network work, GS IT provides managed wireless network solutions that fit your budget and the way you operate.`,
      },
      columns: 3,
      items: [
        { title: "Multi-Sector Deployments", description: "GS IT brings local field experience to the structural demands of complex sites." },
        { title: "SLA-Backed Network Support", description: "Real-time monitoring and fault remediation within the response and resolution targets in your SLA." },
        { title: "Logging & Audit Support", description: "User logging and data retention are configured to your policy, so you have records to share with auditors." },
        { title: "Customised Wi-Fi Design", description: "Every setup is designed around your actual workspace, user count and data needs, based on a site survey." },
        { title: "Future-Ready Wi-Fi Standards", description: "Designs use Wi-Fi 6, 6E or 7 where your devices support it, with 24/7 remote support and scheduled maintenance after go-live." },
        { title: "One Partner for the Whole Network", description: "The same team can look after the switching, cabling and IT support behind your Wi-Fi, so faults don't bounce between suppliers." },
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
        heading: "The Rest of\nYour Network",
        highlightLast: 2,
        subhead: "Wi-Fi depends on the switching, cabling and support behind it.",
      },
      // The design's fifth card, Wi-Fi Support & Maintenance (/wifi-support-and-maintenance), has no page here yet
      after: [
        {
          kind: "links",
          columns: 4,
          items: [
            { title: "Wi-Fi Solutions", text: "Wi-Fi installation for offices, campuses, hotels and villas across the UAE.", href: ROUTES.wifi },
            { title: "Switching & Routing", text: "PoE switches, VLANs and routing behind every access point.", href: ROUTES.switching },
            { title: "Structured Cabling", text: "Copper and fibre cabling to each access point location.", href: ROUTES.cabling },
            { title: "IT AMC Services", text: "Annual maintenance for network devices, servers and users.", href: ROUTES.itAmc },
          ],
        },
      ],
    },
    {
      id: "wifi-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Managed Wi-Fi\nQuestions",
        highlightLast: 1,
        subhead: `Can’t find your question? Call ${contactData.phone} or email hello@gs-it.ae.`,
      },
      left: 6,
      items: [
        {
          question: "How do managed Wi-Fi services in Dubai work for businesses?",
          answer:
            "With managed Wi-Fi services in Dubai, a managed Wi-Fi provider takes over your wireless network. GS IT handles the design, deployment, security and ongoing monitoring, so your internal team doesn't have to. For your business, this means fewer IT escalations, more predictable infrastructure costs and a wireless network that GS IT keeps tuned. Connectivity becomes a business utility rather than an ongoing IT task.",
        },
        {
          question: "How much do managed Wi-Fi services cost in Dubai?",
          answer:
            "Cost depends on the area to cover, the number of users and devices, the access point brand and licence terms, any cabling or switch upgrades, and the support level you choose. GS IT does not publish prices because two sites rarely need the same design. After a site survey, you receive an itemised proposal that lists hardware, licences, installation and monthly management separately.",
        },
        {
          question: "What is Wi-Fi as a Service and how is it different from managed Wi-Fi?",
          answer:
            "Both models move day-to-day Wi-Fi operations to a provider. With managed Wi-Fi, GS IT designs, deploys, secures and monitors your wireless network under an SLA. Wi-Fi as a Service is a subscription model that turns surprise maintenance and ageing hardware bills into a fixed monthly expense. GS IT scopes the approach around your budget and operating preferences.",
        },
        {
          question: "How secure are managed wireless network solutions?",
          answer:
            "Security is part of the design. Role-based SSIDs separate employees, guests, voice devices and operational systems, users and devices are authenticated before they connect, and VLAN segmentation keeps guest traffic away from internal data. GS IT also reviews and updates access policies, guest settings and segmentation rules as your business changes.",
        },
        {
          question: "Does GS IT manage both indoor and outdoor Wi-Fi coverage in Dubai?",
          answer:
            "Yes. Predictive or onsite surveys and RF planning cover indoor and outdoor areas, and access points are installed where the survey shows they are needed, including demanding spaces such as warehouses with high metal racks and open bays. Outdoor access points are chosen to suit the location.",
        },
        {
          question: "Can the network support many users and devices simultaneously?",
          answer:
            "Yes, when it is designed for it. Capacity planning starts from user density and real bandwidth needs, and Wi-Fi 6, 6E and 7 access points can serve hundreds of concurrent devices, depending on the model and the design. QoS policies prioritise voice and video so business-critical traffic stays responsive under load.",
        },
        {
          question: "What does the cloud managed Wi-Fi dashboard let me do?",
          answer:
            "A central controller or cloud dashboard gives one view of every access point and site. It is used for policy control, SSID and guest access settings, roaming and usage visibility. GS IT runs it day to day and shares regular network health reports, usage analytics and performance summaries with you.",
        },
        {
          question: "Is the managed Wi-Fi service scalable as my business grows?",
          answer:
            "Yes. Centralised provisioning lets you add new sites or access points without re-engineering the network, and Wi-Fi 6, 6E and 7 access points give room for growing device numbers.",
        },
        {
          question: "Which industries benefit most from managed Wi-Fi?",
          answer:
            "Commercial offices, hospitality, healthcare, retail, education, warehousing and logistics, and government and public sector organisations all benefit. Coverage and security are designed around each environment's conditions and device loads.",
        },
        {
          question: "What happens when the network goes down or runs slowly?",
          answer:
            "24/7 monitoring flags faults and performance spikes, often before users notice. GS IT responds within the response and resolution targets set in your SLA, including outside business hours.",
        },
        {
          question: "How does GS IT keep our business Wi-Fi reliable?",
          answer:
            "Reliability comes from survey-led access point placement, 24/7 monitoring, regular RF optimisation and policy reviews, with response and resolution targets set in your SLA. GS IT also works with wireless hardware manufacturers on warranty, support escalation and hardware replacement.",
        },
        {
          question: "Which Wi-Fi brands does GS IT work with, and how do they compare?",
          answer:
            "GS IT delivers managed business Wi-Fi on Cisco, HPE Aruba Networking, Fortinet, Ubiquiti UniFi, TP-Link Omada and Huawei eKit. Cisco suits business-critical wireless and Cisco environments. HPE Aruba Networking suits growing businesses that want scalable, cloud-run Wi-Fi. Fortinet suits businesses that want Wi-Fi and branch security managed together on FortiGate. Ubiquiti UniFi suits SMB, hospitality and multi-site deployments. TP-Link Omada suits budget-conscious SMB, retail and hospitality sites, and Huawei eKit suits SMB and mid-size sites that want cost-effective, easy-to-manage Wi-Fi. GS IT recommends a brand after the site survey.",
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "Wi-Fi solutions in Dubai", href: ROUTES.wifi },
          { text: "Switching & routing", href: ROUTES.switching },
          { text: "Structured cabling", href: ROUTES.cabling },
          { text: "IT AMC services in Dubai", href: ROUTES.itAmc },
        ],
      },
    },
  ],
  contact: {
    tag: "Managed Wi-Fi provider in Dubai",
    heading: "Is Your Business Network\nManaged or Just Connected?",
    highlightLast: 4,
    text: "GS IT's managed Wi-Fi services give you a fully operated wireless network with defined support and continuous monitoring. Tell us about your space and we will scope the right approach.",
    steps: [
      { title: "We review your space", text: "A GS IT engineer looks at your floors, users, devices and current Wi-Fi." },
      { title: "We suggest a design", text: "You receive a survey plan, a recommended platform and a support model." },
      { title: "You get an itemised proposal", text: "Hardware, licences, installation and support, listed separately." },
    ],
    image: "/assets/images/network-solutions/managed-wifi-cta.webp",
    contacts: CONTACTS,
    formId: "wifi-quote",
    formTitle: "Get a Free Wi-Fi Consultation",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: ["New Wi-Fi deployment", "Managed Wi-Fi for an existing network", "Wi-Fi site survey", "Guest Wi-Fi", "Wi-Fi support", "Other"],
    },
    engineer: "network engineer",
    messageLabel: "Tell us about your site",
    messagePlaceholder: "Two floors in Business Bay, 120 staff plus visitors. Weak signal in the meeting rooms.",
    submit: "Request a Wi-Fi Consultation",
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
      "@id": `${SITE}/managed-wifi-solutions-dubai#webpage`,
      url: `${SITE}/managed-wifi-solutions-dubai`,
      name: "Managed Wi-Fi Dubai | Business Wi-Fi Solutions | GS IT",
      description: "Managed Wi-Fi in Dubai for offices, hotels, retail and warehouses. GS IT surveys, designs, deploys and monitors secure business Wi-Fi under an SLA.",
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
        url: `${SITE}${OG_IMAGE}`,
        width: 1200,
        height: 630,
      },
      breadcrumb: { "@id": `${SITE}/managed-wifi-solutions-dubai#breadcrumb` },
      mainEntity: { "@id": `${SITE}/managed-wifi-solutions-dubai#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/managed-wifi-solutions-dubai#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Network Solutions", item: `${SITE}${ROUTES.networkSolutions}` },
        { "@type": "ListItem", position: 3, name: "Managed Wi-Fi Solutions in Dubai", item: `${SITE}/managed-wifi-solutions-dubai` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/managed-wifi-solutions-dubai#service`,
      name: "Managed Wi-Fi Solutions in Dubai",
      serviceType: "Managed Wi-Fi",
      description:
        "Business and managed Wi-Fi in Dubai: wireless surveys, controller or cloud-managed access points, role-based SSIDs, guest access, authentication, RF optimisation, roaming and usage visibility, with 24/7 monitoring and support.",
      provider: { "@id": `${SITE}/#organization` },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      brand: [
        { "@type": "Brand", name: "Cisco" },
        { "@type": "Brand", name: "HPE Aruba Networking" },
        { "@type": "Brand", name: "Fortinet" },
        { "@type": "Brand", name: "Ubiquiti" },
        { "@type": "Brand", name: "TP-Link Omada" },
        { "@type": "Brand", name: "Huawei eKit" },
      ],
      url: `${SITE}/managed-wifi-solutions-dubai`,
      image: `${SITE}${OG_IMAGE}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/managed-wifi-solutions-dubai#faq`,
      isPartOf: { "@id": `${SITE}/managed-wifi-solutions-dubai#webpage` },
      mainEntity: [],
    },
  ],
};
