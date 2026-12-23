import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// From the Microsoft Perception handoff (gsit-microsoft-perception-update, microsoft-perception.html), word for word.
import type { MicrosoftPageData } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";

// Canonical and schema links on the live domain; images stay on SITE, where the files are served
const URL = `${CANONICAL_SITE}/microsoft-perception`;
const HERO_ALT = "Security lead reviewing red, blue and green agent teams linked to one approval step on a monitor";
const DESCRIPTION =
  "Microsoft Perception in Dubai: AI agents that test, investigate and fix security gaps, with your approval. Setup and cost control for UAE teams by GS IT.";

// Card icons from the handoff (shared by the product and "works with" cards)
const shield = '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"></path>';
const target = '<circle cx="12" cy="12" r="8"></circle><circle cx="12" cy="12" r="4"></circle><path d="M12 12l6-4"></path>';
const sparkle =
  '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"></path><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"></path>';
const doc = '<path d="M7 3h7l5 5v13H7z"></path><path d="M14 3v5h5M10 13h6M10 17h6"></path>';
const person = '<circle cx="12" cy="8" r="4"></circle><path d="M4 21c1-4 4-6 8-6s7 2 8 6"></path>';
const grid =
  '<rect x="4" y="4" width="7" height="7" rx="1.5"></rect><rect x="13" y="4" width="7" height="7" rx="1.5"></rect><rect x="4" y="13" width="7" height="7" rx="1.5"></rect><rect x="13" y="13" width="7" height="7" rx="1.5"></rect>';

export const page: MicrosoftPageData = {
  slug: "microsoft-perception",
  seo: {
    title: "Microsoft Perception in Dubai | AI Security Agents | GS IT",
    description: DESCRIPTION,
    ogTitle: "Microsoft Perception in Dubai | GS IT",
    ogDescription: DESCRIPTION,
    // Share image: the page's mobile banner (cropped from the handoff banner, as on the other Microsoft product pages)
    image: "/assets/images/microsoft/microsoft-perception-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt: HERO_ALT,
  },
  // Schema from the handoff: Product, FAQPage (questions follow the visible FAQ) and BreadcrumbList
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Microsoft Perception",
      brand: {
        "@type": "Brand",
        name: "Microsoft",
      },
      category: "Security software",
      description: DESCRIPTION,
      url: URL,
      image: `${SITE}/assets/images/microsoft/microsoft-perception-banner.jpeg`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Microsoft",
          item: `${CANONICAL_SITE}/microsoft-partner-dubai`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Microsoft security",
          item: `${CANONICAL_SITE}/microsoft-365-security`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Microsoft Perception",
          item: URL,
        },
      ],
    },
  ],
  heroPhoto: true, // full-width photo banner
  heroOverlay: true, // white fade on the left, behind the copy
  hero: {
    tag: "Microsoft Perception",
    heading: "Microsoft Perception in Dubai\nAI agents for security operations",
    highlightLast: 5,
    description:
      "Microsoft Perception, first shown as Project Perception, puts teams of AI agents to work inside the Microsoft Defender portal. They look for weak points, investigate alerts and recommend fixes, and your team approves the critical actions. It needs Microsoft 365 E5 or E7. GS IT checks your licences, sets it up and keeps the spend under control.",
    backgroundImage: "/assets/images/microsoft/microsoft-perception-banner.jpeg",
    backgroundImageAlt: HERO_ALT,
    mobbanner: "/assets/images/microsoft/microsoft-perception-mob-banner.jpeg",
    buttons: [
      {
        text: "See the products",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#products",
        hideUrl: true,
      },
      {
        text: "Request a review",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=review&src=Hero%3A+Request+a+review",
        hideUrl: true,
      },
    ],
    points: [
      { value: "3 teams", desc: "of AI agents: red, blue and green" },
      { value: "E5 or E7", desc: "licence needed to use it" },
      { value: "Pay as you go", desc: "billing, with a budget you set" },
    ],
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "What Perception does",
        heading: "Agents do the legwork,\nyour team makes the call",
        highlightLast: 5,
        subhead:
          "Attackers move faster than most teams can read alerts. Perception hands the repeat work to agents that share what they find, and keeps people in charge of what happens next.",
        data: [
          {
            variant: "light",
            big: "Red, blue, green",
            title: "Three teams that hand work to each other",
            dim: "One playbook from finding to fix",
            text: [
              "Red agents look for ways in, blue agents investigate threats and green agents plan the repair. A finding from one team becomes a task for the next.",
            ],
          },
          {
            variant: "light",
            title: "Alerts sorted with the reasoning shown",
            dim: "Triage in the Defender queue",
            text: [
              "The Triage Agent gives each alert it covers a verdict and explains why, so analysts can check the evidence before they act.",
            ],
          },
          {
            variant: "dark",
            title: "Nothing critical runs without a yes",
            dim: "Approvals, roles and logs",
            text: [
              "Agents run with limited permissions and ask before high-impact actions.",
              "You can reject a step, redirect a session or stop it, and every action is logged.",
            ],
          },
        ],
      },
    },
    {
      type: "products",
      id: "products",
      data: {
        tag: "What is included",
        heading: "The agents, the playbooks\nand the controls around them",
        highlightLast: 5,
        subhead:
          "Perception opens from its own menu in the Microsoft Defender portal. You choose which agents to switch on.",
        // No buttons on these cards in the handoff: each closes with its status line
        data: [
          {
            id: "perception-blue",
            icon: shield,
            kicker: "Blue team",
            title: "Detection and investigation agents",
            lead: "The first pass on alerts and incidents, ready for an analyst to check.",
            points: [
              "Alert triage, with a verdict and the reasoning",
              "Attack investigation across related alerts",
              "Detection authoring for new rules",
              "Threat Intelligence Agent for context on attackers",
            ],
            licence: { label: "Status", text: "Generally available." },
          },
          {
            id: "perception-red",
            icon: target,
            kicker: "Red team",
            title: "Attack simulation agents",
            lead: "A look at your environment the way an attacker would see it.",
            points: [
              "Recon Agent for attack paths and choke points",
              "Excess permissions and weak configurations flagged",
              "Web App Pen Test Agent for apps you authorise",
              "Extra setup needed after Perception is switched on",
            ],
            licence: {
              label: "Status",
              text: "Recon Agent is generally available. Web App Pen Test Agent is in preview.",
            },
          },
          {
            id: "perception-green",
            icon: sparkle,
            kicker: "Green team",
            title: "Risk reduction agents",
            lead: "A ranked list of what to fix first, and a plan for fixing it.",
            points: [
              "Posture Prioritization Agent ranks weak points by real risk",
              "Risk Reduction Agent plans and tracks the fix",
              "Identity Risk Reduction Agent for sign-in gaps",
              "Coverage across Azure, AWS and Google Cloud",
            ],
            licence: {
              label: "Status",
              text: "Posture Prioritization is generally available. The two risk reduction agents are in preview.",
            },
          },
          {
            id: "perception-playbooks",
            icon: doc,
            kicker: "Workflows",
            title: "Playbooks and chat",
            lead: "Repeatable workflows that bring the right agents to one goal.",
            points: [
              "Ready-made playbooks for common security goals",
              "Requests in plain English through chat",
              "Manual runs, with automation rules on some playbooks",
              "Sessions you can review, redirect or stop",
            ],
            licence: { label: "Where", text: "Inside the Microsoft Defender portal." },
          },
          {
            id: "perception-controls",
            icon: person,
            kicker: "Governance",
            title: "Permissions, budgets and audit",
            lead: "The settings that decide what agents can see, do and spend.",
            points: [
              "Access follows your Defender roles",
              "Approval before high-impact actions",
              "A log of every agent action",
              "Cost estimator, budgets and a usage dashboard",
            ],
            licence: {
              label: "Setup",
              text: "Needs a Security Administrator and Defender role-based access switched on.",
            },
            wide: true, // full width, as in the handoff
          },
        ],
      },
    },
    {
      type: "options",
      data: {
        tag: "Pricing model",
        heading: "How Perception is billed,\nand how we keep it in check",
        highlightLast: 7,
        subhead:
          "Perception is billed by usage, not per user. We estimate the cost before you start and review it every month.",
        data: [
          {
            kicker: "Licence",
            title: "Microsoft 365 E5 or E7",
            text: "Your tenant needs one of these plans before Perception appears in the Defender portal.",
          },
          {
            kicker: "Usage",
            title: "Pay as you go",
            text: "You pay for the work agents do. If pay as you go is off, Perception does not run.",
          },
          {
            kicker: "Commitment",
            title: "AI Flex Plan",
            text: "One commitment for one or three years, shared across eligible Microsoft AI services.",
          },
          {
            kicker: "GS IT",
            title: "Budget set before go-live",
            text: "We run the cost estimate with you, set the budget and check spend against results.",
          },
        ],
        columns: 4,
        buttons: [
          {
            text: "Get a cost estimate",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=quote&src=Billing%3A+Get+a+cost+estimate",
            hideUrl: true,
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "Rolled out in stages\nyour team can absorb",
        highlightLast: 4,
        subhead:
          "Security changes how people work, so every step is tested on a small group before it reaches everyone. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
        data: [
          { title: "Check", text: "Licences, Defender roles and which security products are live." },
          { title: "Estimate", text: "Expected usage and a monthly budget, agreed before anything runs." },
          { title: "Set up", text: "Agents, permissions and approvals configured in the Defender portal." },
          { title: "Pilot", text: "One or two low-risk playbooks, with every result checked by a person." },
          { title: "Review", text: "Spend, results and permissions reviewed before more agents are added." },
        ],
      },
    },
    {
      type: "services",
      columns: 4,
      data: {
        tag: "Works with",
        heading: "Perception works best\nalongside these",
        highlightLast: 2,
        subhead: "Microsoft security products share signals. Each one makes the others more accurate.",
        data: [
          {
            icon: shield,
            title: "Microsoft Defender",
            description: "Threat protection for devices, email, identities and apps.",
            link: { text: "Learn more", href: "/microsoft-defender" },
          },
          {
            icon: target,
            title: "Microsoft Sentinel",
            description: "Cloud SIEM that correlates logs from every system.",
            link: { text: "Learn more", href: "/microsoft-sentinel" },
          },
          {
            icon: sparkle,
            title: "Microsoft Security Copilot",
            description: "AI agents and assistance across the security stack.",
            link: { text: "Learn more", href: "/microsoft-copilot-for-security" },
          },
          {
            icon: grid,
            title: "All Microsoft security products",
            description: "Compare the full range and what each licence includes.",
            link: { text: "Learn more", href: "/microsoft-365-security" },
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Microsoft Perception\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is Microsoft Perception the same as Project Perception?",
        answer:
          "Yes. Microsoft introduced it as Project Perception in July 2026. It became generally available as Microsoft Perception at Microsoft Ignite in November 2026. Some agents are still in preview, and Microsoft continues to add more.",
      },
      {
        question: "How is Perception different from Security Copilot?",
        answer:
          "Security Copilot is an assistant that answers questions, summarises incidents and drafts queries for your analysts. Perception coordinates teams of agents that carry out security work through playbooks. Microsoft describes them as complementary and prices them separately.",
        links: [{ text: "Security Copilot", href: "/microsoft-copilot-for-security" }],
      },
      {
        question: "Which licence do we need for Microsoft Perception?",
        answer:
          "Microsoft lists Microsoft 365 E5 or E7 as the requirement, and usage is billed on top. You also need a Security Administrator to complete setup and Defender role-based access active on at least one product. We check all three first.",
      },
      {
        question: "Can the agents make changes without our approval?",
        answer:
          "Agents ask for approval before high-impact actions, and your administrators decide who can run them and what they can access. Your team can reject a step or stop a session. We suggest starting with low-risk playbooks and widening the scope slowly.",
      },
      {
        question: "Where is Perception data stored for a UAE company?",
        answer:
          "You cannot choose the region. Microsoft uses the same geography as your Security Copilot workspace where supported, or the closest supported one to your Defender location. Data may be processed elsewhere when capacity is short. We confirm the location with you before setup.",
      },
      {
        question: "Do we still need Microsoft Defender and Sentinel?",
        answer:
          "Yes. Perception works on the signals those products collect, and it runs inside the Defender portal. The better Defender is set up, the more the agents have to work with. Sentinel data can be included or left out during setup.",
      },
    ],
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Perception rollout\nwith a security specialist",
    highlightLast: 4,
    steps: [
      "Tell us your users, current plan and what you need.",
      "We review what you own and what is switched on.",
      "You get a plan with licences, scope and quote.",
    ],
    note: "",
    glance: {
      strong: "Microsoft Solutions Partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. See every product on our Microsoft security page.`,
      links: [{ text: "Microsoft security page", href: "/microsoft-365-security" }],
    },
    legend: "What do you need?",
    // No product field in this form (the handoff has none), so the tabs carry no modelField
    tabs: [
      {
        value: "review",
        label: "Review",
        title: "Request a Perception review",
        pickName: "Review",
        doneName: "review",
      },
      {
        value: "quote",
        label: "New licences",
        title: "Request a Perception quote",
        pickName: "New licences",
        doneName: "new licences",
      },
      {
        value: "renewal",
        label: "Renewal or add users",
        title: "Renew or change licences",
        pickName: "Renewal or add users",
        doneName: "renewal or add users",
      },
    ],
    fields: [
      {
        name: "users",
        label: "Number of users",
        type: "select",
        show: ["review", "quote", "renewal"],
        empty: "Select",
        options: ["Up to 25", "26 to 100", "101 to 300", "301 to 1,000", "Over 1,000"],
      },
      {
        name: "current_plan",
        label: "Current Microsoft 365 plan",
        type: "select",
        show: ["review", "quote", "renewal"],
        empty: "Select",
        options: [
          "Business Basic",
          "Business Standard",
          "Business Premium",
          "Microsoft 365 E3",
          "Microsoft 365 E5",
          "Microsoft 365 E7",
          "Mixed or not sure",
        ],
      },
      {
        name: "renewal_date",
        label: "Next renewal date",
        type: "month",
        show: ["renewal"],
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "Devices, systems, deadlines, audit requirements",
    page: "microsoft-perception",
    endpoint: "/api/lets-talk",
    submitText: "Send request",
    sendingText: "Sending…",
    smallText: "A GS IT Microsoft specialist will review your request and reply with next steps.",
    errorText: "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thank you. Your request is in.",
    engineer: "Microsoft specialist",
    againText: "Send another request",
  },
  footNote:
    "Microsoft, Microsoft 365, Azure, Microsoft Defender, Microsoft Entra, Microsoft Intune, Microsoft Perception, Microsoft Purview, Microsoft Sentinel, Copilot, Teams, Windows and Windows 365 are trademarks of the Microsoft group of companies.",
};
