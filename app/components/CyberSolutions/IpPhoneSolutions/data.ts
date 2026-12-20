// Generated word for word from the design handoff (pages/ip-phone-solutions.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CLIENT_LOGOS, CONTACTS, ROBOTS, ROUTES, SITE_NAME, partnerLogo } from "../shared/it-infrastructure-shared";

const QUOTE = "#ip-phone-quote";
const CALL = { text: contactData.phone, href: contactData.phoneHref, outline: true, icon: "Phone" };

// Outline icons from the design (inner markup of its 24×24 symbols)
const I = {
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
  server: '<rect x="4" y="3.5" width="16" height="7" rx="1.5"/><rect x="4" y="13.5" width="16" height="7" rx="1.5"/><path d="M8 7h.01M8 17h.01"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 01-12 0zM12 17v4"/>',
  attendant: '<path d="M4 14v-2a8 8 0 0116 0v2"/><path d="M4 13h3v6H5a1 1 0 01-1-1zM20 13h-3v6h2a1 1 0 001-1z"/><path d="M17 19c0 1.2-1.5 2-4 2"/>',
  sip: '<path d="M3 8h13M3 16h13"/><path d="M13 5l3 3-3 3M13 13l3 3-3 3"/><path d="M20 4v16"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  route: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 6c5 0 5 6 10 6M7 18c5 0 5-6 10-6"/>',
  home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  scale: '<path d="M4 20h16"/><rect x="5" y="13" width="3.5" height="5"/><rect x="10.25" y="9" width="3.5" height="9"/><rect x="15.5" y="5" width="3.5" height="13"/>',
  phone: '<path d="M5 4h3.2l1.8 4.6-2.3 1.5a11 11 0 006.2 6.2l1.5-2.3 4.6 1.8V19a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  devices: '<rect x="2.5" y="5" width="13" height="9" rx="1.5"/><path d="M1.5 17h15"/><rect x="17" y="7" width="5.5" height="12" rx="1.2"/><path d="M19.2 17h1"/>',
  forward: '<path d="M5 4h3l1.5 4-2 1.3a9.5 9.5 0 004.2 4.2l1.3-2 4 1.5v3a1.8 1.8 0 01-1.8 1.8A13.7 13.7 0 013.2 5.8 1.8 1.8 0 015 4z"/><path d="M15 3.5h5.5V9M20.5 3.5L14 10"/>',
  building: '<path d="M4 21V7l6-3v17M10 21V9l10 3v9M3 21h18"/><path d="M7 10h.01M7 14h.01M7 18h.01M14 14h2M14 17h2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>',
  voicemail: '<circle cx="6.5" cy="12" r="3.5"/><circle cx="17.5" cy="12" r="3.5"/><path d="M6.5 15.5h11"/>',
  rec: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/>',
  cloud: '<path d="M7 18h10a4 4 0 00.6-7.95A6 6 0 006.2 9.1 4.5 4.5 0 007 18z"/>',
  gov: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  layers: '<path d="M12 4l9 5-9 5-9-5z"/><path d="M3 14l9 5 9-5"/>',
  sliders: '<path d="M5 4v6M5 14v6M12 4v3M12 11v9M19 4v9M19 17v3"/><path d="M3 10h4M10 7h4M17 13h4"/>',
};

const INCLUDED = { text: "Usually included", tone: "green" as const };

export const ipPhoneSolutions: CyberSolutionPage = {
  slug: "ip-phone-solutions",
  seo: {
    title: "IP Phone Solutions Dubai | IP PBX & Office Phones | GS IT",
    description: "IP phone solutions in Dubai from GS IT. On-premises IP PBX, IP desk, cordless and conference phones, PoE cabling, number porting and support.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "IP Phone Solutions in Dubai | IP PBX & Office Phones | GS IT",
    ogDescription: "On-premises IP PBX systems, IP desk, cordless and conference phones, PoE cabling and number porting for Dubai and UAE businesses, installed and supported by GS IT.",
    image: "/assets/images/unified-communications/ip-phone-solutions-og.jpg",
    imageWidth: 920,
    imageHeight: 765,
    imageAlt: "Cisco IP desk phone on an office desk",
    twitterTitle: "IP Phone Solutions in Dubai | IP PBX & Office Phones | GS IT",
    twitterDescription: "On-premises IP PBX systems, IP desk, cordless and conference phones, PoE cabling and number porting for Dubai and UAE businesses, installed and supported by GS IT.",
  },
  hero: {
    tag: "IP Telephony Dubai",
    heading: "IP Phone Solutions\nin Dubai",
    highlightLast: 2,
    description:
      "IP phone solutions for Dubai businesses that want the phone system in their own building. GS IT designs, supplies, installs and supports your IP PBX, desk, cordless and conference phones, plus the cabling and PoE switching behind them, for one office or many across the UAE.",
    keypoints: [
      "Number porting coordinated end to end",
      "Cabling, PoE switches & phones from one team",
      "Itemised quote: PBX, phones & installation listed separately",
    ],
    buttons: [
      { text: "Get a Free Consultation", href: QUOTE, outline: false },
      { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years Experience" },
      { value: "On-Site PBX", desc: "In your building" },
      { value: "Desk to Boardroom", desc: "Desk, DECT & conference" },
      { value: "PoE-Ready", desc: "Cabling & switching" },
    ],
    image: {
      src: "/assets/images/unified-communications/ip-phone-solutions-hero.webp",
      alt: "IP desk phone with a colour display and handset on an office desk",
      width: 1856,
      height: 765,
    },
    mobbanner: "/assets/images/unified-communications/ip-phone-solutions-mob-banner.jpeg",
  },
  sections: [
    { type: "logos", label: "Trusted By", logos: CLIENT_LOGOS, small: true },
    {
      id: "ip-phone-services",
      type: "grid",
      head: {
        tag: "IP phone system Dubai",
        heading: "IP Phone Services\nFrom GS IT",
        highlightLast: 3,
        subhead: "IP phone installation in Dubai, run as one managed project: we assess your site, design the system, install it and support it after go-live.",
      },
      columns: 3,
      items: [
        { icon: I.search, title: "Site assessment & design", description: "Users, call flows, cabling and current phones reviewed, then the PBX, phones and licences sized to fit." },
        { icon: I.server, title: "Supply", description: "IP PBX, desk, cordless and conference phones, headsets and gateways, on one itemised quote." },
        { icon: I.plug, title: "Cabling, PoE & voice network", description: "Cable runs, PoE switch ports, voice VLAN and QoS, so calls stay clear when the network is busy." },
        { icon: I.attendant, title: "Installation & call flows", description: "Extensions, auto-attendant, IVR, ring groups and voicemail configured and tested before go-live." },
        { icon: I.sip, title: "Number porting", description: "Your existing numbers moved to the new system, coordinated end to end with your licensed telecom operator." },
        { icon: I.doc, title: "Training & support", description: "User training, an admin handover and support within the agreed scope, or an AMC." },
      ],
      after: [
        {
          kind: "note",
          icon: I.info,
          title: "Looking for a different phone solution?",
          text: {
            text: "If you would rather not keep PBX hardware on site, see cloud PBX. If you run a customer service or sales team with agents, queues and reporting, see call centre solutions.",
            links: [
              { text: "cloud PBX", href: ROUTES.cloudPbx },
              { text: "call centre solutions", href: ROUTES.callCenter },
            ],
          },
        },
      ],
    },
    {
      id: "ip-phone-benefits",
      type: "overview",
      head: {
        tag: "Core benefits",
        heading: "What the Right\nIP Phone System Changes",
        highlightLast: 4,
        subhead: "Your team reaches each other faster, callers reach the right person, and the system grows with the business.",
      },
      layout: "five",
      tiles: [
        {
          variant: "photo",
          image: "/assets/images/unified-communications/ip-phone-benefits.webp",
          alt: "Hand dialling a number on an IP desk phone while holding the handset",
          title: "",
          dim: "",
          text: [],
        },
        {
          variant: "light",
          icon: I.route,
          title: "Collaboration & service",
          dim: "",
          text: ["Calls reach the right person first time, and colleagues are one extension away."],
          list: ["Quick transfers & conferencing", "Routing & queues for faster answers", "Call logs for every line"],
        },
        {
          variant: "light",
          icon: I.home,
          title: "Flexible connectivity",
          dim: "",
          text: ["Branches and remote staff stay on the same system, with the company number on every call."],
          list: ["Extension dialling between sites", "Apps for remote staff, where licensed", "One directory for the business"],
        },
        {
          variant: "light",
          icon: I.shield,
          title: "Business continuity",
          dim: "",
          text: ["Calls keep flowing through a disruption when backup paths are designed in."],
          list: [
            "Failover to mobiles or another site, if rules are set",
            "UPS-backed PoE switches keep phones powered for the UPS runtime",
            "Backup trunk or gateway lines, where installed",
          ],
        },
        {
          variant: "light",
          icon: I.scale,
          title: "Scale & cost control",
          dim: "",
          text: ["Add users and features as you grow, and stop paying for calls between your own desks."],
          list: ["No operator charges for internal extension calls", "Users added by licence, up to PBX capacity", "Outside lines shared on one SIP trunk"],
        },
      ],
    },
    {
      id: "ip-phone-system-components",
      type: "overview",
      head: {
        tag: "Overview",
        heading: "The Right IP Telephone System\nfor Your Business",
        highlightLast: 3,
        subhead: "Four parts work together in every IP telephony solution. We size each one to your team, whether you run a small office or a large site.",
      },
      layout: "five",
      tiles: [
        {
          variant: "photo",
          image: "/assets/images/unified-communications/ip-phone-system-components.webp",
          alt: "Employee at a desk with a touch-screen IP video phone beside the keyboard",
          title: "",
          dim: "",
          text: [],
        },
        {
          variant: "light",
          icon: I.phone,
          title: "IP Phones",
          dim: "",
          text: ["Handsets that carry calls over your office network, from simple desk models to multi-line touch-screen and video phones."],
          list: ["Desk, cordless & conference models", "Powered over the network cable (PoE)"],
        },
        {
          variant: "light",
          icon: I.server,
          title: "IP PBX",
          dim: "",
          text: ["The system that runs your extensions, call routing, voicemail and conferencing, installed on an appliance or server at your site."],
          list: ["Capacity set by hardware & licences", "Users & features added as you grow"],
        },
        {
          variant: "light",
          icon: I.sip,
          title: "SIP Trunk & Gateways",
          dim: "",
          text: ["Connect the PBX to your licensed telecom operator for outside calls, and to analogue devices you still need."],
          list: ["Your UAE numbers on the new system", "Gateways for fax, door phones or old lines"],
        },
        {
          variant: "light",
          icon: I.devices,
          title: "UC Clients",
          dim: "",
          text: ["Desktop and mobile apps that add softphone calling, presence and chat to the same extension."],
          list: ["Office caller ID on laptop & mobile", "Availability depends on PBX & licence"],
        },
      ],
    },
    {
      id: "ip-phone-types",
      type: "choices",
      head: {
        tag: "IP phones & handsets",
        heading: "The Right Handset\nfor Every Desk",
        highlightLast: 3,
        subhead: "Most offices mix phone types. We match each one to how the person or room actually uses it.",
      },
      columns: 3,
      groups: [
        {
          items: [
            {
              icon: I.phone,
              badge: "Most desks",
              title: "IP desk phones",
              text: { text: "Entry, mid-range and executive models, from a basic two-line phone to a colour touch screen with video." },
              rows: [
                {
                  label: "Choose this when",
                  checks: ["Staff work from a fixed desk", "Reception needs busy-lamp or expansion keys", "You want one cable for power and data"],
                },
              ],
            },
            {
              icon: I.forward,
              title: "DECT cordless phones",
              text: { text: "Cordless handsets on DECT base stations, so staff carry their extension around the building." },
              rows: [
                {
                  label: "Choose this when",
                  checks: ["Staff move between floors, a warehouse or a showroom", "Cabling to every point is not practical", "You need coverage planned base by base"],
                },
              ],
            },
            {
              icon: I.building,
              title: "Conference phones",
              text: { text: "Speaker phones with room microphones for meeting rooms and manager offices." },
              rows: [
                {
                  label: "Choose this when",
                  checks: ["Several people join calls from one room", "You need audio calls without a video system", "The room needs wired or wireless extension mics"],
                },
              ],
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
              icon: I.attendant,
              title: "Headsets and softphones",
              text: {
                text: "Busy desks and hybrid staff often work best with a headset or a softphone app on the same extension. We supply headsets tested with your phones and PBX.",
              },
            },
            {
              kind: "note",
              icon: I.info,
              title: "Phones that match your PBX",
              text: {
                text: "Not every phone supports every feature on every PBX. We check each model against your platform before ordering, and tell you which existing phones can be reused.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "ip-phone-features",
      type: "grid",
      head: {
        tag: "Key features",
        heading: "Key Features of an\nIP Phone System",
        highlightLast: 3,
        subhead: "Most IP PBX platforms include the core calling features. Some depend on the PBX model, the licence or the phones you choose.",
      },
      columns: 3,
      items: [
        {
          icon: I.attendant,
          title: "Auto-attendant & IVR",
          description: "Recorded greetings and menus answer the main number and send callers to the right team, in English, Arabic or both.",
          badge: INCLUDED,
        },
        {
          icon: I.route,
          title: "Call routing & ring groups",
          description: "Route calls by menu choice, time of day or number dialled, and ring a team together or in order.",
          badge: INCLUDED,
        },
        {
          icon: I.forward,
          title: "Transfer, forward & park",
          description: "Move calls between desks, forward them when a user is away, or park them for a colleague to pick up.",
          badge: INCLUDED,
        },
        {
          icon: I.voicemail,
          title: "Voicemail to email",
          description: "Messages arrive in the user’s inbox as audio files, so nothing waits on a blinking light.",
          badge: INCLUDED,
        },
        {
          icon: I.building,
          title: "Conferencing",
          description: "Join several callers on one call from a desk phone or a conference room phone.",
          badge: { text: "Depends on PBX & licence" },
        },
        {
          icon: I.plug,
          title: "PoE support",
          description: "Power and data reach each phone over one Ethernet cable from a PoE switch, with no power adapter at the desk.",
          badge: { text: "Needs PoE switch ports" },
        },
        {
          icon: I.rec,
          title: "Call recording",
          description: "Record selected users or all calls for training and dispute checks, with storage and retention set to your policy.",
          badge: { text: "Licence or add-on", tone: "blue" },
        },
        {
          icon: I.shield,
          title: "Secure signalling & voice",
          description: "TLS protects call set-up (SIP) and SRTP encrypts the voice itself, where the PBX and phones support them and they are switched on.",
          badge: { text: "Depends on configuration" },
        },
        {
          icon: I.devices,
          title: "Desktop & mobile apps",
          description: "Softphone apps ring alongside the desk phone and show your office number on outgoing calls.",
          badge: { text: "Depends on PBX & licence" },
        },
      ],
    },
    {
      id: "ip-pbx-vs-traditional-pbx",
      type: "blocks",
      head: {
        tag: "IP PBX vs traditional PBX",
        heading: "IP PBX vs\nTraditional PBX",
        highlightLast: 2,
        subhead: "Both put a phone system in your building. The difference is how calls travel, what the phones can do and how easily the system grows.",
      },
      after: [
        {
          kind: "compare",
          compare: {
            caption: "Factor",
            label: "Traditional analogue or digital PBX compared with an IP PBX",
            highlight: 1,
            columns: [
              { label: "Traditional PBX", sub: "Analogue or digital lines", short: "Traditional PBX" },
              { label: "IP PBX", sub: "Calls over your data network", short: "IP PBX" },
            ],
            rows: [
              { label: "How calls travel", values: [{ text: "Dedicated telephone wiring to each extension" }, { text: "Your data network, with voice prioritised by QoS" }] },
              { label: "Cabling", values: [{ text: "A separate phone cable alongside the data cable" }, { text: "One network cable carries power and data with PoE" }] },
              { label: "Outside lines", values: [{ text: "Analogue lines or ISDN/PRI circuits" }, { text: "SIP trunk from a licensed telecom operator, with gateways for analogue devices" }] },
              { label: "Phones", values: [{ text: "Proprietary handsets tied to the PBX brand" }, { text: "SIP desk, cordless and conference phones, checked for compatibility" }] },
              { label: "Features", values: [{ text: "Basic transfer, hold and voicemail" }, { text: "IVR, ring groups, voicemail to email, recording & apps, by licence" }] },
              { label: "Remote & branch users", values: [{ text: "Limited, usually separate systems per site" }, { text: "Branches and app users on one system, where licensed" }] },
              { label: "Adding users", values: [{ text: "New line cards and wiring" }, { text: "A licence and a phone, up to the PBX’s capacity" }] },
              { label: "Often a fit when", values: [{ text: "A small, stable office with a PBX still under support" }, { text: "You are replacing an ageing PBX or moving office" }] },
            ],
          },
        },
        {
          kind: "pair",
          items: [
            {
              kind: "note",
              icon: I.cloud,
              title: "On site or in the cloud?",
              text: {
                text: "An IP PBX in your building gives you full control of the hardware. If you would rather the platform was hosted and updated for you, see cloud PBX. Both use the same IP phones.",
                links: [{ text: "cloud PBX", href: ROUTES.cloudPbx }],
              },
            },
            {
              kind: "note",
              icon: I.gov,
              title: "Calling on UAE numbers",
              text: {
                text: "In the UAE, VoIP calls to and from the public phone network run through licensed telecom operators. We connect your IP PBX to a SIP trunk or lines from a licensed operator, so your numbers and outside calls stay on licensed services.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "ip-phone-deployment",
      type: "stepList",
      head: {
        tag: "IP phone deployment process",
        heading: "How GS IT Deploys\nYour IP Phone System",
        highlightLast: 4,
        subhead: "Your current phones keep working until the new system is installed, tested and approved by you.",
      },
      items: [
        {
          title: "Consultation",
          text: "We map your users, locations, call flows, numbers and existing cabling, phones and network.",
          part: { label: "Your part:", text: "Share a recent phone bill and your extension list" },
        },
        {
          title: "Solution Design",
          text: "We recommend the IP PBX, handset models, licences and PoE switch capacity, and confirm features such as IVR and call routing, with an itemised quote.",
        },
        {
          title: "Installation & Configuration",
          text: "Cabling, PoE switches, the PBX and phones are installed. Extensions, voicemail, auto-attendant and routing rules are set up and connected to your network.",
        },
        {
          title: "Number Porting",
          text: "If you keep your numbers, we manage the porting process end to end with your current and new operator, and switch over in an agreed window.",
          part: { label: "Your part:", text: "Sign the operator’s porting request" },
        },
        {
          title: "Testing & Handover",
          text: "Call quality, routing, IVR flows and every configured feature are tested before handover, and your team is shown how to use the system.",
        },
      ],
      aside: {
        title: "Sample IP Phone Setup",
        label: "Illustrative example",
        rows: [
          { label: "Site", text: "Dubai office over two floors" },
          { label: "Phones", text: "40 desk phones, 4 DECT bases with 12 cordless handsets, 2 conference phones" },
          { label: "Numbers", text: "Main 04 number plus direct lines, ported to a SIP trunk" },
        ],
        bars: {
          title: "PoE power budget on the switches",
          items: [
            { label: "40 desk phones, Class 2", value: "280 W", percent: 58 },
            { label: "+ DECT bases & conference", value: "~372 W", percent: 78 },
            { label: "PoE budget planned", value: "480 W", percent: 100, ok: true },
          ],
          note: "PoE Class 2 allows up to 7 W per port and Class 3 up to 15.4 W at the switch. Phones usually draw less, but we size against the class so a full load stays inside the switch budget.",
        },
        chips: [
          { text: "UPS for PoE switches", active: true },
          { text: "Voice VLAN & QoS" },
          { text: "Bilingual auto-attendant" },
          { text: "4 ring groups" },
          { text: "Voicemail to email" },
          { text: "Analogue gateway for fax" },
        ],
      },
      after: [
        {
          kind: "band",
          title: "Replacing an ageing PBX or moving office?",
          text: "Tell us how many users and phones you have and how calls are answered today. We’ll check your cabling and switches and propose a system before anything is ordered.",
          buttons: [{ text: "Discuss Your IP Phone Setup", href: QUOTE }, CALL],
        },
      ],
    },
    {
      type: "logos",
      label: "Technology Partners",
      logos: [
        partnerLogo("yeastar-logo.png", "Yeastar logo"),
        partnerLogo("yealink-logo.png", "Yealink logo"),
        partnerLogo("avaya-logo.png", "Avaya logo"),
        partnerLogo("3cx-logo.png", "3CX logo"),
        partnerLogo("cisco-logo.svg", "Cisco logo"),
      ],
    },
    {
      id: "ip-phone-brands",
      type: "choices",
      head: {
        tag: "Trusted brands",
        heading: "Compare IP PBX\n& IP Phone Brands",
        highlightLast: 4,
        subhead:
          "Every IP phone system pairs an IP PBX that runs your calls with the IP phones on each desk. We supply and support leading platforms and phone makers, and match them to your users, sites and budget.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              logo: partnerLogo("yeastar-logo.png", "Yeastar logo"),
              partner: "Authorized Partner",
              title: "Yeastar P-Series Phone System",
              text: { text: "An IP PBX for small and mid-size businesses, available as an on-site appliance, as software or as a cloud edition." },
              rows: [
                { label: "Capacity", text: "Appliances sized to your user count, with users added by licence as you grow" },
                { label: "Apps", text: "Linkus clients for web, Windows, macOS, iOS & Android" },
                { label: "Often a fit when", text: "You want an on-site PBX appliance with apps for staff away from their desks", blue: true },
              ],
              button: { text: "Yeastar P-Series PBX", href: ROUTES.yeastarPbx },
            },
            {
              logo: partnerLogo("avaya-logo.png", "Avaya logo"),
              partner: "Authorized Partner",
              title: "Avaya IP Office",
              text: { text: "An IP PBX and unified communications platform for small and mid-size businesses, installed and managed on your premises." },
              rows: [
                { label: "Deployment", text: "On-premises system at your site" },
                { label: "Phones", text: "Avaya desk phones and supported SIP devices, checked per model" },
                { label: "Often a fit when", text: "You already run Avaya phones or want an established on-site platform", blue: true },
              ],
              // "Avaya partner in Dubai" button dropped: /avaya-partner-dubai has no page on this site yet
            },
            {
              logo: partnerLogo("3cx-logo.png", "3CX logo"),
              partner: "Authorized Partner",
              title: "3CX Phone System",
              text: { text: "A software-based IP PBX, licensed annually for the whole system rather than per user." },
              rows: [
                { label: "Deployment", text: "On-premise on your own server, self-hosted on Microsoft Azure, or hosted by 3CX" },
                { label: "Licensing", text: "Sized by simultaneous calls, with features set by the edition you choose" },
                { label: "Often a fit when", text: "You want software on your own server with one annual cost", blue: true },
              ],
            },
            {
              logo: partnerLogo("yealink-logo.png", "Yealink logo"),
              partner: "Authorized Partner",
              title: "Yealink IP Phones",
              text: { text: "SIP-based IP phones for desks, reception, cordless use and meeting rooms." },
              rows: [
                { label: "Range", text: "Entry to executive desk phones, DECT cordless handsets and conference phones" },
                { label: "Compatibility", text: "Registers to standard SIP PBX platforms; features checked per model against your PBX" },
                { label: "Often a fit when", text: "You want one phone family from reception to the boardroom", blue: true },
              ],
              button: { text: "Yealink IP phones", href: ROUTES.yealinkPhones },
            },
            {
              logo: partnerLogo("cisco-logo.svg", "Cisco logo"),
              partner: "Authorized Partner",
              title: "Cisco IP Phones",
              text: { text: "IP desk phones for businesses running Cisco call control, from everyday desks to executive offices." },
              rows: [
                { label: "Call control", text: "Cisco Unified Communications Manager, Webex Calling or supported third-party platforms, depending on the phone" },
                { label: "Often a fit when", text: "Your organisation already runs Cisco call control or Cisco networking", blue: true },
              ],
              button: { text: "Cisco partner in Dubai", href: ROUTES.ciscoPartner },
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Not sure which combination fits?",
          text: "We compare PBX platforms and phone models against your users, sites, current phones and budget, and explain the trade-offs before you commit.",
          buttons: [{ text: "Compare Brands for Your Business", href: QUOTE }],
        },
      ],
    },
    {
      id: "ip-phone-cost",
      type: "quote",
      head: {
        tag: "IP phone system cost factors",
        heading: "IP Phone System Sizing\n& Cost Factors",
        highlightLast: 3,
        subhead: "Here is what we size an IP phone system against and what a GS IT quote lists, so you can compare like for like.",
      },
      checks: {
        title: "What we size against",
        items: [
          "Number of users & extensions",
          "Peak simultaneous outside calls",
          "Desk, cordless & conference phones",
          "Phones you already own",
          "Cabling & free PoE switch ports",
          "Numbers to port or add",
          "Branches & app users",
          "Recording & integrations",
        ],
        tip: {
          label: "Tip:",
          text: "compare quotes on the same basis. Some PBX platforms are licensed per user and others by simultaneous calls, and line and call charges from the operator are billed separately.",
        },
      },
      table: {
        title: "What an IP phone quote is made of",
        rows: [
          { label: "IP PBX & licences", text: "Appliance or server plus user, feature or call licences, depending on the platform." },
          { label: "Phones & headsets", text: "Desk, cordless and conference phones and headsets, bought once." },
          { label: "Cabling & PoE switching (if needed)", text: "New cable runs, PoE switches and a UPS where the site needs them." },
          { label: "Installation & number porting", text: "Configuration, call flows, porting, testing and training by GS IT." },
          { label: "Support (optional)", text: "Changes, troubleshooting and maintenance after go-live, or an AMC." },
        ],
      },
      after: [
        {
          kind: "band",
          title: "Want an itemised quote?",
          text: "Share your user count, phone types and a recent phone bill. We’ll send a quote with the PBX, phones, cabling and installation listed separately.",
          buttons: [{ text: "Request an Itemised Quote", href: QUOTE }],
        },
      ],
    },
    {
      id: "unified-communications-services",
      type: "table",
      head: {
        tag: "Unified communications",
        heading: "IP Phones vs Cloud PBX\nvs Call Centre",
        highlightLast: 3,
        subhead: "Three related services for different needs. Use this to pick the right one.",
      },
      label: "Which phone service fits which need",
      columns: ["Service", "Best for", "You might say"],
      rows: [
        { label: "IP Phone Solutions", cells: ["An on-premises phone system, IP phones & cabling in your building", "“We want the phone system on site.”"] },
        { label: "Cloud PBX", href: ROUTES.cloudPbx, cells: ["A cloud-hosted phone system for offices, branches & remote staff", "“We want to stop managing PBX hardware.”"] },
        {
          label: "Call Centre Solutions",
          href: ROUTES.callCenter,
          cells: ["Agent queues, customer journeys, omnichannel & performance reporting", "“We run a customer service team.”"],
        },
      ],
      after: [
        {
          kind: "links",
          title: "Related business communication solutions",
          columns: 5,
          items: [
            { title: "Cloud PBX", text: "A hosted phone system with desktop & mobile apps", href: ROUTES.cloudPbx },
            { title: "Call centre solutions", text: "Agent queues, omnichannel & reporting", href: ROUTES.callCenter },
            { title: "Structured cabling", text: "Network cabling for every phone point", href: ROUTES.cabling },
            { title: "Switching & routing", text: "PoE switches & voice QoS for your office", href: ROUTES.switching },
            // "Intercom systems" card dropped: /intercom-systems has no page on this site yet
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
        tag: "Why choose GS IT",
        heading: "One Team From Cable\nto Dial Tone",
        highlightLast: 3,
        subhead: "An IP phone system only works as well as the cabling, switches and setup behind it. We handle all three.",
      },
      layout: "row",
      tiles: [
        {
          variant: "dark",
          icon: I.layers,
          title: "Designed around your business",
          dim: "",
          text: ["We recommend the PBX and phones from your team size, office layout, call flow and growth plans, and explain the trade-offs before you commit."],
        },
        {
          variant: "light",
          icon: I.sliders,
          title: "Complete installation & configuration",
          dim: "",
          text: ["From phone setup and extensions to IVR and call routing, our engineers run the full deployment and the number port."],
        },
        {
          variant: "light",
          icon: I.route,
          title: "Network-ready voice",
          dim: "",
          text: ["Our team also delivers structured cabling, switching and firewalls, so PoE, VLANs and QoS are planned for clear calls."],
          links: [
            { text: "structured cabling", href: ROUTES.cabling },
            { text: "switching", href: ROUTES.switching },
            { text: "firewalls", href: ROUTES.ngfw },
          ],
        },
        {
          variant: "light",
          icon: I.doc,
          title: "Annual maintenance contract",
          dim: "",
          text: ["Optional IT AMC plans cover maintenance, troubleshooting and upgrades, with response times agreed in the contract."],
          links: [{ text: "IT AMC", href: ROUTES.itAmc }],
        },
      ],
    },
    {
      id: "ip-phone-faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Common Questions on\nIP Phone Solutions",
        highlightLast: 3,
        subhead: `Can’t find your question? Call ${contactData.phone} or email hello@gs-it.ae.`,
      },
      left: 7,
      items: [
        {
          question: "What are IP phone solutions?",
          answer:
            "IP phone solutions carry business calls over your data network instead of traditional telephone lines. A GS IT IP phone solution combines IP phones, an IP PBX installed at your site, a SIP trunk from a licensed telecom operator and, where licensed, desktop and mobile apps, so voice calls, conferencing and voicemail run on one network.",
        },
        {
          question: "What is an IP PBX and what does it do?",
          answer:
            "An IP PBX is the phone system that runs your extensions. It handles call routing, the auto-attendant, voicemail, conferencing and call logs, and connects your internal phones to outside lines. With an on-premises IP PBX, the system runs on an appliance or server in your building and capacity grows with licences up to the hardware’s limit.",
        },
        {
          question: "What is the difference between IP phones and traditional landlines?",
          answer:
            "Traditional phones use dedicated copper wiring and offer basic calling. IP phones use your network cabling, often powered over the same cable, and add features such as IVR, ring groups, voicemail to email and softphone apps, depending on the PBX and licence. Adding a user usually means a licence and a phone rather than new wiring.",
        },
        {
          question: "Can we keep our existing phone numbers?",
          answer:
            "In most cases, yes. Your numbers are held by your telecom operator, and GS IT coordinates the porting process end to end with your current and new operator, then switches over in an agreed window. Timing depends on the operator, and your existing lines stay in place until the port completes.",
        },
        {
          question: "What is SIP and why does it matter for IP phones?",
          answer:
            "Session Initiation Protocol (SIP) is the standard that sets up, manages and ends calls between IP phones, the PBX and your SIP trunk. SIP itself does not encrypt calls. Where the PBX and phones support it, we enable TLS to protect call set-up and SRTP to encrypt the voice.",
        },
        {
          question: "Do we need new cabling or switches for IP phones?",
          answer:
            "Not always. Each phone needs a network point and, ideally, a PoE switch port so one cable carries power and data. During the site assessment we check your existing cabling, free switch ports and PoE budget, and quote structured cabling or PoE switching only where it is needed.",
          links: [
            { text: "structured cabling", href: ROUTES.cabling },
            { text: "PoE switching", href: ROUTES.switching },
          ],
        },
        {
          question: "Can we reuse the phones we already have?",
          answer:
            "Often, yes, if they are standard SIP phones that your new PBX supports. Phones locked to one PBX brand usually cannot be moved to another platform. We check each model during the assessment and tell you which can stay.",
        },
        {
          question: "How secure is an IP phone system?",
          answer:
            "Security depends on how the system is configured. We separate voice traffic on its own VLAN, enable TLS and SRTP where the equipment supports them, set strong passwords and restrict PBX access behind your firewall. Regular updates and support keep those settings current after go-live.",
        },
        {
          question: "Should we choose an on-premises IP PBX or cloud PBX?",
          answer:
            "An on-premises IP PBX suits businesses that want the system in their own building, full control of the hardware or a recent PBX investment to build on. If you would rather the platform was hosted and updated for you, see our cloud PBX page. Both use the same IP phones.",
          links: [{ text: "cloud PBX", href: ROUTES.cloudPbx }],
        },
        {
          question: "Yeastar, Avaya, 3CX, Yealink or Cisco: which should we choose?",
          answer:
            "Yeastar P-Series, Avaya IP Office and 3CX are phone systems; Yealink and Cisco make the phones. Yeastar suits businesses that want an on-site appliance, Avaya IP Office suits sites already running Avaya, and 3CX suits those who want software on their own server with one annual licence. We then match Yealink or Cisco phones to the platform you choose.",
        },
        {
          question: "Can an IP phone system handle a call centre?",
          answer:
            "An IP PBX handles everyday queues, ring groups and call logs well. Teams that need agent dashboards, call-back, omnichannel messaging or detailed agent reporting are better served by a dedicated contact centre platform. See our call centre solutions.",
          links: [{ text: "call centre solutions", href: ROUTES.callCenter }],
        },
        {
          question: "How much does an IP phone system cost in Dubai?",
          answer:
            "Cost depends on the PBX platform and licences, the number and type of phones, any cabling or PoE switches needed, number porting and installation. After assessing your site, GS IT sends an itemised quote with each part listed separately. See IP phone system sizing & cost factors for what a quote includes.",
          links: [{ text: "IP phone system sizing & cost factors", href: "#ip-phone-cost" }],
        },
        {
          question: "What support does GS IT provide after installation?",
          answer:
            "We provide remote and on-site support for changes, user adds and troubleshooting within the agreed scope. Businesses that want ongoing maintenance and agreed response times can add the phone system to an IT AMC.",
          links: [{ text: "IT AMC", href: ROUTES.itAmc }],
        },
      ],
      related: {
        label: "Related",
        links: [
          { text: "Cloud PBX", href: ROUTES.cloudPbx },
          { text: "Call centre solutions", href: ROUTES.callCenter },
          { text: "Structured cabling", href: ROUTES.cabling },
          { text: "Switching & routing", href: ROUTES.switching },
          { text: "IT AMC", href: ROUTES.itAmc },
        ],
      },
    },
  ],
  contact: {
    tag: "IP phone consultation",
    heading: "Get the Right Phone System\nfor Your Business",
    highlightLast: 3,
    text: "Tell us how many users and phones you have, your current system and how calls should be answered. A GS IT engineer will review it and send a recommended PBX, phones and an itemised quote.",
    steps: [
      { title: "Send your details", text: "Use the form, call or email us." },
      { title: "We assess your site", text: "We check your numbers, cabling, switches and call flows." },
      { title: "You receive options", text: "Recommended PBX, phones, installation & itemised cost." },
    ],
    image: "/assets/images/unified-communications/ip-phone-solutions-cta.webp",
    contacts: CONTACTS,
    formId: "ip-phone-quote",
    formTitle: "Get a Free Consultation",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      // Option values as in the handoff (they repeat the cloud PBX page's values)
      options: [
        { label: "New IP phone system", value: "New cloud PBX" },
        { label: "Replace or upgrade our PBX", value: "Move on-premises PBX to cloud" },
        { label: "IP phones or headsets only", value: "Microsoft Teams calling" },
        { label: "Add phones, branches or users", value: "Add branches or remote users" },
        { label: "Support for an existing phone system", value: "Cloud PBX support" },
        "Other",
      ],
    },
    engineer: "unified communications engineer",
    messageLabel: "Tell us about your phone setup",
    messagePlaceholder: "40 users on 2 floors, old PBX near end of support. Want to keep our 04 number.",
    submit: "Request an IP Phone Consultation",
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
      "@id": `${SITE}/ip-phone-solutions#webpage`,
      url: `${SITE}/ip-phone-solutions`,
      name: "IP Phone Solutions Dubai | IP PBX & Office Phones | GS IT",
      description: "IP phone solutions in Dubai from GS IT. On-premises IP PBX, IP desk, cordless and conference phones, PoE cabling, number porting and support.",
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
        url: `${SITE}/assets/images/unified-communications/ip-phone-solutions-og.jpg`,
        width: 920,
        height: 765,
      },
      breadcrumb: { "@id": `${SITE}/ip-phone-solutions#breadcrumb` },
      mainEntity: { "@id": `${SITE}/ip-phone-solutions#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/ip-phone-solutions#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "IP Phone Solutions", item: `${SITE}/ip-phone-solutions` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/ip-phone-solutions#service`,
      name: "IP Phone Solutions in Dubai",
      alternateName: ["IP phone system", "IP telephony solutions", "IP PBX installation"],
      serviceType: "IP phone system and on-premises IP PBX design, supply, installation, number porting and support",
      category: "Unified Communications",
      description:
        "Site assessment, IP PBX and IP phone supply, structured cabling and PoE switching, call flow configuration, number porting with a licensed UAE telecom operator, training and ongoing support for businesses in Dubai and the UAE.",
      url: `${SITE}/ip-phone-solutions`,
      image: `${SITE}/assets/images/unified-communications/ip-phone-solutions-og.jpg`,
      provider: { "@id": `${SITE}/#organization` },
      brand: [
        { "@type": "Brand", name: "Yeastar" },
        { "@type": "Brand", name: "Avaya" },
        { "@type": "Brand", name: "3CX" },
        { "@type": "Brand", name: "Yealink" },
        { "@type": "Brand", name: "Cisco" },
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
        { "@type": "Service", name: "Cloud PBX", url: `${SITE}${ROUTES.cloudPbx}` },
        { "@type": "Service", name: "Call Centre Solutions", url: `${SITE}${ROUTES.callCenter}` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "IP phone services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "IP phone requirements review and system design" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "IP PBX and IP phone supply" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Structured cabling and PoE switching" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "IP PBX installation and call flow configuration" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Number porting" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "IP phone system training and support" } },
        ],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/ip-phone-solutions#faq`,
      isPartOf: { "@id": `${SITE}/ip-phone-solutions#webpage` },
      mainEntity: [],
    },
  ],
};
