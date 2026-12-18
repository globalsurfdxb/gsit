// Generated word for word from the design handoff (pages/web-application-firewall-dubai.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, CRUMBS, ROBOTS, SITE_NAME, partnerLogo } from "../shared/network-security-shared";

const HERO = "/assets/images/cyber-security/cyber-waf-hero.webp";
const QUOTE = "#waf-quote";

export const webApplicationFirewall: CyberSolutionPage = {
  slug: "web-application-firewall-dubai",
  seo: {
    title: "Web Application Firewall Dubai | WAF Solutions UAE | GS IT",
    description: "Web application firewall solutions in Dubai. GS IT assesses, deploys, tunes and supports cloud, virtual and physical WAFs for websites, portals and APIs.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "Web Application Firewall (WAF) Solutions in Dubai | GS IT",
    ogDescription: "Protect websites, portals and APIs with the right cloud, virtual or physical WAF. Multi-brand assessment, deployment, tuning and support from GS IT in Dubai.",
    image: "/assets/images/cyber-security/cyber-waf-og.jpg",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Web Application Firewall – GS IT Dubai",
    twitterTitle: "Web Application Firewall (WAF) Solutions in Dubai | GS IT",
    twitterDescription: "Protect websites, portals and APIs with the right cloud, virtual or physical WAF. Multi-brand assessment, deployment, tuning and support from GS IT in Dubai.",
  },
  hero: { 
    tag: "WAF solutions · Dubai",
    heading: "Web Application Firewall\nSolutions in Dubai",
    highlightLast: 3,
    description:
      "Stop attacks on your website, customer portal and APIs before they cost you sales, data or downtime. GS IT recommends the right WAF for your hosting and traffic, then deploys, tunes and supports it for you.",
    keypoints: ["Multi-brand advice, not a single-product pitch", "Cloud, virtual or physical WAF to suit your hosting", "Itemised quote before you commit"],
    buttons: [
      { text: "Get a WAF Recommendation", href: QUOTE, outline: false },
      { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "Web & API Protection", desc: "Websites, portals & APIs" },
      { value: "Cloud, Virtual & Physical", desc: "WAF deployments" },
      { value: "Watch-Mode Tuning", desc: "Before blocking goes live" },
    ],
    image: {
      src: HERO,
      alt: "Web application firewall shield blocking malicious traffic and bots before they reach websites, APIs, cloud services and servers",
      width: 1500,
      height: 920,
    },
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "waf-features",
      type: "grid",
      head: {
        tag: "WAF capabilities",
        heading: "Key Features of a\nWeb Application Firewall",
        highlightLast: 3,
        subhead: "Most WAFs share a core feature set. Advanced features vary by brand, product and licence, so we check them for every proposal.",
      },
      columns: 3,
      items: [],
      tabs: [
        {
          label: "Core Features",
          sub: "Found in most business WAFs",
          items: [
            { icon: "ScanSearch", title: "Layer 7 Request Inspection", description: "Reads URLs, form fields, headers, cookies and API calls." },
            { icon: "ListChecks", title: "Managed Attack Rules", description: "Brand-maintained rules for common attacks, updated over time." },
            { icon: "SlidersHorizontal", title: "Custom Rules & Allow Lists", description: "Block or allow traffic by IP address, country, path or header." },
            { icon: "Gauge", title: "Rate Limiting", description: "Caps how often one client can hit a login, search or API endpoint." },
            { icon: "Lock", title: "HTTPS Inspection", description: "Decrypts TLS traffic so encrypted attacks can be inspected." },
            { icon: "BellRing", title: "Logging & Alerts", description: "Records blocked and flagged requests for review and audit." },
          ],
        },
        {
          label: "Advanced Features",
          sub: "Depend on the product and licence",
          items: [
            { title: "Bot Management", description: "Separates good bots from bad ones beyond simple rate limits." },
            { title: "API Discovery & Schema Rules", description: "Finds API endpoints and enforces their expected structure." },
            { title: "Machine-Learning Detection", description: "Learns normal application behaviour to catch unknown attacks." },
            { title: "Malware Scanning of Uploads", description: "Scans files uploaded through forms and portals." },
            { title: "Payment Page Script Protection", description: "Monitors browser scripts on checkout pages for tampering." },
            { title: "Reverse-Proxy Authentication", description: "Asks users to log in at the WAF before reaching the app." },
          ],
        },
      ],
    },
    {
      id: "waf-apps",
      type: "overview",
      head: {
        tag: "Who needs a WAF",
        heading: "Which Applications\nNeed a WAF?",
        highlightLast: 3,
        subhead: "Any application reachable from the internet that handles logins, payments or personal data is a strong candidate.",
      },
      layout: "side",
      tiles: [
        { variant: "light", icon: "ShoppingCart", title: "E-commerce & Payment Pages", dim: "", text: ["Online stores and checkout pages that take card payments or hold customer accounts."] },
        { variant: "light", icon: "UserRound", title: "Customer Portals & Booking Systems", dim: "", text: ["Member, patient, student or tenant portals with logins and personal data."] },
        { variant: "light", icon: "Smartphone", title: "APIs & Mobile App Back Ends", dim: "", text: ["APIs used by your mobile app, partners or system integrations."] },
        { variant: "light", icon: "Briefcase", title: "Published Business Apps", dim: "", text: ["ERP, HR, webmail and file portals that staff and partners reach over the internet."] },
        {
          variant: "dark",
          tall: true,
          label: "Compliance note",
          title: "PCI DSS Requirement 6.4.2",
          dim: "",
          text: [
            "Since 31 March 2025, PCI DSS v4.x requires an automated technical solution that detects and prevents web-based attacks on public-facing web applications. A WAF is a common way to meet this requirement.",
            "A WAF supports compliance but does not deliver it on its own. Your qualified security assessor confirms how the requirement applies to your environment.",
          ],
        },
      ],
    },
    {
      id: "waf-services",
      type: "stepTabs",
      head: {
        tag: "WAF services in Dubai",
        heading: "WAF Assessment,\nDeployment & Support",
        highlightLast: 3,
        subhead: "One GS IT team handles the full project, and every stage ends with something you can see and use.",
      },
      items: [
        {
          title: "WAF Assessment",
          text: "We list your public websites, portals and APIs, check how each is hosted and identify what needs protecting first.",
          receive: { label: "You receive", text: "Application inventory and risk priorities" },
        },
        {
          title: "Multi-Brand Recommendation",
          text: "We compare cloud, virtual and physical options from leading WAF brands against your hosting, traffic and budget.",
          receive: { label: "You receive", text: "Written recommendation and itemised quote" },
        },
        {
          title: "Supply & Deployment",
          text: "We supply the hardware, VM licence or cloud subscription and place the WAF in front of your applications.",
          receive: { label: "You receive", text: "WAF live in front of your applications" },
        },
        {
          title: "Configuration & Tuning",
          text: "We set up rules, certificates and exceptions, test them on your real traffic and then switch on blocking.",
          receive: { label: "You receive", text: "Tuned policy and handover pack" },
        },
        {
          title: "Ongoing Support",
          text: "We adjust rules when your applications change, review alerts with you and manage licence renewals.",
          receive: { label: "You receive", text: "Support scope agreed in your proposal" },
        },
      ],
      after: [
        {
          kind: "checks",
          title: "To Get Started, Send Us",
          checks: [
            "The domains and applications to protect",
            "Where each one is hosted",
            "Login, payment or API features",
            "Any compliance target, such as PCI DSS",
          ],
          button: { text: "Start with an assessment", href: QUOTE },
        },
      ],
    },
    {
      id: "waf-attacks",
      type: "grid",
      head: {
        tag: "Web application attacks",
        heading: "What a WAF\nProtects Against",
        highlightLast: 2,
        subhead: "The common attacks a WAF can detect and block. Exact protection depends on the product and licence.",
      },
      columns: 3,
      items: [
        { icon: "Database", title: "SQL & Command Injection", description: "Malicious input that tries to read or change your database can be blocked before it reaches the application." },
        { icon: "Code", title: "Cross-Site Scripting (XSS)", description: "Script hidden in forms, URLs or cookies can be detected and blocked." },
        { icon: "Bot", title: "Bad Bots & Credential Stuffing", description: "Automated logins and scraping can be slowed or stopped with challenges and rate limits." },
        { icon: "Braces", title: "API Abuse", description: "Unexpected calls and floods against API endpoints can be limited or rejected." },
        { icon: "Bug", title: "Known Vulnerability Exploits", description: "Managed rule updates can shield unpatched plugins and frameworks while you patch." },
        { icon: "Activity", title: "Application-Layer DoS", description: "Floods of valid-looking requests can be throttled before they overload your server." },
      ],
    },
    {
      id: "waf-process",
      type: "stepList",
      head: {
        tag: "WAF implementation process",
        heading: "How We Roll Out a WAF\nWithout Disrupting Your Business",
        highlightLast: 4,
        subhead: "Protection is introduced in stages, starting in watch-only mode, and you approve what gets blocked.",
      },
      items: [
        {
          title: "Tell Us What You Need to Protect",
          text: "Share your domains and where they are hosted. We confirm which applications the WAF should cover.",
          part: { label: "Your part:", text: "A short call or email with your list" },
        },
        {
          title: "We Connect the WAF in Watch-Only Mode",
          text: "Your site keeps working as normal. The WAF records what it would block, without stopping anyone.",
        },
        {
          title: "We Review the Results With You",
          text: "We show you what was flagged, fix any false alarms and agree what should be blocked.",
          part: { label: "Your part:", text: "Confirm how key pages and logins should behave" },
        },
        {
          title: "Protection Goes Live in Stages",
          text: "We switch on blocking step by step, starting with the riskiest attacks, and check traffic after each change.",
        },
        {
          title: "We Hand Over & Stay Available",
          text: "You receive a policy summary and admin access. We adjust rules as your applications change.",
        },
      ],
      aside: {
        title: "Sample WAF Tuning Summary",
        label: "Illustrative example",
        rows: [
          { label: "Site", text: "portal.example.ae" },
          { label: "Policy", text: "standard web application" },
        ],
        stages: [
          { strong: "Watch", text: "Week 1: log only" },
          { strong: "Tune", text: "Week 2: exceptions added" },
          { strong: "Block", text: "Week 3: enforcing", active: true },
        ],
        table: {
          columns: ["Event", "Rule group", "Outcome"],
          rows: [
            { cells: [{ before: "SQL injection in ", code: "/search?q=" }, "Injection"], status: { text: "Blocked", tone: "red" } },
            { cells: ["High-rate login attempts from one IP range", "Bots & rate limits"], status: { text: "Challenged", tone: "amber" } },
            { cells: ["Rich-text editor post flagged as XSS", "Cross-site scripting"], status: { text: "Exception added", tone: "blue" } },
            { cells: [{ before: "Scanner probing ", code: "/wp-admin" }, "Known exploits"], status: { text: "Blocked", tone: "red" } },
          ],
        },
        foot: "Example data only. Real reports depend on the WAF product and your traffic.",
      },
      after: [
        {
          kind: "band",
          title: "Not sure which WAF fits your applications?",
          text: "Tell us what you need to protect and where it is hosted. We’ll recommend an option and send an itemised quote.",
          buttons: [
            { text: "Get a WAF Recommendation", href: QUOTE },
            { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
          ],
        },
      ],
    },
    {
      id: "waf-deployment",
      type: "choices",
      head: {
        tag: "WAF deployment options",
        heading: "Cloud, Virtual or\nPhysical WAF?",
        highlightLast: 2,
        subhead: "Each option protects the same kind of applications. The difference is where the WAF runs and who looks after it.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "Cloud",
              badge: "Run by the provider as a service",
              title: "Cloud WAF",
              text: { text: "Traffic is routed through the provider’s network by a DNS change. No hardware or WAF software to maintain." },
              rows: [
                { label: "Choose this when", text: "Sites are with a hosting provider and you want the fastest setup." },
                { label: "Keep in mind", text: "Your origin server must be locked so traffic can’t bypass the WAF, and requests pass through the provider’s network." },
              ],
            },
            {
              icon: "Server",
              badge: "A VM in your environment",
              title: "Virtual WAF",
              text: { text: "Runs on your VMware, Hyper-V or KVM hosts, or in your own Microsoft Azure subscription." },
              rows: [
                { label: "Choose this when", text: "Applications run in your data centre or Azure subscription and inspection must stay inside your environment." },
                { label: "Keep in mind", text: "The VM needs CPU and memory sized to your traffic, plus updates and monitoring." },
              ],
            },
            {
              icon: "HardDrive",
              badge: "Hardware in your rack",
              title: "Physical WAF",
              text: { text: "A hardware appliance between your firewall and web servers, sized to the throughput you need to protect." },
              rows: [
                { label: "Choose this when", text: "On-premises applications carry high traffic, and you want dedicated capacity and full control." },
                { label: "Keep in mind", text: "Rack space, power and a hardware support contract, with a model chosen for future growth." },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "logos",
      label: "WAF Partners",
      logos: [
        partnerLogo("fortinet-logo.svg", "Fortinet logo"),
        partnerLogo("sophos-logo.svg", "Sophos logo"),
        partnerLogo("cloudflare-logo.svg", "Cloudflare logo"),
      ],
      logoClass: "h-[20px] lg:h-[26px] 3xl:h-[30px] max-w-full object-contain", // wide wordmarks: shorter than the default logo strip
    },
    {
      id: "waf-brands",
      type: "choices",
      head: {
        tag: "WAF brands in Dubai",
        heading: "Compare\nWAF Brands",
        highlightLast: 2,
        subhead: "Brands package WAF in very different ways: a dedicated product, a cloud platform or a feature inside a firewall.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              partner: "Authorized Partner",
              title: "Fortinet FortiWeb",
              text: { text: "A dedicated WAF and API protection product from Fortinet." },
              rows: [
                { label: "Forms", text: "Appliance, virtual machine, container or Microsoft Azure" },
                { label: "Who runs it", text: "You or GS IT run the appliance or VM" },
                { label: "Protection scope", text: "WAF, bot mitigation, API protection and client-side protection" },
                { label: "Often a fit when", text: "You host several applications or APIs yourself, or already run FortiGate", blue: true },
              ],
            },
            {
              logo: partnerLogo("fortinet-logo.svg", "Fortinet logo"),
              partner: "Authorized Partner",
              title: "Fortinet FortiAppSec Cloud",
              text: { text: "Fortinet’s cloud application security platform, previously FortiWeb Cloud." },
              rows: [
                { label: "Forms", text: "SaaS only" },
                { label: "Who runs it", text: "Fortinet runs the platform; policies are managed in a portal" },
                { label: "Protection scope", text: "WAF, API security, Advanced Bot Protection, global server load balancing and threat analytics" },
                { label: "Often a fit when", text: "You want a cloud WAF with bot and API protection, managed alongside other Fortinet products", blue: true },
              ],
            },
            {
              logo: partnerLogo("sophos-logo.svg", "Sophos logo"),
              partner: "Authorized Partner",
              title: "Sophos Web Server Protection",
              text: { text: "A WAF capability built into Sophos Firewall, not a standalone WAF product." },
              rows: [
                { label: "Forms", text: "Sophos XGS hardware, virtual or software firewall, or Sophos Firewall on Microsoft Azure" },
                { label: "Who runs it", text: "You or GS IT run the firewall" },
                { label: "Protection scope", text: "Reverse proxy with protection policies, IPS and reverse-proxy authentication; up to 60 WAF rules per firewall, IPv4 only" },
                { label: "Often a fit when", text: "You already run Sophos Firewall and publish a few web applications", blue: true },
              ],
            },
            {
              logo: partnerLogo("cloudflare-logo.svg", "Cloudflare logo"),
              title: "Cloudflare WAF",
              text: { text: "A cloud WAF that runs on Cloudflare’s global network." },
              rows: [
                { label: "Forms", text: "SaaS only, onboarded through DNS" },
                { label: "Who runs it", text: "Cloudflare runs the network; rules are managed in a dashboard" },
                { label: "Protection scope", text: "Managed and custom rules, rate limiting and leaked-credential checks; features grow with the plan" },
                { label: "Often a fit when", text: "Public websites and APIs on any host need a quick setup", blue: true },
              ],
            },
          ],
        },
      ],
      after: [{ kind: "band", title: "Not sure which brand fits?", buttons: [{ text: "Ask for a recommendation", href: QUOTE }] }],
    },
    {
      id: "waf-licensing",
      type: "quote",
      head: {
        tag: "WAF licensing & subscriptions",
        heading: "How WAF\nLicensing Works",
        highlightLast: 2,
        subhead: "Most WAF cost is ongoing subscription rather than one-off hardware. These are the four models you will see in quotes.",
      },
      tableFirst: true,
      table: {
        rows: [
          { label: "Appliance & Yearly Subscriptions", text: "Buy the hardware once, then renew security services and support each year." },
          { label: "Term Licence for a VM", text: "A licence for a set VM size, renewed each term. Larger sizes cost more." },
          { label: "Cloud Marketplace", text: "Run the WAF in your cloud account and bring a licence or pay as you go." },
          { label: "SaaS Plan", text: "A monthly or yearly plan, with features set by the plan tier." },
        ],
      },
      checks: {
        title: "What Affects Your Quote",
        items: [
          "Number of applications and domains",
          "Traffic and protected throughput",
          "Form factor and subscription term",
          "Add-ons such as bot or API protection",
          "Support level after go-live",
        ],
        foot: "You receive an itemised quote that separates hardware, licences and services.",
      },
    },
    { id: "client-reviews", type: "reviews", head: { tag: "Client reviews", heading: "Trusted by\n1,500+ Dubai Businesses", highlightLast: 3, subhead: "" } },
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "Why Choose GS IT for\nWAF Solutions?",
        highlightLast: 2,
        subhead: "A WAF only helps if it fits your applications and is tuned properly. That is where we focus.",
      },
      layout: "row",
      tiles: [
        { variant: "dark", icon: "Scale", title: "Multi-Brand Assessment", dim: "", text: ["We compare leading WAF brands for your applications instead of starting from one product."] },
        { variant: "light", icon: "Server", title: "Cloud, Virtual or Physical", dim: "", text: ["We deploy all three WAF types, so the choice follows your hosting, not a single product line."] },
        { variant: "light", icon: "ShieldCheck", title: "Tuned on Your Traffic", dim: "", text: ["Policies are tested in watch-only mode before blocking, to avoid locking out real users."] },
        { variant: "light", icon: "Wrench", title: "Support After Go-Live", dim: "", text: ["We handle rule changes, renewals and reviews, alongside your firewall and wider IT."] },
      ],
    },
    {
      id: "waf-related",
      type: "blocks",
      head: {
        tag: "Related security services",
        heading: "Complete Your\nSecurity Layers",
        highlightLast: 2,
        subhead: "A WAF protects your web applications. These services cover your network, cloud and AI applications.",
      },
      after: [
        {
          kind: "links",
          columns: 3,
          items: [
            { title: "Next-Generation Firewall", text: "Protects your office and data centre edge with application control, intrusion prevention and VPN.", href: "/next-generation-firewall", more: "Explore NGFW" },
            { title: "Cloud Firewall", text: "Network security for workloads and traffic in Microsoft Azure.", href: "/cloud-firewall", more: "Explore cloud firewall" },
            {
              title: "AI Application Security",
              text: "Protection for chatbots and AI-powered apps against risks such as prompt injection and data leaks.",
              href: "/ai-application-security-dubai",
              more: "Explore AI app security",
            },
          ],
          foot: { text: "Need ongoing help across your wider IT? See our IT AMC services in Dubai.", links: [{ text: "IT AMC services in Dubai", href: "/it-amc-dubai" }] },
        },
      ],
    },
    {
      id: "waf-faq",
      type: "faq",
      head: {
        tag: "WAF FAQs",
        heading: "Web Application Firewall\nQuestions",
        highlightLast: 1,
        subhead: `Can’t find your question? Call ${contactData.phone} or email hello@gs-it.ae.`,
      },
      left: 4,
      items: [
        {
          question: "What is a web application firewall (WAF)?",
          answer:
            "A web application firewall is a security layer that inspects HTTP and HTTPS requests to a website or API and blocks malicious ones before they reach the application. It can block attacks such as SQL injection, cross-site scripting and bad bots. GS IT supplies, deploys and tunes WAFs for businesses in Dubai and the UAE.",
        },
        {
          question: "What is the difference between a WAF and a network firewall?",
          answer:
            "A network firewall controls which traffic can enter or leave your network, based on ports, addresses, applications and users. A WAF looks inside web requests to your own applications and blocks attacks hidden in allowed HTTPS traffic. They solve different problems, so most businesses with public web applications use both.",
        },
        {
          question: "Do I need a WAF if my website is hosted by a provider or in the cloud?",
          answer:
            "Usually, yes. Hosting providers secure their servers, but your application code, plugins and logins remain your responsibility. A cloud WAF works in front of almost any host through a DNS change. For applications in your own Microsoft Azure subscription, a virtual WAF is another option.",
        },
        {
          question: "Which WAF should I choose: FortiWeb, FortiAppSec Cloud, Sophos or Cloudflare?",
          answer:
            "It depends on where your applications run and what you already use. FortiWeb suits several applications or APIs that you host yourself. FortiAppSec Cloud and Cloudflare WAF suit sites on any host. Sophos Web Server Protection suits businesses already on Sophos Firewall. GS IT compares them for your setup first.",
        },
        {
          question: "Will a WAF slow down my website or block real customers?",
          answer:
            "A correctly sized WAF adds very little delay to each request. The bigger risk is false positives that block genuine users. GS IT reduces this by running the WAF in watch-only mode first, reviewing flagged requests with your team and adding exceptions before blocking is switched on.",
        },
        {
          question: "Will a WAF make my website PCI DSS compliant?",
          answer:
            "No single product makes a business PCI DSS compliant. A WAF is a common way to meet requirement 6.4.2, which calls for an automated technical solution that detects and prevents web-based attacks on public-facing web applications. Compliance depends on many other controls, and your assessor confirms how the requirement applies.",
        },
        {
          question: "How is a WAF licensed, and how much does it cost in Dubai?",
          answer:
            "It depends on the form factor. Appliances need yearly security and support subscriptions, virtual WAFs use term or pay-as-you-go licences, and cloud WAFs use monthly or annual plans. Cost depends on the number of applications, traffic, add-ons and support. GS IT provides an itemised quote after a short assessment.",
        },
        {
          question: "Can GS IT manage our WAF after deployment?",
          answer:
            "Yes. After go-live, GS IT can review WAF events, adjust rules when your applications change, add exceptions for new features and handle licence renewals. The support scope, including how changes are requested, is agreed with you and written into your proposal before any work starts.",
        },
      ],
    },
  ],
  contact: {
    tag: "Get a WAF quote",
    heading: "Get the Right WAF for\nYour Applications",
    highlightLast: 2,
    text: "Tell us which websites, portals or APIs you need to protect and where they are hosted. We’ll recommend the best-fit WAF and send an itemised quote covering hardware, licences and services.",
    steps: [
      { title: "Share your applications", text: "Use the form, call or email us." },
      { title: "Short assessment", text: "We review hosting, traffic and requirements with you." },
      { title: "Recommendation & quote", text: "You receive the proposed option, licences and services, itemised." },
    ],
    image: HERO,
    contacts: CONTACTS,
    formId: "waf-quote",
    formTitle: "Request a WAF Recommendation",
    formSub: "Tell us what you need to protect. Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: ["New WAF deployment", "Replace or renew an existing WAF", "WAF tuning or health check", "Not sure, need advice"],
    },
    fields: [
      {
        name: "hosting",
        label: "Where are your applications hosted? (optional)",
        type: "select",
        show: ["consultation"],
        empty: "Select hosting",
        options: [
          { label: "On-premises or own data centre", value: "On-premises or own data center" },
          { label: "Public cloud", value: "Public cloud (AWS, Azure, Google Cloud)" },
          "Hosting provider or managed hosting",
          "Mixed or not sure",
        ],
      },
    ],
    messageLabel: "Applications to protect",
    messagePlaceholder: "Online store and customer portal, plus an API for our mobile app.",
    submit: "Request a WAF Recommendation",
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
      "@id": `${SITE}/web-application-firewall-dubai#webpage`,
      url: `${SITE}/web-application-firewall-dubai`,
      name: "Web Application Firewall Dubai | WAF Solutions UAE | GS IT",
      description: "Web application firewall solutions in Dubai. GS IT assesses, deploys, tunes and supports cloud, virtual and physical WAFs for websites, portals and APIs.",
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
        url: `${SITE}/assets/images/cyber-security/cyber-waf-og.jpg`,
        width: 1200,
        height: 630
      },
      breadcrumb: {
        "@id": `${SITE}/web-application-firewall-dubai#breadcrumb`
      },
      mainEntity: {
        "@id": `${SITE}/web-application-firewall-dubai#service`
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/web-application-firewall-dubai#breadcrumb`,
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
          name: "Web Application Firewall",
          item: `${SITE}/web-application-firewall-dubai`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/web-application-firewall-dubai#service`,
      name: "Web Application Firewall (WAF) Solutions in Dubai",
      serviceType: "Web application firewall assessment, deployment, configuration and support",
      description: "Assessment of public websites, portals and APIs, recommendation of a cloud, virtual or physical WAF, supply, deployment, configuration, tuning and ongoing support for businesses in Dubai.",
      url: `${SITE}/web-application-firewall-dubai`,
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
        name: "Businesses in Dubai with public websites, portals and APIs"
      },
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Next-Generation Firewall",
          url: `${SITE}/next-generation-firewall`
        },
        {
          "@type": "Service",
          name: "Cloud Firewall",
          url: `${SITE}/cloud-firewall`
        },
        {
          "@type": "Service",
          name: "AI Application Security",
          url: `${SITE}/ai-application-security-dubai`
        }
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "WAF services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "WAF Assessment",
              description: "We list your public websites, portals and APIs, check how each is hosted and identify what needs protecting first."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Multi-Brand Recommendation",
              description: "We compare cloud, virtual and physical options from leading WAF brands against your hosting, traffic and budget."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Supply & Deployment",
              description: "We supply the hardware, VM licence or cloud subscription and place the WAF in front of your applications."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Configuration & Tuning",
              description: "We set up rules, certificates and exceptions, test them on your real traffic and then switch on blocking."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Ongoing Support",
              description: "We adjust rules when your applications change, review alerts with you and manage licence renewals."
            }
          }
        ]
      },
      image: `${SITE}/assets/images/cyber-security/cyber-waf-og.jpg`
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/web-application-firewall-dubai#faq`,
      isPartOf: {
        "@id": `${SITE}/web-application-firewall-dubai#webpage`
      },
      mainEntity: []
    }
  ],
};
