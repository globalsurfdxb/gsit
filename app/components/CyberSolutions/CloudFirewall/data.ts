// Generated word for word from the design handoff (pages/cloud-firewall.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, CRUMBS, ROBOTS, SITE_NAME, partnerLogo } from "../shared/network-security-shared";

const HERO = "/assets/images/cyber-security/cloud-firewall-dubai-hero.jpg";
const QUOTE = "#cf-quote";

export const cloudFirewall: CyberSolutionPage = {
  slug: "cloud-firewall",
  seo: {
    title: "Cloud Firewall Dubai | Deployment & Management | GS IT",
    description: "Cloud firewall solutions in Dubai for public, private, hybrid and multi-cloud networks. GS IT assesses, deploys and manages cloud firewall protection.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "Cloud Firewall Solutions in Dubai for Public, Private & Hybrid Cloud | GS IT",
    ogDescription: "Protect cloud networks, servers and workloads with a cloud firewall. GS IT assesses, deploys and manages cloud firewall protection for UAE businesses.",
    image: "/assets/images/cyber-security/cloud-firewall-dubai-og.jpg",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Cloud Firewall – GS IT Dubai",
    twitterTitle: "Cloud Firewall Solutions in Dubai for Public, Private & Hybrid Cloud | GS IT",
    twitterDescription: "Protect cloud networks, servers and workloads with a cloud firewall. GS IT assesses, deploys and manages cloud firewall protection for UAE businesses.",
  },
  hero: {
    tag: "Cloud firewall Dubai",
    heading: "Cloud Firewall Solutions &\nDeployment in Dubai",
    highlightLast: 3,
    description:
      "Protect your cloud servers, applications and network connections with a firewall designed for your cloud. GS IT helps businesses in Dubai and across the UAE plan, deploy and manage cloud firewall protection across public, private, hybrid and multi-cloud environments.",
    keypoints: [
      "Assessment, design, deployment and ongoing management",
      "Firewall platform chosen for your environment",
      "Itemised estimate for licence and cloud charges",
    ],
    buttons: [
      { text: "Request a Cloud Firewall Quote", href: QUOTE, outline: false },
      { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "Cloud & Hybrid", desc: "Network protection" },
      { value: "End-to-End", desc: "Design to deployment" },
      { value: "Ongoing Management", desc: "Rules, updates & logs" },
    ],
    image: {
      src: HERO,
      alt: "Cloud firewall shield blocking threats in front of cloud servers and hybrid network traffic, with the Dubai skyline",
      width: 1856,
      height: 630,
    },
    // Phone banner (below 768px)
    mobbanner: "/assets/images/cyber-security/cloud-firewall-mobile-banner.webp",
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "cf-what",
      type: "what",
      head: {
        tag: "What is a cloud firewall",
        heading: "What Is a\nCloud Firewall?",
        highlightLast: 2,
        subhead: "It usually sits in a central hub network. Cloud routing sends traffic through it before it reaches your servers or the internet.",
      },
      lead: {
        strong: "A cloud firewall controls network traffic to, from and between cloud workloads.",
        text: "It can run as a virtual appliance or a managed cloud service.",
      },
      paragraphs: [
        "Its protection depends on which traffic reaches the firewall and which security controls are enabled.",
        "Your servers, apps and data may live in Azure, AWS or a hosted private cloud. A firewall in the office cannot see that traffic. A cloud firewall sits where the workloads are and applies your rules there.",
      ],
      facts: [
        { label: "Hardware", text: "No dedicated physical firewall appliance is required for the cloud deployment itself." },
        { label: "Runs as", text: "A virtual appliance or a managed cloud service." },
        { label: "Coverage", text: "Depends on routing, enabled security controls and deployment design." },
      ],
      diagram: "cloud",
      after: [
        {
          kind: "cards",
          title: "Why businesses add one",
          columns: 4,
          items: [
            {
              icon: "Lock",
              title: "Unrestricted server access",
              description: "Cloud servers often get public IP addresses with management ports such as RDP left open.",
              cost: { label: "", text: "The firewall publishes only the ports you choose." },
            },
            {
              icon: "LayoutGrid",
              title: "Flat networks with no internal checks",
              description: "If one server is compromised, attackers can reach the rest.",
              cost: { label: "", text: "The firewall separates networks and checks traffic between them." },
            },
            {
              icon: "Link",
              title: "Unchecked links & outbound traffic",
              description: "Office VPNs reach every server, and servers can reach any site.",
              cost: { label: "", text: "The firewall limits each link to the apps and domains it needs." },
            },
            {
              icon: "Eye",
              title: "No central inspection point",
              description: "Rules are spread across many security groups.",
              cost: { label: "", text: "The firewall inspects and logs traffic for all networks in one place." },
            },
          ],
        },
      ],
    },
    {
      id: "cf-services",
      type: "grid",
      head: {
        tag: "Cloud firewall solutions",
        heading: "Cloud Firewall Services\nFrom GS IT",
        highlightLast: 3,
        subhead: "From the first assessment to ongoing changes, GS IT helps you plan and operate cloud firewall protection around your business applications.",
      },
      columns: 3,
      tint: true,
      items: [
        { icon: "ClipboardCheck", title: "Assessment & Rule Review", description: "Review cloud networks, exposed services, access rules and traffic flows to identify gaps and priorities." },
        { icon: "Gauge", title: "Architecture & Sizing", description: "Select the deployment model, plan inspection paths and estimate capacity, resilience and licensing requirements." },
        { icon: "SlidersHorizontal", title: "Deployment & Configuration", description: "Configure the firewall, routing, access policies and agreed security features for your environment." },
        { icon: "Shuffle", title: "Migration & Testing", description: "Move policies and traffic in stages, test critical applications and maintain an agreed rollback plan." },
        { icon: "ChartColumn", title: "Logging & Integration", description: "Configure supported traffic and threat logs, dashboards and integration with your monitoring tools." },
        { icon: "RefreshCw", title: "Ongoing Management", description: "Provide policy changes, rule reviews and platform maintenance within an agreed support scope." },
      ],
    },
    {
      id: "cf-environments",
      type: "grid",
      head: {
        tag: "Cloud network security",
        heading: "Cloud Environments\nWe Secure",
        highlightLast: 2,
        subhead: "Plan firewall protection around where your applications run and how your networks connect.",
      },
      columns: 4,
      tint: true,
      items: [
        {
          icon: "Cloud",
          title: "Public Cloud",
          description: "Control access to workloads in public cloud virtual networks and inspect traffic between those networks, connected sites and the internet.",
        },
        { icon: "Server", title: "Private Cloud", description: "Apply firewall policies to supported virtual infrastructure in your data centre or hosted environment." },
        { icon: "Layers", title: "Hybrid Cloud", description: "Control traffic between offices, data centres and public cloud workloads." },
        { icon: "Globe", title: "Multi-Cloud", description: "Coordinate security policies across more than one cloud platform, with controls adapted to each environment." },
      ],
    },
    {
      id: "cf-keyfeatures",
      type: "grid",
      head: {
        tag: "Cloud firewall features",
        heading: "Key Cloud Firewall\nFeatures",
        highlightLast: 1,
        subhead: "Choose the controls your applications need, with the right firewall platform, licence and configuration.",
      },
      columns: 3,
      items: [
        {
          icon: "SlidersHorizontal",
          title: "Traffic & Application Control",
          description: "Allow required connections and restrict unwanted traffic. Application-aware controls are available on supported platforms.",
        },
        { icon: "LayoutGrid", title: "Network Segmentation", description: "Separate workloads and restrict traffic between network zones to reduce unnecessary access." },
        { icon: "Crosshair", title: "Intrusion Prevention", description: "Inspect traffic for known attack patterns and block matching threats when prevention is enabled." },
        { icon: "ShieldCheck", title: "Threat Intelligence", description: "Use supported intelligence feeds to identify or block connections associated with malicious destinations." },
        { icon: "Filter", title: "Web & DNS Protection", description: "Restrict access to domains, web categories or URLs using the filtering options supported by your product." },
        {
          icon: "Lock",
          title: "TLS Inspection",
          description: "Inspect selected encrypted connections where supported, with certificate management, exclusions and performance planning.",
        },
        { icon: "Package", title: "Malware Protection", description: "Use supported scanning and threat analysis services to detect malicious content in inspected traffic." },
        { icon: "Link", title: "Secure Connectivity", description: "Integrate office and cloud connections using supported VPN features or separate cloud gateways." },
        { icon: "Expand", title: "Availability & Capacity", description: "Design failover and capacity around expected traffic, inspection settings and the selected deployment model." },
        { icon: "List", title: "Logs & Reporting", description: "Collect configured traffic and threat events for troubleshooting, security reviews and reporting." },
        { icon: "Code", title: "Policy Management", description: "Use supported management tools, templates or APIs to apply and maintain firewall policies." },
        {
          icon: "Info",
          title: "Confirmed during assessment",
          description: "Feature availability depends on the firewall product, tier, licence, region and configuration. GS IT confirms the required capabilities during assessment.",
          dark: true,
          link: { text: "Request an assessment", href: QUOTE },
        },
      ],
    },
    {
      id: "cf-products",
      type: "choices",
      head: {
        tag: "Technology partners",
        heading: "Cloud Firewall Platforms\nWe Deploy & Manage",
        highlightLast: 4,
        subhead: "Select the right firewall for your cloud environment, security requirements and operating model. GS IT helps you compare the options and plan the deployment.",
      },
      columns: 3,
      groups: [
        {
          title: "Virtual firewall platforms",
          items: [
            {
              logo: partnerLogo("sophos-logo-2.svg", "Sophos logo"),
              title: "Sophos Firewall",
              text: { text: "A virtual firewall option for AWS and Microsoft Azure deployments. Confirm the security subscription and management scope for the proposed solution." },
            },
            {
              logo: partnerLogo("fortinet-logo-2.svg", "Fortinet logo"),
              title: "Fortinet FortiGate-VM",
              text: { text: "A virtual next-generation firewall for supported public and private clouds. Consider it when aligning cloud security with an existing Fortinet environment." },
            },
            {
              logo: partnerLogo("palo-alto-networks-logo.svg", "Palo Alto Networks logo"),
              title: "Palo Alto Networks VM-Series",
              text: { text: "A virtual next-generation firewall for supported cloud and virtual environments. Confirm the required security subscriptions, capacity and management design." },
            },
          ],
        },
        {
          title: "Cloud-native firewall services",
          items: [
            {
              logo: partnerLogo("microsoft-logo-2.png", "Microsoft logo"),
              title: "Microsoft Azure Firewall",
              text: { text: "A Microsoft-managed network firewall for Azure environments. Choose the tier to match the required filtering and inspection capabilities." },
            },
            {
              logo: partnerLogo("aws-logo.svg", "Amazon Web Services (AWS) logo"),
              title: "AWS Network Firewall",
              text: { text: "An AWS-managed network firewall for Amazon VPC environments. Design the inspection path, rule policies and logging around your workloads." },
            },
            {
              icon: "Layers",
              dark: true,
              title: "Not sure which platform fits?",
              text: { text: "Tell us where your workloads run and how you manage security today. We compare the options for your environment." },
              button: { text: "Help Me Choose a Firewall", href: QUOTE },
            },
          ],
        },
      ],
    },
    {
      id: "cf-types",
      type: "choices",
      head: {
        tag: "Virtual firewall vs cloud-native vs FWaaS",
        heading: "Choose the Right\nDeployment Model",
        highlightLast: 2,
        subhead: "The models differ in who runs the firewall, where traffic is inspected and how responsibilities are shared.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "Server",
              title: "Virtual Firewall",
              text: {
                text: "Firewall software runs on a virtual machine. The customer or service provider manages sizing, licensing, updates and policies. Suitable when deployment control and virtual appliance features are priorities.",
              },
            },
            {
              icon: "Cloud",
              title: "Cloud-Native Firewall",
              text: {
                text: "The cloud provider operates the firewall service infrastructure. Your team or GS IT configures policies, traffic inspection and monitoring. Capabilities and scaling depend on the service and tier.",
              },
            },
            {
              icon: "Globe",
              title: "Firewall as a Service (FWaaS)",
              text: {
                text: "Firewall capabilities are delivered as a service. Some offerings focus on remote users and branches; others protect cloud workloads. Check where traffic is inspected and who manages each part.",
              },
            },
          ],
        },
      ],
      after: [
        {
          kind: "note",
          text: {
            text: "These terms can overlap. A cloud-native firewall can also be described as FWaaS. Compare the deployment, inspection coverage and operating responsibilities. For your office edge, see next-generation firewall.",
            links: [{ text: "next-generation firewall", href: "/next-generation-firewall" }],
          },
        },
      ],
    },
    {
      id: "cf-uses",
      type: "grid",
      head: {
        tag: "Cloud firewall use cases",
        heading: "Where Cloud Firewalls\nAdd Value",
        highlightLast: 2,
        subhead: "For SMEs and enterprises running servers, desktops or apps in public, private or hybrid cloud.",
      },
      columns: 3,
      tint: true,
      items: [
        { icon: "Server", title: "Cloud Servers & Applications", description: "Restrict access to ERP systems, databases and business applications according to their communication needs." },
        { icon: "Link", title: "Office-to-Cloud Connections", description: "Limit connected offices and sites to the cloud systems they need to use." },
        { icon: "Monitor", title: "Virtual Desktops", description: "Apply supported outbound access and web policies to traffic routed from cloud desktops." },
        { icon: "Layers", title: "Hybrid & Multi-Cloud Networks", description: "Coordinate inspection and policy management across connected environments." },
        { icon: "Lock", title: "Sensitive Workloads", description: "Separate sensitive systems and configure inspection and logging to support your security controls." },
        { icon: "RefreshCw", title: "Cloud Migration", description: "Plan firewall policies and testing as applications move into a new cloud environment." },
      ],
      after: [
        {
          kind: "note",
          text: { text: "Compliance depends on your full set of controls. A cloud firewall supports standards such as PCI DSS but does not make a system compliant on its own." },
        },
      ],
    },
    {
      id: "cf-process",
      type: "procedure",
      head: {
        tag: "How we work",
        heading: "How GS IT Delivers\nYour Cloud Firewall",
        highlightLast: 3,
        subhead: "You see the design, the rules and the cost before anything changes in your cloud.",
      },
      items: [
        { title: "Assess", text: "", receive: { label: "You receive", text: "A review of cloud networks, applications, current rules and security requirements." } },
        { title: "Recommend", text: "", receive: { label: "You receive", text: "A proposed platform, deployment model and itemised estimate." } },
        { title: "Design", text: "", receive: { label: "You receive", text: "Traffic paths, access rules, capacity, resilience and logging requirements." } },
        { title: "Deploy & Test", text: "", receive: { label: "You receive", text: "A staged implementation with application tests and a rollback plan." } },
        { title: "Hand Over & Support", text: "", receive: { label: "You receive", text: "Configuration documentation and support or review services under the agreed scope." } },
      ],
    },
    {
      id: "cf-pricing",
      type: "blocks",
      head: {
        tag: "Cloud firewall pricing",
        heading: "Cloud Firewall Pricing\n& Licensing",
        highlightLast: 2,
        subhead: "Your cost depends on the firewall platform, licence, cloud region, traffic volume and management scope.",
      },
      after: [
        {
          kind: "band",
          title: "An itemised estimate for your environment",
          text: "GS IT prepares an itemised estimate covering the applicable components, so you see the full cost before you approve. Prices are not published because each estimate depends on your cloud environment.",
          buttons: [{ text: "Request an Itemised Cloud Firewall Quote", href: QUOTE }],
        },
      ],
    },
    {
      id: "cf-related",
      type: "choices",
      head: {
        tag: "Related services",
        heading: "Firewall Protection From\nOffice to Cloud",
        highlightLast: 3,
        subhead: "A cloud firewall covers your cloud networks. These services cover the rest.",
      },
      columns: 2,
      groups: [
        {
          items: [
            {
              icon: "ShieldCheck",
              dark: true,
              title: "Securing your office network?",
              text: { text: "A next-generation firewall at your office edge protects users, Wi-Fi and the internet link on site." },
              button: { text: "Next-generation firewall", href: "/next-generation-firewall" },
            },
            {
              icon: "Globe",
              title: "Running a website or web app in the cloud?",
              text: { text: "A web application firewall blocks web attacks such as SQL injection before they reach your app." },
              button: { text: "Web application firewall", href: "/web-application-firewall-dubai" },
            },
          ],
        },
      ],
      after: [
        {
          kind: "links",
          columns: 4,
          plainFirst: true,
          items: [
            { title: "Cloud solutions", text: "Build and run the cloud environment your firewall protects", href: "/azure-cloud-solutions" },
            { title: "Cloud migration", text: "Move servers and apps to the cloud with security planned in", href: "/cloud-migration" },
            { title: "SOC as a Service", text: "Monitoring of firewall and security alerts", href: "/soc-as-a-service" },
            { title: "VPN solutions", text: "Secure links between offices, remote staff and the cloud", href: "/fortinet-zero-trust-access" },
          ],
        },
      ],
    },
    {
      id: "cf-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Cloud Firewall\nQuestions",
        highlightLast: 1,
        subhead: `Can’t find your question? Call ${contactData.phone} or email hello@gs-it.ae.`,
      },
      left: 6,
      items: [
        {
          question: "What is a cloud firewall?",
          answer:
            "A cloud firewall is a firewall that runs in your cloud network instead of on hardware at your office. It checks traffic going into, out of and between your cloud servers and blocks anything your rules don't allow. GS IT deploys and manages virtual and cloud-native firewalls for businesses in Dubai, across Azure, AWS, private and hybrid cloud.",
        },
        {
          question: "What are the main features of a cloud firewall?",
          answer:
            "The main features are traffic rules and address translation, domain and web filtering, threat intelligence blocking, intrusion prevention, encrypted traffic inspection, high availability with automatic scaling, central management and full logging. Some products add malware scanning, application control, VPN and SD-WAN. Which features you get depends on the product, tier or license.",
        },
        {
          question: "What is the difference between a cloud firewall and a next-generation firewall?",
          answer:
            "The difference is where it runs, not how capable it is. A next-generation firewall (NGFW) adds application control, intrusion prevention and TLS inspection, and it can be a hardware box or software. A cloud firewall runs in the cloud. A virtual NGFW, for example, can run as a cloud firewall. For office hardware, see our next-generation firewall page.",
          // "our …": the phrase also appears earlier in the answer, and only the first match is linked
          links: [{ text: "our next-generation firewall", href: "/next-generation-firewall" }],
        },
        {
          question: "Is a virtual firewall the same as firewall as a service (FWaaS)?",
          answer:
            "Not quite. A virtual firewall is firewall software running on a virtual machine that you size, license and manage. Firewall as a service is delivered and scaled by the provider, and you only manage the rules. The terms can overlap: a cloud-native firewall can also be described as FWaaS.",
        },
        {
          question: "Which cloud firewall platform should I choose?",
          answer:
            "It depends on where your workloads run and how you manage security today. A cloud-native service such as Microsoft Azure Firewall or AWS Network Firewall suits workloads that run mainly in one cloud, with no firewall virtual machines to maintain. A virtual firewall such as Fortinet FortiGate-VM, Sophos Firewall or Palo Alto Networks VM-Series suits multi-cloud setups, VPN or SD-WAN in the cloud, or alignment with an existing firewall estate. GS IT reviews your setup before recommending one.",
        },
        {
          question: "Do I need a cloud firewall if I already use network security groups?",
          answer:
            "Often, yes. Network security groups in Azure, and security groups in AWS, filter traffic by IP address, port and protocol. They are a useful first layer and their traffic can be logged. A cloud firewall adds domain-based rules, threat intelligence and one central point to inspect and manage policy across many networks. Most businesses keep both.",
        },
        {
          question: "How much does a cloud firewall cost in Dubai?",
          answer:
            "Cost depends on the product, tier and traffic. Cloud-native services such as Azure Firewall and AWS Network Firewall can incur hourly and data-processing charges. Virtual firewalls are licensed through a cloud marketplace or as your own licence, and their cloud resources are billed separately by the provider. GS IT sends an itemised estimate after reviewing your environment.",
        },
        {
          question: "Can a cloud firewall protect my office network as well?",
          answer:
            "It can protect traffic between your office and the cloud. When your office connects over a VPN or private link, the cloud firewall checks what each site can reach in the cloud. Your office internet connection still needs its own firewall at the edge. GS IT supplies both, so one team manages the rules.",
        },
        {
          question: "Can our data and firewall stay in the UAE?",
          answer:
            "Often, yes. Microsoft Azure has two UAE regions: UAE North in Dubai and UAE Central in Abu Dhabi. Whether a firewall can be deployed there depends on the service, SKU, subscription eligibility and any regional access restrictions. GS IT verifies regional availability and your data residency requirements during design, before anything is deployed.",
        },
        {
          question: "Does GS IT manage the cloud firewall after deployment?",
          answer:
            "Yes. After handover, GS IT can review rules, apply updates, check logs and change policies as your applications change, under an agreed support plan. You keep full ownership of your cloud subscription and firewall license. If you have your own IT team, we can hand over documentation and train them instead.",
        },
        {
          question: "Does a cloud firewall replace a web application firewall?",
          answer:
            "No. A cloud firewall controls network traffic between users, servers and the internet. A web application firewall (WAF) sits in front of websites and APIs and blocks web attacks such as SQL injection and cross-site scripting. Most businesses that host public web apps in the cloud use both. See our web application firewall page for WAF options.",
          // "our …": the phrase also appears earlier in the answer, and only the first match is linked
          links: [{ text: "our web application firewall", href: "/web-application-firewall-dubai" }],
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "Next-generation firewall", href: "/next-generation-firewall" },
          { text: "Azure cloud solutions", href: "/azure-cloud-solutions" },
          { text: "Cyber security solutions", href: "/cyber-security-solutions-dubai" },
        ],
      },
    },
  ],
  contact: {
    tag: "Get a quote",
    heading: "Planning to Secure\nYour Cloud Network?",
    highlightLast: 3,
    text: "Tell us which cloud you use, what runs there and how your offices connect. A GS IT engineer will review it and send a recommended design with an itemised estimate.",
    steps: [
      { title: "We review your environment", text: "A short call, or read-only access to your cloud if you prefer." },
      { title: "You receive a design & estimate", text: "Model, tier or VM size, licence type and every cost line." },
      { title: "We deploy & hand over", text: "Staged switch-over, tested flows and rule documentation." },
    ],
    image: "/assets/images/cyber-security/cloud-firewall-dubai-cta.jpg",
    contacts: CONTACTS,
    formId: "cf-quote",
    formTitle: "Request a Cloud Firewall Quote",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        "New cloud firewall deployment",
        "Help choosing a firewall platform",
        "Review of an existing cloud firewall",
        "Ongoing cloud firewall management",
        "Other",
      ],
    },
    messageLabel: "Tell us about your cloud setup",
    messagePlaceholder: "We run ERP and file servers in Azure UAE North and have two offices connected by VPN.",
    submit: "Request a Cloud Firewall Quote",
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
        height: 41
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
        addressCountry: "AE"
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 25.117789,
        longitude: 55.390675
      },
      hasMap: "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          opens: "08:30",
          closes: "17:30"
        }
      ],
      areaServed: [
        {
          "@type": "City",
          name: "Dubai"
        },
        {
          "@type": "Country",
          name: "United Arab Emirates"
        }
      ],
      sameAs: [
        "https://twitter.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.instagram.com/gsituae/"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE}/cloud-firewall#webpage`,
      url: `${SITE}/cloud-firewall`,
      name: "Cloud Firewall Dubai | Deployment & Management | GS IT",
      description: "Cloud firewall solutions in Dubai for public, private, hybrid and multi-cloud networks. GS IT assesses, deploys and manages cloud firewall protection.",
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "GS IT",
        publisher: {
          "@id": `${SITE}/#organization`
        }
      },
      publisher: {
        "@id": `${SITE}/#organization`
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/cyber-security/cloud-firewall-dubai-og.jpg`,
        width: 1200,
        height: 630
      },
      breadcrumb: {
        "@id": `${SITE}/cloud-firewall#breadcrumb`
      },
      mainEntity: {
        "@id": `${SITE}/cloud-firewall#service`
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/cloud-firewall#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE}/`
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Cybersecurity",
          item: `${SITE}/cyber-security-solutions-dubai`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Cloud Firewall",
          item: `${SITE}/cloud-firewall`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/cloud-firewall#service`,
      name: "Cloud Firewall Solutions and Deployment in Dubai",
      serviceType: "Cloud firewall design, deployment and management",
      description: "Assessment, design, deployment and management of virtual and cloud-native firewalls for public, private, hybrid and multi-cloud networks of businesses in Dubai and the UAE.",
      url: `${SITE}/cloud-firewall`,
      provider: {
        "@id": `${SITE}/#organization`
      },
      areaServed: {
        "@type": "City",
        name: "Dubai",
        containedInPlace: {
          "@type": "Country",
          name: "United Arab Emirates"
        }
      },
      audience: {
        "@type": "BusinessAudience",
        name: "SMEs and enterprises using public, private or hybrid cloud in the UAE"
      },
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Next-generation firewall",
          url: `${SITE}/next-generation-firewall`
        },
        {
          "@type": "Service",
          name: "Web application firewall",
          url: `${SITE}/web-application-firewall-dubai`
        },
        {
          "@type": "Service",
          name: "Cloud solutions",
          url: `${SITE}/azure-cloud-solutions`
        },
        {
          "@type": "Service",
          name: "Cloud migration",
          url: `${SITE}/cloud-migration`
        }
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cloud firewall services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Assessment & Rule Review"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Architecture & Sizing"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Deployment & Configuration"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Migration & Testing"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Logging & Integration"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Ongoing Management"
            }
          }
        ]
      },
      image: `${SITE}/assets/images/cyber-security/cloud-firewall-dubai-og.jpg`
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/cloud-firewall#faq`,
      isPartOf: {
        "@id": `${SITE}/cloud-firewall#webpage`
      },
      mainEntity: []
    }
  ],
};
