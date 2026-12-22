// Generated word for word from the design handoff (pages/switching-and-routing-solutions.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import {
  contactData,
  FOUNDED_YEAR,
  portfolioData,
  portfolioFormatted,
} from "@/app/components/common/data";
import {
  CLIENT_LOGOS,
  CONTACTS,
  ROBOTS,
  ROUTES,
  SITE_NAME,
  partnerLogo,
} from "../shared/it-infrastructure-shared";

const QUOTE = "#switching-quote";
const PAGE = `${SITE}${ROUTES.switching}`;
const OG = "/assets/images/network-solutions/switching-routing-dubai-og.jpg";
// Share image (og:image / twitter:image): the page's mobile banner
const SHARE = "/assets/images/switching-routing/16.jpg";
const SHARE_TITLE = "Enterprise Switching & Routing for Dubai Businesses | GS IT";
const SHARE_DESCRIPTION =
  "Build resilient business networks with managed switches, enterprise routing, VLAN segmentation, PoE and multi-site connectivity from GS IT.";

export const switchingAndRoutingSolutions: CyberSolutionPage = {
  slug: "switching-and-routing-solutions",
  seo: {
    title: "Switching and Routing Solutions in Dubai | GS IT",
    description:
      "Switching and routing solutions in Dubai: managed Layer 2/Layer 3 switches, enterprise routers, VLANs, PoE and QoS, designed, deployed and supported by GS IT.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: SHARE_TITLE,
    ogDescription: SHARE_DESCRIPTION,
    image: SHARE,
    imageWidth: 716,
    imageHeight: 550,
    imageType: "image/jpeg",
    imageAlt: "Ethernet network cable being connected to a laptop",
    twitterTitle: SHARE_TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    tag: `Switching & Routing · Dubai & UAE · Since ${FOUNDED_YEAR}`,
    heading: "Switching & Routing\nSolutions in Dubai",
    highlightLast: 3,
    description:
      "Managed switching and enterprise routing from GS IT keep offices, campuses and branches across the UAE segmented, resilient and ready for growth.",
    buttons: [
      { text: "See our solutions", href: "#solutions", outline: false, hideUrl: true },
      { text: "Book a network assessment", href: QUOTE, outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years of experience" },
      { value: "L2 to L3", desc: "Full switching stack" },
      { value: "Multi-Site", desc: "Office, campus & branch" },
      { value: "End-to-End", desc: "Design to support" },
    ],
    image: {
      src: "/assets/images/switching-routing/banner.jpeg",
      alt: "Network cable being connected to a managed switch port",
      width: 1264,
      height: 763,
    },
    mobileImage: SHARE,
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "overview",
      type: "def",
      head: {
        tag: "Overview",
        heading: "Resilient Architectures for\nUAE Enterprises",
        highlightLast: 2,
        subhead: "",
      },
      headInside: true,
      lead: {
        text: "Switching connects the servers, Wi-Fi access points, IP phones, cameras and other devices your teams rely on. Routing moves traffic between VLANs, sites and the internet.",
      },
      paragraphs: [
        "Together they form the wired foundation of an office, campus or branch network. GS IT delivers both layers for businesses across Dubai and the UAE, with each network sized to its site count, user density, PoE needs and traffic.",
      ],
      feats: [
        {
          icon: "ShieldCheck",
          title: "Resilient by Design",
          text: "Redundant uplinks, link failover and pre-tested configurations keep downtime low.",
        },
        {
          icon: "Grid2x2",
          title: "Segmented & Secure",
          text: "VLANs and access policies keep departments, guests and connected devices apart.",
        },
        {
          icon: "ChartColumn",
          title: "Ready to Scale",
          text: "Port capacity, PoE budget and routing leave room for growth beyond today’s headcount.",
        },
      ],
      panel: {
        kind: "layers",
        label: "Switching and routing at a glance",
        layers: [
          {
            icon: "HardDrive",
            kicker: "Layer 2 & 3",
            title: "Switching",
            checks: [
              "Access, distribution and core switching",
              "VLAN segmentation and inter-VLAN routing",
              "PoE for access points, IP phones and cameras",
              "QoS that puts voice and video first",
            ],
          },
          {
            icon: "Route",
            kicker: "Layer 3 & WAN",
            title: "Routing",
            checks: [
              "Internet breakout and WAN edge routing",
              "Secure links between UAE branches",
              "Static, OSPF, BGP and EIGRP (Cisco) routing",
              "Link failover and load balancing",
            ],
          },
        ],
        scope: {
          title: "One team, end to end",
          steps: [
            "Assess",
            "Design",
            "Supply",
            "Deploy",
            "Test",
            "Document",
            "Support",
          ],
        },
      },
    },
    {
      id: "switching-basics",
      type: "overview",
      head: {
        tag: "Before you start",
        heading: "Switching & Routing:\nWhat Businesses Need to Know",
        highlightLast: 5,
        subhead:
          "Port counts, redundancy, VLANs and PoE shape how a network is scoped and which equipment your business needs.",
      },
      layout: "side",
      tiles: [
        {
          variant: "light",
          icon: "HardDrive",
          title: "Port Count & Growth",
          dim: "",
          text: [
            "Sizing for today’s users, devices and floors, plus spare ports and PoE, lets new hires join without another switch purchase.",
          ],
        },
        {
          variant: "light",
          icon: "Route",
          title: "Redundant Uplinks",
          dim: "",
          text: [
            "Two uplinks between switch layers, and a second WAN link where available, let a floor or site stay online when one cable or circuit fails.",
          ],
        },
        {
          variant: "light",
          icon: "SlidersHorizontal",
          title: "Managed vs. Unmanaged Switches",
          dim: "",
          text: [
            "Managed switches add VLANs, QoS, access policies and monitoring for business traffic, while unmanaged units belong on simple, non-critical links.",
          ],
        },
        {
          variant: "light",
          icon: "Layers",
          title: "When You Need a Layer 3 Switch",
          dim: "",
          text: [
            "Once several VLANs exchange heavy traffic, a Layer 3 switch routes it locally and takes that load off the main router.",
          ],
        },
        {
          variant: "light",
          icon: "Grid2x2",
          title: "VLANs in a Business Network",
          dim: "",
          text: [
            "Logical segmentation separates your departments, guests, voice and CCTV devices on a single physical switch.",
          ],
        },
        {
          variant: "light",
          icon: "Signal",
          title: "PoE for Connected Devices",
          dim: "",
          text: [
            "PoE switches power Wi-Fi access points, IP phones and cameras over the network cable, which makes the total PoE budget a key sizing decision.",
          ],
        },
      ],
    },
    {
      id: "solutions",
      type: "grid",
      head: {
        tag: "Our solutions",
        heading: "Capabilities Across\nEach Network Layer",
        highlightLast: 2,
        subhead:
          "Enterprise switching and routing solutions covering access switches, core infrastructure and secure routing between your sites.",
      },
      columns: 3,
      items: [
        {
          icon: "Layers",
          title: "Managed Layer 2 & Layer 3 Switching",
          description:
            "Access and distribution switches with VLANs, inter-VLAN routing and QoS configured to your needs.",
        },
        {
          icon: "Globe",
          title: "Enterprise Router Deployment",
          description:
            "Head-office and branch routers with internet breakout, WAN edge routing and multi-circuit redundancy.",
        },
        {
          icon: "Grid2x2",
          title: "VLAN Design & Segmentation",
          description:
            "Departments, guests and IoT devices split into separate segments, each with its own access rules.",
        },
        {
          icon: "Lock",
          title: "Network Access Control",
          description:
            "Port-level authentication and access policies, on switches that support them, help keep unknown devices off your network.",
        },
        {
          icon: "Route",
          title: "Multi-Site WAN Routing",
          description:
            "Routed links between UAE branches, with failover and load balancing across sites.",
        },
        {
          icon: "Server",
          title: "Core Network Infrastructure",
          description:
            "High-density switching with resilient uplinks for data centers, campuses and head offices.",
        },
        {
          icon: "Link",
          title: "Routing Protocol Configuration",
          description:
            "OSPF, BGP and, on Cisco platforms, EIGRP configured for dynamic path selection and automatic failover.",
        },
        {
          icon: "Gauge",
          title: "QoS & Traffic Prioritization",
          description:
            "Policies that give voice and real-time traffic priority over background office data.",
        },
        {
          icon: "Signal",
          title: "PoE Switching for Connected Devices",
          description:
            "Switches sized to the power draw of your access points, phones and cameras, with PoE controlled port by port.",
        },
      ],
    },
    {
      id: "warning-signs",
      type: "grid",
      head: {
        tag: "Core infrastructure risks",
        heading: "Signs Your Switching & Routing\nNeed Attention",
        highlightLast: 2,
        subhead:
          "Most network upgrades become urgent after months of small warnings that are easy to miss in daily operations.",
      },
      columns: 3,
      items: [
        {
          icon: "Gauge",
          title: "Frequent Slowdowns at Peak Hours",
          description:
            "Heavy traffic slows applications and calls when switches and uplinks lack the capacity to carry it.",
        },
        {
          icon: "Grid2x2",
          title: "No Traffic Separation by Department",
          description:
            "A flat switch setup can expose payroll and HR data to staff who should not reach it.",
        },
        {
          icon: "WifiOff",
          title: "Single WAN Link with No Failover",
          description:
            "Your whole office goes offline when its only internet circuit has an outage.",
        },
        {
          icon: "TriangleAlert",
          title: "Guest Devices on the Business Network",
          description:
            "Without a guest VLAN, malware on a visitor’s device can reach your main servers.",
        },
        {
          icon: "Building2",
          title: "Growth Outpacing Switch Capacity",
          description:
            "New staff and devices on a layout that cannot scale bring unstable connections and outages.",
        },
        {
          icon: "FileText",
          title: "No Current Network Documentation",
          description:
            "Fixing faults takes longer without routing diagrams and current switch configurations.",
        },
      ],
      after: [
        {
          kind: "band",
          title: "Recognize two or more of these?",
          text: "A network assessment pinpoints gaps in your switching and routing and ranks them by business impact.",
          buttons: [{ text: "Book a Network Assessment", shortText: "Book assessment", href: QUOTE, hideUrl: true }],
        },
      ],
    },
    {
      id: "how-we-work",
      type: "overview",
      head: {
        tag: "How we work",
        heading: "A Planned Path\nto Go-Live",
        highlightLast: 2,
        subhead:
          "Deployments start with a clear picture of your traffic, sites and security needs, and the design follows from what the survey finds.",
      },
      layout: "row",
      tiles: [
        {
          variant: "light",
          label: "Step 01",
          title: "Site Survey & Assessment",
          dim: "",
          text: [
            "We audit existing infrastructure, map cable runs and review port counts, PoE budget, WAN links and security policy.",
          ],
        },
        {
          variant: "light",
          label: "Step 02",
          title: "Network Architecture Design",
          dim: "",
          text: [
            "Engineers draft a topology for switch hierarchy, VLANs, routing and redundancy.",
          ],
        },
        {
          variant: "light",
          label: "Step 03",
          title: "Hardware Selection & Supply",
          dim: "",
          text: [
            "Survey findings guide brand and model choices for your port, PoE and WAN needs.",
          ],
        },
        {
          variant: "light",
          label: "Step 04",
          title: "Configuration & Deployment",
          dim: "",
          text: [
            "Off-site pre-staging, planned migration and link testing limit cutover downtime.",
          ],
        },
      ],
    },
    {
      id: "after-go-live",
      type: "grid",
      head: {
        tag: "Post-deployment",
        heading: "What Happens\nAfter Go-Live",
        highlightLast: 2,
        subhead:
          "GS IT stays involved after handover to keep the network performing as designed and adapting to new needs.",
      },
      columns: 3,
      items: [
        {
          icon: "FileText",
          title: "Documentation Handover",
          description:
            "As-built diagrams and configuration records handed over at project close.",
        },
        {
          icon: "MapPin",
          title: "Engineer Walkthrough",
          description:
            "An on-site walkthrough of the setup for your IT team, led by the deployment engineer.",
        },
        {
          icon: "Monitor",
          title: "Monitoring Setup",
          description:
            "Monitoring tools that alert you to connectivity issues and interface errors.",
        },
        {
          icon: "RefreshCw",
          title: "AMC Coverage Option",
          description:
            "Annual contracts for ongoing support, firmware updates and site visits.",
        },
        {
          icon: "ChartColumn",
          title: "Periodic Network Review",
          description:
            "Scheduled reviews under AMC coverage adapt the setup as operations change.",
        },
      ],
    },
    {
      id: "with-gs-it",
      type: "blocks",
      head: {
        tag: "The difference",
        heading: "With GS IT vs.\nWithout a Specialist",
        highlightLast: 3,
        subhead:
          "Working with dedicated network engineers changes how a network is designed, specified, documented and supported.",
      },
      after: [
        {
          kind: "compare",
          compare: {
            caption: "Aspect",
            label:
              "Switching and routing deployment with GS IT compared with no network specialist",
            highlight: 1,
            columns: [
              { label: "Without a specialist" },
              { label: "With GS IT" },
            ],
            rows: [
              {
                label: "Network design",
                values: [
                  {
                    text: "Hardware purchased before design may have the wrong port counts or no redundancy.",
                  },
                  {
                    text: "Switch hierarchy, VLANs and routing are mapped before hardware is ordered.",
                  },
                ],
              },
              {
                label: "VLAN segmentation",
                values: [
                  {
                    text: "Guest and staff traffic share one network, leaving internal data open to visitors’ devices.",
                  },
                  {
                    text: "Separate VLANs for department, guest, VoIP and CCTV traffic.",
                  },
                ],
              },
              {
                label: "WAN redundancy",
                values: [
                  {
                    text: "A single internet link can mean full downtime while you wait on the ISP.",
                  },
                  {
                    text: "Where a second link is available, automatic failover keeps the business online during an outage.",
                  },
                ],
              },
              {
                label: "Hardware specification",
                values: [
                  {
                    text: "Generic budget models can lack the PoE capacity or management tools you need.",
                  },
                  {
                    text: "Access, distribution and core switches matched to your port count, throughput and PoE budget.",
                  },
                ],
              },
              {
                label: "Documentation",
                values: [
                  {
                    text: "Missing documentation leaves teams guessing during critical fixes.",
                  },
                  {
                    text: "Complete IP schemas, VLAN tables and as-built topology maps.",
                  },
                ],
              },
              {
                label: "Post-deployment support",
                values: [
                  {
                    text: "Firmware goes unpatched and small faults escalate.",
                  },
                  {
                    text: "AMC coverage with firmware updates, monitoring and support.",
                  },
                ],
              },
            ],
          },
        },
      ],
    },
    {
      id: "industries",
      type: "overview",
      head: {
        tag: "Verticals we cover",
        heading: "Networks Built for\nYour Business Environment",
        highlightLast: 3,
        subhead:
          "Switching and routing needs change with each sector’s traffic, security and uptime demands, and GS IT plans for them across the UAE.",
      },
      layout: "row",
      tiles: [
        {
          variant: "light",
          icon: "Hotel",
          title: "Hospitality",
          dim: "",
          text: [
            "Guest, staff and CCTV traffic on separate VLANs, with PoE for access points.",
          ],
        },
        {
          variant: "light",
          icon: "Server",
          title: "Data Centers",
          dim: "",
          text: ["Low-latency fabric and redundant uplinks for server and storage traffic."],
        },
        {
          variant: "light",
          icon: "Building2",
          title: "Corporate Offices",
          dim: "",
          text: ["Floor switches linked by high-speed Layer 3 routing."],
        },
        {
          variant: "light",
          icon: "BriefcaseMedical",
          title: "Healthcare",
          dim: "",
          text: [
            "Segmented networks that protect clinical systems and support high-volume medical imaging.",
          ],
        },
        {
          variant: "light",
          icon: "Store",
          title: "Retail",
          dim: "",
          text: [
            "Checkout and payment systems segmented away from guest Wi-Fi.",
          ],
        },
        {
          variant: "light",
          icon: "CircleDollarSign",
          title: "Finance",
          dim: "",
          text: [
            "Monitored routing and isolated segments that protect transaction and client data.",
          ],
        },
        {
          variant: "light",
          icon: "Landmark",
          title: "Government",
          dim: "",
          text: [
            "Secure agency routing with sensitive systems on isolated segments.",
          ],
        },
        {
          variant: "dark",
          icon: "ArrowUpRight",
          title: "Your Industry",
          dim: "",
          text: [
            `Don’t see yours? We serve ${portfolioFormatted.clients}+ UAE clients across many sectors. Let’s talk.`,
          ],
          href: QUOTE,
          hideUrl: true,
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "grid",
      head: {
        tag: "Why choose us",
        heading: "Powering Enterprise\nConnectivity Across the UAE",
        highlightLast: 4,
        subhead:
          "GS IT combines certified network engineering with a long UAE track record to deliver switching and routing solutions in Dubai that continue to perform as your business grows.",
      },
      columns: 3,
      items: [
        {
          icon: "Router",
          title: "Network Engineers on Every Project",
          description:
            "Network engineers plan, configure and test every switching and routing deployment.",
        },
        {
          icon: "MapPin",
          title: `${portfolioData.years}+ Years in UAE Networking`,
          description:
            "Local project experience helps our engineers plan around UAE building layouts and ISP handover requirements.",
        },
        {
          icon: "Box",
          title: "Full Project Scope with One Team",
          description:
            "One team covers design, supply, configuration, testing and documentation.",
        },
        {
          icon: "Target",
          title: "Deployment Planned for Your Operations",
          description:
            "Switching and routing plans shaped by your premises, working hours and workflows.",
        },
        {
          icon: "RefreshCw",
          title: "24/7 Remote Support",
          description:
            "Remote support runs up to 24/7 depending on your AMC plan, with scheduled on-site maintenance for contract clients.",
        },
        {
          icon: "FileText",
          title: "Documentation You Can Use",
          description:
            "Clear records of your topology, addressing and VLANs give your IT team and future engineers a reliable reference.",
        },
      ],
    },
    {
      type: "logos",
      label: "Our Partners",
      logos: [
        partnerLogo("cisco-logo.svg", "Cisco logo"),
        partnerLogo("fortinet-logo.svg", "Fortinet logo"),
        partnerLogo(
          "hewlett-packard-enterprise-logo.png",
          "Hewlett Packard Enterprise logo",
        ),
        partnerLogo("huawei-logo-2.png", "Huawei logo"),
        partnerLogo("ubiquiti-unifi-logo-2.png", "Ubiquiti UniFi logo"),
      ],
    },
    {
      id: "switching-brands",
      type: "choices",
      head: {
        tag: "Switching & routing brands",
        heading: "Choosing the Right\nNetwork Platform",
        highlightLast: 2,
        subhead:
          "The right brand depends on port counts, PoE budget, WAN availability, security policy and support needs, all confirmed during the site survey.",
      },
      columns: 5,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              partner: "Authorized Partner",
              title: "Cisco Switching & Routing",
              text: {
                text: "Enterprise switching and routing for campus, branch and WAN edge networks, with stacking, PoE, dynamic routing, QoS and integrated security options.",
              },
              rows: [
                {
                  label: "Type",
                  text: "Campus switching, branch and WAN edge routing",
                },
                {
                  label: "Often a fit when",
                  text: "Cisco-standardized networks across head office and branches",
                  blue: true,
                },
              ],
              buttons: [
                { text: "Cisco network switches", href: ROUTES.ciscoSwitches },
                { text: "Cisco network routers", href: ROUTES.ciscoRouters },
              ],
            },
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              partner: "Authorized Partner",
              title: "Fortinet Secure Switching & Routing",
              text: {
                text: "FortiSwitch is managed from FortiGate, which also handles routing, SD-WAN and security policy, giving one platform control of the network edge.",
              },
              rows: [
                {
                  label: "Type",
                  text: "Security-led switching and edge routing",
                },
                {
                  label: "Often a fit when",
                  text: "Fortinet Security Fabric deployments",
                  blue: true,
                },
              ],
              buttons: [
                {
                  text: "FortiSwitch switches",
                  href: "/fortinet-fortiswitch-products",
                },
              ],
            },
            // {
            //   logo: partnerLogo("hewlett-packard-enterprise-logo.png", "Hewlett Packard Enterprise logo"),
            //   title: "HPE Aruba Networking Switching & Routing",
            //   text: { text: "Cloud-manageable campus switching with Layer 3 routing, automation and network analytics." },
            //   rows: [
            //     { label: "Type", text: "Campus access, aggregation and core switching" },
            //     { label: "Often a fit when", text: "Aruba Central environments and scalable campus networks", blue: true },
            //   ],
            //   buttons: [{ text: "Discuss HPE Aruba Networking", href: QUOTE }],
            // },
            {
              logo: partnerLogo("sophos-logo-2.svg", "Sophos logo"),
              partner: "Gold Partner",
              title: "Sophos Switching & Routing",
              text: {
                text: "Access switches with 1 GE or 2.5 GE ports, PoE and SFP/SFP+ uplinks, managed in Sophos Central next to Sophos Firewall at the network edge.",
              },
              rows: [
                {
                  label: "Type",
                  text: "Access-layer switching and firewall edge routing",
                },
                {
                  label: "Often a fit when",
                  text: "Sophos Firewall environments, and branch, retail and SMB sites",
                  blue: true,
                },
              ],
              buttons: [{ text: "Sophos switches", href: "/sophos-switch" }],
            },
            {
              logo: partnerLogo("huawei-logo-2.png", "Huawei logo"),
              partner: "Partner",
              title: "Huawei Switching & Routing",
              text: {
                text: "Campus switching and enterprise routing with PoE, VLANs, QoS and centralized management.",
              },
              rows: [
                { label: "Type", text: "Campus switching and branch routing" },
                {
                  label: "Often a fit when",
                  text: "Huawei-standardized campus networks and cost-effective SMB sites",
                  blue: true,
                },
              ],
              buttons: [{ text: "Huawei switches", href: "/huawei-network-switches" }],
            },
            {
              logo: partnerLogo(
                "ubiquiti-unifi-logo-2.png",
                "Ubiquiti UniFi logo",
              ),
              partner: "Partner",
              title: "Ubiquiti UniFi Switching & Routing",
              text: {
                text: "Centralized switching, PoE and gateway routing managed from a single UniFi console.",
              },
              rows: [
                { label: "Type", text: "SMB and distributed-site networking" },
                {
                  label: "Often a fit when",
                  text: "Multi-site retail, hospitality and small offices that want simple central management",
                  blue: true,
                },
              ],
              buttons: [{ text: "Ubiquiti switches", href: "/ubiquiti-switches" }],
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which brand fits?",
          text: "Our engineers compare options against your existing network, budget and support needs before proposing one.",
          buttons: [{ text: "Request an Assessment", shortText: "Get assessment", href: QUOTE, hideUrl: true }],
        },
      ],
    },
    {
      id: "client-reviews",
      type: "reviews",
      head: {
        tag: "Client reviews",
        heading: `Trusted by\n${portfolioFormatted.clients}+ UAE Businesses`,
        highlightLast: 3,
        subhead: "",
      },
    },
    {
      id: "related-services",
      type: "blocks",
      head: {
        tag: "Related services",
        heading: "The Rest of\nYour Network",
        highlightLast: 2,
        subhead:
          "GS IT delivers the services that complete the network around your switches and routers, giving you one accountable partner for the whole environment.",
      },
      after: [
        {
          kind: "links",
          columns: 5,
          items: [
            {
              title: "Structured Cabling",
              text: "Copper and fiber links for your switches and access points.",
              href: ROUTES.cabling,
            },
            {
              title: "Next-Generation Firewalls",
              text: "Edge firewalls for head offices and branches.",
              href: ROUTES.ngfw,
            },
            {
              title: "Wi-Fi Solutions",
              text: "Office-wide wireless coverage, powered by your PoE switches.",
              href: ROUTES.wifi,
            },
            {
              title: "Managed Wi-Fi",
              text: "Staff and guest Wi-Fi monitored, maintained and supported for you.",
              href: ROUTES.managedWifi,
            },
            {
              title: "IT AMC Services",
              text: "Annual support and maintenance for your network devices.",
              href: ROUTES.itAmc,
            },
          ],
        },
      ],
    },
    {
      id: "switching-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions\non Switching & Routing",
        highlightLast: 4,
        subhead: "",
        contact: true,
      },
      left: 5,
      items: [
        {
          question:
            "What is the difference between a switch and a router in a business network?",
          answer:
            "A switch connects devices on the same network segment using MAC addresses, while a router directs traffic between different networks using IP addresses. Most business environments need both: switching for internal connectivity and routing for internet or WAN access.",
        },
        {
          question:
            "Does my business in Dubai need a managed switch or will an unmanaged one work?",
          answer:
            "Most business networks need managed switches, because their VLAN, QoS, access-policy and monitoring features (which vary by model) let you separate traffic, prioritize voice and find faults quickly. Unmanaged switches are plug-and-play with no controls and suit only small, non-critical connections.",
        },
        {
          question:
            "How much does a switching and routing project cost in Dubai?",
          answer:
            "Cost depends on the number of users, devices and sites, the port and PoE capacity you need, the brand and licenses, redundancy, and whether you want ongoing support. After a site survey, GS IT sends an itemized proposal that lists hardware, licenses, installation and support separately.",
        },
        {
          question:
            "How many switches does a typical office deployment require?",
          answer:
            "There is no fixed number, because each office deployment is sized by its user and device count, floor layout, communications rooms, cable runs, PoE requirements and redundancy needs. During the site survey, we confirm port counts and switch hierarchy against your actual layout and growth plans.",
          links: [{ text: "cable runs", href: "/structured-cabling-company" }],
        },
        {
          question: "What routing protocols does GS IT configure?",
          answer:
            "GS IT configures static routing alongside OSPF, BGP and, on Cisco platforms, EIGRP. The protocol mix is selected to suit your network size, hardware and failover requirements.",
        },
        {
          question:
            "Can GS IT connect multiple office locations across the UAE?",
          answer:
            "Yes. We design multi-site WAN routing that links branches across the UAE with failover and load balancing. If you need application-aware traffic steering across several internet, MPLS or 4G/5G links, SD-WAN may be the better fit, and we can assess that too.",
          links: [{ text: "SD-WAN", href: "/sd-wan-branch-connectivity-dubai" }],
        },
        {
          question:
            "What is the difference between a Layer 2 and Layer 3 switch?",
          answer:
            "A Layer 2 switch forwards traffic within a network or VLAN using MAC addresses. A Layer 3 switch can also route permitted traffic between VLANs using IP addresses, handling inter-VLAN traffic locally and reducing load on the main router.",
        },
        {
          question:
            "How long does a typical switching and routing deployment take?",
          answer:
            "Deployment time varies with the number of sites, devices, hardware availability and any migration from an existing network. Once the site survey is complete, GS IT shares a project schedule and pre-stages configurations off-site, which shortens the time engineers spend on your premises.",
        },
        {
          question: "Does GS IT offer support after the network is deployed?",
          answer:
            "Yes. After go-live we provide a documentation handover, an engineer walkthrough and monitoring setup, with optional AMC coverage for ongoing support, firmware updates, site visits and periodic network reviews.",
          links: [{ text: "AMC coverage", href: "/it-amc-dubai" }],
        },
        {
          question: "Which switching and routing brands does GS IT work with?",
          answer:
            "Our range covers Cisco Catalyst switches with Cisco ISR and Catalyst 8000 routers, Fortinet FortiSwitch managed from FortiGate, Sophos Switch with Sophos Firewall, Huawei CloudEngine and eKit switches, and Ubiquiti UniFi. Businesses already standardized on Cisco, Huawei, the Fortinet Security Fabric or Sophos Firewall usually stay on that platform, while UniFi offers a cost-effective option for SMB and distributed sites. The final choice follows a review of your port counts, PoE budget, WAN availability, security policy and support needs.",
          links: [{ text: "Fortinet FortiSwitch managed from FortiGate", href: "/fortinet-fortiswitch-products" }],
        },
      ],
    },
  ],
  contact: {
    tag: "Switching & routing in Dubai",
    heading: "Is Your Network Ready\nFrom Edge to Core?",
    highlightLast: 4,
    text: "GS IT reviews your environment and recommends switching and routing services for new setups, upgrades and migrations from existing equipment.",
    steps: [
      {
        title: "We Review Your Network",
        text: "A GS IT engineer checks your sites, ports, PoE needs and links.",
      },
      {
        title: "We Suggest a Design",
        text: "You receive a recommended topology with suggested switch and router models.",
      },
      {
        title: "You Get an Itemized Proposal",
        text: "Hardware, installation and support, listed separately.",
      },
    ],
    image: "/assets/images/network-solutions/switching-routing-cta.webp",
    contacts: CONTACTS,
    formId: "switching-quote",
    formTitle: "Book a Free Network Assessment",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        { label: "New office or site network", value: "New office network" },
        "Switch or router upgrade",
        "VLAN design or segmentation",
        { label: "Routing between sites", value: "Multi-site routing" },
        {
          label: "Support for an existing network",
          value: "Network support or AMC",
        },
        "Other",
      ],
    },
    engineer: "network engineer",
    messageLabel: "Tell us about your network",
    messagePlaceholder:
      "Two floors, about 150 users, Wi-Fi and IP phones on PoE. Moving office in March.",
    submit: "Book a Free Network Assessment",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      alternateName: "GS IT (Global Surf IT Infrastructure)",
      url: `${SITE}/`,
      slogan: "One Partner. Every Layer of Your IT.",
      logo: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/logo.svg`,
        width: 200,
        height: 61,
      },
      image: `${SITE}/assets/images/logo.svg`,
      telephone: "+971 4 578 6518",
      email: "hello@gs-it.ae",
      address: {
        "@type": "PostalAddress",
        streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
        addressLocality: "Dubai",
        addressRegion: "Dubai",
        postOfficeBoxNumber: "13653",
        addressCountry: "AE",
      },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      sameAs: [
        "https://x.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: "Switching and Routing Solutions in Dubai | GS IT",
      description:
        "Switching and routing solutions in Dubai: managed Layer 2/Layer 3 switches, enterprise routers, VLANs, PoE and QoS, designed, deployed and supported by GS IT.",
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
        {
          "@type": "ListItem",
          position: 2,
          name: "Network Solutions",
          item: `${SITE}${ROUTES.networkSolutions}`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Switching & Routing",
          item: PAGE,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${PAGE}#service`,
      name: "Switching and Routing Solutions in Dubai",
      serviceType: "Enterprise Network Switching and Routing",
      description:
        "GS IT provides enterprise switching and routing solutions for offices, campuses, data centers and distributed businesses in Dubai and the UAE. Services include network design, hardware supply, managed Layer 2 and Layer 3 switching, enterprise routing, VLAN segmentation, PoE, QoS, migration, installation and post-deployment support.",
      url: PAGE,
      image: `${SITE}/assets/images/network-solutions/switching-routing-cta.webp`,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      brand: [
        { "@type": "Brand", name: "Cisco" },
        { "@type": "Brand", name: "Fortinet" },
        { "@type": "Brand", name: "Sophos" },
        { "@type": "Brand", name: "Huawei" },
        { "@type": "Brand", name: "Ubiquiti UniFi" },
      ],
      mainEntityOfPage: { "@id": `${PAGE}#webpage` },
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

export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Our Technology Partners ",
  highlightLast: 1,
};
export const partnerslogoData = [
  { src: "/assets/images/switching-routing/partner1.svg", alt: "" },
  { src: "/assets/images/switching-routing/partner2.svg", alt: "" },
  { src: "/assets/images/switching-routing/partner3.svg", alt: "" },
  { src: "/assets/images/switching-routing/huawei-partner.svg", alt: "" },
  { src: "/assets/images/switching-routing/partner5.svg", alt: "" },
];
