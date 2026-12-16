// Generated word for word from the design handoff (gsit-teams-direct-routing-handoff/pages/microsoft-teams-direct-routing-dubai.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { enquiryHref } from "@/app/components/common/Sections/enquiry";
import { CONTACTS, ROBOTS, ROUTES } from "../shared/it-infrastructure-shared";

const PROJECT = ["new", "pbx", "numbers"]; // form tabs that ask about users, sites and the current system
const IMG = "/assets/images/teams-direct-routing";
const SLUG = "microsoft-teams-direct-routing-dubai";
const MICROSOFT_PARTNER = "/microsoft-partner-dubai"; // live /certified-microsoft-gold-partner redirects here
const TITLE = "Microsoft Teams Direct Routing & SBC in Dubai | GS IT";
const DESCRIPTION =
  "Turn Microsoft Teams into your business phone system with Direct Routing over e& and du. Certified SBC deployment by GS IT in Dubai. Talk to our team.";
const OG_DESCRIPTION = "Direct Routing over e& and du through Microsoft-certified SBCs, deployed and supported by GS IT in Dubai.";

export const microsoftTeamsDirectRouting: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: TITLE,
    ogDescription: OG_DESCRIPTION,
    image: `${IMG}/teams-direct-routing-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Professional taking a business call on her mobile while working on a laptop outdoors",
    twitterTitle: TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {
    
    tag: "Unified Communications · Dubai & UAE · Since 2013",
    heading: "Microsoft Teams Direct Routing\nin Dubai",
    highlightLast: 2,
    description:
      "GS IT unifies business communication with Microsoft Teams and managed SBC services, so your team makes and takes external calls over e& and du without leaving Teams.",
    buttons: [
      { text: "Connect for SBC expertise", href: enquiryHref("new", { src: "Hero: Connect for SBC expertise" }), outline: false },
      { text: "Teams vs traditional PBX", href: "#compare", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "working in the UAE" },
      { value: "3 platforms", desc: "certified SBCs: AudioCodes, Ribbon, Oracle" },
      { value: "e& and du", desc: "SIP trunk integration" },
      { value: "4.8/5", desc: "Google rating" },
    ],
    image: {
      src: `${IMG}/teams-direct-routing-hero.webp`,
      alt: "Professional taking a business call on her mobile while working on a laptop outdoors",
      width: 1920,
      height: 603,
    },
    mobileImage: `${IMG}/teams-direct-routing-hero-mobile.webp`,
  },
  sections: [
    {
      id: "what-we-do",
      type: "intro",
      head: {
        tag: "What We Do",
        heading: "Turn Microsoft Teams Into\nYour Business Phone System",
        highlightLast: 4,
        subhead: "Direct Routing connects Microsoft Teams to the public phone network, so one app handles chat, meetings and every external call.",
      },
      layout: "split",
      image: {
        src: `${IMG}/teams-direct-routing-teams-calling.webp`,
        alt: "Microsoft Teams open on a laptop and a smartphone for business calling",
        width: 1200,
        height: 800,
      },
      paragraphs: [
        "Microsoft Teams SBC integration in Dubai connects your Teams environment to PSTN (Public Switched Telephone Network) through telecom providers like e& (Etisalat)/du for reaching people outside the platform’s internal network. This setup replaces fragmented PBX systems with a unified cloud calling environment. With over 14 years of experience in IT deployment, GS IT offers expert Direct Routing services, handling SBC configuration and telecom connectivity required to turn Microsoft Teams into a fully functional business phone system. Once in place, the setup supports calling within a familiar Teams environment without disrupting daily communication flow.",
        "As internal and external PSTN calls become possible through Microsoft Teams, users no longer need to switch between various tools. This makes it easier to manage conversations, respond faster, and keep communication consistent across the organization. We use Microsoft certified SBC platforms such as AudioCodes, Ribbon, and Oracle, and align them with your M365 environment and telecom provider, supporting both full PBX replacement and gradual migration.",
      ],
    },
    {
      id: "compare",
      type: "compare",
      head: {
        tag: "Side by Side",
        heading: "Teams Phone Systems vs\nTraditional PBX",
        highlightLast: 2,
        subhead:
          "Microsoft Teams phone system, when enabled through Direct Routing in UAE, moves business calling into a cost-efficient, cloud-based setup. Here's how it compares to legacy infrastructure.",
      },
      caption: "Aspect",
      label: "Traditional PBX compared with Microsoft Teams Phone through Direct Routing",
      columns: [
        { label: "Traditional PBX System", short: "Traditional PBX" },
        { label: "Microsoft Teams Phone System (via Direct Routing)", short: "Teams Phone (Direct Routing)" },
      ],
      highlight: 1,
      rows: [
        { label: "Handling Customer Calls", values: [{ text: "Calls depend on desk phones, which can delay response", mark: "no" }, { text: "Calls reach users directly in Teams, improving response time", mark: "yes" }] },
        { label: "Work Flexibility", values: [{ text: "Calling is limited to office-based setups", mark: "no" }, { text: "Users can handle calls from any location", mark: "yes" }] },
        { label: "User Addition", values: [{ text: "Adding users requires hardware expansion and manual intervention", mark: "no" }, { text: "New users can be added quickly without setup changes", mark: "yes" }] },
        { label: "Daily Operations", values: [{ text: "Calling is not integrated with collaboration tools", mark: "no" }, { text: "Calling and collaboration (chats & meetings) happen in one platform", mark: "yes" }] },
        { label: "Business Continuity", values: [{ text: "Calling may be affected when office access is disrupted", mark: "no" }, { text: "Calling stays available even when office access is disrupted", mark: "yes" }] },
        { label: "Cost Management", values: [{ text: "Requires investment in equipment and maintenance", mark: "no" }, { text: "Lower ongoing costs with no hardware dependency", mark: "yes" }] },
        { label: "System Updates", values: [{ text: "Updates are handled manually and can interrupt system availability", mark: "no" }, { text: "Updates happen without interrupting daily use", mark: "yes" }] },
        { label: "Scalability", values: [{ text: "Scaling to new locations involves additional on-site hardware", mark: "no" }, { text: "Expansion across locations is simple to manage", mark: "yes" }] },
      ],
    },
    {
      id: "why-direct-routing",
      type: "cards",
      variant: "risks",
      head: {
        tag: "The Problem",
        heading: "Why Direct Routing\nMatters in the UAE",
        highlightLast: 4,
        subhead:
          "Microsoft Teams supports collaboration and internal communication, but external PSTN calling in the UAE demands proper telecom connectivity. What happens without it is outlined below.",
      },
      items: [
        { icon: "<path d=\"M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0\"/><circle cx=\"12\" cy=\"19.5\" r=\".8\"/>", title: "No Direct Telecom Connection", text: "Microsoft Teams does not connect directly to UAE telecom networks, so external PSTN calls need Direct Routing to reach local lines." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M15 9.5c-.5-1-1.6-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.4 0-2.5-.5-3-1.5M12 6v12\"/>", title: "No Microsoft Calling Plans", text: "Microsoft does not sell Teams Calling Plans in the UAE, so external calling has to run over a local e&/du SIP trunk through an SBC." },
        { icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>", title: "Local Compliance Gap", text: "UAE regulations allow VoIP calling services only through licensed operators. Direct Routing over e& or du SIP trunks keeps your Teams calling within those rules." },
        { icon: "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2\"/>", title: "Phone Calls Bypass Teams", text: "Without SBC Teams Direct Routing, customers calling your old numbers still reach legacy systems instead of the new Teams setup." },
        { icon: "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2\"/><path d=\"M15 3h6M15 6h6M15 9h4\"/>", title: "Fragmented Calling Systems", text: "Office phones, mobile lines, and PBX operate as separate systems, whereas Direct Routing brings all calls into one Teams app." },
        { icon: "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2\"/><path d=\"M16 3l5 5M21 3l-5 5\"/>", title: "Lack of Call Control", text: "Without a managed SBC plan, call paths are harder to control, but SBC-based Direct Routing enables both security and compliance." },
      ],
    },
    {
      id: "services",
      type: "grid",
      columns: 3,
      head: {
        tag: "Our Services",
        heading: "Our Microsoft Teams\nDirect Routing Services",
        highlightLast: 3,
        subhead:
          "Our Direct Routing services enable Microsoft Teams voice calling in Dubai through an SBC for Microsoft Teams. This external calling service adapts to your existing setup or replaces PBX entirely.",
      },
      items: [
        { icon: "<path d=\"M12 3l9 5-9 5-9-5z\"/><path d=\"M3 13l9 5 9-5\"/>", title: "Existing PBX & Teams Integration", description: "We connect existing PBX systems with Microsoft Teams to extend your current voice setup without replacing infrastructure." },
        { icon: "<path d=\"M14 4h6v6M10 20H4v-6M20 4L4 20\"/>", title: "Teams Direct Routing Deployment", description: "Linking Teams to e& (Etisalat) or du via SIP Trunking through an SBC enables external PSTN calls across UAE networks." },
        { icon: "<path d=\"M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z\"/><path d=\"M9 12l2 2 4-4\"/>", title: "SBC Setup & Security Deployment", description: "Certified SBCs (AudioCodes, Ribbon, Oracle) route calls securely with encryption and firewalls for cloud-telecom connectivity." },
        { icon: "<rect x=\"9\" y=\"3\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"3\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"15\" y=\"16\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 8v4M6 16v-2h12v2\"/>", title: "Number Portability & SIP Integration", description: "Port existing business numbers to Teams using SIP Trunking to preserve caller identity on inbound and outbound calls." },
        { icon: "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2\"/>", title: "Configuring Calling Features", description: "Activating Teams calling features within user accounts brings all communication into a single platform without switching tools." },
        { icon: "<path d=\"M4 8h14l-3-3M20 16H6l3 3\"/>", title: "Hybrid & Full Migration Planning", description: "We support both gradual integration and complete transition from legacy systems to Microsoft Teams-based communication." },
      ],
      after: [
        {
          kind: "band",
          title: "Keeping your PBX for now?",
          text: "Ask about a hybrid setup: Teams calling alongside your current PBX.",
          buttons: [
            { text: "Plan Teams calling", href: enquiryHref("new", { src: "Services: Plan Teams calling" }) },
            { text: "Ask about a hybrid setup", href: enquiryHref("pbx", { src: "Services: hybrid PBX and Teams" }) },
          ],
        },
      ],
    },
    {
      id: "key-features",
      type: "grid",
      columns: 3,
      head: {
        tag: "Platform Capabilities",
        heading: "Key Features of\nMicrosoft Teams Phone System",
        highlightLast: 4,
        subhead: "The technical foundation that supports call control, routing logic, and secure communication across Teams and telecom infrastructure.",
      },
      items: [
        { icon: "<path d=\"M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2\"/><path d=\"M15 3h6M15 6h6M15 9h4\"/>", title: "Multiple Call Management", description: "SBC regulates active calling sessions effectively to avoid overloads and maintain steady performance amid high-volume usage periods." },
        { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M7 18c1-2.5 3-3.5 5-3.5s4 1 5 3.5\"/>", title: "Caller ID Mapping", description: "Routing configurations map business numbers accurately, displaying correct caller identity on all your outbound calls to external contacts." },
        { icon: "<rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3M12 14v3\"/>", title: "Encrypted Communication", description: "TLS and SRTP encrypt voice packets in secure channels that protect communication between cloud services and telecom infrastructure." },
        { icon: "<path d=\"M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4\"/>", title: "Voice Traffic Prioritization", description: "QoS policies prioritize voice packets over data traffic, maintaining communication clarity even under heavy network demands consistently." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1\"/>", title: "Failover Mechanism", description: "Redundant SBC setup maintains call flow during failure scenarios and supports uninterrupted communication across business operations." },
        { icon: "<circle cx=\"12\" cy=\"9\" r=\"6\"/><path d=\"M9 14.5L8 22l4-2 4 2-1-7.5\"/>", title: "Digital Certificate Oversight", description: "Provision and maintain CA-signed TLS certificates for effectively securing voice links between Teams and telecom networks in the UAE." },
      ],
    },
    {
      id: "benefits",
      type: "choices",
      columns: 3,
      head: {
        tag: "Business Impact",
        heading: "Benefits of SBC\nTeams Direct Routing",
        highlightLast: 3,
        subhead: "Adopting a unified Teams calling environment delivers measurable outcomes across operations and improves control over communication costs.",
      },
      groups: [
        {
          items: [
            { title: "Uninterrupted Remote Access", text: { text: "Your team answers business calls on the company number from home or on site, through Teams on a laptop or mobile." } },
            { title: "Improved Customer Engagement", text: { text: "Calls reach people where they already work, with the right caller ID, so customers get answered faster and by the right person." } },
            { title: "Streamlined Communication", text: { text: "A single, intuitive platform standardizes the calling process, which cuts the learning curve and aligns internal workflows efficiently." } },
            { title: "Business Continuity Assurance", text: { text: "If the office closes or a desk phone fails, calls keep reaching users in Teams, and a redundant SBC setup keeps routing live." } },
            { title: "Cost-Efficient Operations", text: { text: "Retiring PBX hardware and calling over local e&/du SIP trunks reduces equipment, maintenance and expansion costs over time." } },
            { title: "Regulatory Compliance", text: { text: "Every external call runs over an e& or du SIP trunk, so Teams calling stays within the UAE's VoIP regulations." } },
          ],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "choices",
      columns: 3,
      head: {
        tag: "Why GS IT",
        heading: "Why Choose GS IT for\nTeams Direct Routing",
        highlightLast: 3,
        subhead: "Six reasons UAE organizations trust GS IT to connect Microsoft Teams to e& and du, from first design through to ongoing support.",
      },
      groups: [
        {
          items: [
            { badge: "e& and du", title: "Experience with UAE Telecom", text: { text: "Strong experience with Etisalat and du enables accurate SIP trunk integration and stable communication across UAE telecom networks." } },
            { badge: "Defined Call Paths", title: "Structured Direct Routing", text: { text: "Direct Routing is implemented using certified SBC platforms with defined call paths for securely connecting Teams and telecom providers." } },
            { badge: "3 SBC Platforms", title: "Certified SBC Platform Expertise", text: { text: "Hands-on expertise with AudioCodes, Ribbon, and Oracle SBC platforms supports secure session control and consistent Teams voice routing." } },
            { badge: "Planned Around You", title: "Customized Deployment", text: { text: "Each deployment is planned around the existing network and PBX setup to reduce business disruption when introducing Teams-based telephony." } },
            { badge: "QoS-Tuned", title: "Focus on Voice Stability", text: { text: "Network readiness, QoS configuration, and session handling are optimized for clear voice quality under varying call volumes." } },
            { badge: "After Go-Live", title: "Ongoing Support & Monitoring", text: { text: "Ongoing support and monitoring keep call flow stable and help maintain performance as your business communication needs evolve." } },
          ],
        },
      ],
    },
    {
      id: "faqs",
      type: "faq",
      head: { tag: "FAQs", heading: "Frequently Asked Questions", highlightLast: 1, subhead: "" },
      items: [
        { question: "Why is Direct Routing for Microsoft Teams needed in UAE?", answer: "Microsoft Teams does not natively connect to UAE telecom networks. Direct Routing for Microsoft Teams UAE bridges this gap through licensed providers like e& or du. Without it, external calling will not function consistently, and businesses cannot use Teams as a complete Microsoft Teams phone system in Dubai." },
        { question: "Can I keep my existing business numbers when moving to Teams?", answer: "In most cases, yes. Numbers on an e& or du line can be moved to a SIP trunk that connects to Teams through the SBC, so customers keep dialling the numbers they know. We confirm eligibility with your operator first and plan the cutover so calls are not missed." },
        { question: "Do I need to replace my current PBX completely?", answer: "No. Direct Routing can run alongside your current PBX, so some teams move to Microsoft Teams while others stay on desk phones. Many organizations migrate site by site or department by department, then retire the PBX once everyone is calling from Teams." },
        { question: "How long does it take to set up Teams Direct Routing?", answer: "It depends on the number of users and sites, whether numbers are being ported, and the operator's lead time for the SIP trunk. After a short assessment of your network, PBX and Microsoft 365 setup, we give you a confirmed schedule before work starts." },
        { question: "Will call quality of the Teams phone system match traditional phone systems?", answer: "Yes, when the network is prepared for voice. We assess bandwidth, apply QoS so voice traffic is prioritized over data, and size the SBC for your call volumes. Call quality is then monitored after go-live so issues are caught early." },
        { question: "Can remote teams use the same business number?", answer: "Yes. Each user's business number is assigned in Teams, so calls ring on their laptop or mobile whether they are in the office, at home or on site. Outbound calls show your company number, so customers always see who is calling." },
        { question: "Is Microsoft Teams calling secure for business use?", answer: "Yes. Signalling between Teams and the SBC is encrypted with TLS, and voice is encrypted with SRTP, using CA-signed certificates. The SBC also sits between your network and the telecom provider as a security boundary, while Microsoft 365 identity controls protect user access." },
        { question: "What is the Teams phone standard license cost and what does it include?", answer: "Every calling user needs a Teams Phone Standard license. It adds phone system features to Teams, such as call transfer, voicemail, call queues and auto attendants. It is included in E5 plans and sold as an add-on for other Microsoft 365 plans. We include licensing in your quote." },
        { question: "What devices can be used with Teams calling?", answer: "Users can call from the Teams desktop and mobile apps, Teams-certified desk phones, headsets and conference phones, and Teams Rooms. Analogue devices such as door phones or fax lines can often stay connected through the SBC, and we check each one during planning." },
        { question: "What is the difference between traditional PBX systems and Teams?", answer: "A traditional PBX is on-site hardware tied to desk phones. Teams Phone runs in Microsoft 365, so calling sits alongside chat and meetings and follows users to any device. Direct Routing connects it to your UAE operator for external calls. The comparison table above shows the differences point by point." },
        { question: "What support does GS IT offer after deployment?", answer: "We monitor the SBC and call routing, renew certificates, apply SBC updates, and handle changes such as new users, numbers or sites. Ongoing support can be covered under a GS IT IT AMC contract, with response times set in your agreement.", links: [{ text: "IT AMC contract", href: ROUTES.itAmc }] },
      ],
      related: {
        label: "Related Services",
        links: [
          { text: "Microsoft Partner in Dubai", href: MICROSOFT_PARTNER },
          { text: "IT Infrastructure in Dubai", href: ROUTES.networkSolutions },
          { text: "IT AMC Dubai", href: ROUTES.itAmc },
        ],
      },
    },
  ],
  contact: {
    tag: "Get Started",
    heading: "Bring External Calling\nInto Microsoft Teams",
    text: "Connect with GS IT for Microsoft certified SBC expertise. We manage SBC deployment, SIP connectivity, and routing for unified Teams calling.",
    steps: [
      { title: "Tell us how many users and sites need Teams calling, and what phone system you use today.", text: "" },
      { title: "We review your network, PBX, Microsoft 365 setup and e&/du lines.", text: "" },
      { title: "You receive a proposal covering the SBC, SIP trunk, number moves, licensing and timeline.", text: "" },
    ],
    note: "Clicked a button elsewhere on this page? The form is already filled in with what you picked.",
    links: [
      { text: "Prefer to talk? Call " },
      { text: contactData.phone, href: contactData.phoneHref },
      { text: " or email " },
      { text: contactData.email, href: `mailto:${contactData.email}` },
      { text: ", Monday to Friday, 8:30am to 5:30pm." },
    ],
    contacts: CONTACTS,
    formId: "teams-direct-routing-enquiry",
    formTitle: "Plan Teams calling",
    formSub: "Fields marked * are required.",
    tabs: [
      { value: "new", label: "New Teams calling setup", title: "Plan Teams calling" },
      { value: "pbx", label: "Connect Teams to our PBX", title: "Plan Teams calling" },
      { value: "numbers", label: "Move numbers to Teams", title: "Plan Teams calling" },
      { value: "expert", label: "Talk to a voice engineer", title: "Plan Teams calling" },
    ],
    fields: [
      { name: "users", label: "Users who need calling", type: "select", show: PROJECT, empty: "Not sure", options: ["Up to 25", "26 to 100", "101 to 500", "Over 500"] },
      { name: "sites", label: "Number of sites", type: "select", show: PROJECT, empty: "Not sure", options: ["1", "2 to 5", "More than 5"] },
      {
        name: "current_system",
        label: "Current phone system",
        type: "select",
        show: PROJECT,
        empty: "Not sure",
        options: ["On-premises PBX", "Cloud PBX", "Mobile phones only", "No phone system yet"],
      },
      { name: "telecom", label: "Telecom provider", type: "select", show: PROJECT, empty: "Not sure", options: ["e& (Etisalat)", "du", "Both"] },
      {
        name: "scope",
        label: "What should it include?",
        type: "checks",
        show: PROJECT,
        full: true,
        options: ["SBC deployment", "SIP trunk setup", "Number porting", "Call queues and auto attendants", "Teams phones and headsets", "Ongoing support"],
      },
    ],
    messagePlaceholder: "e.g. 60 users across two offices, existing PBX contract ends in March",
    engineer: "voice engineer",
    submit: "Request a consultation",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      url: `${SITE}/`,
      telephone: contactData.phoneTel,
      email: contactData.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "SIT Tower, Dubai Silicon Oasis, P.O. Box 13653",
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/${SLUG}#service`,
      name: "Microsoft Teams Direct Routing in Dubai",
      serviceType: "Microsoft Teams Direct Routing and SBC deployment",
      alternateName: ["Teams Direct Routing UAE", "Microsoft Teams SBC Integration Dubai", "Teams Phone System Dubai"],
      url: `${SITE}/${SLUG}`,
      description: "Microsoft Teams Direct Routing over e& and du SIP trunks through Microsoft-certified SBCs (AudioCodes, Ribbon, Oracle), including PBX integration, number porting, migration planning and ongoing support.",
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      provider: { "@id": `${SITE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "IT Infrastructure", item: `${SITE}${ROUTES.networkSolutions}` },
        { "@type": "ListItem", position: 3, name: "Microsoft Teams Direct Routing", item: `${SITE}/${SLUG}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
