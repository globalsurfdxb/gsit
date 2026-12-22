// Generated word for word from the design handoff (ai-46 ganesh gsit-managed-it-handoff/pages/it-consulting.html).
import type { ManagedItPage } from "@/app/components/ManagedIt/types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { portfolioData, portfolioFormatted } from "@/app/components/common/data";

import { businessRef } from "@/app/components/common/businessSchema";
const IMG = "/assets/images/it-consulting";
const PATH = "/it-consulting";
const PAGE = `${CANONICAL_SITE}${PATH}`; // page IDs and URLs on the live domain; images stay on SITE
const TITLE = "IT Consulting Services in Dubai | IT Consulting Company | GS IT";
const DESCRIPTION =
  "IT consulting company in Dubai for IT strategy, infrastructure audits, cybersecurity and compliance reviews, cloud planning and virtual CIO advice.";
// Share title and description from the SEO handoff (og: and twitter:)
const SHARE_TITLE = "Plan Your Next IT Decision with GS IT Consulting in Dubai";
const SHARE_DESCRIPTION =
  "Book a free 30-minute call with a senior consultant. GS IT reviews your systems, security and spend, then delivers a prioritized, costed IT roadmap.";
const HERO_ALT = "IT consultant presenting a cloud architecture diagram to a client on a meeting room display"; // share image (og / twitter) and schema caption
const BANNER_ALT = "IT consultant pointing at a computer screen while reviewing plans with two colleagues in a bright office";
const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

const GRADIENTS = [
  "linear-gradient(179.92deg, rgba(17, 73, 158, 0.1) 0.07%, rgba(255, 255, 255, 0.1) 109.21%)",
  "linear-gradient(179.93deg, rgba(33, 169, 143, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.92%)",
  "linear-gradient(179.93deg, rgba(156, 203, 59, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 116.15%)",
  "linear-gradient(179.93deg, rgba(230, 62, 49, 0.1) 0.06%, rgba(255, 255, 255, 0.1) 110.4%)",
];

const FAQS = [
  {
    question: "What does an IT consultant do?",
    answer:
      "An IT consultant reviews how your technology supports the business and recommends what to change. With GS IT, that covers IT strategy and roadmaps, infrastructure audits, cybersecurity risk reviews, compliance readiness, cloud and Microsoft 365 planning, disaster recovery planning, business software advice and procurement reviews.",
  },
  {
    question: "What is the difference between IT consulting and IT support?",
    answer:
      "IT support keeps your current systems running and fixes issues as they happen. IT consulting looks ahead: it assesses where your IT stands, identifies risks and opportunities, and plans what to change. Many GS IT clients use both, with consulting setting the direction and support or outsourcing delivering it.",
    links: [{ text: "outsourcing", href: "/it-outsourcing-dubai" }],
  },
  {
    question: "Do you work with SMEs or only large companies?",
    answer:
      "Both, but our engagements are designed for small and mid-sized businesses. A focused assessment can take just a few days, and the recommendations are sized to your budget and team rather than to enterprise programs.",
  },
  {
    question: "Is the first consultation free?",
    answer:
      "Yes. The first step is a free 30-minute discovery call with a senior consultant. We discuss your goals and the decision you are facing, and recommend the right engagement, if you need one at all. There is no obligation.",
  },
  {
    question: "How long does an IT assessment take?",
    answer:
      "A focused assessment typically takes 1 to 3 days of review, depending on the number of users, sites and systems. A full strategy and roadmap engagement usually runs over a few weeks. The timeline is agreed in your proposal before work starts.",
  },
  {
    question: "What does an IT assessment usually find?",
    answer:
      "Common findings include servers and devices missing security updates, backups that have never been test-restored, unused or duplicate licenses, accounts without multi-factor authentication, single points of failure in the network or internet connection, and aging hardware with no replacement plan. Each finding is ranked by risk, with the cost and effort to fix it.",
  },
  {
    question: "What do we receive at the end of an engagement?",
    answer:
      "Depending on scope, you receive an IT assessment report with risk-scored findings, a cybersecurity risk register, a quick-win list, a three-year IT roadmap, a budget plan and a review of your providers and contracts. We present the findings to your team and agree the next steps.",
  },
  {
    question: "Are your recommendations independent?",
    answer:
      "Our recommendations are based on your business needs, not on what we sell. Where GS IT holds a partner status with a technology brand we recommend, we tell you upfront, and you are free to buy and implement through any provider.",
  },
  {
    question: "Can GS IT implement the recommendations?",
    answer:
      "Yes, if you want us to. GS IT can deliver projects, support and monitoring through its managed IT services. You can also hand the plan to your own IT team or another provider.",
  },
  {
    question: "Can you help us comply with UAE PDPL and other regulations?",
    answer:
      "Yes. We carry out gap assessments and readiness reviews against UAE PDPL, the UAE Information Assurance Standard (formerly known as the NESA standards), the DIFC and ADGM data protection rules and ISO 27001, then plan the technical controls needed. We work alongside your legal advisers and auditors, and do not provide legal advice or certification.",
  },
  {
    question: "Do you offer ongoing advisory or virtual CIO services?",
    answer:
      "Yes. Under an ongoing advisory engagement, a senior GS IT consultant acts as your virtual CIO, with regular planning sessions, budget input, project oversight and a second opinion on proposals, without the cost of a full-time hire.",
  },
  {
    question: "Can you review a proposal from another IT provider?",
    answer:
      "Yes. We review IT proposals, quotes and project plans and tell you what to question, what is missing and where there are better options. There is no obligation to use GS IT for delivery.",
  },
  {
    question: "Do you help with cloud and Microsoft 365 decisions?",
    answer:
      "Yes. We assess which workloads suit Microsoft 365 and Azure, which are better kept on premises, and how to migrate with minimal disruption, including licensing, security and backup.",
    links: [
      { text: "Microsoft 365", href: "/microsoft-365" },
      { text: "Azure", href: "/azure-cloud-solutions" },
    ],
  },
  {
    question: "Which industries do you work with?",
    answer:
      "We work with businesses across sectors in Dubai and the wider UAE. Each engagement takes account of the rules that apply to your sector and location, such as free zone data protection laws or healthcare data requirements.",
  },
  {
    question: "How much does IT consulting cost in Dubai?",
    answer:
      "Cost depends on the scope, the size of your IT environment and the depth of engagement, from a focused assessment to a full roadmap or ongoing advisory. After a free discovery call, you receive a written proposal with a fixed scope and fee.",
  },
];

export const itConsulting: ManagedItPage = {
  slug: "it-consulting",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: SHARE_TITLE,
    ogDescription: SHARE_DESCRIPTION,
    ogUrl: PAGE,
    image: `${IMG}/it-consulting-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    imageType: "image/jpeg",
    twitterTitle: SHARE_TITLE,
    twitterDescription: SHARE_DESCRIPTION,
  },
  hero: {
    tag: "IT consulting",
    heading: "IT Consulting\nServices in Dubai",
    highlightLast: 3,
    description:
      "Make your next IT decision with a clear plan. GS IT assesses your systems, security and spend, then gives you a prioritized roadmap that your team, or ours, can deliver.",
    buttons: [
      { text: "Book a free discovery call", href: "#get-a-quote", outline: false, hideUrl: true },
      { text: "Compare options", href: "#models", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Advising businesses across the UAE" },
      { value: "Free Call", desc: "30 minutes with a senior consultant" },
      { value: "1 to 3 Days", desc: "Typical assessment, sized to your setup" },
      { value: "No Lock-In", desc: "Implement with us or anyone you choose" },
    ],
    image: { src: `${IMG}/it-consulting-banner.webp`, alt: BANNER_ALT, width: 3712, height: 1530 },
    mobileImage: { src: `${IMG}/it-consulting-banner-mobile.webp`, alt: BANNER_ALT, width: 900, height: 795 },
    tabletImage: `${IMG}/it-consulting-banner-tablet.webp`,
  },
  trustedBy: [
    { src: "/assets/images/clients/tiger-group-logo.svg", alt: "Tiger Group logo" },
    { src: "/assets/images/clients/noon-minutes-logo.svg", alt: "noon Minutes logo" },
    { src: "/assets/images/clients/icbc-logo.svg", alt: "ICBC logo" },
    { src: "/assets/images/clients/innovo-logo.svg", alt: "Innovo logo" },
    { src: "/assets/images/clients/al-futtaim-logo.svg", alt: "Al-Futtaim logo" },
  ],
  sections: [
    {
      type: "intro",
      id: "overview",
      overview: {
        tag: "Overview",
        heading: "Plan First.\nThen Invest in IT.",
        highlightLast: 4,
        paragraphs: [
          {
            text: "Most IT problems in growing businesses are not caused by a single bad decision. They build up from years of quick fixes: a server bought for one project, licenses nobody reviews, security added after an incident and a cloud move that stopped halfway. The result is rising cost, hidden risk and no clear view of what to do next.",
          },
          {
            text: "IT consulting gives you that view. As your IT consultancy in Dubai, GS IT reviews your infrastructure, security, cloud and spend against your business goals, then sets out what to fix, what to change and what to leave alone, in the order that matters most. It suits growing companies without a senior IT leader, and IT managers who need an independent view to take to the board.",
          },
        ],
        images: [
          { src: `${IMG}/it-roadmap-consultation-dubai-office.webp`, alt: "IT consultant discussing an IT roadmap with a client in an office overlooking the Dubai skyline", width: 1400, height: 903 },
          { src: `${IMG}/consultant-advising-client-it-planning.webp`, alt: "IT consultant advising a business client on IT planning at a meeting table", width: 900, height: 506 },
        ],
      },
      benefits: {
        cardHeading: "h3",
        head: {
          tag: "",
          heading: "What a Clear IT Plan Changes for You",
          highlightLast: 3,
          subhead:
            "Good advice pays for itself when it stops the wrong purchase or the next outage. You get decisions you can explain to your board and act on.",
        },
        cards: [
          {
            icon: "<path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path> <circle cx=\"12\" cy=\"12\" r=\"10\"></circle>",
            title: "Clear Priorities",
            description: "Know which IT projects matter most, and which can wait.",
            gradient: GRADIENTS[0],
          },
          {
            icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"m9 12 2 2 4-4\"></path>",
            title: "Lower Risk",
            description: "Security, backup and compliance gaps found before they cost you.",
            gradient: GRADIENTS[1],
          },
          {
            icon: "<path d=\"M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z\"></path> <path d=\"M2 9v1c0 1.1.9 2 2 2h1\"></path> <path d=\"M16 11h.01\"></path>",
            title: "Controlled IT Spend",
            description: "Budget directed to what supports growth, not to habit.",
            gradient: GRADIENTS[2],
          },
          {
            icon: "<path d=\"M12 13v8\"></path> <path d=\"M12 3v3\"></path> <path d=\"M4 6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h13a2 2 0 0 0 1.152-.365l3.424-2.317a1 1 0 0 0 0-1.635l-3.424-2.318A2 2 0 0 0 17 6z\"></path>",
            title: "Plans You Can Deliver",
            description: "Costed, scheduled steps your team or ours can execute.",
            gradient: GRADIENTS[3],
          },
        ],
        outcome: {
          tag: "The Outcome",
          title: "Advice from people who also run IT",
          description:
            "GS IT engineers support, monitor and maintain client systems every day, so our recommendations reflect how technology actually performs in UAE offices.",
          badges: ["Senior-led", "Practical", "Execution-ready"],
        },
      },
    },
    {
      type: "iconGrid",
      id: "when-it-helps",
      head: {
        tag: "When It Helps",
        heading: "When to Bring In\nan IT Consultant",
        highlightLast: 3,
        subhead: "Businesses usually call us at one of these moments, when the cost of a wrong decision is highest.",
        variant: "stack",
      },
      items: [
        { icon: "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"></path> <path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"></path> <path d=\"M12 17.5v-11\"></path>", title: "IT Costs Keep Rising", text: "Spend grows every year, but nobody can show what it delivers." },
        { icon: "<path d=\"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z\"></path> <path d=\"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2\"></path> <path d=\"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2\"></path> <path d=\"M10 6h4\"></path> <path d=\"M10 10h4\"></path> <path d=\"M10 14h4\"></path> <path d=\"M10 18h4\"></path>", title: "You Are Growing or Expanding", text: "New offices, new teams or a merger that IT has to support." },
        { icon: "<rect height=\"4\" rx=\"1\" ry=\"1\" width=\"8\" x=\"8\" y=\"2\"></rect> <path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"></path> <path d=\"m9 14 2 2 4-4\"></path>", title: "An Audit Is Coming", text: "Clients, regulators or insurers are asking about security and data protection." },
        { icon: "<path d=\"M5 22h14\"></path> <path d=\"M5 2h14\"></path> <path d=\"M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22\"></path> <path d=\"M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2\"></path>", title: "Your Setup Is Aging", text: "Servers, network and devices near end of life, with no replacement plan." },
        { icon: "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path>", title: "You Are Weighing the Cloud", text: "Unsure what to move to Microsoft 365 or Azure, and what to keep." },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"M12 8v4\"></path> <path d=\"M12 16h.01\"></path>", title: "After a Security Scare", text: "A phishing attack, breach or near miss showed gaps in your defences." },
        { icon: "<path d=\"M12 17v4\"></path> <path d=\"m15.2 4.9-.9-.4\"></path> <path d=\"m15.2 7.1-.9.4\"></path> <path d=\"m16.9 3.2-.4-.9\"></path> <path d=\"m16.9 8.8-.4.9\"></path> <path d=\"m19.5 2.3-.4.9\"></path> <path d=\"m19.5 9.7-.4-.9\"></path> <path d=\"m21.7 4.5-.9.4\"></path> <path d=\"m21.7 7.5-.9-.4\"></path> <path d=\"M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7\"></path> <path d=\"M8 21h8\"></path> <circle cx=\"18\" cy=\"6\" r=\"3\"></circle>", title: "Choosing a New System", text: "An ERP, CRM or business application decision with long-term impact." },
      ],
      last: { title: "Not Sure Where to Start?", text: "Book a free 30-minute discovery call and we will tell you plainly whether you need a consultant at all.", href: "#get-a-quote" },
    },
    {
      type: "tagCards",
      id: "services",
      head: {
        tag: "Consulting Services",
        heading: "IT Consulting Services\nfor Every Major Decision",
        highlightLast: 4,
        subhead: "Engage us for one focused question or a complete review. Every service ends with written, prioritized recommendations.",
      },
      items: [
        { tag: "Strategy", title: "IT Strategy and Roadmap", description: "A three-year plan that links IT projects and budget to your business goals." },
        { tag: "Assessment", title: "IT Audit and Infrastructure Review", description: "Network, servers, devices, backups and licenses reviewed and risk-scored." },
        { tag: "Security", title: "Cybersecurity Risk Review", description: "Gaps in protection, access and backups found and ranked by risk." },
        { tag: "Compliance", title: "Compliance Readiness", description: "Gap assessments against UAE PDPL, the UAE IA Standard and ISO 27001." },
        { tag: "Cloud", title: "Cloud and Microsoft 365 Strategy", description: "What to move, what to keep on premises and how to migrate safely." },
        { tag: "Continuity", title: "Backup and Disaster Recovery Planning", description: "Recovery targets, backup design and a continuity plan you can test." },
        { tag: "Software", title: "Business Software Advisory", description: "Requirements and shortlists for ERP, CRM and line-of-business systems." },
        { tag: "Procurement", title: "IT Procurement and Contract Review", description: "Quotes, licenses and provider contracts checked before you sign." },
        {
          tag: "Explore",
          title: "Need IT Run Day to Day?",
          description: "For ongoing support rather than advice, see our IT outsourcing services. Learn more",
          isDarkTag: true,
          href: "/it-outsourcing-dubai",
        },
      ],
      box: {
        title: "How your engagement is scoped",
        text: "Before any work starts, we agree in writing:",
        checks: [
          "The business questions to answer",
          "Systems, sites and users in scope",
          "Who we interview, from leadership to users",
          "Security and compliance requirements",
          "Deliverables and presentation format",
          "Timeline and key dates",
          "Fee, agreed before work starts",
        ],
      },
      cta: {
        title: "Advice only, or advice and delivery",
        text: "Take the report to your own team or another provider, or ask GS IT to implement it. The choice stays yours.",
        button: { text: "Book a discovery call", href: "#get-a-quote" },
      },
    },
    {
      type: "tiers",
      id: "models",
      data: {
        header: {
          tag: "Engagement Options",
          heading: "Three Ways\nto Work With Us",
          highlightLast: 4,
          subhead:
            "Choose the depth of engagement that fits the decision in front of you. Every option is led by a senior consultant and ends with written recommendations.",
        },
        topBanner: {
          icon: "<circle cx=\"9\" cy=\"7\" r=\"4\"></circle><path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>",
          time: "3 options",
          description: "A focused assessment, a full strategy and roadmap, or ongoing advisory | Start small and go further only if it helps",
        },
        labels: { metric: "Typical length", approach: "How it runs" },
        priorityLevels: [
          {
            id: "high-priority",
            priorityLabel: "Recommended first step",
            title: "Focused IT Assessment",
            description: "Best when you need a clear picture fast, before a budget, audit or renewal.",
            onsiteSupportTime: "Days",
            resolutionApproachTitle: "Health check and risk report",
            resolutionApproachDesc: "Infrastructure, security and licenses reviewed, with findings ranked by risk and quick wins listed.",
          },
          {
            id: "medium-priority",
            priorityLabel: "Most complete",
            title: "Full IT Strategy",
            description: "Best for planning the next three years of IT spend and projects.",
            onsiteSupportTime: "Weeks",
            resolutionApproachTitle: "Costed, prioritised roadmap",
            resolutionApproachDesc: "Assessment, leadership interviews and a roadmap with budget, timeline and options, presented to your team.",
          },
          {
            id: "low-priority",
            priorityLabel: "Ongoing",
            title: "Advisory and Virtual CIO",
            description: "Best for growing firms that need senior IT guidance without a full-time hire.",
            onsiteSupportTime: "Monthly",
            resolutionApproachTitle: "Regular strategic reviews",
            resolutionApproachDesc: "Planning sessions, budget input, project oversight and a second opinion on proposals as decisions come up.",
          },
        ],
        disclaimer: "Scope, timeline and fee are agreed in writing before work starts. Want GS IT to deliver the plan as well? See",
        disclaimerLinks: [
          { text: "IT Outsourcing", href: "/it-outsourcing-dubai", after: " and" },
          { text: "IT AMC", href: "/it-amc-dubai", after: "." },
        ],
      },
      cta: {
        title: "Not sure which option fits?",
        text: "Tell us the decision you are facing. On a free discovery call we will recommend the smallest engagement that answers it.",
        button: { text: "Book a discovery call", href: "#get-a-quote" },
      },
    },
    {
      type: "steps",
      id: "how-it-works",
      head: {
        tag: "How It Works",
        heading: "From First Call\nto Final Roadmap",
        highlightLast: 3,
        subhead: "Every engagement follows the same structured path, so you know what happens next and what you will receive.",
        variant: "stackRule",
      },
      items: [
        { title: "Discovery Call", text: "A free 30-minute call with a senior consultant to understand your goals and the decision ahead." },
        { title: "Scope and Proposal", text: "A short written proposal with questions to answer, deliverables, timeline and fee." },
        { title: "Assessment", text: "On-site and remote review of systems, security and costs, typically 1 to 3 days depending on size." },
        { title: "Interviews", text: "Conversations with leadership and key users, so the plan reflects how your business really works." },
        { title: "Findings and Roadmap", text: "Risks ranked, options compared and a costed roadmap written in plain language." },
        { title: "Presentation and Next Steps", text: "We walk your team through the findings and agree what happens first." },
      ],
      box: {
        title: "Already Have a Proposal?",
        text: "Ask for a second opinion. We review IT proposals, quotes and plans from other providers and tell you plainly what to question.",
        button: { text: "Request a review", href: "#get-a-quote" },
        checks: [
          "Scope and pricing checked against your needs.",
          "Risks and missing items flagged.",
          "Alternatives suggested where they make sense.",
          "No obligation to use GS IT for delivery.",
        ],
      },
    },
    {
      type: "checklists",
      id: "deliverables",
      head: {
        tag: "What We Deliver",
        heading: "What You Receive",
        highlightLast: 1,
        subhead: "Every engagement ends with documents written for business owners as well as IT teams.",
      },
      fit: {
        listHeading: "h3",
        business: {
          title: "From an Assessment",
          items: [
            { title: "IT Assessment Report", description: "Findings across infrastructure, security and licenses, ranked by risk" },
            { title: "Cybersecurity Risk Register", description: "Each risk with its likelihood, impact and recommended fix" },
            { title: "Quick-Win List", description: "Low-cost changes you can make straight away" },
          ],
        },
        challenges: {
          title: "From a Strategy Engagement",
          type: "check",
          items: [
            { title: "IT Roadmap", description: "Projects sequenced over three years, with dependencies and options" },
            { title: "Budget Plan", description: "Capital and running costs by year, so finance can plan ahead" },
            { title: "Provider and Contract Review", description: "Licenses, support contracts and renewals checked for value" },
          ],
        },
        note: {
          title: "Your Report Is Yours to Use",
          description:
            "Recommendations are written so any capable team can deliver them. There is no obligation to use GS IT for implementation.",
        },
      },
    },
    {
      type: "comparison",
      id: "comparison",
      footerHeading: "h3",
      data: {
        header: {
          tag: "The Difference",
          heading: "Large Consultancy\nor GS IT Consulting?",
          highlightLast: 4,
          subhead:
            "Large advisory firms are built for enterprise-wide programmes. Most growing businesses need practical answers from people who know how the technology runs.",
        },
        columns: ["ASPECT", "LARGE CONSULTANCY", "GS IT Consulting"],
        badge: "Practical",
        highlight: { title: "GS IT Consulting", sub: "Senior advice, ready to execute" },
        ariaLabel: "Large consultancy and GS IT consulting comparison",
        rows: [
          { id: "built-for", coverageArea: "Built for", typicalITAMC: { status: "count", text: "Enterprise-wide transformation programs" }, gsIt360: { status: "covered", text: "SME and mid-market IT decisions" } },
          { id: "who", coverageArea: "Who you work with", typicalITAMC: { status: "count", text: "Large project teams" }, gsIt360: { status: "covered", text: "A small senior team you speak to directly" } },
          { id: "output", coverageArea: "Output", typicalITAMC: { status: "count", text: "Strategy and governance reports" }, gsIt360: { status: "covered", text: "Costed, prioritised roadmap in plain language" } },
          { id: "depth", coverageArea: "Hands-on depth", typicalITAMC: { status: "count", text: "Varies by engagement" }, gsIt360: { status: "covered", text: "Engineers across IT, AV, ELV and security" } },
          { id: "implementation", coverageArea: "Implementation", typicalITAMC: { status: "not-covered", text: "Often handed to another provider" }, gsIt360: { status: "covered", text: "Optional delivery by GS IT" } },
          { id: "size", coverageArea: "Engagement size", typicalITAMC: { status: "count", text: "Sized for large budgets and timelines" }, gsIt360: { status: "covered", text: "From a focused assessment of a few days" } },
          { id: "local", coverageArea: "Local context", typicalITAMC: { status: "count", text: "Global frameworks applied locally" }, gsIt360: { status: "covered", text: "UAE regulations and Dubai office setups" } },
          { id: "after", coverageArea: "After the report", typicalITAMC: { status: "count", text: "New engagement for follow-up" }, gsIt360: { status: "covered", text: "Optional ongoing advisory and reviews" } },
        ],
        footers: {
          left: {
            title: "Large consultancy: enterprise scale",
            description: "The right choice for organization-wide transformation, regulated group audits and board-level programs.",
          },
          right: {
            title: "GS IT: practical and execution-ready",
            description: "Best when you need clear answers on infrastructure, security, cloud and spend, and a plan your team can deliver.",
          },
        },
      },
    },
    {
      type: "team",
      id: "why-gs-it",
      head: {
        tag: "Why Choose GS IT",
        heading: "Advice Grounded in\nHow IT Really Runs",
        highlightLast: 4,
        subhead: `GS IT has supported UAE businesses for ${portfolioData.years}+ years. Our consultants draw on 75+ engineers across IT, AV, ELV and security, so every recommendation is tested against real-world delivery.`,
      },
      // Icons are Lucide names matching the handoff's inline SVGs
      teams: [
        { id: "senior-led", title: "Senior-Led Engagements", description: "Experienced consultants lead your engagement from first call to final presentation", icon: "UserCheck" },
        { id: "needs-first", title: "Needs Before Products", description: "Recommendations based on your goals, with any partner status disclosed upfront", icon: "Scale" },
        { id: "every-layer", title: "IT, AV, ELV and Security", description: "One review across every layer of technology in your office", icon: "Layers" },
        { id: "uae-context", title: "UAE Regulatory Context", description: "Familiar with UAE PDPL, the UAE IA Standard and free zone data rules", icon: "Landmark" },
        { id: "costed", title: "Costed, Sequenced Advice", description: "Every recommendation comes with cost, effort and order, not generic best practice", icon: "ListChecks" },
        { id: "delivery", title: "Delivery When You Need It", description: "GS IT can implement, support and monitor what we recommend", icon: "Handshake" },
      ],
      accreditation: {
        title: "Key accreditations",
        subtitle: "Authorized partner and certified across the platforms we maintain for you.",
      },
    },
    {
      type: "reviews",
      id: "reviews",
      head: { tag: "Client Reviews", heading: `Trusted by\n${portfolioFormatted.clients}+ Dubai Businesses`, highlightLast: 3, subhead: "" },
    },
    {
      type: "related",
      id: "related",
      head: {
        tag: "Related Services",
        heading: "Put Your Plan\nInto Action",
        highlightLast: 2,
        subhead: "GS IT managed services can deliver, support and monitor what your roadmap recommends.",
      },
      items: [
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"></path> <path d=\"M16 3.13a4 4 0 0 1 0 7.75\"></path>", title: "IT Outsourcing", href: "/it-outsourcing-dubai" },
        { icon: "<path d=\"M12 12h.01\"></path> <path d=\"M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2\"></path> <path d=\"M22 13a18.15 18.15 0 0 1-20 0\"></path> <rect height=\"14\" rx=\"2\" width=\"20\" x=\"2\" y=\"6\"></rect>", title: "IT AMC Services", href: "/it-amc-dubai" },
        { icon: "<path d=\"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2\"></path>", title: "24/7 IT Monitoring (NOC)", href: "/24-7-it-monitoring-noc-dubai" },
        { icon: "<path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\"></path> <path d=\"M21 16v2a4 4 0 0 1-4 4h-5\"></path>", title: "On-Call and 24/7 IT Support", href: "/oncall-it-support-dubai" },
        { icon: "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"></path> <circle cx=\"9\" cy=\"7\" r=\"4\"></circle> <polyline points=\"16 11 18 13 22 9\"></polyline>", title: "Resident and On-Site Engineers", href: "/resident-it-engineer-amc" },
        { icon: "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"></path> <path d=\"M15 18H9\"></path> <path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"></path> <circle cx=\"17\" cy=\"18\" r=\"2\"></circle> <circle cx=\"7\" cy=\"18\" r=\"2\"></circle>", title: "IT Relocation", href: "/it-relocation" },
        { icon: "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"></path> <path d=\"m9 12 2 2 4-4\"></path>", title: "Cybersecurity Solutions", href: "/cyber-security-solutions-dubai" },
        { icon: "<path d=\"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z\"></path>", title: "Cloud Solutions", href: "/cloud-and-ai-solutions" },
      ],
    },
    {
      type: "faq",
      id: "faq",
      head: { tag: "FAQs", heading: "Questions About IT Consulting", highlightLast: 0, subhead: "" },
      items: FAQS,
    },
    {
      type: "callback",
      id: "get-a-quote",
      // Same call-back photo as IT Outsourcing (the handoff copies it into both folders)
      image: "/assets/images/it-outsourcing-dubai/it-team-cta-background.webp",
      imageRatio: 0.46,
      mobileImage: `/assets/images/it-outsourcing-dubai/it-team-cta-background-mobile.webp`,
      mobileImageRatio: 1.02,
      imageAlt: "IT team working on laptops in a bright open-plan office as a colleague points to a screen",
      tag: "Get Started",
      heading: "Make Your Next IT Decision\nWith a Clear Plan.",
      highlightLast: 4,
      text: "Free 30-minute discovery call · Senior consultant · Written, prioritized recommendations",
      // button: { text: "Book a free strategy session", href: "#cb-name" }, // Hidden: the form beside this section is the only action
      form: {
        title: "Request a Call Back",
        subtitle: "Tell us about your business and the IT decision you are facing.",
        submitText: "Request Call Back",
        fields: [
          { name: "name", label: "Name", type: "text", required: true, autoComplete: "name", half: true },
          { name: "company", label: "Company", type: "text", autoComplete: "organization", half: true },
          { name: "phone", label: "Phone number", type: "tel", required: true, autoComplete: "tel", half: true },
          { name: "email", label: "Work email", type: "email", required: true, autoComplete: "email", half: true },
          {
            name: "requirement",
            label: "Requirement Details",
            type: "textarea",
            rows: 4,
            placeholder: "Number of users and sites, your current IT setup, and the decision or problem you want advice on",
          },
        ],
      },
    },
  ],
  // The ProfessionalService block is printed site-wide by the shared layout (BusinessJsonLd); these blocks point at it with businessRef
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${CANONICAL_SITE}/#website`,
        url: `${CANONICAL_SITE}/`,
        name: "GS IT",
        publisher: businessRef,
      },
      about: { "@id": `${PAGE}#service` },
      mainEntity: { "@id": `${PAGE}#service` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${PAGE}#primaryimage`,
        url: `${SITE}${IMG}/it-consulting-og.jpg`,
        width: 1200,
        height: 630,
        caption: HERO_ALT,
      },
      breadcrumb: { "@id": `${PAGE}#breadcrumb` },
      publisher: businessRef,
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${PAGE}#service`,
      name: "IT Consulting Services in Dubai",
      alternateName: "IT Consultancy in Dubai",
      serviceType: "IT consulting",
      category: "IT strategy and advisory",
      description:
        "GS IT advises UAE businesses on IT strategy and roadmaps, infrastructure audits, cybersecurity risk reviews, compliance readiness against UAE PDPL, the UAE IA Standard and ISO 27001, cloud and Microsoft 365 strategy, disaster recovery planning, business software advisory and IT procurement reviews.",
      url: PAGE,
      image: `${SITE}${IMG}/it-consulting-og.jpg`,
      mainEntityOfPage: { "@id": `${PAGE}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      audience: { "@type": "BusinessAudience", audienceType: "Small and mid-sized businesses and IT managers in the UAE" },
      isRelatedTo: [
        { "@type": "Service", name: "IT Outsourcing", url: `${CANONICAL_SITE}/it-outsourcing-dubai` },
        { "@type": "Service", name: "IT AMC Services", url: `${CANONICAL_SITE}/it-amc-dubai` },
        { "@type": "Service", name: "24/7 IT Monitoring (NOC)", url: `${CANONICAL_SITE}/24-7-it-monitoring-noc-dubai` },
        { "@type": "Service", name: "Cybersecurity Solutions", url: `${CANONICAL_SITE}/cyber-security-solutions-dubai` },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "IT consulting services",
        itemListElement: [
          ["IT Strategy and Roadmap", "A three-year plan that links IT projects and budget to your business goals."],
          ["IT Audit and Infrastructure Review", "Network, servers, devices, backups and licenses reviewed and risk-scored."],
          ["Cybersecurity Risk Review", "Gaps in protection, access and backups found and ranked by risk."],
          ["Compliance Readiness", "Gap assessments against UAE PDPL, the UAE IA Standard and ISO 27001."],
          ["Cloud and Microsoft 365 Strategy", "What to move, what to keep on premises and how to migrate safely."],
          ["Backup and Disaster Recovery Planning", "Recovery targets, backup design and a continuity plan you can test."],
          ["Business Software Advisory", "Requirements and shortlists for ERP, CRM and line-of-business systems."],
          ["IT Procurement and Contract Review", "Quotes, licenses and provider contracts checked before you sign."],
          ["Advisory and Virtual CIO", "Planning sessions, budget input, project oversight and a second opinion on proposals as decisions come up."],
        ].map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "IT Consulting Services in Dubai", item: PAGE },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE}#faq`,
      url: PAGE,
      isPartOf: { "@id": `${PAGE}#webpage` },
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ],
};
