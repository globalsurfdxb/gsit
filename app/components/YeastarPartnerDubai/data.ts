import { portfolioData, contactData } from "@/app/components/common/data";
import { STORE, GATEWAYS, UC_CLIENTS } from "@/app/components/YeastarProduct/shared";

const IMG = "/assets/images/yeastar-partner-dubai";
const CARD = "/assets/images/yeastar"; // product card images shared with the product pages
const CONTACT_URL = "/contact-it-services-dubai";

export const seo = {
  title: "Authorized Yeastar Partner in Dubai | GS IT",
  description:
    "GS IT is an Authorized Yeastar Partner in Dubai. We supply Yeastar phone systems, VoIP gateways and Linkus apps, and our engineers set them up across the UAE.",
  image: `${IMG}/banner.webp`,
};

export const bannerData = {
  badge: { label: "Authorized Partner", alt: "Authorized Yeastar Partner", mark: { text: "YEASTAR", accent: "" } },
  tag: "Authorized Yeastar Partner",
  heading: "Yeastar Phone Systems\n for Calls, Chat & Meetings",
  highlightLast: 4,
  description:
    "GS IT is an Authorized Yeastar Partner in Dubai. We plan, supply and set up Yeastar phone systems for UAE organisations, along with the Linkus apps that staff use on their computers and phones.",
  backgroundImage: `${IMG}/banner-wide-v2.webp`,
  mobbanner: `${IMG}/mob-banner.webp`,
  buttons: [
    { text: "Browse the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Book a consultation", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
  points: [
    { value: `${portfolioData.years}+`, desc: "years of projects in the UAE" },
    { value: `${portfolioData.clients}+`, desc: "clients we have worked with" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}`, desc: "rating on Google reviews" },
  ],
};

export const overviewData = {
  tag: "Why Yeastar",
  heading: "Calls, Chat and Video\n in One System",
  highlightLast: 3,
  subhead: "One Yeastar system handles desk phones, mobile apps and video meetings, and it runs on-site or in the cloud.",
  data: [
    {
      variant: "photo",
      image: `${IMG}/overview.webp`,
      alt: "Linkus UC Client on a mobile phone and a desktop screen",
      title: "Linkus UC Clients",
      dim: "Included with the system",
      text: ["The apps come with Yeastar phone systems at no extra cost, so staff can take business calls away from their desks."],
    },
    {
      variant: "dark",
      big: "210+",
      title: "Internet telephony providers tested with P-Series",
      dim: "SIP trunk compatibility",
      text: ["Yeastar has tested P-Series with service providers worldwide for compatibility."],
    },
    {
      variant: "light",
      title: "Flexible Deployment",
      dim: "Three P-Series editions",
      text: ["P-Series runs as an on-site appliance, on your own server or in the cloud, with the same feature scope in all three."],
      chips: ["Appliance Edition", "Software Edition", "Cloud Edition", "Call center tools"],
      note: "Available features depend on the plan.",
    },
  ],
};

export const rangeData = {
  tag: "Product range",
  heading: "The Yeastar Range\n Supplied & Set Up by GS IT",
  highlightLast: 7,
  subhead:
    "Phone systems, add-on modules, gateways for existing lines, and the apps your staff use, all supplied and set up by one team.",
  tabs: [
    {
      id: "pbx",
      label: "PBX Systems",
      intro: {
        strong: "Yeastar PBX phone systems:",
        text: "P-Series is the current range and our usual recommendation. S-Series suits smaller offices or sites with many analog phones.",
      },
      groups: [
        {
          label: "P-Series",
          chip: "Recommended",
          products: [
            {
              title: "P550",
              text: "A rack-mountable appliance for offices with up to 50 users, with four slots for telephony modules.",
              image: `${CARD}/p550.webp`,
              alt: "Yeastar P550 PBX appliance",
              href: `${STORE}/p550`,
              caps: ["50 users", "25 calls", "4 module slots"],
            },
            {
              title: "P560",
              text: "Supports 100 users and can grow to 200 with a D30 module. It takes one expansion board for analog or E1/T1 ports.",
              image: `${CARD}/p560.webp`,
              alt: "Yeastar P560 PBX appliance",
              href: `${STORE}/p560`,
              caps: ["Up to 200 users", "Up to 60 calls", "1 E1/T1 port"],
            },
            {
              title: "P570",
              text: "The largest P-Series appliance supports 300 users as standard, expands to 500 and takes two expansion boards.",
              image: `${CARD}/p570.webp`,
              alt: "Yeastar P570 PBX appliance",
              href: `${STORE}/p570`,
              caps: ["Up to 500 users", "Up to 120 calls", "2 E1/T1 ports"],
            },
          ],
          note: {
            strong: "Editions and plans:",
            text: "P-Series is also available as a Software Edition for your own server or as a Cloud Edition hosted by Yeastar, with the same feature scope. Each P-Series appliance comes with the Standard Plan. For more features, such as call center tools and CRM integration, you can add an Enterprise or Ultimate subscription.",
          },
        },
        {
          label: "S-Series",
          chip: "Basic needs",
          products: [
            {
              title: "S20",
              text: "A compact PBX for up to 20 users and 10 concurrent calls, with two onboard module slots.",
              image: `${CARD}/s20.webp`,
              alt: "Yeastar S20 VoIP PBX",
              href: `${STORE}/s20`,
              caps: ["20 users", "10 calls", "2 module slots"],
            },
            {
              title: "S50",
              text: "Handles 50 users and 25 concurrent calls, and its four module slots take analog, BRI or 4G modules.",
              image: `${CARD}/s50.webp`,
              alt: "Yeastar S50 VoIP PBX",
              href: `${STORE}/s50`,
              caps: ["50 users", "25 calls", "4 module slots"],
            },
            {
              title: "S412",
              text: "Mixes VoIP with up to 12 analog extensions and four FXO or BRI lines for small offices.",
              image: `${CARD}/s412.webp`,
              alt: "Yeastar S412 VoIP PBX",
              href: `${STORE}/s412`,
              caps: ["12 FXS ports", "8 calls", "4G option"],
            },
          ],
        },
      ],
    },
    {
      id: "modules",
      label: "Modules & Boards",
      groups: [
        {
          products: [
            {
              title: "O2 Module",
              text: "Two FXO ports connect analog PSTN lines to a P-Series or S-Series PBX. On the P560 and P570, the module sits on an EX08 board.",
              image: `${CARD}/o2-module.webp`,
              alt: "Yeastar O2 FXO module",
              href: `${STORE}/o2-module`,
              caps: ["2 FXO ports", "PSTN lines"],
            },
            {
              title: "S2 Module",
              text: "Lets two analog phones or fax machines work as PBX extensions. P-Series and S-Series appliances both support it.",
              image: `${CARD}/s2-module.webp`,
              alt: "Yeastar S2 FXS module",
              href: `${STORE}/s2-module`,
              caps: ["2 FXS ports", "Analog phones"],
            },
            {
              title: "SO Module",
              text: "Combines one FXS and one FXO port with a PSTN fallback function. Supported models are P-Series appliances, the S20 and the S50.",
              image: `${CARD}/so-module.webp`,
              alt: "Yeastar SO module",
              href: `${STORE}/so-module`,
              caps: ["1 FXS + 1 FXO", "PSTN fallback"],
            },
            {
              title: "B2 Module",
              text: "Its two ISDN BRI ports, each set to NT or TE mode, link BRI lines to a P-Series or S-Series PBX.",
              image: `${CARD}/b2-module.webp`,
              alt: "Yeastar B2 BRI module",
              href: `${STORE}/b2-module`,
              caps: ["2 BRI ports", "NT/TE modes"],
            },
            {
              title: "4G LTE Module",
              text: "Uses a SIM card for 3G and 4G calls and data. P-Series appliances accept it, and on the S20 and S50 it must go in slot 1.",
              image: `${CARD}/4g-lte-module.webp`,
              alt: "Yeastar 4G LTE module",
              href: `${STORE}/4g-lte-module`,
              caps: ["3G/4G", "Voice & data"],
            },
            {
              title: "EX08 Expansion Board",
              text: "Gives a P560 or P570 four slots for telephony modules and eight ports on its front panel.",
              image: `${CARD}/ex08-expansion-board.webp`,
              alt: "Yeastar EX08 expansion board for P-Series",
              href: `${STORE}/ex08-expansion-board`,
              caps: ["4 module slots", "8 ports", "P560 & P570"],
            },
            {
              title: "EX30 Expansion Board",
              text: "Adds one E1/T1/PRI port to a P560 or P570 for digital trunk lines.",
              image: `${CARD}/ex30-expansion-board.webp`,
              alt: "Yeastar EX30 expansion board for P-Series",
              href: `${STORE}/ex30-expansion-board`,
              caps: ["1 E1/T1/PRI port", "P560 & P570"],
            },
            {
              title: "D30 Module",
              text: "Raises the capacity of a P560 or P570 by 100 users and 30 concurrent calls.",
              image: `${CARD}/d30-module.webp`,
              alt: "Yeastar D30 DSP module",
              href: `${STORE}/d30-module`,
              caps: ["+100 users", "+30 calls", "P560 & P570"],
            },
          ],
        },
      ],
    },
    {
      id: "gateways",
      label: "VoIP Gateways",
      groups: [
        {
          products: [
            {
              title: "TA FXS Gateways",
              text: "Analog phones and fax machines become extensions of an IP PBX, with 4, 8, 16, 24 or 32 ports by model.",
              image: `${CARD}/ta-fxs-gateway.webp`,
              alt: "Yeastar TA FXS VoIP gateway",
              href: `${GATEWAYS}/ta-fxs-gateways`,
              caps: ["Up to 32 ports", "T.38 fax", "Rack or desktop"],
            },
            {
              title: "TA FXO Gateways",
              text: "Brings analog PSTN lines or legacy PBX extensions onto an IP system through 4, 8 or 16 FXO ports.",
              image: `${CARD}/ta-fxo-gateway.webp`,
              alt: "Yeastar TA FXO VoIP gateway",
              href: `${GATEWAYS}/ta-fxo-gateways`,
              caps: ["Up to 16 ports", "PSTN lines", "Auto-provisioning"],
            },
            {
              title: "TG 4G Gateways",
              text: "Calls pass between VoIP and 4G networks in both directions, and VoLTE support gives HD voice.",
              image: `${CARD}/tg-4g-gateway.webp`,
              alt: "Yeastar TG 4G VoIP gateway",
              href: `${GATEWAYS}/tg-4g-gateways`,
              caps: ["Up to 16 channels", "VoLTE", "Backup trunks"],
            },
            {
              title: "TE E1/T1/PRI Gateways",
              text: "Designed for E1, T1 and PRI circuits, these gateways carry up to 60 calls at once to a VoIP system.",
              image: `${CARD}/te-e1-t1-pri-gateway.webp`,
              alt: "Yeastar TE E1/T1/PRI VoIP gateway",
              href: `${GATEWAYS}/te-e1-t1-pri-gateways`,
              caps: ["1 or 2 ports", "PRI & E&M", "Up to 60 calls"],
            },
            {
              title: "TB BRI Gateways",
              text: "The TB200 has two ISDN BRI ports and the TB400 has four. Both connect BRI lines or an ISDN PBX to a VoIP system.",
              image: `${CARD}/tb-bri-gateway.webp`,
              alt: "Yeastar TB BRI VoIP gateway",
              href: `${GATEWAYS}/tb-bri-gateways`,
              caps: ["2 or 4 BRI ports", "NT/TE modes", "Least cost routing"],
            },
          ],
        },
      ],
    },
    {
      id: "linkus",
      label: "Linkus UC Clients",
      groups: [
        {
          products: [
            {
              title: "Linkus Mobile Client",
              text: "Puts the office extension on iOS and Android phones, with calls, chat and conferences in one app.",
              image: `${CARD}/linkus-mobile-client.webp`,
              alt: "Linkus Mobile Client screens",
              href: `${UC_CLIENTS}/linkus-mobile-client`,
              caps: ["iOS & Android", "Video calls", "Group chat"],
            },
            {
              title: "Linkus Desktop Client",
              text: "A Windows and macOS app for P-Series users that brings call control, video and messaging to the computer.",
              image: `${CARD}/linkus-desktop-client.webp`,
              alt: "Linkus Desktop Client on a laptop",
              href: `${UC_CLIENTS}/linkus-desktop-client`,
              caps: ["Windows & macOS", "P-Series", "Desk phone control"],
            },
            {
              title: "Linkus Web Client",
              text: "Needs only a web browser, so P-Series users can handle calls, queues and video meetings without installing anything.",
              image: `${CARD}/linkus-web-client.webp`,
              alt: "Linkus Web Client video meeting",
              href: `${UC_CLIENTS}/linkus-web-client`,
              caps: ["Browser-based", "P-Series", "Video meetings"],
            },
            {
              title: "Linkus for Google",
              text: "This free Chrome extension adds click-to-call on web pages and shows incoming call pop-ups.",
              image: `${CARD}/linkus-for-google.webp`,
              alt: "Yeastar Linkus for Google Chrome extension",
              href: `${UC_CLIENTS}/linkus-for-google`,
              caps: ["Chrome", "Click-to-call", "Call pop-ups"],
            },
          ],
        },
      ],
    },
  ],
};

export const integrationsData = {
  tag: "Integrations",
  heading: "Connects to\n Your Business Tools",
  highlightLast: 3,
  subhead:
    "Most organisations already have phones, a SIP provider and business apps in place. Yeastar can work with many of them, depending on the model and plan.",
  data: [
    { icon: "MonitorSmartphone", title: "Microsoft Teams", description: "P-Series adds Linkus calling inside Microsoft Teams." },
    { icon: "Contact", title: "CRM & Helpdesk", description: "Linkus links with HubSpot, Salesforce, Zoho and others." },
    { icon: "Phone", title: "IP Phones", description: "Over 500 IP phone models can be auto-provisioned." },
    { icon: "ArrowLeftRight", title: "SIP Trunks", description: "You can connect the SIP trunk provider of your choice." },
  ],
};

export const upgradeData = {
  tag: "Upgrade paths",
  heading: "Moving Off an\n Older Phone System",
  highlightLast: 3,
  subhead: "You can move to Yeastar in stages. Existing lines, numbers and handsets can stay in use while the new system goes in.",
  columns: 4,
  data: [
    {
      kicker: "Legacy S-Series",
      title: "Replacing an S100 or S300",
      text: "Yeastar stopped selling the S100 and S300 in 2022, and support ends in July 2027. The P560 and P570 replace them at the same user capacity.",
      fit: { label: "Suggested models", text: "P560 or P570" },
    },
    {
      kicker: "Analog lines",
      title: "Keeping PSTN Lines & Handsets",
      text: "Existing phone lines, analog handsets and fax machines can stay in use. Plug-in modules connect a few of them to the PBX, and TA gateways handle more.",
      fit: { label: "Suggested products", text: "O2, S2 or TA Series" },
    },
    {
      kicker: "Digital lines",
      title: "Keeping an ISDN PRI Line",
      text: "If your numbers arrive on an ISDN PRI line, a TE gateway or an EX30 board links it to the new system and your numbers stay the same.",
      fit: { label: "Suggested products", text: "TE Series or EX30" },
    },
    {
      kicker: "Cloud",
      title: "Moving to the Cloud",
      text: "P-Series Cloud Edition has the same feature scope as the on-site appliance, so a site can move to the cloud and keep the features it already uses.",
      fit: { label: "Suggested product", text: "P-Series Cloud Edition" },
    },
  ],
};

export const servicesData = {
  tag: "Our services",
  heading: "How GS IT Handles\n Your Yeastar Deployment",
  highlightLast: 3,
  subhead:
    "After the hardware and licences are supplied, our ELV engineers install and program the phone system and IP phones. Our IT engineers can also take over if any advanced network setup is needed on the site.",
  data: [
    { icon: "Workflow", title: "Call Flow Design", description: "IVR menus and queues are planned around your hours." },
    { icon: "ArrowLeftRight", title: "Trunk & Line Setup", description: "SIP trunks and existing lines are connected and tested." },
    { icon: "Smartphone", title: "Phones & Apps", description: "Desk phones and Linkus apps are set up for each user." },
    { icon: "Server", title: "Advanced Networking", description: "Complex network tasks need no vendor handover." },
  ],
};

export const procedureData = {
  tag: "Project steps",
  heading: "Five Steps\n to Go Live",
  highlightLast: 3,
  subhead: "Projects follow a set order, so you always know what comes next and who is responsible for it.",
  data: [
    { title: "Discovery", text: "We review your current phone setup and the sites to be connected." },
    { title: "Site Visit", text: "Engineers inspect the comms rack, cabling and network points." },
    { title: "Product Demo", text: "We demonstrate the Yeastar systems and apps you are considering." },
    { title: "Proposal", text: "A written proposal sets out the equipment, licences and work involved." },
    { title: "Supply & Go-Live", text: "Once you approve, we supply, install, configure and test the system." },
  ],
};

export const amcData = {
  icon: "ShieldCheck",
  tag: "After handover",
  strong: "Want continued support for your Yeastar system?",
  text: "An AMC from GS IT covers firmware updates, help with user queries, fault resolution and a 10-minute remote response on critical issues.",
};

export const whyData = {
  tag: "Why GS IT",
  heading: "Trusted Across the UAE\n For End-to-End Deployments",
  highlightLast: 3,
  subhead:
    "You work with one partner throughout the project. After go-live, an annual maintenance contract is available if you want continued support.",
  data: [
    {
      icon: "LayoutGrid",
      title: "More Than Telephony",
      text: "Cabling, security and IT needs on your site can also go through us, giving you one point of contact.",
    },
    {
      icon: "Clock",
      title: "Expiry Dates on Record",
      text: "Licence and warranty dates are tracked for you, with reminders and renewals handled by our team.",
    },
    {
      icon: "RefreshCw",
      title: "Faulty Unit Replacements",
      text: "If a unit fails while it is still under Yeastar's warranty, we raise the claim and organise the replacement.",
    },
  ],
  stats: [
    { value: "98%", text: "of clients retained" },
    { value: "10 min", text: "remote response to critical faults for AMC clients" },
    { value: `${portfolioData.employees}+`, text: "in-house specialists" },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Yeastar Questions\n We Hear Often",
  highlightLast: 3,
  faqData: [
    {
      question: "Which P-Series model suits the size of my office?",
      answer:
        "P-Series appliances are sized by users and concurrent calls. The P550 supports 50 users, the P560 can expand to 200 users and the P570 can expand to 500 users. We recommend a model after reviewing your user count and expected call volume.",
    },
    {
      question: "How does S-Series compare with P-Series?",
      answer:
        "S-Series is Yeastar's entry-level on-site PBX for up to 50 users, with a basic-level feature set. P-Series offers higher capacity, appliance, software and cloud editions, and a wider set of unified communications features.",
    },
    {
      question: "Can we keep our existing analog lines and phones?",
      answer:
        "In many cases, yes. Telephony modules such as the O2 add FXO ports for PSTN lines inside supported appliances. Yeastar VoIP gateways can also connect analog phones, fax machines, ISDN lines or E1/T1 circuits to the IP system.",
    },
    {
      question: "Which Yeastar systems accept the O2 module?",
      answer:
        "The O2 module fits P-Series and S-Series appliances. The P550, S50 and S412 have four module slots, while the P560 and P570 take modules through an EX08 expansion board.",
    },
    {
      question: "Does Linkus cost extra?",
      answer:
        "Linkus UC Clients are included with Yeastar phone systems at no extra cost. The desktop and web clients work with P-Series only, and the features available depend on the connected system.",
    },
    {
      question: "Is GS IT an Authorized Yeastar Partner?",
      answer:
        "Yes. GS IT holds Authorized Yeastar Partner status in Dubai, and Yeastar phone systems, gateways and licences form part of the range we offer in the UAE.",
    },
    {
      question: "What happens if a Yeastar unit fails under warranty?",
      answer:
        "Tell us about the fault and we take it up with Yeastar. While the unit is within its manufacturer warranty, we manage the claim and the replacement on your behalf.",
    },
    {
      question: "Is an Annual Maintenance Contract required?",
      answer:
        "An AMC is optional. Clients who choose one get firmware updates, help with user questions, fault resolution and a 10-minute remote response on critical issues. Without an AMC, we still track your licence and warranty dates, remind you before they expire and handle renewals.",
    },
  ],
};

export const ctaData = {
  tag: "Get started",
  heading: "Plan Your Yeastar\n Project With GS IT",
  highlightLast: 4,
  text: "Share your user count, sites and current phone lines with us. Our team will recommend a Yeastar setup and prepare a proposal for your approval.",
  button: { text: "Book a Consultation", href: CONTACT_URL },
  contacts: [
    { icon: "Phone", label: "Call our Dubai office", value: contactData.phone, href: contactData.phoneHref },
    { icon: "Mail", label: "Email the team", value: "hello@gs-it.ae", href: "mailto:hello@gs-it.ae" },
    { icon: "MapPin", label: "Visit us", value: "SIT Tower, Dubai Silicon Oasis" },
  ],
};

export const footNote =
  "";
