// Generated word for word from the design handoff (pages/cloud-pbx-dubai.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CONTACTS, ROBOTS, ROUTES, SITE_NAME, partnerLogo } from "../shared/it-infrastructure-shared";
// TEMP: reuse the IT AMC page's client logos until cloud PBX has its own
import { TrustedbyData as CLIENT_LOGOS } from "@/app/components/ItAmcDubai/data";

const QUOTE = "#cloud-pbx-quote";
const CALL = { text: contactData.phone, href: contactData.phoneHref, outline: true, icon: "Phone" };
const IMG = "/assets/images/unified-communications";

export const cloudPbxDubai: CyberSolutionPage = {
  slug: "cloud-pbx-dubai",
  seo: {
    title: "Cloud PBX Dubai | Cloud Phone System for Business | GS IT",
    description: "Cloud PBX in Dubai from GS IT. A hosted business phone system with UAE numbers, IVR, mobile and desktop apps, and calling across every office.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "Cloud PBX & Cloud Phone System in Dubai | GS IT",
    ogDescription:
      "Cloud-hosted business phone systems for Dubai and UAE businesses: UAE numbers, auto-attendant, mobile and desktop apps, and multi-office calling, set up and supported by GS IT.",
    image: `${IMG}/cloud-pbx-dubai-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Cloud PBX connecting desk phones, laptops and mobile phones for a business in Dubai",
    twitterTitle: "Cloud PBX & Cloud Phone System in Dubai | GS IT",
    twitterDescription:
      "Cloud-hosted business phone systems for Dubai and UAE businesses: UAE numbers, auto-attendant, mobile and desktop apps, and multi-office calling, set up and supported by GS IT.",
  },
  hero: {
    tag: "Cloud PBX · Dubai",
    heading: "Cloud PBX & Cloud Phone\nSystems in Dubai",
    highlightLast: 3,
    description:
      "Replace the PBX box in your server room with a cloud phone system. GS IT sets up, migrates and supports cloud PBX for businesses in Dubai and across the UAE, so your team answers calls on desk phones, laptops or mobiles from one system.",
    keypoints: [
      "Existing numbers moved where your operator allows",
      "Desk phones, desktop & mobile apps on one system",
      "Itemised quote: platform, phones & setup listed separately",
    ],
    buttons: [
      { text: "Request a Cloud PBX Consultation", href: QUOTE, outline: false },
      { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "Cloud-Hosted", desc: "No PBX hardware on site" },
      { value: "Any Device", desc: "Desk, laptop & mobile" },
      { value: "Number Migration", desc: "Planned with your operator" },
    ],
    image: {
      src: `${IMG}/cloud-pbx-dubai-hero.webp`,
      alt: "Cloud PBX hosted telephony illustration: incoming calls pass through a cloud phone system with call routing, an IVR auto-attendant and call queues to extensions, softphones, mobiles and headsets, with the Dubai skyline behind",
      width: 1800,
      height: 1045,
    },
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "cloud-pbx-services",
      type: "grid",
      head: {
        tag: "Cloud phone system Dubai",
        heading: "Cloud PBX Services\nFrom GS IT",
        highlightLast: 3,
        subhead: "Part of our VoIP and business communication solutions in the UAE. We plan the move, run it and support the system after go-live.",
      },
      columns: 3,
      items: [
        { icon: "Search", title: "Requirements review", description: "Users, sites, call flows and internet links, mapped before anything is ordered." },
        { icon: "Layers", title: "Platform recommendation", description: "Options compared on features, apps and itemised cost for your size." },
        { icon: "ArrowRightLeft", title: "SIP trunk & numbers", description: "Business SIP trunk and number move, planned with your licensed telecom operator." },
        { icon: "Headset", title: "Call flow design", description: "Auto-attendant, IVR menus, ring groups, business hours and holidays." },
        { icon: "MonitorSmartphone", title: "Phones & apps", description: "IP desk phones, headsets, desktop and mobile apps set up and tested." },
        { icon: "Route", title: "Network readiness", description: "Voice quality of service (QoS) and internet backup checked at each site." },
        { icon: "FileText", title: "Training & handover", description: "User training and an admin handover so your team can make everyday changes." },
        { icon: "MonitorCog", title: "Ongoing support", description: "User adds, routing changes and troubleshooting, within the agreed support scope." },
      ],
      after: [
        {
          kind: "band",
          title: "Looking for a different phone solution?",
          text: "If you want the phone system installed on site, see IP phone solutions. If you run a customer service or sales team with agents, queues and reporting, see call centre solutions.",
          buttons: [{ text: "Get a Cloud PBX Quote", href: QUOTE }],
        },
      ],
    },
    {
      id: "what-is-cloud-pbx",
      type: "what",
      head: {
        tag: "What is cloud PBX",
        heading: "What Is a Cloud PBX\nand How Is It Built?",
        highlightLast: 5,
        subhead: "The PBX runs on a cloud platform. Your office only needs an internet connection and the phones or apps your team uses.",
      },
      lead: {
        strong:
          "A cloud PBX is a business phone system hosted in the cloud and delivered as a service. It provides extensions, call routing, an auto-attendant, voicemail and calling apps over the internet, without PBX hardware in your office.",
      },
      paragraphs: [
        "PBX stands for private branch exchange: the system that connects your internal extensions and your outside lines. With a cloud PBX, the platform provider runs and updates that system in a data centre. Calls to and from the public phone network travel over a SIP trunk, while your staff connect from IP desk phones, a desktop app or a mobile app.",
        "You manage users, numbers and call flows from a web portal, and every office and remote worker connects to the same system.",
      ],
    },
    {
      id: "how-cloud-pbx-works",
      type: "stepTabs",
      head: {
        tag: "How it works",
        heading: "How Cloud PBX Handles\na Business Call",
        highlightLast: 3,
        subhead: "Follow one call from the moment a customer dials your number. Each rule along the way is set up by GS IT to match how your business works.",
      },
      items: [
        {
          title: "A customer dials your business number",
          text: "The call reaches your UAE number and travels over a SIP trunk from your licensed telecom operator to the cloud PBX. Your existing 04 or 800 number can usually stay the same.",
          receive: { label: "GS IT sets up", text: "SIP trunk connection, number mapping & outbound caller ID" },
        },
        {
          title: "The auto-attendant greets the caller",
          text: "A recorded greeting in English, Arabic or both offers a simple menu, such as “press 1 for sales”. After hours and on public holidays, callers hear a different message.",
          receive: { label: "GS IT sets up", text: "IVR menu, greetings, business hours & holiday calendar" },
        },
        {
          title: "Routing rules pick the right person or team",
          text: "Ring groups and call routing send the call to a person, a department or another branch, by menu choice, time of day or the number dialed.",
          receive: { label: "GS IT sets up", text: "Ring groups, routing rules & overflow between teams or offices" },
        },
        {
          title: "The call rings on desk, desktop & mobile",
          text: "The same extension rings on the IP phone, the desktop app and the mobile app. Staff answer on whichever is closest and can transfer or move the call between devices.",
          receive: { label: "GS IT sets up", text: "Phone provisioning, app sign-in & follow-me rules per user" },
        },
        {
          title: "Missed calls go to voicemail & email",
          text: "If nobody answers, the caller can leave a voicemail that arrives in the user’s inbox as an audio file, or the call is forwarded to a colleague or mobile number. Every call is logged.",
          receive: { label: "GS IT sets up", text: "Voicemail to email, forwarding rules & call logs or recording" },
        },
      ],
      after: [
        {
          kind: "band",
          title: "Planning to move your phones to the cloud?",
          text: "Tell us how many users and offices you have and how calls should flow today. We’ll map it to a cloud PBX design and check your internet links before anything is ordered.",
          buttons: [{ text: "Discuss Your Cloud PBX Setup", href: QUOTE }, CALL],
        },
      ],
    },
    {
      id: "cloud-pbx-features",
      type: "grid",
      head: {
        tag: "Cloud PBX features",
        heading: "Key Features of a\nCloud Business Phone System",
        highlightLast: 4,
        subhead: "Most cloud PBX platforms include the core calling features. Some, such as recording or integrations, depend on the plan you choose.",
      },
      columns: 3,
      items: [
        { icon: "IdCard", title: "Virtual extensions", description: "Every user gets an extension that follows them to any device, with no physical line or port tied to a desk.", badge: { text: "Usually included", tone: "green" } },
        { icon: "Headset", title: "Auto-attendant", description: "A virtual receptionist answers the main number, plays your greeting and connects callers by menu or extension number.", badge: { text: "Usually included", tone: "green" } },
        { icon: "Smartphone", title: "Multi-level IVR", description: "Menus with sub-menus and language choice, so callers reach the right department in English or Arabic.", badge: { text: "Usually included", tone: "green" } },
        { icon: "Route", title: "Call routing & ring groups", description: "Route calls by time of day, number dialed or caller, and ring a team at once or in order until someone answers.", badge: { text: "Usually included", tone: "green" } },
        { icon: "PhoneForwarded", title: "Call forwarding & follow-me", description: "Forward calls when a user is busy or away, or ring the extension and the mobile app together before going to voicemail.", badge: { text: "Usually included", tone: "green" } },
        { icon: "Voicemail", title: "Voicemail to email", description: "Voicemails arrive in the user’s inbox as audio files, so messages are heard and shared without dialling in.", badge: { text: "Usually included", tone: "green" } },
        { icon: "MonitorSmartphone", title: "Mobile & desktop apps", description: "Softphone apps for Windows, macOS, iOS and Android make and take calls with your office caller ID, not a personal number.", badge: { text: "Usually included", tone: "green" } },
        { icon: "ArrowRightLeft", title: "SIP connectivity", description: "Connects the platform to a business SIP trunk for local, mobile and international calling on your UAE numbers.", badge: { text: "Depends on platform & operator" } },
        { icon: "Building2", title: "Multi-location calling", description: "Offices and remote staff share one directory and dial each other by extension, free of external call charges.", badge: { text: "Usually included", tone: "green" } },
        { icon: "CircleDot", title: "Call recording", description: "Record selected users or all calls for training and dispute checks, with storage and retention set to your policy.", badge: { text: "Plan or add-on", tone: "blue" } },
        { icon: "MonitorCog", title: "Web admin portal", description: "Add users, change greetings, update routing and view call logs from a browser, with no engineer visit needed.", badge: { text: "Usually included", tone: "green" } },
        {
          icon: "Plug",
          title: "CRM & directory integration",
          description: "Click-to-call, caller lookup and call logging in supported CRMs, plus contacts and presence from your email and collaboration platform.",
          badge: { text: "Depends on platform & plan" },
        },
      ],
    },
    {
      id: "cloud-pbx-benefits",
      type: "overview",
      head: {
        tag: "Business benefits",
        heading: "Why Dubai Businesses Move\nto a Cloud Phone System",
        highlightLast: 5,
        subhead: "The main change is who runs the phone system. The platform provider hosts and updates it, so your team focuses on calls, not hardware.",
      },
      layout: "five",
      tiles: [
        {
          variant: "photo",
          image: `${IMG}/cloud-pbx-benefits.webp`,
          alt: "Office desk in Dubai with a cloud PBX admin dashboard on a monitor, a softphone dialler on a laptop and the mobile app on a smartphone, with the Burj Khalifa in the window",
          title: "",
          dim: "",
          text: [],
        },
        {
          variant: "light",
          icon: "Wallet",
          title: "Lower upfront cost",
          dim: "",
          text: ["No PBX hardware to buy, house or replace. You pay a subscription or annual licence instead."],
          list: ["No server room equipment", "Predictable monthly or annual cost", "No operator charges for internal extension calls"],
        },
        {
          variant: "light",
          icon: "ChartColumnIncreasing",
          title: "Scales with your team",
          dim: "",
          text: ["Add users for new hires or seasonal staff from the admin portal, and remove them when they leave."],
          list: ["Users added in the portal", "Capacity set by your plan, not hardware ports", "Extra numbers on the same trunk, subject to your operator"],
        },
        {
          variant: "light",
          icon: "House",
          title: "Any office, any device",
          dim: "",
          text: ["Staff take office calls at home, at a branch or on a site visit, with the company number shown."],
          list: ["Office caller ID on mobile", "One directory for every branch", "Presence across the team"],
        },
        {
          variant: "light",
          icon: "ShieldCheck",
          title: "Easier to run & recover",
          dim: "",
          text: ["Hosted platforms are updated by the provider, and everyday changes are made in one web portal."],
          list: ["Greetings & routing changed by your team", "Central call logs", "Calls rerouted to apps or another site when an office goes offline, if failover rules are set"],
        },
      ],
    },
    {
      id: "cloud-pbx-vs-traditional-pbx",
      type: "blocks",
      head: {
        tag: "Cloud PBX vs traditional PBX",
        heading: "Cloud PBX vs\nOn-Premises IP PBX",
        highlightLast: 3,
        subhead: "Both run modern IP phones. The difference is where the PBX runs, who maintains it and how you pay for it.",
      },
      after: [
        {
          kind: "compare",
          compare: {
            caption: "Factor",
            label: "On-premises IP PBX compared with cloud PBX",
            highlight: 1,
            columns: [
              { label: "On-premises IP PBX", sub: "Hardware in your office", short: "On-premises IP PBX" },
              { label: "Cloud PBX", sub: "Phone system as a service", short: "Cloud PBX" },
            ],
            rows: [
              { label: "Where it runs", values: [{ text: "A PBX appliance or server on your premises" }, { text: "A cloud platform run and updated by the provider" }] },
              { label: "Upfront cost", values: [{ text: "Higher: PBX hardware, licences & installation" }, { text: "Lower: setup & any desk phones" }] },
              { label: "Ongoing cost", values: [{ text: "Support contract, upgrades & eventual replacement" }, { text: "Subscription or annual licence, per user or per call capacity" }] },
              { label: "Maintenance", values: [{ text: "Your IT team or integrator" }, { text: "Platform updates handled by the provider; you manage users" }] },
              { label: "Scaling", values: [{ text: "Limited by hardware capacity & licences" }, { text: "Users & sites added from the admin portal" }] },
              { label: "Remote & mobile users", values: [{ text: "Possible, with remote access set up" }, { text: "Built in, with desktop & mobile apps" }] },
              {
                label: "Office outage",
                values: [{ text: "Phones stop if the office loses power or internet" }, { text: "The platform stays online; calls can go to apps or another site if failover rules are set" }],
              },
              { label: "Often a fit when", values: [{ text: "You need full on-site control or have a recent PBX investment" }, { text: "You want flexibility, remote working & minimal hardware" }] },
            ],
          },
        },
        {
          kind: "pair",
          items: [
            {
              kind: "note",
              icon: "Info",
              title: "Cloud PBX or hosted PBX?",
              text: {
                text: "Providers often use the two terms for the same thing. Hosted PBX usually means a PBX instance run for you in a data centre; cloud PBX usually means a platform delivered as a service with apps and automatic updates. We state exactly what a quote includes, whatever it is called.",
              },
            },
            {
              kind: "note",
              icon: "Server",
              title: "Prefer the PBX on site?",
              text: {
                text: "Some businesses need an on-premises system for control, a recent investment or site rules. Our IP phone solutions page covers on-premises systems and IP phones.",
                links: [{ text: "IP phone solutions", href: ROUTES.ipPhone }],
              },
            },
          ],
        },
      ],
    },
    {
      id: "cloud-pbx-deployment",
      type: "choices",
      head: {
        tag: "Cloud PBX deployment options",
        heading: "Three Ways to Run\nYour Phones in the Cloud",
        highlightLast: 5,
        subhead: "The right option depends on how much control you want, the apps your team already uses and your budget.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "Cloud",
              badge: "Most businesses",
              title: "Provider-hosted cloud PBX",
              text: { text: "The platform provider hosts and updates the PBX. You manage users and call flows from a web portal." },
              rows: [{ label: "Choose this when", checks: ["You want no servers to look after", "You want to go live quickly", "Your team works across sites or remotely"] }],
            },
            {
              icon: "Server",
              title: "Private cloud PBX on Microsoft Azure",
              text: { text: "PBX software runs in your own Microsoft Azure subscription, set up and supported by GS IT." },
              rows: [{ label: "Choose this when", checks: ["You want control of data & hosting region", "You need custom integrations", "Your IT team already runs Azure"] }],
            },
            {
              icon: "MonitorSmartphone",
              title: "Calling in your collaboration app",
              text: {
                text: "Business calling runs inside the chat and meetings app your staff already use, connected to a UAE SIP trunk through a certified session border controller (SBC).",
              },
              rows: [{ label: "Choose this when", checks: ["Your staff already work in that app", "You want calls, chat & meetings in one place", "The right user licences are in place"] }],
            },
          ],
        },
      ],
      after: [
        {
          kind: "pair",
          items: [
            {
              kind: "note",
              icon: "Landmark",
              title: "Calling on UAE numbers",
              text: {
                text: "In the UAE, VoIP calls to and from the public phone network run through licensed telecom operators. We connect your cloud PBX to a business SIP trunk or calling service from a licensed operator, so your numbers and external calls stay on licensed services.",
              },
            },
            {
              kind: "note",
              icon: "Layers",
              title: "Keeping some phones on site?",
              text: {
                text: "A hybrid setup can keep an on-premises PBX at one site while others move to the cloud, or migrate site by site. See IP phone solutions for on-site systems.",
                links: [{ text: "IP phone solutions", href: ROUTES.ipPhone }],
              },
            },
          ],
        },
      ],
    },
    {
      id: "cloud-pbx-rollout",
      type: "stepList",
      head: {
        tag: "Cloud PBX implementation",
        heading: "How We Move Your Phones\nto the Cloud",
        highlightLast: 3,
        subhead: "Calls keep running on your current system until the new one is built, tested and approved by you.",
      },
      items: [
        {
          title: "We Review Your Current Setup",
          text: "Users, sites, numbers, call flows and internet links, plus the phones you already own.",
          part: { label: "Your part:", text: "Share a recent phone bill and your extension list" },
        },
        { title: "We Design & Quote", text: "Recommended platform, call flows, phones and an itemised quote with each cost listed separately." },
        {
          title: "We Build & Test",
          text: "Users, IVR, routing and apps are configured and test calls are made before any number moves.",
          part: { label: "Your part:", text: "Test the apps with a few users" },
        },
        {
          title: "Numbers Move & Go Live",
          text: "The number move is coordinated with your operator in an agreed window, with your old system kept as a fallback until it completes.",
        },
        { title: "We Train & Support", text: "User training, an admin handover and support for changes after go-live." },
      ],
      aside: {
        title: "Sample Cloud PBX Setup",
        label: "Illustrative example",
        rows: [
          { label: "Sites", text: "Dubai head office plus an Abu Dhabi branch" },
          { label: "Users", text: "60 users, 15 of them on mobile & desktop apps only" },
          { label: "Numbers", text: "Main 04 number plus direct lines, moved with the operator" },
        ],
        bars: {
          title: "Internet bandwidth reserved for voice",
          items: [
            { label: "Peak today, 20 calls", value: "~2 Mbps", percent: 50 },
            { label: "With growth, 30 calls", value: "~3 Mbps", percent: 75 },
            { label: "Reserved with QoS", value: "4 Mbps", percent: 100, ok: true },
          ],
          note: "A G.711 call uses roughly 90 to 100 kbps in each direction including network overhead. Compressed codecs use less, but stable latency matters more than raw speed.",
        },
        chips: [
          { text: "Backup internet failover", active: true },
          { text: "Bilingual auto-attendant" },
          { text: "3 ring groups" },
          { text: "Voicemail to email" },
          { text: "Mobile apps" },
          { text: "Extension dialling between sites" },
        ],
      },
    },
    {
      type: "logos",
      label: "Cloud PBX Partners",
      logos: [partnerLogo("3cx-logo.png", "3CX logo"), partnerLogo("yeastar-logo.png", "Yeastar logo"), partnerLogo("microsoft-logo-3.png", "Microsoft logo")],
    },
    {
      id: "cloud-pbx-brands",
      type: "choices",
      head: {
        tag: "Cloud PBX brands in Dubai",
        heading: "Compare\nCloud PBX Brands",
        highlightLast: 3,
        subhead: "Each brand packages cloud calling differently: hosted by the brand, in your own cloud or inside your collaboration app.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("3cx-logo.png", "3CX logo"),
              partner: "Authorized Partner",
              title: "3CX Phone System",
              text: { text: "A software phone system sold as one annual licence for the whole system." },
              rows: [
                { label: "Deployment", text: "Hosted by 3CX, self-hosted on Microsoft Azure, or on-premise" },
                { label: "Licensing", text: "Basic, PRO or AI edition, sized by simultaneous calls rather than per user" },
                { label: "Often a fit when", text: "You want one annual cost for the whole system, sized by call volume", blue: true },
              ],
            },
            {
              logo: partnerLogo("yeastar-logo.png", "Yeastar logo"),
              partner: "Authorized Partner",
              title: "Yeastar P-Series Phone System",
              text: { text: "A unified communications phone system offered as a cloud service, as software or as an appliance." },
              rows: [
                { label: "Deployment", text: "Cloud Edition (hosted by Yeastar or in your own cloud), Software Edition or Appliance Edition" },
                { label: "Apps", text: "Linkus clients for web, Windows, macOS, iOS & Android" },
                { label: "Often a fit when", text: "You want simple administration and the option to mix cloud and on-site systems", blue: true },
              ],
              button: { text: "Yeastar P-Series PBX", href: ROUTES.yeastarPbx },
            },
            {
              logo: partnerLogo("microsoft-logo-3.png", "Microsoft logo"),
              partner: "Authorized Partner",
              title: "Microsoft Teams Phone",
              text: { text: "Adds business calling to Microsoft Teams, so staff call from the app they already use for chat and meetings." },
              rows: [
                { label: "Deployment", text: "Microsoft 365 cloud, connected to a UAE SIP trunk through Direct Routing and a certified SBC" },
                { label: "Licensing", text: "Teams Phone and Microsoft Teams licences per user, plus SBC and trunk costs" },
                { label: "Often a fit when", text: "Your organisation is already standardised on Microsoft 365", blue: true },
              ],
              button: { text: "Microsoft 365 solutions", href: ROUTES.microsoft365 },
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Phones & headsets to match",
          text: "We supply IP desk phones, conference phones and headsets chosen from the supported device list of the platform you select. Existing SIP phones can often be reused.",
          buttons: [{ text: "Compare Brands for Your Business", href: QUOTE }],
        },
      ],
    },
    {
      id: "cloud-pbx-pricing",
      type: "quote",
      head: {
        tag: "Cloud PBX cost factors",
        heading: "Cloud PBX Sizing, Licensing\n& Cost Factors",
        highlightLast: 3,
        subhead: "Cloud phone systems are sized and licensed in different ways. Here is what we size against and what a GS IT quote lists, so you can compare like for like.",
      },
      checks: {
        title: "What we size against",
        items: [
          "Number of users & extensions",
          "Peak simultaneous calls",
          "Offices, branches & remote staff",
          "Numbers to keep or add",
          "Local, mobile & international call volume",
          "Desk phones vs app-only users",
          "Recording, integrations & collaboration-app calling",
          "Internet links & backup at each site",
        ],
        tip: {
          label: "Tip:",
          text: "compare quotes on the same basis. Some platforms charge per user and others by simultaneous calls, and call charges from the operator are often listed separately.",
        },
      },
      table: {
        title: "What a cloud PBX quote is made of",
        rows: [
          { label: "Platform subscription or licence", text: "Monthly or annual, per user or per simultaneous call depending on the platform." },
          { label: "SIP trunk & calling charges", text: "Line rental and call charges billed by your licensed telecom operator for your UAE numbers." },
          { label: "Phones & headsets (optional)", text: "IP desk phones, conference phones and headsets, bought once. App-only users need none." },
          { label: "Setup & number migration", text: "Call flow design, configuration, number move, phone setup and training by GS IT." },
          { label: "Support (optional)", text: "Ongoing changes, user adds and troubleshooting after go-live." },
        ],
      },
      after: [
        {
          kind: "band",
          title: "Want a like-for-like comparison with your current phone bills?",
          text: "Share your user count, sites and a recent phone bill. We’ll send an itemised cloud PBX quote with each cost listed separately.",
          buttons: [{ text: "Request an Itemised Quote", href: QUOTE }],
        },
      ],
    },
    {
      id: "cloud-pbx-use-cases",
      type: "problems",
      head: {
        tag: "Business applications",
        heading: "Cloud PBX for SMEs, Enterprises\n& Distributed Teams",
        highlightLast: 3,
        subhead: "The same platform is set up differently for a five-person startup and a multi-branch company. Here is how it fits common situations.",
      },
      problemLabel: "Your situation",
      solutionLabel: "How cloud PBX helps",
      rows: [
        {
          problem: { title: "Startup or SME without an IT team", text: "You need a professional number and greeting, but no hardware to manage." },
          solution: { text: "Go live on apps and a few desk phones, then add users as you hire." },
        },
        {
          problem: { title: "Growing company with an office move ahead", text: "A PBX tied to one building makes moves and expansion slow and costly." },
          solution: { text: "Numbers and extensions move with you; phones simply reconnect at the new office." },
        },
        {
          problem: { title: "Branches across the UAE on separate systems", text: "Calls between offices cost money and each site has its own setup." },
          solution: { text: "One system with extension dialling between sites and a shared reception." },
        },
        {
          problem: { title: "Sales & field staff away from their desks", text: "Customers call personal mobiles, and calls are lost when staff leave." },
          solution: { text: "Staff use the mobile app with the company caller ID, and calls stay with the business." },
        },
        {
          problem: { title: "Enterprise with an ageing PBX", text: "The PBX is near end of support, and staff already work in a collaboration app." },
          solution: { text: "Phased move to cloud PBX or collaboration-app calling, one site or department at a time." },
        },
        {
          problem: { title: "Hybrid team split between home & office", text: "Callers can’t tell who is in today, and transfers fail outside the office." },
          solution: { text: "Presence, transfers and ring groups work the same at home and in the office." },
        },
      ],
      after: [
        {
          kind: "note",
          icon: "ChartColumn",
          text: {
            text: "Cloud PBX handles everyday queues and ring groups well. If you run a customer service or telesales team that needs agent dashboards, call-back, omnichannel or detailed agent reporting, see our call centre solutions.",
            links: [{ text: "call centre solutions", href: ROUTES.callCenter }],
          },
        },
      ],
    },
    {
      id: "cloud-pbx-industries",
      type: "overview",
      head: {
        tag: "Industries served",
        heading: "Cloud Phone Systems\nAcross UAE Industries",
        highlightLast: 3,
        subhead: "Call flows differ by industry. These are the setups we plan most often.",
      },
      layout: "side",
      tiles: [
        {
          variant: "light",
          icon: "Building2",
          title: "Real Estate & Brokerage",
          dim: "",
          text: ["Agents answer listing calls on mobile with the agency number; leads are routed by project or language."],
        },
        {
          variant: "light",
          icon: "Hotel",
          title: "Hospitality & F&B",
          dim: "",
          text: ["Reservation lines with after-hours messages, and one number routed across several outlets."],
        },
        {
          variant: "light",
          icon: "SquarePlus",
          title: "Clinics & Healthcare",
          dim: "",
          text: ["Bilingual menus for appointments and departments, with overflow between reception desks."],
        },
        {
          variant: "light",
          icon: "Briefcase",
          title: "Professional Services",
          dim: "",
          text: ["Direct lines for partners, a polished reception and call recording where the plan includes it."],
        },
        {
          variant: "dark",
          tall: true,
          label: "More sectors",
          title: "Also Common in These Sectors",
          dim: "",
          text: [],
          list: [
            "Retail & e-commerce: stores and head office on one system",
            "Logistics & trading: warehouse, office and drivers by extension",
            "Education: admissions and departments behind one number",
            "Facilities & construction: site teams on the mobile app",
          ],
        },
      ],
    },
    {
      id: "unified-communications-services",
      type: "table",
      head: {
        tag: "Unified communications",
        heading: "Cloud PBX vs IP Phones\nvs Call Centre",
        highlightLast: 3,
        subhead: "Three related services for different needs. Use this to pick the right one.",
      },
      label: "Which phone service fits which need",
      columns: ["Service", "Best for", "You might say"],
      rows: [
        { label: "IP Phone Solutions", href: ROUTES.ipPhone, cells: ["An on-premises phone system, IP phones & cabling in your building", "“We want the phone system on site.”"] },
        { label: "Cloud PBX", cells: ["A cloud-hosted phone system for offices, branches & remote staff", "“We want to stop managing PBX hardware.”"] },
        { label: "Call Centre Solutions", href: ROUTES.callCenter, cells: ["Agent queues, customer journeys, omnichannel & performance reporting", "“We run a customer service team.”"] },
      ],
      after: [
        {
          kind: "links",
          title: "Related business communication solutions",
          columns: 3,
          items: [
            { title: "IP phone solutions", text: "On-premises phone systems & IP phones", href: ROUTES.ipPhone },
            { title: "Call centre solutions", text: "Agent queues, omnichannel & reporting", href: ROUTES.callCenter },
            { title: "Video conferencing", text: "Meeting rooms that join calls in one click", href: ROUTES.videoConferencing },
            { title: "Wi-Fi solutions", text: "Wireless coverage for calls on the move", href: ROUTES.wifi },
            { title: "Switching & routing", text: "PoE switches & voice QoS for your office", href: ROUTES.switching },
            { title: "IT AMC", text: "Annual maintenance for your wider IT", href: ROUTES.itAmc },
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
        heading: "Why Choose GS IT\nfor Your Cloud PBX",
        highlightLast: 4,
        subhead: "A cloud phone system only sounds as good as the network and the setup behind it.",
      },
      layout: "row",
      tiles: [
        {
          variant: "dark",
          icon: "Cloud",
          title: "Brand-neutral advice",
          dim: "",
          text: ["We compare cloud PBX platforms and collaboration-app calling against your users, sites, apps and budget, and explain the trade-offs before you commit."],
        },
        {
          variant: "light",
          icon: "Route",
          title: "Network-ready voice",
          dim: "",
          text: ["Our team also works on switching & routing, Wi-Fi and firewalls, so QoS, PoE and internet failover are planned for clear calls."],
          links: [
            { text: "switching & routing", href: ROUTES.switching },
            { text: "Wi-Fi", href: ROUTES.wifi },
            { text: "firewalls", href: ROUTES.ngfw },
          ],
        },
        {
          variant: "light",
          icon: "FileText",
          title: "Planned number migration",
          dim: "",
          text: ["We coordinate the SIP trunk and number move with your operator and switch over in an agreed window, with itemised costs up front."],
        },
        {
          variant: "light",
          icon: "MapPin",
          title: "Dubai-based delivery team",
          dim: "",
          text: ["Our engineers work from SIT Tower, Dubai Silicon Oasis, and set up phones, apps and training on site across the UAE."],
        },
      ],
    },
    {
      id: "cloud-pbx-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Cloud PBX\nQuestions",
        highlightLast: 1,
        subhead: `Can’t find your question? Call ${contactData.phone} or email ${contactData.email}.`,
      },
      left: 7,
      items: [
        {
          question: "What is a cloud PBX?",
          answer:
            "A cloud PBX is a business phone system hosted in the cloud and delivered as a service. It gives you extensions, an auto-attendant, call routing, voicemail and calling apps over the internet, without PBX hardware in your office. GS IT sets up and supports cloud PBX for businesses in Dubai and across the UAE.",
        },
        {
          question: "How is cloud PBX different from an on-premises IP PBX?",
          answer:
            "An on-premises IP PBX runs on hardware in your building, which you buy, maintain and eventually replace. A cloud PBX runs on a provider’s platform, so updates and capacity are handled for you and you pay a subscription or annual licence. If you need the system on site, see our IP phone solutions.",
          links: [{ text: "IP phone solutions", href: ROUTES.ipPhone }],
        },
        {
          question: "What is the difference between cloud PBX and hosted PBX?",
          answer:
            "The terms are often used for the same thing. Hosted PBX usually means a PBX instance run for you in a provider’s data centre, while cloud PBX usually means a platform delivered as a service with apps and automatic updates. When we quote, we state exactly who hosts and maintains the system.",
        },
        {
          question: "Can we use cloud PBX with UAE phone numbers?",
          answer:
            "Yes. In the UAE, VoIP calls to and from the public phone network run through licensed telecom operators. We connect your cloud PBX to a business SIP trunk or calling service from a licensed operator, so your UAE numbers and external calls run on licensed services.",
        },
        {
          question: "Can we keep our existing business numbers?",
          answer:
            "In most cases, yes. Your numbers are held by your telecom operator, so we coordinate with them to move your number range from your current lines or PRI to the new SIP trunk or service. Timing depends on the operator, and your old system stays in place until the move completes.",
        },
        {
          question: "What internet connection does cloud PBX need?",
          answer:
            "Each call needs only a small amount of bandwidth, roughly 90 to 100 kbps in each direction for a standard G.711 call. Stability matters more than speed, so we recommend a business fibre connection, voice priority (QoS) on your router or firewall and, for important sites, a backup internet link.",
        },
        {
          question: "Can we use our existing IP phones?",
          answer:
            "Often, yes. Most standard SIP desk phones can be registered to a cloud PBX if the platform supports the model. Older phones locked to one PBX brand usually cannot be reused. We check your phone models during the review.",
        },
        {
          question: "Does cloud PBX work for remote and hybrid teams?",
          answer:
            "Yes. Staff use desktop and mobile apps to make and take calls with your company caller ID from home, on site or while travelling. Presence, transfers, ring groups and voicemail work the same in and out of the office.",
        },
        {
          question: "How much does cloud PBX cost in Dubai?",
          answer:
            "Cost depends on the platform, the number of users or simultaneous calls, the calling plan or SIP trunk charges from your operator, any desk phones and headsets, and the setup work. After reviewing your users, sites and call flows, GS IT sends an itemised quote with each part listed separately. See Cloud PBX sizing, licensing & cost factors for what a quote includes.",
          links: [{ text: "Cloud PBX sizing, licensing & cost factors", href: "#cloud-pbx-pricing" }],
        },
        {
          question: "What happens to our calls if the office internet goes down?",
          answer:
            "The cloud PBX is not in your office, so it stays reachable. If failover rules are set, calls can go to mobile apps, another branch or forwarding numbers until the connection is back. A second internet link at the office keeps desk phones working too.",
        },
        {
          question: "Can a cloud PBX connect offices in different emirates?",
          answer:
            "Yes. Offices in Dubai, Abu Dhabi, Sharjah or elsewhere connect to the same cloud PBX, share one directory and dial each other by extension without operator call charges. You can keep a local reception per site or answer every branch from one team.",
        },
        {
          question: "3CX, Yeastar or Microsoft Teams Phone: which should we choose?",
          answer:
            "It depends on how you want to licence and run the system. 3CX is sold as one annual licence sized by simultaneous calls. Yeastar P-Series comes as a cloud, software or appliance edition. Microsoft Teams Phone suits organisations already working in Microsoft 365, connected through Direct Routing. We compare them against your users, sites and budget.",
        },
        {
          question: "Is cloud PBX suitable for a call centre?",
          answer:
            "Cloud PBX handles everyday call queues, ring groups and basic reporting well. Teams that need agent dashboards, call-back, omnichannel messaging, quality monitoring or detailed agent analytics are better served by a dedicated contact centre platform. See our call centre solutions.",
          links: [{ text: "call centre solutions", href: ROUTES.callCenter }],
        },
        {
          question: "How long does it take to move to cloud PBX?",
          answer:
            "It depends on the number of users and sites, how many numbers need to move and the phones involved. A small office can usually be set up faster than a multi-branch rollout. We agree a schedule in the quotation, including the operator’s number migration timing.",
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "IP phone solutions", href: ROUTES.ipPhone },
          { text: "Call centre solutions", href: ROUTES.callCenter },
          { text: "Switching & routing", href: ROUTES.switching },
          { text: "Wi-Fi solutions", href: ROUTES.wifi },
          { text: "IT AMC", href: ROUTES.itAmc },
        ],
      },
    },
  ],
  contact: {
    tag: "Cloud PBX consultation",
    heading: "Ready to Move Your Phones\nto the Cloud?",
    highlightLast: 3,
    text: "Tell us how many users and offices you have, your current phone system and how calls should be answered. A GS IT engineer will review it and send a recommended platform, call flow and itemised quote.",
    steps: [
      { title: "Send your details", text: "Use the form, call or email us." },
      { title: "We review & design", text: "We check your numbers, call flows and internet links." },
      { title: "You receive options", text: "Recommended platform, phones, plan & itemised cost." },
    ],
    image: `${IMG}/cloud-pbx-cta.svg`,
    contacts: CONTACTS,
    formId: "cloud-pbx-quote",
    formTitle: "Request a Cloud PBX Consultation",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        { label: "New cloud phone system", value: "New cloud PBX" },
        { label: "Move our existing PBX to the cloud", value: "Move on-premises PBX to cloud" },
        { label: "Calling in our collaboration app", value: "Microsoft Teams calling" },
        "Add branches or remote users",
        { label: "Support for an existing cloud PBX", value: "Cloud PBX support" },
        "Other",
      ],
    },
    engineer: "unified communications engineer",
    messageLabel: "Tell us about your phone setup",
    messagePlaceholder: "35 users, 2 offices, old on-premises PBX. Want mobile apps and to keep our 04 number.",
    submit: "Request a Cloud PBX Consultation",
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
      sameAs: ["https://twitter.com/gsituae", "https://www.facebook.com/gsituae/", "https://www.linkedin.com/company/gsituae/", "https://www.instagram.com/gsituae/"],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE}/cloud-pbx-dubai#webpage`,
      url: `${SITE}/cloud-pbx-dubai`,
      name: "Cloud PBX Dubai | Cloud Phone System for Business | GS IT",
      description: "Cloud PBX in Dubai from GS IT. A hosted business phone system with UAE numbers, IVR, mobile and desktop apps, and calling across every office.",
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
        url: `${SITE}${IMG}/cloud-pbx-dubai-og.jpg`,
        width: 1200,
        height: 630,
      },
      breadcrumb: { "@id": `${SITE}/cloud-pbx-dubai#breadcrumb` },
      mainEntity: { "@id": `${SITE}/cloud-pbx-dubai#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/cloud-pbx-dubai#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cloud PBX", item: `${SITE}/cloud-pbx-dubai` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/cloud-pbx-dubai#service`,
      name: "Cloud PBX Solutions in Dubai",
      alternateName: ["Cloud phone system", "Hosted PBX", "Cloud business phone system"],
      serviceType: "Cloud PBX and cloud business phone system setup, number migration and support",
      category: "Unified Communications",
      description:
        "Requirements review, platform selection, SIP trunk and number migration with a licensed UAE telecom operator, auto-attendant and call flow design, IP phone and app setup, and ongoing support for cloud-hosted business phone systems in Dubai and the UAE.",
      url: `${SITE}/cloud-pbx-dubai`,
      image: `${SITE}${IMG}/cloud-pbx-dubai-og.jpg`,
      provider: { "@id": `${SITE}/#organization` },
      brand: [
        { "@type": "Brand", name: "3CX" },
        { "@type": "Brand", name: "Yeastar" },
        { "@type": "Brand", name: "Microsoft" },
      ],
      areaServed: [
        {
          "@type": "City",
          name: "Dubai",
          containedInPlace: { "@type": "Country", name: "United Arab Emirates" },
        },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: {
        "@type": "BusinessAudience",
        name: "SMEs, enterprises and multi-branch businesses in the UAE",
      },
      isRelatedTo: [
        { "@type": "Service", name: "IP Phone Solutions", url: `${SITE}${ROUTES.ipPhone}` },
        { "@type": "Service", name: "Call Centre Solutions", url: `${SITE}${ROUTES.callCenter}` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Cloud PBX services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cloud PBX requirements review and platform recommendation" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SIP trunk setup and number migration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Auto-attendant, IVR and call flow design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "IP phone, desktop and mobile app setup" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Collaboration-app calling with Direct Routing" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Cloud PBX training and ongoing support" } },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/cloud-pbx-dubai#faq`,
      isPartOf: { "@id": `${SITE}/cloud-pbx-dubai#webpage` },
      mainEntity: [],
    },
  ],
};
