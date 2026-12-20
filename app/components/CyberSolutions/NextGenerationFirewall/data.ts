// Generated word for word from the design handoff (pages/next-generation-firewall.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, CRUMBS, ROBOTS, SITE_NAME, partnerLogo } from "../shared/network-security-shared";

const QUOTE = "#ngfw-quote";
const CALL = { text: contactData.phone, href: contactData.phoneHref, outline: true, icon: "Phone" };

export const nextGenerationFirewall: CyberSolutionPage = {
  slug: "next-generation-firewall",
  seo: {
    title: "Next Generation Firewall Dubai | NGFW Solutions | GS IT",
    description: "Next-generation firewall solutions in Dubai. GS IT assesses your network, sizes, supplies and configures the right NGFW and replaces end-of-life firewalls.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "Next-Generation Firewall Solutions in Dubai | GS IT",
    ogDescription: "NGFW sizing, supply, configuration and rule migration for businesses in Dubai, including replacement of end-of-life firewalls.",
    image: "/assets/images/cyber-security/next-generation-firewall-dubai-hero-mobile.jpeg",
    imageWidth: 990,
    imageHeight: 741,
    imageAlt: "Next-generation firewall solutions from GS IT in Dubai",
    twitterTitle: "Next-Generation Firewall Solutions in Dubai | GS IT",
    twitterDescription: "NGFW sizing, supply, configuration and rule migration for businesses in Dubai, including replacement of end-of-life firewalls.",
  },
  hero: { 
    tag: "Next generation firewall Dubai",
    heading: "Next-Generation Firewall\nSolutions in Dubai",
    highlightLast: 3,
    description:
      "Protect your business network, users and connected systems with next-generation firewall solutions from GS IT. We assess your network, recommend the right firewall for it, and handle supply, licensing, installation, configuration and migration.",
    // keypoints: ["Firewall capacity matched to your users & internet speed", "Leading NGFW brands compared for your network", "Installation, migration & ongoing support"],
    buttons: [
      { text: "Request a Firewall Consultation", shortText: "Get a Consultation", href: QUOTE, outline: false },
      { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "Right-Sized", desc: "With protection on" },
      { value: "Hardware & Virtual", desc: "Deployments" },
      { value: "Planned Cutover", desc: "Old firewall on standby" },
    ],
    image: {
      src: "/assets/images/cyber-security/next-generation-firewall-dubai-hero.jpeg",
      alt: "Next-generation firewall shield protecting a Dubai business network",
      width: 1500,
      height: 934,
    },
    mobileImage: "/assets/images/cyber-security/next-generation-firewall-dubai-hero-mobile.jpeg",
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "ngfw-services",
      type: "overview",
      head: {
        tag: "Firewall installation & configuration Dubai",
        heading: "Next-Generation Firewall\nServices From GS IT",
        highlightLast: 4,
        subhead: "GS IT handles the whole firewall project, including supply, configuration and support.",
      },
      layout: "five",
      tiles: [
        { variant: "photo", image: "/assets/images/cyber-security/next-generation-firewall-services.jpeg", alt: "Next-gen firewall shield with AI threat prevention and data protection", title: "", dim: "", text: [] },
        {
          variant: "light",
          icon: "Gauge",
          title: "Firewall assessment & sizing",
          dim: "",
          text: ["We assess your network before recommending anything: users, internet bandwidth, the current firewall and the protection you need."],
          list: ["User count & internet bandwidth", "Current rules, logs & licence status", "Security requirements & end-of-support check"],
        },
        {
          variant: "light",
          icon: "KeyRound",
          title: "Firewall supply & licensing",
          dim: "",
          text: ["We supply the firewall with the licences it needs, and align terms so renewals are predictable."],
          list: ["Appliance or virtual firewall", "Security subscription bundle", "Brand support & renewal terms"],
        },
        {
          variant: "light",
          icon: "SlidersHorizontal",
          title: "Installation, configuration & migration",
          dim: "",
          text: ["We configure and test the firewall for your network, and move existing rules across in a planned cutover."],
          list: ["Security policies, NAT & VPN", "Segmentation, SD-WAN & TLS inspection", "Testing & planned cutover"],
        },
        {
          variant: "light",
          icon: "RefreshCw",
          title: "Support, renewals & reviews",
          dim: "",
          text: ["After go-live, we keep the firewall updated, licensed and reviewed."],
          list: ["Firmware updates & troubleshooting", "Subscription renewals", "Periodic configuration reviews"],
        },
      ],
    },
    {
      id: "firewall-replacement",
      type: "problems",
      head: {
        tag: "Firewall replacement & upgrade",
        heading: "When Should Your Business\nUpgrade or Replace Its Firewall?",
        highlightLast: 5,
        subhead: "Each of these puts your data, uptime or productivity at risk. Here is what we do about each one.",
      },
      problemLabel: "The problem",
      solutionLabel: "Our solution",
      rows: [
        { problem: { title: "Your firewall has reached end of support", text: "It no longer receives security fixes, so known weaknesses stay open." }, solution: { text: "We confirm the end-of-support date and plan the replacement." } },
        { problem: { title: "Security subscriptions have expired", text: "Traffic still flows, but threat protection usually stops updating." }, solution: { text: "We check what lapsed and quote a renewal or a better-fitting bundle." } },
        { problem: { title: "The internet slows when protection is on", text: "Staff notice slow apps and calls, and protection gets switched off to compensate." }, solution: { text: "We right-size the firewall to your real traffic." } },
        { problem: { title: "You cannot see which apps use your links", text: "Bandwidth goes to streaming or unknown apps while business tools slow down." }, solution: { text: "We set up application control and usage reports." } },
        { problem: { title: "Remote staff & branches use ad-hoc VPNs", text: "Unmanaged access is hard to audit and easy to misuse." }, solution: { text: "We set up secure VPN access and SD-WAN links between your offices." } },
        { problem: { title: "One infected PC could reach your servers", text: "On a flat network, ransomware can spread from one device to the rest." }, solution: { text: "We split the network into zones for servers, staff, guests and CCTV." } },
      ],
    },
    {
      id: "ngfw-process",
      type: "stepTabs",
      head: {
        tag: "How it works",
        heading: "How We Deploy\nYour New Firewall",
        highlightLast: 3,
        subhead: "You see the sizing and the design before anything is ordered, and the old firewall stays ready until the new one is proven.",
      },
      items: [
        { title: "Review your network & current firewall", text: "We look at users, sites, internet links, existing rules, logs and licence expiry dates.", receive: { label: "You receive", text: "Current firewall assessment, with users, bandwidth & security needs" } },
        { title: "Size the firewall & design the policy", text: "We size for throughput with protection turned on, and plan zones, VPN and high availability with you.", receive: { label: "You receive", text: "Recommended model, subscription bundle & network design" } },
        { title: "Supply & licence", text: "We order the firewall, the security bundle and the support term, and register them to your company.", receive: { label: "You receive", text: "Hardware or virtual firewall, subscriptions & brand support" } },
        { title: "Configure, migrate & cut over", text: "We build the policy, migrate the rules you still need and switch over in an agreed window.", receive: { label: "You receive", text: "Configured policies, VPN & NAT, plus a migration plan" } },
        { title: "Test, document & hand over", text: "We test connectivity, apps and filtering, and walk your team through the dashboard and reports.", receive: { label: "You receive", text: "Test results, configuration backup & handover notes" } },
      ],
      after: [
        // Hidden for now: sample sizing summary card. Uncomment to show it again.
        // {
        //   kind: "sample",
        //   sample: {
        //     title: "Sample Firewall Sizing Summary",
        //     label: "Illustrative example",
        //     rows: [
        //       { label: "Site profile", text: "Head office plus 2 branches, 140 users" },
        //       { label: "Internet", text: "Two 500 Mbps links with failover" },
        //       { label: "Remote access", text: "40 VPN users, 2 site-to-site tunnels" },
        //     ],
        //     bars: {
        //       title: "Throughput with protection turned on",
        //       items: [
        //         { label: "Peak traffic today", value: "800 Mbps", percent: 53 },
        //         { label: "Needed with headroom", value: "1.1 Gbps", percent: 73 },
        //         { label: "Recommended rating", value: "1.5 Gbps", percent: 100, ok: true },
        //       ],
        //       note: "Compare the datasheet’s threat protection figure, not the headline firewall throughput.",
        //     },
        //     chips: [{ text: "HA pair", active: true }, { text: "IPS" }, { text: "App control" }, { text: "Web filtering" }, { text: "Sandboxing" }, { text: "4 network zones" }],
        //   },
        // },
        {
          kind: "band",
          title: "Planning a firewall upgrade or new deployment?",
          text: "Whether you need a new business firewall, a replacement for an out-of-support appliance or a multi-site deployment, we’ll assess your requirements and recommend a suitable solution.",
          buttons: [{ text: "Discuss Your Firewall Requirements", shortText: "Discuss Requirements", href: QUOTE }, CALL],
        },
      ],
    },
    {
      id: "what-is-ngfw",
      type: "what",
      head: {
        tag: "What is a next-generation firewall",
        heading: "NGFW vs\nTraditional Firewall",
        highlightLast: 2,
        subhead: "An NGFW decides on the app, the user and the content, not just the port a connection uses.",
      },
      lead: {
        strong:
          "A next-generation firewall (NGFW) is a network firewall that controls traffic by application, user and content, and adds intrusion prevention and threat inspection in the same device.",
      },
      paragraphs: [
        "A traditional firewall only checks where a connection comes from, where it goes and which port it uses. Most business traffic now runs over the same few web ports and is encrypted, so port rules alone cannot tell Microsoft 365 from a file-sharing app or a malware download.",
      ],
      diagram: "ngfw",
      after: [
        {
          kind: "compare",
          compare: {
            caption: "Capability",
            label: "Traditional firewall vs next-generation firewall",
            highlight: 1,
            columns: [
              { label: "Traditional firewall", sub: "Port & address rules", short: "Traditional firewall" },
              { label: "Next-generation firewall (NGFW)", sub: "App, user & content rules", short: "NGFW" },
            ],
            rows: [
              { label: "Traffic control", values: [{ text: "Primarily based on IP addresses, ports and protocols" }, { text: "Also identifies applications, users and content" }] },
              { label: "Application awareness", values: [{ text: "Limited or unavailable, depending on the firewall" }, { text: "Identifies and controls traffic by application" }] },
              { label: "User-based policies", values: [{ text: "Primarily based on network addresses and rules" }, { text: "Can apply access policies based on user identity" }] },
              { label: "Encrypted traffic", values: [{ text: "May allow encrypted traffic without inspecting its contents" }, { text: "Can inspect supported encrypted traffic through TLS inspection when configured" }] },
              {
                label: "Threat prevention",
                values: [
                  { text: "May require separate security solutions or additional capabilities" },
                  { text: "Integrates features such as intrusion prevention (IPS) and malware detection; advanced capabilities may require subscriptions" },
                ],
              },
              { label: "Network visibility", values: [{ text: "Primarily provides connection and traffic logs" }, { text: "Provides greater visibility into applications, users and detected threats" }] },
            ],
          },
        },
      ],
    },
    {
      id: "ngfw-features",
      type: "grid",
      head: {
        tag: "NGFW features",
        heading: "Key Features & Capabilities\nof a Next-Generation Firewall",
        highlightLast: 4,
        subhead: "Not every feature is on by default. Some need a security subscription, and that changes the price.",
      },
      columns: 3,
      items: [
        { icon: "LayoutGrid", title: "Application control", description: "Identifies apps such as Microsoft 365, Zoom or file-sharing tools, whatever port they use, so rules allow or limit the app itself.", badge: { text: "Depends on brand & licence" } },
        { icon: "ScanSearch", title: "Intrusion prevention (IPS)", description: "Inspects traffic for exploit attempts against servers, PCs and devices, and blocks known attack patterns before they land.", badge: { text: "Security subscription", tone: "blue" } },
        { icon: "LockKeyhole", title: "TLS inspection", description: "Decrypts web traffic for inspection, with exceptions for banking and health sites. It uses more processing, so it shapes sizing.", badge: { text: "Usually included", tone: "green" } },
        { icon: "Filter", title: "Web & DNS filtering", description: "Blocks malicious, phishing and unwanted website categories for staff, by user group and time of day.", badge: { text: "Security subscription", tone: "blue" } },
        { icon: "Box", title: "Malware & sandboxing", description: "Scans downloads and sends unknown files to an isolated sandbox for analysis, depending on licence and configuration.", badge: { text: "Security subscription", tone: "blue" } },
        { icon: "Globe", title: "VPN & zero trust access", description: "Connects remote staff and partners securely, with site-to-site tunnels between offices and ZTNA where the brand supports it.", badge: { text: "Depends on brand & licence" } },
        { icon: "Grid2x2", title: "Network segmentation", description: "Separates servers, staff, guest Wi-Fi, CCTV and IoT into zones, which limits how far an infected device can reach.", badge: { text: "Usually included", tone: "green" } },
        { icon: "Split", title: "SD-WAN", description: "Uses two or more internet links together, steers each app to the best link and fails over automatically.", badge: { text: "Usually included", tone: "green" } },
        { icon: "ChartColumn", title: "Visibility & reporting", description: "Shows who uses which apps and bandwidth, which threats were blocked, and keeps logs for reviews and audits.", badge: { text: "Depends on brand & licence" } },
      ],
      after: [
        {
          kind: "cards",
          columns: 4,
          items: [
            { kicker: "AI features", icon: "Sparkles", dark: true, title: "AI-assisted threat protection", description: "Some NGFW brands add AI and machine learning to catch threats that have no known signature yet.", badge: { text: "Depends on brand & licence" } },
            { title: "New & unknown threats", description: "Machine learning can flag new malware and exploit patterns before a signature exists." },
            { title: "Threats in encrypted traffic", description: "Traffic patterns reveal suspicious encrypted sessions without decrypting all of them." },
            { title: "Faster protection updates", description: "Cloud threat services analyse new attacks and push updated protection to your firewall." },
          ],
        },
      ],
    },
    {
      id: "ngfw-deployment",
      type: "choices",
      head: {
        tag: "Firewall deployment options",
        heading: "NGFW Deployment Options:\nHardware & Virtual",
        highlightLast: 3,
        subhead: "Most offices use a hardware appliance. A virtual firewall suits server and data centre networks.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "HardDrive",
              badge: "Most offices",
              title: "Hardware appliance",
              text: { text: "A physical firewall at the internet edge of each office, sized to your traffic." },
              rows: [{ label: "Choose this when", checks: ["You have staff in an office or warehouse", "You need ports, PoE or Wi-Fi on the device", "You want high availability with a second unit"] }],
            },
            {
              icon: "Server",
              title: "Virtual firewall",
              text: { text: "The same firewall software on your own servers, such as VMware, Hyper-V or KVM." },
              rows: [{ label: "Choose this when", checks: ["You run an on-premises data centre", "You need to segment server traffic", "You want to scale by licence, not hardware"] }],
            },
            {
              icon: "Cloud",
              dark: true,
              title: "Protecting cloud workloads?",
              text: { text: "Servers and apps in Microsoft Azure need a firewall built for cloud networks." },
              button: { text: "Cloud firewall solutions", href: "/cloud-firewall" },
            },
          ],
        },
      ],
      after: [
        {
          kind: "note",
          icon: "Layers",
          text: { text: "Where downtime is costly, we pair two appliances in high availability, so the second unit can take over if the first fails." },
        },
      ],
    },
    {
      id: "ngfw-brands",
      type: "choices",
      head: {
        tag: "NGFW brands in Dubai",
        heading: "Compare Leading\nNGFW Brands",
        highlightLast: 2,
        subhead: "Each is a full NGFW platform. The better fit depends on your network and the security tools you already use.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              partner: "Authorized Partner",
              title: "Fortinet FortiGate",
              text: { text: "FortiGate NGFWs run on FortiOS and Fortinet’s own security processors, with models from small branch units to data centre chassis." },
              rows: [
                { label: "Forms", text: "Appliance, virtual, cloud & FortiGate-as-a-Service" },
                { label: "Security subscriptions", text: "FortiGuard bundles, such as UTP or Enterprise Protection, or individual services" },
                { label: "Often a fit when", text: "Multi-branch networks that need built-in SD-WAN", blue: true },
              ],
              button: { text: "Fortinet firewall products", href: "/fortinet-firewall-products" },
            },
            {
              logo: partnerLogo("sophos-logo.svg", "Sophos logo"),
              partner: "Authorized Partner",
              title: "Sophos Firewall",
              text: { text: "Sophos Firewall runs on XGS Series appliances with the Xstream architecture, and is also available as a virtual or cloud firewall." },
              rows: [
                { label: "Forms", text: "XGS appliance, virtual, software & cloud" },
                { label: "Security subscriptions", text: "Base Licence plus a protection bundle, such as Xstream Protection, or individual modules" },
                { label: "Often a fit when", text: "Businesses already using Sophos Endpoint (Synchronized Security)", blue: true },
              ],
              button: { text: "Sophos firewall products", href: "/sophos-firewall-products" },
            },
            {
              logo: partnerLogo("palo-alto-networks-logo.png", "Palo Alto Networks logo"),
              partner: "Authorized Partner",
              title: "Palo Alto Networks",
              text: { text: "Palo Alto Networks NGFWs run PAN-OS, from PA-Series appliances for branch offices to data centre models, with central management in Panorama or Strata Cloud Manager." },
              rows: [
                { label: "Forms", text: "PA-Series appliance, VM-Series virtual, CN-Series container & Cloud NGFW" },
                { label: "Security subscriptions", text: "Cloud-Delivered Security Services added by subscription, such as Advanced Threat Prevention, Advanced URL Filtering and Advanced WildFire" },
                { label: "Often a fit when", text: "Offices, data centre and cloud firewalls managed from one platform", blue: true },
              ], 
              button: { text: "Palo Alto Partner", href: "/palo-alto-networks-partner-dubai" },
            },
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              partner: "Authorized Partner",
              title: "Cisco Firewall",
              text: { text: "Cisco Secure Firewall runs Threat Defense software, on models from small branch units to data centre appliances." },
              rows: [
                { label: "Forms", text: "Appliance, private cloud (virtual) & public cloud" },
                { label: "Security subscriptions", text: "Essentials, plus IPS, Malware Defense & URL Filtering subscriptions" },
                { label: "Often a fit when", text: "Networks built on Cisco switching & identity (ISE)", blue: true },
              ],
              button: { text: "Cisco firewall products", href: "/cisco-firewall-products" },
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which fits?",
          text: "We compare two brands side by side for your network, with sizing and licence costs for each.",
          buttons: [{ text: "Request a Firewall Consultation", shortText: "Get a Consultation", href: QUOTE }],
        },
      ],
    },
    {
      id: "ngfw-sizing",
      type: "quote",
      head: {
        tag: "Firewall sizing & licensing",
        heading: "Firewall Sizing, Licensing\n& Cost Factors",
        highlightLast: 3,
        subhead: "A firewall that is too small slows the network once protection is on. Here is what we size against and what you pay for.",
      },
      checks: {
        title: "What we size against",
        items: [
          "Number of users & connected devices",
          "Internet links, speeds & any second ISP",
          "Throughput with IPS, malware & TLS inspection on",
          "Remote VPN users & site-to-site tunnels",
          "Number of offices & SD-WAN needs",
          "High availability: one unit or a pair",
          "Ports needed: 10G, fibre, PoE or Wi-Fi",
          "Expected growth over the licence term",
        ],
        tip: { label: "Tip:", text: "datasheets list several throughput figures. Size on the threat protection figure, which is measured with protection turned on." },
      },
      table: {
        title: "What a firewall quote is made of",
        rows: [
          { label: "Firewall appliance or virtual licence", text: "Bought once, or as a subscription for some virtual and as-a-service options." },
          { label: "Security subscription bundle", text: "IPS, web filtering, sandboxing and threat intelligence updates, for a fixed term." },
          { label: "Brand support", text: "Firmware updates, technical support from the brand and hardware replacement terms." },
          { label: "Management & logging (optional)", text: "Central management or extended log storage for multiple firewalls." },
          { label: "Design, configuration & migration", text: "GS IT’s work to size, configure, migrate and hand over." },
        ],
      },
    },
    {
      id: "firewall-types",
      type: "table",
      head: {
        tag: "Firewall types",
        heading: "NGFW vs Cloud Firewall\nvs WAF vs AI Security",
        highlightLast: 5,
        subhead: "An NGFW protects your offices and users. Cloud workloads, web apps and AI apps each have a dedicated page.",
      },
      label: "Which type of firewall protects what",
      columns: ["Firewall type", "Protects", "Choose this if"],
      rows: [
        { label: "Next-generation firewall", cells: ["Office networks, users & the internet edge", "“You need to protect your offices and staff”"] },
        { label: "Cloud firewall", href: "/cloud-firewall", cells: ["Cloud networks & workloads", "“Your servers have moved to the cloud”"] },
        { label: "Web application firewall", href: "/web-application-firewall-dubai", cells: ["Websites, web apps & APIs", "“You run a portal, online store or public API”"] },
        { label: "AI application security", href: "/ai-application-security-dubai", cells: ["AI apps, chatbots & agents", "“You're launching an AI assistant or agent”"] },
      ],
      after: [
        {
          kind: "links",
          title: "Related IT & security services",
          columns: 3,
          items: [
            { title: "Cyber security solutions", text: "Our full security portfolio", href: "/cyber-security-solutions-dubai" },
            { title: "VPN solutions", text: "Secure remote access for staff", href: "/fortinet-zero-trust-access" },
            { title: "Endpoint security", text: "Protection on every PC & laptop", href: "/endpoint-security" },
            { title: "SOC as a service", text: "Monitoring & threat detection", href: "/soc-as-a-service" },
            { title: "Switching & routing", text: "The network behind the firewall", href: "/switching-routing" },
            { title: "Network solutions", text: "Design & build of business networks", href: "/network-solutions" },
          ],
        },
      ],
    },
    { id: "client-reviews", type: "reviews", head: { tag: "Client reviews", heading: "Trusted by\n1,500+ Dubai Businesses", highlightLast: 3, subhead: "" } },
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "Why Choose GS IT\nfor Your Firewall Project",
        highlightLast: 4,
        subhead: "What you can expect when GS IT handles your firewall, beyond the product itself.",
      },
      layout: "row",
      tiles: [
        {
          variant: "dark",
          icon: "ShieldCheck",
          title: "Brand-neutral advice",
          dim: "",
          text: ["GS IT is an Authorized Partner for leading NGFW brands. We assess your network, security needs and existing infrastructure before recommending a platform."],
        },
        {
          variant: "light",
          icon: "Network",
          title: "Complete network infrastructure support",
          dim: "",
          text: ["Our team also works on switching & routing, structured cabling and Wi-Fi, so the firewall fits your wider network."],
          links: [
            { text: "switching & routing", href: "/switching-routing" },
            { text: "structured cabling", href: "/structured-cabling-company" },
            { text: "Wi-Fi", href: "/wifi-solutions" },
          ],
        },
        {
          variant: "light",
          icon: "FileText",
          title: "Transparent, itemised quotations",
          dim: "",
          text: ["Hardware, subscriptions, brand support and our work are listed separately, so you can compare options like for like."],
        },
        {
          variant: "light",
          icon: "MapPin",
          title: "Dubai-based delivery team",
          dim: "",
          text: ["Our engineers work from SIT Tower, Dubai Silicon Oasis, and deliver projects on site across Dubai."],
        },
      ],
    },
    {
      id: "ngfw-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Next-Generation Firewall\nQuestions",
        highlightLast: 1,
        subhead: `Can’t find your question? Call ${contactData.phone} or email hello@gs-it.ae.`,
      },
      left: 7,
      items: [
        { question: "What is a next-generation firewall?", answer: "A next-generation firewall (NGFW) is a network firewall that controls traffic by application, user and content, not just by IP address and port. It combines stateful filtering with intrusion prevention, application control and threat inspection in one device. GS IT supplies and configures NGFWs for businesses in Dubai." },
        { question: "Which NGFW brands does GS IT provide?", answer: "GS IT provides Fortinet FortiGate, Sophos Firewall, Palo Alto Networks NGFWs and Cisco Secure Firewall. Each brand offers models from small offices to large networks, in hardware and virtual form. Working with four brands lets us recommend the platform that fits your network, existing tools and budget, rather than one product for every site." },
        { question: "How much does a next-generation firewall cost in Dubai?", answer: "Cost depends on the model size your traffic needs, the security subscription bundle, the term length, brand support and the configuration work involved, so a small office and a multi-site business can differ widely. After reviewing your users, sites and internet links, GS IT sends an itemised quotation with each part listed separately." },
        { question: "Can GS IT replace or upgrade our existing firewall?", answer: "Yes. We review your current firewall, its rules and licence status, then recommend an upgrade or a replacement. We migrate the rules you still need, using the brand’s own migration tools where they help, test the new policy and switch over in an agreed window." },
        { question: "Does GS IT provide firewall installation and configuration?", answer: "Yes. GS IT installs the firewall and configures security policies, NAT, VPN access, network zones, SD-WAN, web filtering and TLS inspection to suit your network. Where two appliances are used, we set up high availability. Every configuration is tested with your applications before handover, and your team is shown the dashboard and reports." },
        { question: "Can GS IT support a firewall we already own?", answer: "Yes. We can review and reconfigure firewalls you already own, renew their subscriptions, apply firmware updates and troubleshoot problems. If a model has reached end of support, we explain the risk and the replacement options. Ask us for the support scope that suits you, as it is quoted per firewall and site." },
        { question: "How long does firewall installation and migration take?", answer: "It depends on the number of sites, the size of the existing rule set, VPN and SD-WAN needs, and whether high availability is required. A single office with a simple policy takes far less time than a multi-site migration. We agree a schedule and a cutover window in the quotation, so work is planned around your business hours." },
        { question: "Does a next-generation firewall need annual licensing or renewal?", answer: "Yes, in most cases. The hardware or base licence runs the firewall, but intrusion prevention, web filtering, sandboxing and threat updates need a security subscription, and firmware updates need brand support. These are sold for one year or longer terms and must be renewed, so we align renewal dates across your firewalls." },
        { question: "What is the difference between Fortinet, Sophos, Palo Alto Networks and Cisco firewalls?", answer: "All four offer full NGFW protection. FortiGate has a very wide model range with built-in SD-WAN. Sophos Firewall shares threat information with Sophos endpoint products and is managed from a cloud console. Palo Alto Networks manages hardware, virtual and cloud firewalls from one platform. Cisco Firewall uses Talos threat intelligence and fits well in networks built on Cisco. The right choice depends on your environment." },
        { question: "How is an NGFW different from a traditional firewall?", answer: "A traditional firewall allows or blocks connections by IP address, port and protocol. An NGFW also identifies the application and user behind the traffic, inspects content for exploits and malware, and can decrypt TLS traffic for inspection. That lets you write rules such as “allow Microsoft 365, block file-sharing apps” instead of opening ports." },
        { question: "Does a small business in Dubai need a next-generation firewall?", answer: "Most businesses whose staff use the internet, cloud apps or remote access benefit from one. Each brand we supply makes entry-level models for small offices that include VPN, web filtering and intrusion prevention when licensed. We size the firewall to your users and internet speed, so you do not pay for capacity you will not use." },
        {
          question: "Can a next-generation firewall stop ransomware?",
          answer: "It reduces the risk, but no firewall can guarantee prevention on its own. An NGFW can block malicious sites and files, detect exploit attempts, sandbox unknown files and limit an infected device’s access to other network zones. Ransomware protection also needs endpoint security, email security, patching and backups.",
          links: [{ text: "endpoint security", href: "/endpoint-security" }],
        },
        { question: "When should a business replace its firewall?", answer: "Replace it when the model reaches end of support, when it slows down with inspection turned on, or when you need features it cannot run. Unsupported firewalls receive no security fixes, so known weaknesses stay open. We check the end-of-support date for your model as part of the assessment." },
        {
          question: "What is the difference between an NGFW and a web application firewall?",
          answer: "An NGFW protects your network, users and internet edge across all kinds of traffic. A web application firewall (WAF) protects specific websites, web applications and APIs from attacks such as SQL injection and cross-site scripting. Businesses that host public web apps often need both. See our web application firewall page.",
          links: [{ text: "web application firewall page", href: "/web-application-firewall-dubai" }],
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "Fortinet firewall products", href: "/fortinet-firewall-products" },
          { text: "Sophos firewall products", href: "/sophos-firewall-products" },
          { text: "Cisco firewall products", href: "/cisco-firewall-products" },
          { text: "VPN solutions", href: "/fortinet-zero-trust-access" },
          { text: "Cyber security solutions", href: "/cyber-security-solutions-dubai" },
        ],
      },
    },
  ],
  contact: {
    tag: "Firewall consultation",
    heading: "Replacing or Adding\na Firewall?",
    highlightLast: 2,
    text: "Tell us your current firewall model and licence expiry date, how many users and sites you have, and your internet links. A GS IT engineer will review it and send sizing options with an itemised quote.",
    steps: [
      { title: "Send your details", text: "Use the form, call or email us." },
      { title: "We review & size", text: "We may ask for a configuration export or a short call." },
      { title: "You receive options", text: "Recommended model, bundle, term & itemised cost." },
    ],
    image: "/assets/images/cyber-security/next-generation-firewall-cta.webp",
    contacts: CONTACTS,
    formId: "ngfw-quote",
    formTitle: "Request a Firewall Consultation",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        "New next-generation firewall",
        { label: "Replace an end-of-life firewall", value: "Replace end-of-life firewall" },
        { label: "Licence or subscription renewal", value: "Firewall license renewal" },
        { label: "Configuration or rule migration", value: "Firewall configuration or migration" },
        { label: "Support for an existing firewall", value: "Firewall support" },
        "Other",
      ],
    },
    messageLabel: "Tell us about your network",
    messagePlaceholder: "FortiGate 60F, subscription ends in March. 120 users, 2 offices, two 500 Mbps links.",
    submit: "Request a Firewall Consultation",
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
      "@id": `${SITE}/next-generation-firewall#webpage`,
      url: `${SITE}/next-generation-firewall`,
      name: "Next Generation Firewall Dubai | NGFW Solutions | GS IT",
      description: "Next-generation firewall solutions in Dubai. GS IT assesses your network, sizes, supplies and configures the right NGFW and replaces end-of-life firewalls.",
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
        url: `${SITE}/assets/images/cyber-security/next-generation-firewall-dubai-hero-mobile.jpeg`,
        width: 990,
        height: 741
      },
      breadcrumb: {
        "@id": `${SITE}/next-generation-firewall#breadcrumb`
      },
      mainEntity: {
        "@id": `${SITE}/next-generation-firewall#service`
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/next-generation-firewall#breadcrumb`,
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
          name: "Next-Generation Firewall",
          item: `${SITE}/next-generation-firewall`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/next-generation-firewall#service`,
      name: "Next-Generation Firewall Solutions in Dubai",
      serviceType: "Next-generation firewall (NGFW) sizing, supply, configuration, migration and support",
      description: "Assessment and sizing, supply and licensing, installation, configuration and rule migration, and ongoing support for next-generation firewalls for businesses in Dubai.",
      url: `${SITE}/next-generation-firewall`,
      image: `${SITE}/assets/images/cyber-security/next-generation-firewall-dubai-hero-mobile.jpeg`,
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
        name: "Businesses and IT teams in Dubai"
      },
      brand: [
        {
          "@type": "Brand",
          name: "Fortinet"
        },
        {
          "@type": "Brand",
          name: "Sophos"
        },
        {
          "@type": "Brand",
          name: "Palo Alto Networks"
        },
        {
          "@type": "Brand",
          name: "Cisco"
        }
      ],
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Cloud firewall",
          url: `${SITE}/cloud-firewall`
        },
        {
          "@type": "Service",
          name: "Web application firewall",
          url: `${SITE}/web-application-firewall-dubai`
        },
        {
          "@type": "Service",
          name: "AI application security",
          url: `${SITE}/ai-application-security-dubai`
        },
        {
          "@type": "Service",
          name: "VPN Solutions",
          url: `${SITE}/fortinet-zero-trust-access`
        }
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Next-generation firewall services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Firewall assessment and sizing"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Firewall supply and licensing"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Firewall installation, configuration and migration"
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Firewall support, renewals and policy reviews"
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/next-generation-firewall#faq`,
      isPartOf: {
        "@id": `${SITE}/next-generation-firewall#webpage`
      },
      mainEntity: []
    }
  ],
};
