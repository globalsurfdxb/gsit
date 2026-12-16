// Generated word for word from the design handoff (pages/call-center-solutions.html).
// Served at /integrated-call-center-solutions; the older design stays at /call-center-solutions.
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, ROBOTS, ROUTES, SITE_NAME, partnerLogo } from "../shared/it-infrastructure-shared";

const QUOTE = "#call-center-quote";
const CALL = { text: contactData.phone, href: contactData.phoneHref, outline: true, icon: "Phone" };

export const callCenterSolutions: CyberSolutionPage = {
  slug: "integrated-call-center-solutions",
  seo: {
    title: "Call Center Solutions Dubai | Contact Centre Systems | GS IT",
    description: "Call center solutions in Dubai from GS IT. Agent queues, omnichannel messaging, CRM integration, call recording and AI features, set up and supported.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "Call Center Solutions in Dubai | Contact Centre Systems | GS IT",
    ogDescription:
      "Call and contact centre platforms for UAE businesses: agent queues, omnichannel messaging, CRM integration, recording and AI features, designed, installed and supported by GS IT.",
    image: "/assets/images/unified-communications/call-center-solutions-og.jpg",
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: "Call centre agent with a headset working at his desk in Dubai",
    twitterTitle: "Call Center Solutions in Dubai | Contact Centre Systems | GS IT",
    twitterDescription:
      "Call and contact centre platforms for UAE businesses: agent queues, omnichannel messaging, CRM integration, recording and AI features, designed, installed and supported by GS IT.",
  },
  hero: {
    tag: "Contact Centre Solutions Dubai",
    heading: "Integrated Call Center Solutions\nin Dubai, UAE",
    highlightLast: 3,
    description:
      "Give every customer a faster route to the right person. GS IT designs, supplies, installs, integrates and supports call center solutions in Dubai and across the UAE, from a ten-seat support desk to a multi-site contact centre handling voice, chat and messaging.",
    keypoints: [
      "Platform, licences, headsets & setup from one accountable team",
      "Voice, chat & messaging in one agent workspace, linked to your CRM",
      "Itemised quote, with every cost listed separately",
    ],
    buttons: [
      { text: "Request a Call Centre Consultation", href: QUOTE, outline: false },
      { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "Smart Routing", desc: "Calls reach the right agent" },
      { value: "Omnichannel", desc: "Voice, chat & messaging" },
      { value: "Live Insight", desc: "Dashboards for supervisors" },
    ],
    image: {
      src: "/assets/images/unified-communications/call-center-solutions-hero.webp",
      alt: "Call centre agent wearing a headset at his desk in a Dubai office, with colleagues on calls behind him",
      width: 1800,
      height: 1197,
    },
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "call-center-services",
      type: "grid",
      head: {
        tag: "What GS IT delivers",
        heading: "Call Centre Services,\nDesign to Support",
        highlightLast: 3,
        subhead: "We size the platform to your call volume and channels, connect it to the systems you already run and stay on as your operation grows.",
      },
      columns: 3,
      items: [
        { icon: "Search", title: "Requirements review", description: "Call volumes, channels, agent numbers and the systems agents use, mapped before anything is ordered." },
        { icon: "Layers", title: "Platform & licensing", description: "Platform and edition matched to your agents, channels and budget, with licences supplied by GS IT." },
        { icon: "Route", title: "Routing & queue design", description: "Queues, skills, menus, opening hours and overflow designed around the service levels you set." },
        { icon: "Plug", title: "CRM & helpdesk integration", description: "Caller details on screen and interactions logged in your CRM, ERP or helpdesk, where the platform supports it." },
        { icon: "ArrowRightLeft", title: "SIP trunks & numbers", description: "Trunks, numbers and any number porting coordinated with your licensed telecom operator." },
        { icon: "Headset", title: "Agent headsets & desks", description: "Headsets, IP phones and softphone apps supplied, set up and tested for every agent." },
        { icon: "Server", title: "Network readiness", description: "Voice priority (QoS), switching and internet backup checked, so calls stay clear at peak times." },
        { icon: "FileText", title: "Training & handover", description: "Agent, supervisor and admin training, so your team can change queues and greetings itself." },
        { icon: "MonitorCog", title: "Support & AMC", description: "Tuning, software updates and troubleshooting after go-live, within your support or AMC scope." },
      ],
      after: [
        {
          kind: "pair",
          items: [
            {
              kind: "note",
              icon: "Users",
              title: "Who does what",
              text: {
                text: "GS IT designs, supplies, installs, integrates and supports the platform. Your licensed telecom operator provides the SIP trunk and numbers. After handover, your team owns day-to-day queue rules and agent schedules, with GS IT on hand for changes.",
              },
            },
            {
              kind: "note",
              icon: "Phone",
              title: "Need an office phone system instead?",
              text: {
                text: "For a cloud-hosted business phone system, see Cloud PBX. For an on-site phone system, IP phones and cabling, see IP phone solutions.",
                links: [
                  { text: "Cloud PBX", href: ROUTES.cloudPbx },
                  { text: "IP phone solutions", href: ROUTES.ipPhone },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "how-call-center-works",
      type: "stepTabs",
      head: {
        tag: "How it works",
        heading: "From First Ring\nto the Right Agent",
        highlightLast: 4,
        subhead: "Follow one customer contact through the platform. Each rule along the way is set up by GS IT to match how your team works.",
      },
      items: [
        {
          title: "The customer calls or sends a message",
          text: "A call arrives on your UAE number over a SIP trunk from your licensed telecom operator. A chat or messaging conversation arrives through the channels connected to the platform. Both enter the same routing rules.",
          receive: { label: "GS IT sets up", text: "SIP trunk, number mapping & messaging channel connections" },
        },
        {
          title: "Self-service handles simple requests",
          text: "A voice menu or, where licensed, an AI voice agent answers common questions, collects an account or booking number and offers a callback instead of a wait. Anything it cannot resolve passes to an agent.",
          receive: { label: "GS IT sets up", text: "Menus, languages, self-service flows & callback options" },
        },
        {
          title: "Routing picks the right agent",
          text: "Automatic call distribution (ACD) places the customer in a queue and sends the contact to the next suitable agent, by skill, language, priority or how long agents have been idle.",
          receive: { label: "GS IT sets up", text: "Queues, agent skills, priorities & overflow between teams" },
        },
        {
          title: "The agent sees the full history",
          text: "The caller’s record opens on screen from your CRM or helpdesk, with earlier calls and messages, so the customer does not repeat themselves. Agent assist can add live transcription and suggested replies where licensed.",
          receive: { label: "GS IT sets up", text: "Agent workspace, CRM screen pop & interaction logging" },
        },
        {
          title: "Supervisors watch, coach & report",
          text: "A live wallboard shows queue length, wait times and agent status. Supervisors can listen, whisper or join a call, review recordings and schedule reports on service levels and agent performance.",
          receive: { label: "GS IT sets up", text: "Wallboard, recording rules & scheduled reports" },
        },
      ],
      after: [
        {
          kind: "band",
          title: "Planning a new contact centre or replacing an old one?",
          text: "Tell us how many agents you have, the channels customers use and where calls should go today. We’ll map it to a platform design before anything is ordered.",
          buttons: [{ text: "Discuss Your Contact Centre", href: QUOTE }, CALL],
        },
      ],
    },
    {
      id: "call-center-features",
      type: "grid",
      head: {
        tag: "Core capabilities",
        heading: "The Features\nThat Make the Difference",
        highlightLast: 4,
        subhead: "Most contact centre platforms include the core routing and reporting tools. Others depend on the edition, plan or add-on you choose.",
      },
      columns: 3,
      items: [
        { icon: "Route", title: "Automatic call distribution", description: "Shares incoming calls fairly across available agents, so no one sits idle while customers wait.", badge: { text: "Usually included", tone: "green" } },
        { icon: "Users", title: "Skills-based routing", description: "Matches each contact to an agent by language, product or priority, which cuts transfers.", badge: { text: "Depends on platform & edition" } },
        { icon: "Grid3x3", title: "Voice menus & self-service", description: "Bilingual menus route callers and answer routine questions, such as opening hours or order status.", badge: { text: "Usually included", tone: "green" } },
        { icon: "PhoneOutgoing", title: "Queue callback", description: "Callers keep their place in the queue and get a call back instead of waiting on hold.", badge: { text: "Depends on platform & edition" } },
        { icon: "MessageSquareText", title: "Omnichannel messaging", description: "WhatsApp, SMS, website chat and email handled in the same workspace as calls.", badge: { text: "Plan or add-on", tone: "blue" } },
        { icon: "MonitorCog", title: "Custom agent dashboards", description: "Customer details, queue status and call controls on one screen for each agent.", badge: { text: "Depends on platform & edition" } },
        { icon: "Plug", title: "Contact management & CRM", description: "Screen pop, click-to-call and automatic logging in supported CRM and helpdesk systems.", badge: { text: "Depends on platform & plan" } },
        { icon: "CircleDot", title: "Call recording", description: "Record selected queues or all calls for training and dispute checks, with retention set to your policy.", badge: { text: "Plan or add-on", tone: "blue" } },
        { icon: "ChartColumn", title: "Wallboard & live monitoring", description: "Queue length, longest wait and agent status shown live for supervisors and team screens.", badge: { text: "Depends on platform & edition" } },
        { icon: "Headset", title: "Listen, whisper & barge", description: "Supervisors listen to live calls, coach an agent privately or join the call when needed.", badge: { text: "Depends on platform & edition" } },
        { icon: "FileText", title: "Reports & analytics", description: "Service levels, abandoned calls, handle time and agent performance, viewed live or scheduled.", badge: { text: "Usually included", tone: "green" } },
        { icon: "Phone", title: "Outbound & click-to-call", description: "Agents dial from the CRM or a call list for follow-ups, renewals and campaigns.", badge: { text: "Depends on platform & edition" } },
      ],
    },
    {
      id: "call-center-ai-features",
      type: "overview",
      head: {
        tag: "AI contact centre features",
        heading: "AI That Supports\nYour Agents",
        highlightLast: 2,
        subhead: "AI features come from specific platforms and add-on licences. We confirm what your chosen platform supports before it goes into a quote.",
      },
      layout: "five",
      tiles: [
        {
          variant: "photo",
          image: "/assets/images/unified-communications/call-center-ai-features.webp",
          alt: "Smiling contact centre agent with a headset working at a laptop in a bright office",
          title: "",
          dim: "",
          text: [],
        },
        {
          variant: "light",
          icon: "Sparkles",
          title: "Speech-to-speech AI agents",
          dim: "",
          text: ["Natural voice conversations that handle common requests, going beyond fixed menus."],
          list: ["Order status, bookings & FAQs", "After-hours answering", "Handover to an agent with context"],
        },
        {
          variant: "light",
          icon: "Headset",
          title: "Live agent copilot",
          dim: "",
          text: ["On-screen transcription, sentiment flags and suggested responses as the conversation happens."],
          list: ["Live transcription", "Sentiment flags for supervisors", "Call summaries after each call"],
        },
        {
          variant: "light",
          icon: "Fingerprint",
          title: "Fraud & identity verification",
          dim: "",
          text: ["Voice biometrics and anomaly detection help flag suspicious callers before they reach an agent."],
          list: ["Voiceprint checks for enrolled callers", "Alerts on unusual caller behaviour", "Works alongside your existing verification steps"],
        },
        {
          variant: "light",
          icon: "ChartColumn",
          title: "Quality & workforce planning",
          dim: "",
          text: ["AI quality scoring across interactions, and forecasts that match staffing to real demand."],
          list: ["QA scoring beyond manual sampling", "Forecasts by hour & channel", "Coaching points for team leaders"],
        },
      ],
      after: [
        {
          kind: "pair",
          items: [
            {
              kind: "note",
              icon: "Info",
              title: "What AI depends on",
              text: {
                text: "Each feature depends on the platform, edition, add-on licence and configuration you choose, and some run as cloud services. Voice biometrics needs callers to enrol, and your own policies set how voice data is stored.",
              },
            },
            {
              kind: "note",
              icon: "Users",
              title: "AI alongside your agents",
              text: {
                text: "AI agents take routine requests and hand anything complex to a person with the conversation so far. You decide which requests are automated and when a customer reaches an agent.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "call-center-benefits",
      type: "blocks",
      head: {
        tag: "Benefits",
        heading: "Faster Service.\nClearer Oversight.",
        highlightLast: 2,
        subhead: "The right platform keeps service quick and consistent, and gives supervisors a clear view of every queue.",
      },
      after: [
        {
          kind: "cards",
          columns: 4,
          items: [
            {
              kicker: "What changes",
              icon: "Clock",
              dark: true,
              title: "Lower handle time",
              description: "Caller details on screen and AI assist, where licensed, cut the time agents spend searching for information mid-call.",
            },
            { title: "Higher first-contact resolution", description: "Customers reach an agent with the right skills first time, so fewer calls are transferred or repeated." },
            { title: "Fewer lost customers", description: "Callback and overflow rules keep callers from hanging up in a long queue at peak times." },
            { title: "Growth without replacement", description: "Add agents, channels or AI capacity by licence as you grow, on the same platform." },
          ],
        },
      ],
    },
    {
      id: "call-center-vs-pbx",
      type: "blocks",
      head: {
        tag: "Contact centre vs phone system",
        heading: "Business Phone System\nvs Contact Centre Platform",
        highlightLast: 4,
        subhead: "A phone system shares calls between colleagues. A contact centre platform manages customers waiting, agents working and the results.",
      },
      after: [
        {
          kind: "compare",
          compare: {
            caption: "Factor",
            label: "Business phone system compared with a contact centre platform",
            highlight: 1,
            columns: [
              { label: "Business phone system", sub: "PBX ring groups" },
              { label: "Contact centre platform", sub: "Queues, agents & channels" },
            ],
            rows: [
              { label: "How calls are shared", values: [{ text: "Rings a group at once or in order" }, { text: "Queues with ACD, skills & priorities" }] },
              { label: "While customers wait", values: [{ text: "Ringing, then voicemail" }, { text: "Announcements, queue position & callback where supported" }] },
              { label: "Channels", values: [{ text: "Voice" }, { text: "Voice plus chat, messaging & email, depending on plan" }] },
              { label: "What the agent sees", values: [{ text: "Caller ID" }, { text: "Customer record & history from your CRM" }] },
              { label: "Supervisor tools", values: [{ text: "Call logs" }, { text: "Wallboard, listen, whisper, barge & recording" }] },
              { label: "Reporting", values: [{ text: "Basic call history" }, { text: "Service levels, abandoned calls & agent performance" }] },
              { label: "AI features", values: [{ text: "Rarely available" }, { text: "AI agents, agent assist & QA scoring on supported platforms" }] },
              { label: "Often a fit when", values: [{ text: "A few people share incoming calls" }, { text: "A team’s main job is handling customer contacts" }] },
            ],
          },
        },
        {
          kind: "pair",
          items: [
            {
              kind: "note",
              icon: "Info",
              title: "Call centre or contact centre?",
              text: {
                text: "A call centre handles customers by phone. A contact centre adds chat, messaging, email and social channels on the same platform, with shared routing and reporting. Most teams start with voice and add channels later.",
              },
            },
            {
              kind: "note",
              icon: "Server",
              title: "Already have a phone system?",
              text: {
                text: "Many platforms add contact centre features to an existing system. See Cloud PBX for hosted phone systems and IP phone solutions for on-site systems.",
                links: [
                  { text: "Cloud PBX", href: ROUTES.cloudPbx },
                  { text: "IP phone solutions", href: ROUTES.ipPhone },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "call-center-deployment",
      type: "choices",
      head: {
        tag: "Deployment options",
        heading: "Cloud, On-Premises\nor Hybrid",
        highlightLast: 2,
        subhead: "The right model depends on your existing phone system, where agents work, your IT setup and your budget.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: "Cloud",
              badge: "Most teams",
              title: "Cloud contact centre",
              text: { text: "The platform provider hosts and updates the system. Agents work from browser or desktop apps in the office or at home." },
              rows: [{ label: "Choose this when", checks: ["Agents work across sites or remotely", "You want to go live without new servers", "Seats and channels change through the year"] }],
            },
            {
              icon: "Server",
              title: "On-premises",
              text: { text: "The contact centre runs on servers or an appliance in your building, usually alongside an on-site IP PBX." },
              rows: [{ label: "Choose this when", checks: ["You have a recent on-site PBX investment", "Recordings and data must stay on your premises", "Your agent numbers are stable"] }],
            },
            {
              icon: "Layers",
              title: "Hybrid",
              text: { text: "Keep on-site telephony and add cloud channels, AI or reporting, or run the platform in your own Microsoft Azure subscription." },
              rows: [{ label: "Choose this when", checks: ["You want to keep your current PBX", "You are moving to the cloud in stages", "You need custom integrations"] }],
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
                text: "In the UAE, VoIP calls to and from the public phone network run through licensed telecom operators. We connect your platform to a business SIP trunk from a licensed operator and coordinate any number move with them.",
              },
            },
            {
              kind: "note",
              icon: "ChartColumnIncreasing",
              title: "Cost flexibility",
              text: {
                text: "Cloud platforms usually run on a subscription. On-premises systems carry a larger upfront cost and a support contract. We set out both over the same period so you can compare them fairly.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "call-center-rollout",
      type: "stepList",
      head: {
        tag: "How we deliver it",
        heading: "From Discovery\nto Go-Live",
        highlightLast: 2,
        subhead: "Your current system keeps taking calls until the new platform is built, tested with real traffic and approved by you.",
      },
      items: [
        {
          title: "Consult",
          text: "Call volumes, channels, your existing PBX or contact centre setup, and the CRM or helpdesk it needs to feed.",
          part: { label: "Your part:", text: "Share a month of call reports and your list of queues" },
        },
        {
          title: "Design",
          text: "Routing logic, voice menus, AI agent scope and the channel mix each team or campaign needs, with an itemised quote.",
        },
        {
          title: "Deploy",
          text: "The cloud, on-premises or hybrid platform is configured, SIP trunks and channels are connected, and CRM, ERP and helpdesk tools are integrated.",
        },
        {
          title: "Test",
          text: "A pilot on real call volume confirms routing accuracy, AI agent behaviour and reporting before go-live.",
          part: { label: "Your part:", text: "A pilot group of agents and one supervisor" },
        },
        {
          title: "Support",
          text: "Ongoing tuning, software updates and a technical team on call as agents and channels grow.",
        },
      ],
      aside: {
        title: "Sample Contact Centre Setup",
        label: "Illustrative example",
        rows: [
          { label: "Team", text: "25 agents and 3 supervisors over two shifts" },
          { label: "Channels", text: "Voice, WhatsApp and website chat" },
          { label: "Systems", text: "CRM screen pop and helpdesk ticket logging" },
        ],
        bars: {
          title: "Simultaneous calls the SIP trunk must carry",
          items: [
            { label: "Agents talking at peak", value: "22 calls", percent: 61 },
            { label: "Plus callers in queue", value: "30 calls", percent: 83 },
            { label: "Provisioned with headroom", value: "36 calls", percent: 100, ok: true },
          ],
          note: "Callers waiting in a queue still occupy a trunk channel, so the trunk is sized for talking plus queued calls, not for agent seats alone.",
        },
        chips: [
          { text: "Backup internet failover", active: true },
          { text: "Bilingual voice menu" },
          { text: "Skills-based routing" },
          { text: "Queue callback" },
          { text: "Call recording" },
          { text: "Supervisor wallboard" },
        ],
      },
    },
    {
      type: "logos",
      label: "Contact Centre Partners",
      logos: [
        partnerLogo("yeastar-logo.png", "Yeastar logo"),
        partnerLogo("avaya-logo.png", "Avaya logo"),
        partnerLogo("3cx-logo.png", "3CX logo"),
        partnerLogo("cisco-logo.svg", "Cisco logo"),
        partnerLogo("yealink-logo.png", "Yealink logo"),
      ],
    },
    {
      id: "call-center-brands",
      type: "choices",
      head: {
        tag: "Contact centre brands in Dubai",
        heading: "Compare\nContact Centre Brands",
        highlightLast: 3,
        subhead: "Each brand packages contact centre features differently: built into the phone system, as an add-on application or as a cloud service.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("yeastar-logo.png", "Yeastar logo"),
              partner: "Authorized Partner",
              title: "Yeastar P-Series Contact Center",
              text: { text: "Call centre and omnichannel features built into the Yeastar P-Series phone system." },
              rows: [
                { label: "Agent tools", text: "Call Center Console with wallboard, queue panel and a web workspace for agents and supervisors" },
                { label: "Channels", text: "Voice plus omnichannel messaging, such as WhatsApp and SMS" },
                { label: "Licensing", text: "Enterprise or Ultimate plan on the P-Series system" },
                { label: "Often a fit when", text: "You want contact centre features in the same system as your office phones", blue: true },
              ],
              button: { text: "Yeastar solutions", href: ROUTES.yeastarPartner },
            },
            {
              logo: partnerLogo("avaya-logo.png", "Avaya logo"),
              partner: "Authorized Partner",
              title: "Avaya IP Office Contact Center",
              text: { text: "Contact centre applications built for Avaya IP Office telephony." },
              rows: [
                { label: "Platform", text: "Runs with Avaya IP Office, using SIP and CTI integration" },
                { label: "Agent tools", text: "Skills-based routing, call treatments, and real-time and historical reporting" },
                { label: "Channels", text: "Voice, with email and web chat depending on the application" },
                { label: "Often a fit when", text: "You already run Avaya IP Office and want to add a contact centre", blue: true },
              ],
              // "Avaya solutions" button (live /avaya-partner-dubai) dropped: no page on this site yet
            },
            {
              logo: partnerLogo("3cx-logo.png", "3CX logo"),
              partner: "Authorized Partner",
              title: "3CX PRO & AI Editions",
              text: { text: "Queue, wallboard and reporting features included in the 3CX PRO and AI editions." },
              rows: [
                { label: "Editions", text: "PRO for call centre features; the AI edition adds an AI receptionist, transcription and AI analytics" },
                { label: "Channels", text: "Voice, website live chat and messaging channels" },
                { label: "Licensing", text: "One annual licence per system, sized by simultaneous calls, with no per-agent fee" },
                { label: "Often a fit when", text: "You want contact centre features without paying per agent", blue: true },
              ],
            },
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              partner: "Authorized Partner",
              title: "Cisco Webex Contact Center",
              text: { text: "A cloud contact centre from Cisco with omnichannel routing and AI options." },
              rows: [
                { label: "Deployment", text: "Cloud service run by Cisco" },
                { label: "Agent tools", text: "Unified agent desktop, visual flow design and cross-channel customer history" },
                { label: "AI", text: "Webex AI Agent and Cisco AI Assistant, licensed as add-ons" },
                { label: "Often a fit when", text: "You run a large or multi-site operation that needs enterprise-scale routing", blue: true },
              ],
              button: { text: "Cisco solutions", href: ROUTES.ciscoPartner },
            },
            {
              logo: partnerLogo("yealink-logo.png", "Yealink logo"),
              partner: "Authorized Partner",
              title: "Yealink Contact Centre Headsets",
              text: { text: "Corded and wireless headsets for agents on softphones and desk phones." },
              rows: [
                { label: "Range", text: "UH USB headsets for softphones, YHS headsets for Yealink desk phones, plus DECT and Bluetooth models" },
                { label: "Versions", text: "Microsoft Teams and UC versions, mono or dual ear" },
                { label: "Often a fit when", text: "You want agent headsets matched to your platform and phones", blue: true },
              ],
              button: { text: "Yealink solutions", href: ROUTES.yealinkPartner },
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Headsets & phones to match",
          text: "We supply headsets, IP phones and softphone setups from the supported device list of the platform you choose. Existing SIP phones can often be reused.",
          buttons: [{ text: "Compare Brands for Your Team", href: QUOTE }],
        },
      ],
    },
    {
      id: "call-center-pricing",
      type: "quote",
      head: {
        tag: "Call centre cost factors",
        heading: "Sizing, Licensing\n& Cost Factors",
        highlightLast: 3,
        subhead: "Contact centre platforms are licensed in different ways. Here is what we size against and what a GS IT quote lists, so you can compare like for like.",
      },
      checks: {
        title: "What we size against",
        items: [
          "Agents & supervisors per shift",
          "Peak calls, including callers in queue",
          "Channels: voice, chat, messaging & email",
          "Self-service & AI agent scope",
          "Recording & retention period",
          "CRM, ERP & helpdesk integrations",
          "Sites & remote agents",
          "Internet links & backup at each site",
        ],
        tip: {
          label: "Tip:",
          text: "compare quotes on the same basis. Some platforms charge per agent, others per system or by simultaneous calls, and AI features are often separate add-ons.",
        },
      },
      table: {
        title: "What a contact centre quote is made of",
        rows: [
          { label: "Platform licence or subscription", text: "Per agent, per system or per simultaneous call, depending on the platform." },
          { label: "Channel & AI add-ons", text: "Messaging channels, AI agents, agent assist, biometrics or QA scoring, where chosen." },
          { label: "SIP trunk & calling charges", text: "Line rental and call charges billed by your licensed telecom operator." },
          { label: "Headsets & devices", text: "Agent headsets and any IP phones, bought once." },
          { label: "Setup, integration & training", text: "Design, configuration, CRM integration, testing and training by GS IT." },
          { label: "Support (optional)", text: "Tuning, changes and troubleshooting after go-live." },
        ],
      },
      after: [
        {
          kind: "band",
          title: "Want a like-for-like comparison with your current setup?",
          text: "Share your agent count, channels and a recent month of call reports. We’ll send an itemised quote with each cost listed separately.",
          buttons: [{ text: "Request an Itemised Quote", href: QUOTE }],
        },
      ],
    },
    {
      id: "call-center-industries",
      type: "overview",
      head: {
        tag: "Use cases",
        heading: "Solutions\nTuned to Your Industry",
        highlightLast: 4,
        subhead: "The same platform, set up differently, covers a single support desk or a multi-brand contact centre across the UAE.",
      },
      layout: "side",
      tiles: [
        { variant: "light", icon: "Wallet", title: "Banks & Financial Services", dim: "", text: ["Caller verification, recording and audit trails set to your own policies, with voice biometrics where licensed."] },
        { variant: "light", icon: "Landmark", title: "Government Services", dim: "", text: ["Multilingual menus and AI agents take high call volumes on public service lines, with agents for complex cases."] },
        { variant: "light", icon: "ShoppingCart", title: "Retail & E-Commerce", dim: "", text: ["Order status, returns and campaigns handled across WhatsApp, chat and voice from one team."] },
        { variant: "light", icon: "SquarePlus", title: "Healthcare & Clinics", dim: "", text: ["Appointment booking and reminders through AI voice agents, which eases front-desk load."] },
        {
          variant: "dark",
          tall: true,
          label: "More sectors",
          title: "Also Common in These Sectors",
          dim: "",
          text: [],
          list: [
            "Real estate: leads routed by project, language & location",
            "Hospitality & travel: multilingual reservations around the clock",
            "Telecom & utilities: billing queries through self-service, with handoff to agents",
            "Education: admissions & enquiries behind one number",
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
        { label: "Cloud PBX", href: ROUTES.cloudPbx, cells: ["A cloud-hosted phone system for offices, branches & remote staff", "“We want to stop managing PBX hardware.”"] },
        { label: "IP Phone Solutions", href: ROUTES.ipPhone, cells: ["An on-premises phone system, IP phones & cabling in your building", "“We want the phone system on site.”"] },
        { label: "Call Centre Solutions", cells: ["Agent queues, customer journeys, omnichannel & performance reporting", "“We run a customer service team.”"] },
      ],
      after: [
        {
          kind: "links",
          title: "Related business communication solutions",
          columns: 3,
          items: [
            { title: "Cloud PBX", text: "Cloud phone systems for every office", href: ROUTES.cloudPbx },
            { title: "IP phone solutions", text: "On-premises phone systems & IP phones", href: ROUTES.ipPhone },
            { title: "Switching & routing", text: "PoE switches & voice QoS for agent floors", href: ROUTES.switching },
            { title: "Structured cabling", text: "Data and voice cabling for new floors", href: ROUTES.cabling },
            { title: "Next-generation firewall", text: "Secure, prioritised internet for voice", href: ROUTES.ngfw },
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
        heading: "Built Around Your Operation,\nNot a Generic Platform",
        highlightLast: 4,
        subhead: `With ${portfolioData.years}+ years of UAE experience, GS IT delivers contact centre technology that fits your call volume, channels and systems, and supports it for the long run.`,
      },
      layout: "row",
      tiles: [
        {
          variant: "dark",
          icon: "Layers",
          title: "One accountable partner",
          dim: "",
          text: ["Platform, headsets, switching, cabling and firewalls from one team, so voice quality and internet failover are planned together and you have one number to call."],
        },
        {
          variant: "light",
          icon: "Plug",
          title: "Business system integration",
          dim: "",
          text: ["We connect the platform to your CRM, ERP or helpdesk, so agents see customer information without switching screens."],
        },
        {
          variant: "light",
          icon: "Search",
          title: "Brand-neutral advice",
          dim: "",
          text: ["We compare platforms against your agents, channels, systems and budget, and explain the trade-offs before you commit."],
        },
        {
          variant: "light",
          icon: "MapPin",
          title: "UAE-based support",
          dim: "",
          text: ["Engineers based at SIT Tower, Dubai Silicon Oasis, with remote support available 24/7. AMC clients get a 10-minute remote response to critical issues."],
        },
      ],
    },
    {
      id: "call-center-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Call Centre\nQuestions",
        highlightLast: 1,
        subhead: `Can’t find your question? Call ${contactData.phone} or email hello@gs-it.ae.`,
      },
      left: 7,
      items: [
        {
          question: "What are call centre solutions?",
          answer:
            "Call centre solutions are the software and services that manage inbound and outbound customer calls: queues, routing, voice menus, recording, reporting and agent tools. A contact centre adds chat, messaging and email to the same platform. GS IT designs, installs and supports both for businesses in Dubai and across the UAE.",
        },
        {
          question: "How can call centre solutions improve customer service?",
          answer:
            "They get each customer to the right agent faster and give that agent the customer’s history on screen. Queue callback cuts time on hold, and live dashboards let supervisors move agents to busy queues. Reports on service levels and abandoned calls show where to improve next.",
        },
        {
          question: "What is an IVR system in a call centre?",
          answer:
            "Interactive voice response (IVR) is the voice menu that answers a call, offers options such as “press 1 for sales” and routes the caller. It can also give routine information, collect an account number and offer a callback. AI voice agents, where licensed, replace fixed menus with natural conversation.",
        },
        {
          question: "How does call routing work?",
          answer:
            "Automatic call distribution (ACD) places each caller in a queue and sends the call to the next suitable agent. Rules can match agents by skill, language or priority, send VIP callers ahead and overflow to another team when waits grow. Opening hours and holidays change the routing automatically.",
        },
        {
          question: "Can call centre solutions automate customer interactions?",
          answer:
            "Yes, within limits you set. Voice menus and AI voice agents can handle routine requests such as order status, bookings and opening hours, and messaging bots can answer simple chats. Anything they cannot resolve passes to an agent with the conversation so far. Availability depends on the platform and licence.",
        },
        {
          question: "Can call centre solutions support remote agents?",
          answer:
            "Yes. Agents sign in from a browser or desktop app with a headset and take calls with your business number from home or another site. Supervisors see them on the same wallboard and can listen or coach as they would in the office. A stable internet connection is essential.",
        },
        {
          question: "Can call centre solutions integrate with CRM systems?",
          answer:
            "Most platforms integrate with common CRM and helpdesk systems, depending on the edition. Typical features are a screen pop of the caller’s record, click-to-call and automatic logging of calls and notes. We check your CRM against the platform’s supported integrations during the requirements review.",
        },
        {
          question: "Can businesses monitor and record customer calls?",
          answer:
            "Yes. Supervisors can listen to live calls, whisper to an agent or join the call, depending on the platform. Calls can be recorded for training and dispute checks. You set which queues are recorded, how long recordings are kept and how callers are informed, in line with your own policies.",
        },
        {
          question: "What analytics are available in call centre solutions?",
          answer:
            "Most platforms report on calls answered and abandoned, wait times, service levels, handle time and agent status, live on a wallboard and in scheduled reports. Higher editions add channel reports, customer surveys and AI analytics such as sentiment and quality scoring. We set up the reports your managers use.",
        },
        {
          question: "Are call centre solutions suitable for businesses of all sizes?",
          answer:
            "Yes. A small team can start with contact centre features built into its phone system and a few agents, then add seats, channels or AI as it grows. Larger operations use dedicated platforms with skills-based routing, multiple sites and workforce tools. We size the platform to your volumes.",
        },
        {
          question: "What security features do call centre platforms offer?",
          answer:
            "Common features include role-based access for agents and supervisors, encrypted connections where the platform and phones support them, and controlled access to recordings. Some platforms add voice biometrics and fraud alerts as licensed options. Security also depends on your network, so we review firewalls, access and updates as part of the design.",
        },
        {
          question: "Yeastar, Avaya, 3CX or Cisco: which should we choose?",
          answer:
            "It depends on your current phone system, size and channels. Yeastar P-Series and 3CX build contact centre features into the phone system, with 3CX licensed per system. Avaya IP Office Contact Center suits existing Avaya IP Office users. Cisco Webex Contact Center suits large cloud operations. We compare them against your requirements.",
        },
        {
          question: "How much does a call centre solution cost in Dubai?",
          answer:
            "Cost depends on the platform, the number of agents or simultaneous calls, the channels and AI features you choose, SIP trunk charges from your operator, headsets, and the setup and integration work. GS IT sends an itemised quote after reviewing your needs. See sizing, licensing & cost factors.",
          links: [{ text: "sizing, licensing & cost factors", href: "#call-center-pricing" }],
        },
        {
          question: "Do we need a contact centre platform, or is a cloud PBX enough?",
          answer:
            "A cloud PBX handles ring groups, simple queues and basic reporting well. If agents mainly handle customer contacts and you need wallboards, callback, omnichannel messaging or agent reporting, a contact centre platform is the better fit. See Cloud PBX for office phone systems.",
          links: [{ text: "Cloud PBX", href: ROUTES.cloudPbx }],
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "Cloud PBX", href: ROUTES.cloudPbx },
          { text: "IP phone solutions", href: ROUTES.ipPhone },
          { text: "Switching & routing", href: ROUTES.switching },
          { text: "Structured cabling", href: ROUTES.cabling },
          { text: "IT AMC", href: ROUTES.itAmc },
        ],
      },
    },
  ],
  contact: {
    tag: "Call centre consultation",
    heading: "Make Every Conversation Count.\nGet Started Today.",
    highlightLast: 3,
    text: "Tell us how many agents you have, the channels your customers use and the systems your team works in. A GS IT engineer will review it and send a recommended platform, design and itemised quote.",
    steps: [
      { title: "Send your details", text: "Use the form, call or email us." },
      { title: "We review & design", text: "We check your volumes, channels and systems." },
      { title: "You receive options", text: "Recommended platform, licences & itemised cost." },
    ],
    image: "/assets/images/unified-communications/call-center-solutions-cta.webp",
    contacts: CONTACTS,
    formId: "call-center-quote",
    formTitle: "Request a Call Centre Consultation",
    formSub: "Fields marked * are required.",
    engineer: "unified communications engineer",
    submit: "Get Consultation",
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
        {
          "@type": "City",
          name: "Dubai",
        },
        {
          "@type": "Country",
          name: "United Arab Emirates",
        },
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
      "@id": `${SITE}/integrated-call-center-solutions#webpage`,
      url: `${SITE}/integrated-call-center-solutions`,
      name: "Call Center Solutions Dubai | Contact Centre Systems | GS IT",
      description: "Call center solutions in Dubai from GS IT. Agent queues, omnichannel messaging, CRM integration, call recording and AI features, set up and supported.",
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "GS IT",
        publisher: {
          "@id": `${SITE}/#organization`,
        },
      },
      publisher: {
        "@id": `${SITE}/#organization`,
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${SITE}/assets/images/unified-communications/call-center-solutions-og.jpg`,
        width: 1200,
        height: 630,
      },
      breadcrumb: {
        "@id": `${SITE}/integrated-call-center-solutions#breadcrumb`,
      },
      mainEntity: {
        "@id": `${SITE}/integrated-call-center-solutions#service`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/integrated-call-center-solutions#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${SITE}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Call Center Solutions",
          item: `${SITE}/integrated-call-center-solutions`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/integrated-call-center-solutions#service`,
      name: "Call Center Solutions in Dubai",
      alternateName: ["Call centre solutions", "Contact centre solutions", "Contact centre systems"],
      serviceType: "Call and contact centre platform design, supply, installation, integration and support",
      category: "Unified Communications",
      description:
        "Requirements review, platform and licence supply, queue and routing design, CRM and helpdesk integration, SIP trunk and number coordination with a licensed UAE telecom operator, agent headsets, training and ongoing support for call and contact centres in Dubai and the UAE.",
      url: `${SITE}/integrated-call-center-solutions`,
      image: `${SITE}/assets/images/unified-communications/call-center-solutions-og.jpg`,
      provider: {
        "@id": `${SITE}/#organization`,
      },
      brand: [
        { "@type": "Brand", name: "Yeastar" },
        { "@type": "Brand", name: "Avaya" },
        { "@type": "Brand", name: "3CX" },
        { "@type": "Brand", name: "Cisco" },
        { "@type": "Brand", name: "Yealink" },
      ],
      areaServed: [
        {
          "@type": "City",
          name: "Dubai",
          containedInPlace: {
            "@type": "Country",
            name: "United Arab Emirates",
          },
        },
        {
          "@type": "Country",
          name: "United Arab Emirates",
        },
      ],
      audience: {
        "@type": "BusinessAudience",
        name: "Customer service, sales and support teams in UAE SMEs and enterprises",
      },
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Cloud PBX",
          url: `${SITE}${ROUTES.cloudPbx}`,
        },
        {
          "@type": "Service",
          name: "IP Phone Solutions",
          url: `${SITE}${ROUTES.ipPhone}`,
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Call centre services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Contact centre requirements review and platform recommendation" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Platform licensing and supply" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Queue, routing and self-service design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "CRM, ERP and helpdesk integration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "SIP trunk and number coordination" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Agent headsets and devices" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Training and ongoing support" } },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/integrated-call-center-solutions#faq`,
      isPartOf: {
        "@id": `${SITE}/integrated-call-center-solutions#webpage`,
      },
      mainEntity: [],
    },
  ],
};
