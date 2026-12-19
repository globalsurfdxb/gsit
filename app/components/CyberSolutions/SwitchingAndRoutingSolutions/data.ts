// Generated word for word from the design handoff (pages/switching-and-routing-solutions.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import {
  contactData,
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

export const switchingAndRoutingSolutions: CyberSolutionPage = {
  slug: "switching-and-routing-solutions",
  seo: {
    title: "Switching and Routing Solutions in Dubai | GS IT",
    description:
      "Switching and routing solutions in Dubai: managed Layer 2/Layer 3 switches, enterprise routers, VLANs, PoE and QoS, designed, deployed and supported by GS IT.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "Switching & Routing Solutions in Dubai | GS IT",
    ogDescription:
      "Managed switching, enterprise routing, VLAN segmentation, PoE and QoS for offices, campuses and branches across Dubai and the UAE.",
    image: OG,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Network cable being connected to a managed switch port",
    twitterTitle: "Switching & Routing Solutions in Dubai | GS IT",
    twitterDescription:
      "Managed switching, enterprise routing, VLAN segmentation, PoE and QoS for offices, campuses and branches across Dubai and the UAE.",
  },
  hero: {
    tag: "Switching & routing · Dubai",
    heading: "Scale Confidently with Smarter\nSwitching & Routing in Dubai",
    highlightLast: 5,
    description:
      "Managed switching and enterprise routing for offices, campuses and branches across Dubai. GS IT designs, supplies, configures and supports both layers, so your network stays segmented, resilient and ready to grow.",
    buttons: [
      { text: "See our solutions", href: "#solutions", outline: false },
      { text: "Book a network assessment", href: QUOTE, outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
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
        text: "Switching connects the users, servers, Wi-Fi access points, IP phones, cameras and operational systems on your network. Routing moves traffic between VLANs, sites and the internet.",
      },
      paragraphs: [
        "Together they form the wired foundation of every office, campus and branch. GS IT designs, supplies, deploys and supports both layers for businesses across Dubai and the UAE, sized to your site count, user density, PoE needs and traffic.",
      ],
      feats: [
        {
          icon: "ShieldCheck",
          title: "Resilient by design",
          text: "Redundant uplinks, link failover and pre-tested configurations keep downtime low.",
        },
        {
          icon: "Grid2x2",
          title: "Segmented and secure",
          text: "VLANs and access policies keep departments, guests and connected devices apart.",
        },
        {
          icon: "ChartColumn",
          title: "Ready to scale",
          text: "Port capacity, PoE budget and routing are planned around your growth, not just today’s headcount.",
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
              "Static, OSPF, EIGRP and BGP routing",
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
          "Core technical concepts that decide how your network is scoped and what infrastructure you actually need.",
      },
      layout: "side",
      tiles: [
        {
          variant: "light",
          icon: "HardDrive",
          title: "Port Count & Growth",
          dim: "",
          text: [
            "Count users, devices and floors today, then leave spare ports and PoE so the next hire does not mean a new switch.",
          ],
        },
        {
          variant: "light",
          icon: "Route",
          title: "Redundant Uplinks",
          dim: "",
          text: [
            "Two uplinks between switch layers, and a second WAN link where available, stop one failed cable or circuit from taking a floor or site offline.",
          ],
        },
        {
          variant: "light",
          icon: "SlidersHorizontal",
          title: "Managed vs. Unmanaged Switches",
          dim: "",
          text: [
            "Managed switches add VLANs, QoS, access policies and monitoring for core business traffic. Keep unmanaged units to basic, low-risk connections.",
          ],
        },
        {
          variant: "light",
          icon: "Layers",
          title: "When You Need a Layer 3 Switch",
          dim: "",
          text: [
            "Inter-VLAN routing on the switch lets departments share large files without sending every packet through your main router.",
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
            "PoE switches power Wi-Fi access points, IP phones and cameras over the network cable, so your PoE budget needs sizing before hardware is ordered.",
          ],
        },
      ],
    },
    {
      id: "solutions",
      type: "grid",
      head: {
        tag: "Our solutions",
        heading: "What We Deploy\nfor You",
        highlightLast: 2,
        subhead:
          "From access layer switches to wide area routing across sites, the full scope of enterprise network switching and routing solutions.",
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
            "Separate your departments, guests and IoT hardware logically on a single physical setup.",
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
            "Link UAE branches with routed connections that handle failover and load balancing between sites.",
        },
        {
          icon: "Server",
          title: "Core Network Infrastructure",
          description:
            "High-density switching with resilient uplinks for data centres, campuses and head offices.",
        },
        {
          icon: "Link",
          title: "Routing Protocol Configuration",
          description:
            "Configuring OSPF, EIGRP and BGP for dynamic path selection and automatic route failover.",
        },
        {
          icon: "Gauge",
          title: "QoS & Traffic Prioritisation",
          description:
            "QoS policies put voice and real-time traffic ahead of background office data.",
        },
        {
          icon: "Signal",
          title: "PoE Switching for Connected Devices",
          description:
            "PoE switches sized to power Wi-Fi access points, IP phones and cameras from one managed platform.",
        },
      ],
    },
    {
      id: "warning-signs",
      type: "grid",
      head: {
        tag: "Core infrastructure risks",
        heading: "Signs Your Switching & Routing Setup\nNeeds Attention",
        highlightLast: 2,
        subhead:
          "These are the signals businesses typically notice before a network upgrade becomes urgent.",
      },
      columns: 3,
      items: [
        {
          icon: "Gauge",
          title: "Frequent Slowdowns at Peak Hours",
          description:
            "Heavy traffic causes drops when your switches lack the capacity for it.",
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
            "Your whole office goes offline if its only router circuit has an outage.",
        },
        {
          icon: "TriangleAlert",
          title: "Guest Devices on Business Network",
          description:
            "Without a guest VLAN, malware on a visitor’s device can reach your main servers.",
        },
        {
          icon: "Building2",
          title: "Office Expansion & Downtime Risks",
          description:
            "Adding staff on a switch layout that cannot scale leads to connection drops.",
        },
        {
          icon: "FileText",
          title: "No Current Network Documentation",
          description:
            "Fixing faults takes longer without routing diagrams and current switch configs.",
        },
      ],
      after: [
        {
          kind: "band",
          title: "Recognise two or more of these?",
          text: "A network assessment shows where your switching and routing need work, and what to fix first.",
          buttons: [{ text: "Book a Network Assessment", href: QUOTE }],
        },
      ],
    },
    {
      id: "how-we-work",
      type: "overview",
      head: {
        tag: "How we work",
        heading: "From Site Survey to Go-Live\nin Four Steps",
        highlightLast: 3,
        subhead:
          "We assess your traffic needs upfront, then build and customise the switching and routing services around them.",
      },
      layout: "row",
      tiles: [
        {
          variant: "light",
          label: "Step 01",
          title: "Site Survey & Assessment",
          dim: "",
          text: [
            "We audit existing infrastructure, map cable runs, and review port counts, PoE budget, WAN links and security policy.",
          ],
        },
        {
          variant: "light",
          label: "Step 02",
          title: "Network Architecture Design",
          dim: "",
          text: [
            "Engineers draft a custom topology covering switch hierarchy, VLANs, routing and redundancy.",
          ],
        },
        {
          variant: "light",
          label: "Step 03",
          title: "Hardware Selection & Supply",
          dim: "",
          text: [
            "The brand and models are confirmed after the survey, matched to your ports, PoE, WAN and support needs.",
          ],
        },
        {
          variant: "light",
          label: "Step 04",
          title: "Configuration & Deployment",
          dim: "",
          text: [
            "We pre-stage configurations off-site, migrate from existing equipment and test every link to keep downtime low.",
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
          "Deployment is not the end. GS IT stays engaged so the network keeps performing as designed.",
      },
      columns: 3,
      items: [
        {
          icon: "FileText",
          title: "Documentation Handover",
          description:
            "Complete as-built diagrams and configuration data at project close.",
        },
        {
          icon: "MapPin",
          title: "Engineer Walkthrough",
          description:
            "Our deployment engineer takes your IT team through the setup on site.",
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
            "Scheduled reviews adjust your setup as your operations change.",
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
          "How working with dedicated network engineers compares to going without them, at every stage of deployment.",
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
                    text: "Hardware bought first may have the wrong port counts or no redundancy.",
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
                    text: "A flat network can expose staff data to guest traffic.",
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
                    text: "Access, distribution and core switches matched to your port throughput and PoE budget.",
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
          "GS IT has deployed switching and routing in network infrastructure across these industries in the UAE.",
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
          title: "Data Centres",
          dim: "",
          text: ["High-density switching fabric for heavy workloads."],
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
            "Segmented networks for medical file transfers that need high uptime.",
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
            "Segmented, monitored routing and fast switching for finance teams.",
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
            `Don’t see yours? ${portfolioFormatted.clients}+ clients across every sector. Let’s talk.`,
          ],
          href: QUOTE,
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "grid",
      head: {
        tag: "Why choose us",
        heading: "Powering Enterprise\nConnectivity Across UAE",
        highlightLast: 3,
        subhead:
          "Our engineers design, deploy and support resilient switching and routing solutions in Dubai.",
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
          title: `${portfolioData.years}+ Years Deploying Networks in Dubai`,
          description:
            "That experience helps us plan around Dubai building layouts and local ISP handovers.",
        },
        {
          icon: "Box",
          title: "Full Project Scope With One Team",
          description:
            "One team covers design, supply, configuration, testing and documentation.",
        },
        {
          icon: "Target",
          title: "Deployment Built Around Your Operations",
          description:
            "Custom switching and routing plans built around your premises and workflow.",
        },
        {
          icon: "RefreshCw",
          title: "24/7 Remote Support",
          description:
            "Remote support is available 24/7, with scheduled on-site maintenance for AMC clients.",
        },
        {
          icon: "FileText",
          title: "Documentation You Can Use",
          description:
            "As-built diagrams, IP schemas and VLAN tables, so any engineer can work on your network.",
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
        heading: "Compare Switching\n& Routing Brands",
        highlightLast: 3,
        subhead:
          "We recommend a brand after the site survey, port-count review, PoE budget, WAN availability, security policy and support needs.",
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
                  text: "Cisco-standardised networks across head office and branches",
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
                text: "FortiSwitch is managed from FortiGate, which also handles routing, SD-WAN and security policy, so one platform runs the network edge.",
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
                  text: "Fortinet partner in Dubai",
                  href: ROUTES.fortinetPartner,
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
              badge: "Gold Partner",
              title: "Sophos Switching & Routing",
              text: {
                text: "Sophos Switch access switches with 1 GE or 2.5 GE ports, PoE and SFP/SFP+ uplinks, managed in Sophos Central alongside Sophos Firewall, which handles routing, SD-WAN and security policy at the edge.",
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
              title: "Huawei Switching & Routing",
              text: {
                text: "Campus switching and enterprise routing with PoE, VLANs, QoS and centralised management.",
              },
              rows: [
                { label: "Type", text: "Campus switching and branch routing" },
                {
                  label: "Often a fit when",
                  text: "Huawei-standardised campus networks and cost-effective SMB sites",
                  blue: true,
                },
              ],
              buttons: [{ text: "Discuss Huawei networking", href: QUOTE }],
            },
            {
              logo: partnerLogo(
                "ubiquiti-unifi-logo-2.png",
                "Ubiquiti UniFi logo",
              ),
              title: "Ubiquiti UniFi Switching & Routing",
              text: {
                text: "Centralised switching, PoE and gateway routing managed from a single UniFi console.",
              },
              rows: [
                { label: "Type", text: "SMB and distributed-site networking" },
                {
                  label: "Often a fit when",
                  text: "Cost-conscious SMB and distributed sites",
                  blue: true,
                },
              ],
              buttons: [{ text: "Discuss Ubiquiti UniFi", href: QUOTE }],
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which brand fits?",
          text: "We recommend a platform after reviewing your existing network, budget and support needs.",
          buttons: [{ text: "Request an Assessment", href: QUOTE }],
        },
      ],
    },
    {
      id: "client-reviews",
      type: "reviews",
      head: {
        tag: "Client reviews",
        heading: `Trusted by\n${portfolioFormatted.clients}+ Dubai Businesses`,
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
          "Switching and routing carry your traffic. These services cover cabling, wireless, security and support.",
      },
      after: [
        {
          kind: "links",
          columns: 5,
          items: [
            {
              title: "Structured Cabling",
              text: "Copper and fibre cabling that your switches and access points connect to.",
              href: ROUTES.cabling,
            },
            {
              title: "Next-Generation Firewalls",
              text: "Firewalls at the network edge for head offices and branches.",
              href: ROUTES.ngfw,
            },
            {
              title: "Wi-Fi Solutions",
              text: "Business wireless powered by your PoE switches",
              href: ROUTES.wifi,
            },
            {
              title: "Managed Wi-Fi",
              text: "Staff and guest Wi-Fi run for you",
              href: ROUTES.managedWifi,
            },
            {
              title: "IT AMC Services",
              text: "Ongoing support for network devices",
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
        subhead: `Can’t find your question? Call ${contactData.phone} or email hello@gs-it.ae.`,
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
            "Most business networks need managed switches. They support VLANs, QoS, access policies, PoE management and monitoring, which you need to separate traffic, prioritise voice and troubleshoot faults. Unmanaged switches are plug-and-play with no controls, so they are best kept to small, low-risk connections.",
        },
        {
          question:
            "How much does a switching and routing project cost in Dubai?",
          answer:
            "Cost depends on the number of users, devices and sites, the port and PoE capacity you need, the brand and licences, redundancy, and whether you want ongoing support. After a site survey, GS IT sends an itemised proposal that lists hardware, licences, installation and support separately.",
        },
        {
          question:
            "How many switches does a typical office deployment require?",
          answer:
            "It depends on the number of users and devices, floors and comms rooms, cable runs, PoE requirements and the redundancy you need. We confirm port counts and switch hierarchy during the site survey rather than estimating from headcount alone.",
        },
        {
          question: "What routing protocols does GS IT configure?",
          answer:
            "We configure static routing and dynamic routing protocols including OSPF, EIGRP and BGP, selected to suit your network size, hardware platform and failover requirements.",
        },
        {
          question:
            "Can GS IT connect multiple office locations across the UAE?",
          answer:
            "Yes. We design multi-site WAN routing that links branches across the UAE with failover and load balancing. If you need application-aware traffic steering across several internet, MPLS or 4G/5G links, SD-WAN may be the better fit, and we can assess that too.",
        },
        {
          question:
            "What is the difference between a Layer 2 and Layer 3 switch?",
          answer:
            "A Layer 2 switch forwards traffic within a network or VLAN using MAC addresses. A Layer 3 switch can also route between VLANs using IP addresses, so traffic between departments is handled at the switch instead of passing through the main router.",
        },
        {
          question:
            "How long does a typical switching and routing deployment take?",
          answer:
            "Timelines depend on the number of sites and devices, hardware availability and whether we are migrating from an existing network. We share a project schedule after the site survey and pre-stage configurations off-site to keep on-site downtime low.",
        },
        {
          question: "Does GS IT offer support after the network is deployed?",
          answer:
            "Yes. After go-live we provide a documentation handover, an engineer walkthrough and monitoring setup, with optional AMC coverage for ongoing support, firmware updates, site visits and periodic network reviews.",
        },
        {
          question: "Which switching and routing brands does GS IT work with?",
          answer:
            "We work with Cisco Catalyst switches and Cisco ISR and Catalyst 8000 routers, Fortinet FortiSwitch with FortiGate, Sophos Switch with Sophos Firewall, Huawei CloudEngine and eKit switches, and Ubiquiti UniFi. Cisco suits Cisco-standardised networks, FortiSwitch suits Fortinet Security Fabric deployments, Sophos suits businesses already running Sophos Firewall, and UniFi suits cost-conscious SMB and distributed sites. We recommend a brand after reviewing your port counts, PoE budget, WAN availability, security policy and support needs.",
        },
      ],
    },
  ],
  contact: {
    tag: "Switching & routing in Dubai",
    heading: "Is Your Network Ready\nFrom Edge to Core?",
    highlightLast: 4,
    text: "We assess your environment and recommend the right switching and routing services, for new setups, upgrades and migration from existing equipment.",
    steps: [
      {
        title: "We review your network",
        text: "A GS IT engineer looks at your sites, ports, PoE needs and links.",
      },
      {
        title: "We suggest a design",
        text: "You receive a recommended topology and switch and router models.",
      },
      {
        title: "You get an itemised proposal",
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
      serviceType:
        "Network switching and routing design, supply, implementation, migration, configuration, testing and documentation",
      description:
        "Campus and branch LAN design, Layer 2 and Layer 3 switching, VLANs, inter-VLAN routing, redundancy, QoS, PoE and network segmentation for businesses in Dubai and the UAE.",
      url: PAGE,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
      },
      brand: [
        { "@type": "Brand", name: "Cisco" },
        { "@type": "Brand", name: "Fortinet" },
        { "@type": "Brand", name: "HPE Aruba Networking" },
        { "@type": "Brand", name: "Huawei" },
        { "@type": "Brand", name: "Ubiquiti" },
      ],
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Structured cabling",
          url: `${SITE}${ROUTES.cabling}`,
        },
        {
          "@type": "Service",
          name: "Next-generation firewall",
          url: `${SITE}${ROUTES.ngfw}`,
        },
        {
          "@type": "Service",
          name: "Wi-Fi solutions",
          url: `${SITE}${ROUTES.wifi}`,
        },
        {
          "@type": "Service",
          name: "Managed Wi-Fi",
          url: `${SITE}${ROUTES.managedWifi}`,
        },
        { "@type": "Service", name: "IT AMC", url: `${SITE}${ROUTES.itAmc}` },
      ],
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
