import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// /cloud-migration, from the cloud migration handoff (ai32gsit-cloud-migration-handoff), word for word.
import type { MicrosoftPageData } from "../types";
import { enquiryHref } from "@/app/components/common/Sections/enquiry";
import { CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// Card icons from the design (inner markup of 24×24 outline SVGs)
const I = {
  server: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h8"/>',
  doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  scale: '<path d="M12 4v16M4 8h16"/><path d="M4 8l-2 6a3 3 0 0 0 4 0zM20 8l-2 6a3 3 0 0 0 4 0z"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  card: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  sun: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  move: '<rect x="3" y="5" width="7" height="14" rx="1.5"/><path d="M14 12h7M18 9l3 3-3 3"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  hybrid: '<rect x="3" y="12" width="7" height="8" rx="1.5"/><path d="M14 17h5a3 3 0 0 0 .5-6 4.5 4.5 0 0 0-8.6-1"/>',
  clouds:
    '<path d="M5 15h4a2.5 2.5 0 0 0 .3-5 3.5 3.5 0 0 0-6.6-.6A2.8 2.8 0 0 0 5 15z"/><path d="M15 19h4a2.5 2.5 0 0 0 .3-5 3.5 3.5 0 0 0-6.6-.6A2.8 2.8 0 0 0 15 19z"/><path d="M10 6h5l-2-2M14 6"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  sync: '<path d="M20 11a8 8 0 0 0-14.6-4.5M4 13a8 8 0 0 0 14.6 4.5"/><path d="M4 4v4h4M20 20v-4h-4"/>',
  checklist: '<path d="M4 7h10M4 12h10M4 17h6"/><path d="M15 16l2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
  parallel: '<rect x="3" y="5" width="8" height="14" rx="1.5"/><rect x="13" y="5" width="8" height="14" rx="1.5"/><path d="M6 9h2M16 9h2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  network:
    '<circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.3 11l9.4-4M7.3 13l9.4 4"/>',
  team: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
  headset: '<path d="M4 13a8 8 0 0 1 16 0"/><rect x="2" y="13" width="5" height="7" rx="1.5"/><rect x="17" y="13" width="5" height="7" rx="1.5"/>',
  law: '<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  bank: '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 21h18"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  audit: '<path d="M9 4h6l1 2h3v15H5V6h3z"/><path d="M9 12l2 2 4-4"/>',
};

const day = "What it means day to day:";
const receive = "You receive:";
const band = (title: string, text: string, button: string, type: string, src: string) => ({
  title,
  text,
  button: { text: button, href: enquiryHref(type, { src }), hideUrl: true }, // same-page enquiry tab: no address on hover
});

const URL = `${CANONICAL_SITE}/cloud-migration`; // schema addresses on the live domain, as in the SEO handoff
const SEO_TITLE = "Cloud Migration Services in Dubai & the UAE | GS IT";
const OG_TITLE = "Cloud Migration in Dubai: Tested Waves, Agreed Rollback | GS IT";
const OG_DESC =
  "Move servers and applications to Microsoft Azure in tested waves, with UAE-region hosting options and a rollback path agreed before every cutover.";
// One alt for the banner on every screen (desktop and mobile show the same hand-and-cloud scene); also the share image alt
const BANNER_ALT = "Hand reaching toward a glowing cloud icon and a network of connected hexagons above a tablet";
const SEO_DESC =
  "Cloud migration services in Dubai and the UAE. GS IT moves servers and apps in tested waves, with in-country hosting and a rollback plan for every cutover.";

const faqData = [
  {
    question: "How long does a cloud migration project take?",
    answer:
      "A small group of servers can usually move within two to four weeks. Larger estates with linked applications run over several months in planned waves. Our cloud migration services in Dubai give you a dated schedule once dependencies and data volumes are known.",
  },
  {
    question: "Will our staff lose access to systems during the migration?",
    answer:
      "No. Our cloud migration services keep staff on the existing systems until each cutover. Data copies to the cloud in the background during that period. The switch itself takes place in a short window outside working hours that you approve in advance.",
  },
  {
    question: "Which Microsoft cloud services will our workloads use?",
    answer:
      "That depends on each application and the licences you already hold. Stable servers often move to Azure virtual machines unchanged. Databases can move to managed Azure SQL services, and email and files to Microsoft 365. Windows Server and SQL Server licences you own may lower Azure costs. We set out the options for your workloads in writing.",
    links: [
      { text: "Azure virtual machines", href: "/azure-cloud-solutions" },
      { text: "Microsoft 365", href: "/microsoft-365-migration-service" },
    ],
  },
  {
    question: "Can large data volumes move without slowing our office internet?",
    answer:
      "Yes. Replication can be throttled during office hours and run at full speed overnight. For tens of terabytes over a modest link we use an offline transfer device shipped to the provider's data centre. Only changes made after shipping then travel over the network.",
  },
  {
    question: "Will running in the cloud cost more than our own servers?",
    answer:
      "That depends on how the environment is sized and managed after the move. Servers copied across at their old size often cost more than they need to. We right-size each workload against measured usage and point out reserved capacity options for steady systems. Idle test machines and unattached storage are the usual causes of a surprise bill.",
  },
  {
    question: "Can you migrate our ERP or accounting software?",
    answer:
      "Yes, provided the software vendor supports the target cloud setup. We check vendor guidance and licence terms first. Some ERP systems move as virtual servers with no code change. Others have a vendor-hosted edition that fits better, and our cloud migration services help you weigh the two.",
  },
  {
    question: "Who looks after the cloud environment once migration is complete?",
    answer:
      "Your IT team takes ownership at handover with runbooks and as-built documentation. Monitoring and ongoing support from GS IT are included only for clients with an annual maintenance contract. Without an AMC our scope ends at handover and later requests are quoted separately.",
    links: [{ text: "annual maintenance contract", href: "/it-amc-dubai" }],
  },
  {
    question: "Can you move workloads from a hosting provider or colocation facility?",
    answer:
      "Yes. Workloads held by a third party follow the same assessment and wave process as servers in your own office. We coordinate access and transfer windows with your current provider. Timing the move before your hosting contract renews avoids paying for both environments at once. Many firms choose cloud migration services in Dubai at that renewal point.",
  },
  {
    question: "How much time does our internal IT team need to commit?",
    answer:
      "Expect a few hours a week from one IT contact during assessment and planning. That person shares access and explains how key applications are used. Application owners join user testing for their own systems near each cutover. Our engineers carry out the technical migration work.",
  },
  {
    question: "Can we migrate in phases to spread the cost over time?",
    answer:
      "Yes. Phased cloud migration solutions are common and often carry less risk. A typical first phase covers file servers and less critical applications. Core business systems follow once your team is confident in the new environment. Anything still waiting runs on site and links to the cloud through a hybrid cloud migration setup in the meantime.",
  },
];

export const page: MicrosoftPageData = {
  slug: "cloud-migration",
  seo: {
    title: SEO_TITLE,
    description: SEO_DESC,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESC,
    // Share image: the mobile banner (user's choice 2026-12-22); page.tsx reads it from the banner via bannerShareImage
    image: "/assets/images/cloud-migration/cloud-migration-mbl.webp", // was cloud-migration-og.jpg (920 x 765)
    imageWidth: 1086,
    imageHeight: 1448,
    imageType: "image/webp",
    imageAlt: BANNER_ALT,
  },
  // Schema from the SEO handoff, printed by app/(user)/cloud-migration/page.tsx (IDs on the live domain).
  // The ProfessionalService block is printed site-wide by the shared layout (common/BusinessJsonLd.tsx); these point at it with businessRef.
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${CANONICAL_SITE}/#website`,
      url: `${CANONICAL_SITE}/`,
      name: "GS IT",
      inLanguage: "en",
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: SEO_TITLE,
      description: SEO_DESC,
      inLanguage: "en",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${URL}#service` },
      mainEntity: { "@id": `${URL}#service` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      // primaryImageOfPage: added by page.tsx from the mobile banner (url, real size, banner alt as caption)
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Cloud Migration Services in Dubai",
      serviceType: [
        "Cloud migration planning",
        "Wave-based server and application migration",
        "Data center migration",
        "Hybrid cloud migration",
        "Cloud-to-cloud migration",
        "Database migration",
        "Microsoft 365 and SaaS migration",
      ],
      description: SEO_DESC,
      url: URL,
      image: { "@id": `${URL}#primaryimage` },
      mainEntityOfPage: { "@id": `${URL}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cloud & AI Solutions", item: `${CANONICAL_SITE}/cloud-and-ai-solutions` },
        { "@type": "ListItem", position: 3, name: "Cloud Migration", item: URL },
      ],
    },
    {
      // Questions and answers are filled from the visible FAQ (withVisibleFaq), so the two always match
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      isPartOf: { "@id": `${URL}#webpage` },
    },
  ],
  heroPhoto: true,
  hero: {
    crumbs: [
      { label: "Home", href: "/" },
      { label: "Cloud & AI", href: "/cloud-and-ai-solutions" },
      { label: "Cloud Migration" },
    ],
    tag: "Cloud migration in Dubai & the UAE",
    heading:
      "Cloud Migration Services in Dubai & the UAE,\nTested Before Your Users Switch",
    highlightLast: 5,
    description:
      "You need your servers and applications in the cloud without losing working days or data along the way. GS IT moves them one wave at a time, tests each workload in the cloud before your users switch over, and agrees a way back before every cutover.",
    backgroundImage: "/assets/images/cloud-migration/cloud-migration-hr.webp",
    backgroundImageAlt: BANNER_ALT,
    mobbanner: "/assets/images/cloud-migration/cloud-migration-mbl.webp",
    buttons: [
      {
        text: "Request a migration assessment",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: enquiryHref("assess", {
          src: "Hero: Request a migration assessment",
        }),
        hideUrl: true,
      },
      {
        text: "See how it works",
        icon: "ArrowDown",
        bgButton: "bg-white",
        dark: false,
        href: "#process",
        hideUrl: true,
      },
    ],
    points: [
      {
        value: `${portfolioData.years}+ years`,
        desc: "delivering IT projects in the UAE",
      },
      { value: "Wave-based", desc: "workloads moved in tested batches" },
      { value: "In-country", desc: "UAE region options for data residency" },
      { value: "Rollback", desc: "fallback path agreed before each cutover" },
    ],
  },
  sections: [
    {
      type: "services",
      columns: 3,
      tint: true,
      data: {
        tag: "Why businesses move",
        heading: "What Usually Starts\na Cloud Migration",
        highlightLast: 3,
        subhead:
          "Most moves begin with a practical deadline, not a technology goal. These are the situations we hear about most often.",
        data: [
          {
            icon: I.server,
            title: "Servers Reaching End of Support",
            description:
              "Warranty and security updates run out, and each repair takes longer to arrange.",
            cost: {
              label: day,
              text: "patching and parts become harder to plan, and the risk of an unplanned outage grows.",
            },
          },
          {
            icon: I.doc,
            title: "A Hosting Renewal Coming Up",
            description:
              "Your hosting or colocation contract is due, and renewing locks you in for another term.",
            cost: {
              label: day,
              text: "moving after the renewal date means paying for two environments at once.",
            },
          },
          {
            icon: I.scale,
            title: "Systems That Slow Down at Peak",
            description:
              "Month-end, seasonal or project peaks push servers past what they can handle.",
            cost: {
              label: day,
              text: "staff wait on reports and transactions, and new hardware takes weeks to arrive.",
            },
          },
          {
            icon: I.pin,
            title: "Unclear Data Residency Rules",
            description:
              "Nobody is sure which records may be hosted outside the UAE, so the move stalls.",
            cost: {
              label: day,
              text: "decisions wait on legal review, and old systems stay in service longer than planned.",
            },
          },
          {
            icon: I.moon,
            title: "A Cutover Nobody Wants to Own",
            description:
              "Fear of downtime on a core system keeps the move on hold.",
            cost: {
              label: day,
              text: "ageing systems keep running past their planned replacement date.",
            },
          },
          {
            icon: I.card,
            title: "Cloud Bills Higher Than Planned",
            description:
              "Servers copied across at their old size, plus idle test machines and unattached storage.",
            cost: {
              label: day,
              text: "monthly spend runs above forecast, and the business case is questioned.",
            },
          },
        ],
      },
    },
    {
      type: "services",
      columns: 3,
      data: {
        tag: "Business outcomes",
        heading: "Smarter Cloud Migration\nFocused on Business Continuity",
        highlightLast: 4,
        subhead:
          "As one of the cloud migration companies in the UAE, GS IT plans each move around the systems your business relies on most.",
        data: [
          {
            icon: I.moon,
            title: "Working Days Kept",
            description:
              "Cutovers run in off-peak windows you approve. Staff stay on the existing systems until each switch.",
          },
          {
            icon: I.card,
            title: "Running Costs Forecast",
            description:
              "Detailed monthly cloud spend estimates are ready prior to moving workloads.",
          },
          {
            icon: I.sun,
            title: "Right-Sized From Day One",
            description:
              "Each workload is sized against measured usage, not its old server, so you pay for what it uses.",
          },
          {
            icon: I.server,
            title: "Old Hardware Retired",
            description:
              "Server rooms and ageing hardware are cleared out, and unused systems are retired before the move.",
          },
          {
            icon: I.undo,
            title: "Lower Risk at Each Cutover",
            description:
              "The original system stays ready to take traffic back if a check fails after the switch.",
          },
          {
            icon: I.shield,
            title: "Security Carried Across",
            description:
              "Firewall rules and access policies align with UAE data residency requirements.",
          },
        ],
        aside:
          "We don't publish average savings figures. Your cost and capacity numbers come from your own assessment, based on measured usage.",
      },
    },
    {
      type: "services",
      id: "solutions",
      data: {
        tag: "Our solutions",
        heading: "Cloud Migration Solutions\nfor Each Type of Workload",
        highlightLast: 5,
        subhead:
          "Cloud migration is the process of moving servers, applications and data from on-premises or hosted systems to a cloud platform such as Microsoft Azure. Our cloud data migration solutions range from a single application to a full data center or a move from another cloud into Microsoft Azure.",
        data: [
          {
            icon: I.move,
            title: "Rehosting (Lift-and-Shift)",
            description:
              "Workloads move to cloud servers as-is without code modifications.",
          },
          {
            icon: I.sun,
            title: "Re-platforming",
            description:
              "Minor updates offload infrastructure control to managed cloud services.",
          },
          {
            icon: I.code,
            title: "Refactoring & Rearchitecting",
            description:
              "Apps are rebuilt with cloud-native services and APIs to scale on need.",
          },
          {
            icon: I.server,
            title: "Data Center Migration",
            description: "Servers and storage from your server room or data center move to Microsoft Azure.",
          },
          {
            icon: I.hybrid,
            title: "Hybrid Cloud Migration",
            description:
              "Critical data stays on site while general workloads expand online.",
          },
          {
            icon: I.clouds,
            title: "Cloud-to-Cloud Migration",
            description:
              "Workloads and data move into Microsoft Azure from another public cloud provider.",
          },
          {
            icon: I.db,
            title: "Database Migration",
            description:
              "Databases move to managed cloud services with replication for uptime.",
          },
          {
            icon: I.mail,
            title: "Microsoft 365 & SaaS Migration",
            description:
              "Email and collaboration moves are handled by our dedicated M365 team.",
            moreLinks: [
              {
                text: "Microsoft 365 migration",
                href: "/microsoft-365-migration-service",
              },
              {
                text: "SharePoint consulting",
                href: "/microsoft-sharepoint-consultancy",
              },
            ],
          },
        ],
      },
    },
    {
      type: "services",
      columns: 3,
      band: band(
        "Worried about downtime on a core system?",
        "Discuss a cutover plan that suits your business hours.",
        "Plan a Safe Cutover",
        "project",
        "Safeguards: Plan a safe cutover",
      ),
      data: {
        tag: "Continuity safeguards",
        heading: "Controls That Protect Uptime\n& Data During Each Cutover",
        highlightLast: 5,
        subhead:
          "Our cloud migration services in Dubai use these safeguards so live systems keep running through the move.",
        data: [
          {
            icon: I.sync,
            title: "Continuous Replication",
            description:
              "Source data keeps syncing to the cloud until cutover so the final switch is quick.",
          },
          {
            icon: I.undo,
            title: "Agreed Rollback Path",
            description:
              "If a check fails after cutover the original system stays ready to take traffic back.",
          },
          {
            icon: I.checklist,
            title: "Data Integrity Checks",
            description:
              "Record counts and checksums are compared between source and target after transfer.",
          },
          {
            icon: I.clock,
            title: "Planned Cutover Windows",
            description:
              "Switchovers happen in late or weekend hours you approve to keep staff impact low.",
          },
          {
            icon: I.parallel,
            title: "Parallel Running",
            description:
              "Critical systems can run in both places briefly while users confirm results match.",
          },
          {
            icon: I.globe,
            title: "DNS & Network Staging",
            description:
              "Routes and DNS records are prepared ahead so users reach the new systems at once.",
          },
        ],
      },
    },
    {
      type: "architecture",
      id: "architecture",
      data: {
        tag: "Solution architecture",
        heading: "How the New Environment\nFits Around What You Keep",
        highlightLast: 5,
        subhead:
          "The cloud side is built before any workload moves, then connected to your current site so data can copy across safely.",
        label:
          "Migration architecture: your current site connects through a secure link to a cloud landing zone",
        source: {
          kicker: "Source",
          title: "Your Current Site",
          items: [
            "Servers in your own server room",
            "Workloads at a hosting or colocation provider",
            "Workloads in another public cloud",
          ],
        },
        link: {
          title: "Secure Connection",
          text: "VPN tunnels sized by our network team. Replication is throttled in office hours and runs at full speed overnight.",
        },
        target: {
          kicker: "Target",
          title: "Cloud Landing Zone, in a UAE Region Where Required",
          parts: [
            {
              title: "Identity & access",
              text: "Role-based access and sign-in controls, set before launch.",
            },
            {
              title: "Network & security rules",
              text: "Network design and firewall rules from our security staff.",
            },
            {
              title: "Workloads",
              text: "Cloud servers, managed databases and storage, sized per workload.",
            },
            {
              title: "Logging & audit",
              text: "Activity logging and audit trails, in place before go-live.",
            },
          ],
        },
        data: [
          {
            icon: I.hybrid,
            title: "Systems That Stay on Site",
            description:
              "Workloads with latency or legal limits stay on premises and link to the cloud through a hybrid setup until they are ready to move.",
          },
          {
            icon: I.globe,
            title: "How Users Reach It",
            description:
              "Routes and DNS records are prepared ahead, so users reach the new systems as soon as each wave cuts over.",
          },
          {
            icon: I.db,
            title: "Very Large Data Sets",
            description:
              "For tens of terabytes over a modest link, an offline transfer device ships to the provider. Only later changes travel over the network.",
          },
        ],
      },
    },
    {
      type: "steps",
      id: "process",
      columns: 3,
      data: {
        tag: "Migration process",
        heading: "How a Server to Cloud Migration\nRuns From Start to Finish",
        highlightLast: 5,
        subhead:
          "Each server to cloud migration follows one sequence so issues show up in testing and stay out of production.",
        data: [
          {
            title: "Discovery & Inventory",
            text: "Scanning tools record each server and app with its usage and the systems it needs.",
            receive: {
              label: receive,
              text: "a workload inventory and dependency map.",
            },
          },
          {
            title: "Assessment & Wave Plan",
            text: "Workloads are grouped into waves and each one gets a migration path and target size.",
            receive: {
              label: receive,
              text: "a migration path per application, a monthly cost forecast and a UAE residency check.",
            },
          },
          {
            title: "Landing Zone Build",
            text: "The target cloud gets its network design with identity controls and security rules.",
            receive: {
              label: receive,
              text: "the documented network, identity and security design.",
            },
          },
          {
            title: "Pilot Migration",
            text: "A low-risk workload moves first to prove the method and expose gaps before scale-up.",
            receive: {
              label: receive,
              text: "pilot results and any changes to the plan.",
            },
          },
          {
            title: "Wave Migration & Cutover",
            text: "Data replicates in the background and each wave cuts over in an agreed quiet window.",
            receive: {
              label: receive,
              text: "a cutover and rollback plan for each wave, agreed in advance.",
            },
          },
          {
            title: "Validation & Handover",
            text: "Users test their applications and your team receives runbooks with as-built records.",
            receive: {
              label: receive,
              text: "runbooks and as-built documentation.",
            },
          },
        ],
      },
      cards: [
        {
          kicker: "GS IT",
          title: "What Our Engineers Do",
          items: [
            "Carry out the technical migration work",
            "Size links and VPN tunnels for replication",
            "Design firewall rules and identity policies for the new cloud",
            "Coordinate access and transfer windows with your current hosting provider",
          ],
        },
        {
          kicker: "Your team",
          title: "What We Need From You",
          items: [
            "One IT contact for a few hours a week during assessment and planning",
            "Access to systems, and an explanation of how key applications are used",
            "Application owners for user testing near each cutover",
            "Approval of each cutover window",
          ],
        },
      ],
      table: {
        id: "strategy",
        title: "Choosing the Right Migration Path for Each Application",
        titleAs: "h2", // styled like the page's other section headings
        highlightLast: 3,
        intro:
          "A sound cloud migration plan gives each application its own path based on its age and value.",
        columns: ["Application situation", "Path", "Reason it fits"],
        pill: 1,
        rows: [
          {
            cells: [
              "Stable app on ageing hardware",
              "Rehost",
              "Moving software unchanged clears out old servers quickly without altering how users work.",
            ],
          },
          {
            cells: [
              "App tied to a self-managed database",
              "Replatform",
              "Shifts database maintenance to managed cloud services while keeping core code intact.",
            ],
          },
          {
            cells: [
              "App that cannot keep up with demand",
              "Refactor",
              "Breaking code into smaller microservices lets individual components scale during traffic peaks.",
            ],
          },
          {
            cells: [
              "Software with a SaaS equivalent",
              "Repurchase",
              "Replaces custom software with standard cloud subscriptions to reduce maintenance overhead.",
            ],
          },
          {
            cells: [
              "Systems nobody uses anymore",
              "Retire",
              "Decommissioning inactive workloads prior to migration reduces project scope and monthly cloud spend.",
            ],
          },
          {
            cells: [
              "Workload with latency or legal limits",
              "Retain",
              "Keeps sensitive applications on-premises until regular planning cycles mark them ready for cloud.",
            ],
          },
        ],
      },
      band: band(
        "Unsure which path suits your applications?",
        "Review your application list with our engineers.",
        "Discuss your workloads",
        "consult",
        "Strategy: Discuss your workloads",
      ),
    },
    {
      type: "services",
      columns: 3,
      data: {
        tag: "Brands & platforms",
        heading: "Built on Microsoft\nAzure and Microsoft 365",
        highlightLast: 4,
        subhead:
          "GS IT migrates workloads to Microsoft Azure and Microsoft 365, and plans each move around the Microsoft licenses you already hold.",
        data: [
          {
            icon: I.pin,
            title: "UAE Regions for Data Residency",
            description:
              "Azure runs two UAE regions, UAE North in Dubai and UAE Central in Abu Dhabi, so data can stay in-country.",
          },
          {
            icon: I.card,
            title: "Licenses You Already Own",
            description:
              "Windows Server and SQL Server licenses you already hold may lower your Azure running costs. We check eligibility during assessment.",
          },
          {
            icon: I.layers,
            title: "The Right Azure Service per Workload",
            description:
              "Each workload goes to the service that fits it: virtual machines, managed databases or storage. The trade-offs are set out in writing.",
          },
        ],
        platforms: {
          strong: "Platforms and partnerships.",
          text: "GS IT is a Microsoft partner in Dubai.",
          links: [
            {
              text: "Microsoft partner in Dubai",
              href: "/microsoft-partner-dubai",
            },
          ],
          chips: [
            { text: "Microsoft Azure", href: "/azure-cloud-solutions" },
            { text: "Microsoft 365", href: "/microsoft-365" },
          ],
        },
      },
    },
    {
      type: "services",
      columns: 3,
      figures: [
        {
          value: `${portfolioFormatted.clients}+`,
          title: "Clients served",
          titleAs: "p",
          text: "Businesses across the UAE, from single offices to multi-site groups.",
        },
        {
          value: "150+",
          title: "Specialists in-house",
          titleAs: "p",
          text: "Cloud, network and security teams under one roof.",
        },
        {
          value: "98%",
          title: "Client retention",
          titleAs: "p",
          text: "Most clients stay with us after the first project.",
        },
      ],
      data: {
        tag: "Why choose us",
        heading: "Migration Experience\nYour Infrastructure Can Rely On",
        highlightLast: 5,
        subhead:
          "With dedicated cloud migration experts, GS IT brings network and server depth to each project with transparent reporting.",
        data: [
          {
            icon: I.network,
            title: "Network Engineers on the Project",
            description:
              "Our network team sizes links and VPN tunnels for replication so transfers finish on time.",
          },
          {
            icon: I.shield,
            title: "Security Team Involvement",
            description:
              "Firewall rules and identity policies for the new cloud are designed by our security staff.",
          },
          {
            icon: I.doc,
            title: "Scope Agreed Workload by Workload",
            description:
              "A written scope lists each workload with its path and cutover date before work starts.",
          },
          {
            icon: I.team,
            title: "Dubai-Based Delivery Team",
            description:
              "Our engineers can be on site for cutover nights and user testing at your Dubai premises.",
          },
          {
            icon: I.scale,
            title: "Microsoft Partner in Dubai",
            description:
              "Our cloud team works on Microsoft Azure and Microsoft 365, so your new environment is built on platforms we support.",
          },
          {
            icon: I.headset,
            title: "Post-Migration Care Under AMC",
            description:
              "Clients on an annual maintenance contract keep our engineers for monitoring after go-live.",
          },
        ],
      },
    },
    {
      type: "services",
      columns: 3,
      band: band(
        "Handling regulated or sensitive records in the UAE?",
        "Speak with our cloud team to map out clear data boundary protocols for your upcoming workload transfer.",
        "Book a consultation",
        "consult",
        "Compliance: Book a consultation",
      ),
      data: {
        tag: "Data residency & compliance",
        heading: "Built for the UAE:\nCloud Governance You Can Trust",
        highlightLast: 5,
        subhead:
          "GS IT configures your migrated workloads to support your UAE regulatory obligations. Your legal or compliance team confirms the final position.",
        data: [
          {
            icon: I.pin,
            title: "In-Country Cloud Regions",
            description:
              "Microsoft Azure regions in Dubai and Abu Dhabi keep sensitive files in-country.",
          },
          {
            icon: I.law,
            title: "Federal Data Protection Law",
            description:
              "Personal data handling is reviewed against UAE federal rules before transfer begins.",
          },
          {
            icon: I.layout,
            title: "Free Zone Regulations",
            description:
              "Specialized plans accommodate data protection laws specific to financial free zones.",
          },
          {
            icon: I.bank,
            title: "Sector Requirements",
            description:
              "We apply customized security controls for banking and healthcare cloud workloads.",
          },
          {
            icon: I.lock,
            title: "Encryption in Transit & at Rest",
            description:
              "Confidential data is encrypted and stays secure throughout the transfer and storage.",
          },
          {
            icon: I.audit,
            title: "Access & Audit Trails",
            description:
              "Role-based access and activity logging are set up before operational launch phases.",
          },
        ],
      },
    },
    {
      type: "lists",
      data: {
        tag: "Support & SLA",
        heading: "Clear Support Scope,\nBefore and After Go-Live",
        highlightLast: 4,
        subhead:
          "Support depends on where you are in the project and whether you hold a GS IT annual maintenance contract (AMC).",
        data: [
          {
            kicker: "During migration",
            title: "Project Team",
            items: [
              "Our engineers can be on site for cutover nights and user testing at your Dubai premises",
              "Each wave has agreed rollback criteria",
              "Issues found in testing are fixed before users switch",
            ],
          },
          {
            kicker: "At handover",
            title: "Your Team Takes Ownership",
            items: [
              "Runbooks and as-built documentation for your IT team",
              {
                strong: "Without an AMC",
                text: ", our scope ends at handover",
              },
              "Later requests are quoted separately",
            ],
          },
          {
            kicker: "With an AMC",
            title: "Ongoing Monitoring & Support",
            dark: true,
            items: [
              "Monitoring and support for the new cloud environment",
              {
                strong: "10-minute remote response",
                text: " on critical issues",
              },
              "Remote support available 24/7",
              "Office hours Monday to Friday, 8:30am to 5:30pm",
            ],
          },
        ],
        notes: [
          {
            strong: "Response is not resolution.",
            text: "The 10-minute figure is how quickly an engineer starts work on a critical issue. Resolution time depends on the fault and is not a fixed figure.",
          },
          {
            strong: "Full support terms",
            text: "are set out in your AMC agreement.",
            link: { text: "About IT AMC", href: "/it-amc-dubai" },
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Common Questions\non Cloud Migration Services",
    highlightLast: 4,
    faqData,
    showAllOnMobile: true, // all 10 questions on phones, no "See All" button
  },
  enquiry: {
    tag: "Get started",
    heading: "Which of your business workloads should move to the cloud first?",
    highlightLast: 7,
    intro:
      "Send us a list of your servers and core business applications. We will return an assessment with a migration path set for each one.",
    ticks: [
      "Workload Inventory & Dependency Map",
      "Migration Path per Application",
      "UAE Residency & Compliance Check",
      "Cutover & Rollback Plan",
    ],
    need: {
      title: "Helpful to have ready",
      text: "Your server list, key business applications, the end date of any hosting contract, data that must stay in the UAE, and the Microsoft or other licenses you already hold. A rough list is fine.",
    },
    stepsTitle: "What happens next",
    steps: [
      "A GS IT cloud engineer reviews your request and contacts you to fill any gaps.",
      "We assess your servers and applications, with your agreement on access.",
      "You receive the assessment with a migration path, wave plan and cost forecast. No commitment until you approve the scope.",
    ],
    legend: "What do you need?",
    tabs: [
      {
        value: "assess",
        label: "Migration assessment",
        title: "Request a migration assessment",
        pickName: "Migration assessment",
        doneName: "migration assessment",
        submitText: "Request a migration assessment",
      },
      {
        value: "project",
        label: "Migration project",
        title: "Plan your migration project",
        pickName: "Migration project",
        doneName: "migration project",
        submitText: "Plan your migration project",
      },
      {
        value: "consult",
        label: "Consultation",
        title: "Book a consultation",
        pickName: "Consultation",
        doneName: "consultation",
        submitText: "Book a consultation",
      },
    ],
    fields: [
      {
        name: "current_environment",
        label: "Where your workloads run now",
        type: "select",
        show: ["assess", "project", "consult"],
        empty: "Select",
        options: [
          "Our own server room",
          "Hosting provider or colocation",
          "Another public cloud",
          "A mix of these",
        ],
      },
      {
        name: "servers",
        label: "Number of servers",
        type: "select",
        show: ["assess", "project"],
        empty: "Not sure",
        options: ["1 to 5", "6 to 20", "21 to 50", "More than 50"],
      },
      {
        name: "data_residency",
        label: "Data must stay in the UAE?",
        type: "select",
        show: ["assess", "project"],
        empty: "Not sure",
        options: ["Yes", "No requirement"],
      },
      {
        name: "timeline",
        label: "When do you want to move?",
        type: "select",
        show: ["assess", "project", "consult"],
        empty: "Not decided",
        options: [
          "Within 3 months",
          "3 to 6 months",
          "Later this year",
          "Before a hosting renewal",
        ],
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Servers and core applications",
    messagePlaceholder:
      "List your servers and key business applications, or anything else we should know",
    page: "cloud-migration",
    formKey: "service_tabbed_enquiry",
    endpoint: "/api/lets-talk",
    submitText: "Request a migration assessment",
    sendingText: "Sending…",
    smallText:
      "A GS IT cloud engineer will review your request and reply with next steps.",
    errorText:
      "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thank you. Your request is in.",
    engineer: "cloud engineer",
    againText: "Send another request",
  },
  footNote:
    "Product and company names mentioned on this page are trademarks of their respective owners.",
};
