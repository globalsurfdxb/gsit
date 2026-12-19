// Generated word for word from the design handoff (ai50-ganesh-gsit-cloud-ai-handoff/pages/ai-agents-automation.html).
// The hero, security and integrations illustrations are the handoff's inline SVG / markup (AiArt.tsx).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CONTACTS, ROBOTS } from "../shared/it-infrastructure-shared";

const START = "#enquiry";
const IMG = "/assets/images/ai-agents-automation";
const SLUG = "ai-agents-automation";
const TITLE = "AI Agent Development Services Dubai & UAE | AI Agents & Automation | GS IT";
const OG_TITLE = "AI Agents & Automation Services in Dubai | GS IT";
const DESCRIPTION =
  "AI agent development services in Dubai and across the UAE. GS IT plans, builds and supports AI agents and workflow automation that connect to the systems you already use.";
const OG_DESCRIPTION =
  "Workflow automation, document processing and AI agents that connect to your existing systems, delivered and supported by GS IT across the UAE.";
const OG_ALT = "AI agents and automation services in Dubai by GS IT";
const HERO_ALT = "An AI automation hub connecting finance, sales, documents, email, HR and helpdesk applications";

// 24×24 icons from the design (inner markup, rendered by LucideIcon)
const CHECK = '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.8 2.8L16 9.6"/>';
const SHIELD = '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/>';

// Department tab: a navy card with the department's icon, name and line, then its three use cases
const dept = (label: string, icon: string, text: string, uses: string[]) => ({
  label,
  items: [{ icon, title: label, description: text, dark: true }, ...uses.map((u) => ({ icon: CHECK, title: u, description: "" }))],
});

export const aiAgentsAutomation: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_US",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: `${IMG}/ai-agents-automation-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: OG_ALT,
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: { 
    tag: "AI agent development company · Dubai & UAE",
    heading: "AI Agents & Automation\nServices in Dubai",
    highlightLast: 3,
    description:
      "GS IT delivers AI agent development services in Dubai with automation solutions customized to your business processes and existing applications.",
    buttons: [
      { text: "Book a consultation", href: START, outline: false },
      { text: "View our services", href: "#services", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Delivering IT in the UAE" },
      { value: "1,500+", desc: "UAE clients" },
      { value: "150+", desc: "IT specialists" },
      { value: "98%", desc: "Client retention" },
    ],
    // Not shown: the handoff's inline "agent hub" SVG (AiArt.tsx) replaces the hero photo
    image: { src: `${IMG}/ai-agents-automation-og.jpg`, alt: HERO_ALT, width: 1200, height: 630 },
  },
  sections: [
    {
      id: "benefits",
      type: "cards",
      variant: "caps",
      head: {
        tag: "Business benefits",
        heading: "Smoother Operations\nWith Less Manual Effort",
        highlightLast: 4,
        subhead: "Well-designed automation can shorten turnaround times and give teams clearer visibility of work in progress.",
      },
      items: [
        { icon: '<path d="M4 6h10M4 12h7M4 18h5"/><path d="m15 15 2 2 4-4"/>', title: "Reduced Manual Work", text: "Free up staff time by automating repetitive administrative tasks." },
        { icon: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>', title: "Timely Approvals", text: "Business requests progress with fewer delays and manual follow-ups." },
        { icon: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2 2 4-4"/>', title: "Accurate Records", text: "Maintain consistent business records with fewer data entry errors." },
        { icon: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>', title: "After-Hours Responses", text: "Customer assistance remains available beyond regular working hours." },
        { icon: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', title: "Request Tracking", text: "Clear visibility into ongoing requests and pending actions across teams." },
        { icon: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>', title: "Capacity to Scale", text: "Handle growing business demands without a proportional rise in manual work." },
      ],
    },
    {
      id: "services",
      type: "choices",
      columns: 3,
      head: {
        tag: "Our services",
        heading: "AI Agents & Automation\nDesigned, Built & Supported",
        highlightLast: 4,
        subhead: "Whether introducing AI assistants or automating recurring tasks, businesses can rely on our technical expertise and support.",
      },
      groups: [
        {
          items: [
            { icon: '<rect x="3" y="4" width="6" height="6" rx="1.5"/><rect x="15" y="14" width="6" height="6" rx="1.5"/><path d="M9 7h5a3 3 0 0 1 3 3v4"/>', title: "Workflow Automation", text: { text: "Manage recurring business tasks more efficiently through workflow automation." }, checks: [{ text: "From request submission to approval" }] },
            { icon: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 3V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-3h-6a2 2 0 0 1-2-2v-1"/>', title: "AI Chatbots & Customer Support", text: { text: "Responsive AI agents extend the reach of your customer service team." }, checks: [{ text: "Handle inquiries, bookings and follow-ups." }] },
            { icon: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>', title: "Document & Email Automation", text: { text: "Spend less time sorting and processing incoming business information." }, checks: [{ text: "Data capture across emails and documents" }] },
            { icon: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>', title: "AI Knowledge Assistants", text: { text: "Company knowledge becomes more accessible through AI-powered assistance." }, checks: [{ text: "Answers to everyday workplace queries" }] },
            { icon: '<path d="M3 3v18h18"/><path d="M8 17v-3M12 17v-6M16 17V9M20 17V6"/><path d="m7 10 4-4 3 3 6-5"/>', title: "Automated Reporting", text: { text: "Routine reports reach the relevant teams with minimal manual preparation." }, checks: [{ text: "Schedule reports across departments." }] },
            { icon: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z"/><path d="M12 18v4"/>', title: "AI & Business Application Integration", text: { text: "We bring AI functionality into the software your business already uses." }, checks: [{ text: "AI-enabled CRM and productivity tools" }] },
          ],
        },
      ],
    },
    {
      id: "use-cases",
      type: "grid",
      columns: 4,
      head: {
        tag: "Use cases",
        heading: "Intelligent Automation\nAcross Departments",
        highlightLast: 2,
        subhead: "Explore where AI can assist with the responsibilities handled by different teams.",
      },
      items: [],
      tabs: [
        dept("Finance & Accounts", '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9h.01M18 15h.01"/>', "Reduce the administrative effort involved in managing financial records and transactions.", [
          "Automated invoice data extraction for staff review",
          "Assistance with transaction matching and discrepancy identification",
          "Scheduled reminders notify customers about overdue invoices",
        ]),
        dept("Human Resources", '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/>', "Routine HR processes become easier to manage through intelligent automation.", [
          "Onboarding checklists start once a new hire is approved",
          "Leave requests follow your approval chain and update balances",
          "AI summarizes resumes while hiring decisions stay with recruiters",
        ]),
        dept("Sales", '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>', "Give sales teams more time to build customer relationships and pursue opportunities.", [
          "Automated lead assignment based on business requirements",
          "Reminders prompt follow-up on open opportunities",
          "AI-assisted CRM updates using customer correspondence",
        ]),
        dept("Customer Service", '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2" y="14" width="4" height="6" rx="1.5"/><rect x="18" y="14" width="4" height="6" rx="1.5"/>', "Automated assistance helps support teams manage incoming customer requests.", [
          "Assistants share order status directly from your order system",
          "Routing rules tag inquiries by topic and send them to the right queue",
          "Escalated cases arrive with a summary of the conversation",
        ]),
        dept("Operations & Administration", '<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M9 2h6v4H9zM8 11h8M8 15h5"/>', "Keep everyday business activities organized with less manual coordination.", [
          "Weekly reports compile figures from connected systems",
          "Task reminders reach assigned owners before deadlines",
          "Contract renewal dates trigger alerts to the responsible team",
        ]),
        dept("IT & Helpdesk", '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4M9 10l2 2 4-4"/>', "Automation reduces the workload associated with routine IT support requests.", [
          "Software access requests go to the relevant manager for approval",
          "Classification rules sort tickets by issue type and assign support groups",
          "An IT assistant guides employees through password resets",
        ]),
        dept("Procurement", '<path d="M3 4h2l2.5 11h11L21 7H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>', "Improve consistency in purchasing processes and supplier management.", [
          "Quotation comparisons show price and delivery terms side by side",
          "Supplier onboarding collects license and bank details for verification",
          "Purchase requests route to approvers based on value and budget",
        ]),
      ],
    },
    {
      id: "integrations",
      type: "intro",
      layout: "split",
      head: {
        tag: "Integrations",
        heading: "Connecting AI With\nYour Business Applications",
        highlightLast: 3,
        subhead: "Our solutions complement your existing IT environment through integrations with supported business applications.",
      },
      image: {
        src: `${IMG}/ai-agents-automation-og.jpg`, // not shown: the application categories panel (AiArt.tsx) replaces it; alt is its label
        alt: "Common application categories: Accounting, ERP, CRM, Helpdesk, Email & Calendar, Document Management, HR & Payroll and Collaboration Tools",
        width: 1200,
        height: 630,
      },
      paragraphs: [
        "Available APIs and connectors enable integration with supported business applications.",
        "Information can flow between connected applications with less manual intervention.",
        "Introduce new automation capabilities while retaining compatible business software.",
        "Controlled access to business information based on authorized user permissions.",
      ],
    },
    {
      id: "security",
      type: "deliver",
      head: {
        tag: "Security & oversight",
        heading: "Control Stays With Your Team",
        highlightLast: 3,
        subhead: "Data protection and operational accountability are important considerations in responsible AI agent use.",
      },
      card: {
        icon: SHIELD, // not shown: the shield illustration (AiArt.tsx) replaces the chip
        title: "AI solutions are configured with appropriate access permissions and approval mechanisms.",
        muted: "",
        text: "Available controls depend on the platform selected and are confirmed before deployment.",
      },
      caption: "",
      steps: [
        { icon: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><path d="m17 11 2 2 4-4"/>', meta: "", title: "Human Oversight", text: "Payments or access changes can wait for approval from an authorized person." },
        { icon: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', meta: "", title: "Controlled Data Access", text: "Access to business information follows configured platform permissions." },
        { icon: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', meta: "", title: "Activity Monitoring", text: "Available activity logs help teams monitor automated actions and system changes." },
        { icon: '<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>', meta: "", title: "Testing Before Deployment", text: "We test configured tools against representative business scenarios before going live." },
        { icon: SHIELD, meta: "", title: "Data Protection & Residency", text: "Data handling and storage needs are reviewed against supported platform capabilities." },
        { icon: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', meta: "", title: "Ongoing Performance Review", text: "Regular reviews help identify opportunities to improve solution performance." },
      ],
    },
    {
      id: "implementation",
      type: "steps",
      plain: true,
      head: {
        tag: "Implementation",
        heading: "Structured Deployment & Support",
        highlightLast: 3,
        subhead: "Each stage ends with a defined deliverable that your team can review.",
      },
      items: [
        { number: "01", title: "Consultation & Assessment", description: "We review workflows and identify those suited to automation." },
        { number: "02", title: "Solution Design", description: "A design document defines the workflow scope and approval rules." },
        { number: "03", title: "Development & Integration", description: "Our engineers build the solution and connect it to the required applications." },
        { number: "04", title: "Testing & Deployment", description: "Sample cases or a limited pilot validate behavior before wider rollout." },
        { number: "05", title: "Training & Ongoing Support", description: "After training, support continues under an IT AMC or agreed plan.", links: [{ text: "IT AMC", href: "/it-amc-dubai" }] },
      ],
    },
    {
      id: "why",
      type: "grid",
      columns: 4,
      tint: true,
      head: {
        tag: "Why GS IT",
        heading: "What Sets Our Approach Apart",
        highlightLast: 2,
        subhead: "Years of supporting businesses across the UAE have given us an understanding of their IT environments and operational needs.",
      },
      items: [
        { icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', title: "Goal-Focused Consultation", description: "Recommendations are aligned with your operational needs and business priorities." },
        { icon: SHIELD, title: "Security Know-How", description: "Our background in IT and cybersecurity supports secure AI implementation." },
        { icon: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H16a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h7.5"/>', title: "End-to-End Delivery", description: "A dedicated team supports your project from initial planning to ongoing maintenance." },
        { icon: '<path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.5"/>', title: "UAE-Based Support", description: "Dubai-based engineers provide support across the UAE." },
      ],
    },
    {
      id: "faqs",
      type: "faq",
      head: {
        tag: "FAQ",
        heading: "Common Questions\non AI Agents & Automation",
        highlightLast: 5,
        subhead: "Find out more about the technical and commercial aspects of implementing AI in your business.",
      },
      left: 5,
      items: [
        { question: "How are AI agents different from chatbots and standard automation?", answer: "AI agents can interpret requests and perform supported actions within connected applications. Chatbots primarily provide a conversational interface, while workflow automation manages predefined business processes. These technologies can work together to support customer service and internal operations." },
        { question: "How much do AI agents and automation cost?", answer: "As an AI agent development company, GS IT provides project-specific quotations based on the scope of automation and the software integrations required. Businesses looking for affordable AI agent development services can start with a smaller implementation and expand as needed." },
        { question: "Can we start with a single department or process?", answer: "Yes. A GS IT AI agent developer can help identify suitable automation opportunities within a single department or process. The solution is configured around the initial requirements, with the option to incorporate additional processes as business needs evolve." },
        { question: "Will we need additional software licenses?", answer: "Additional software licenses may be required depending on the selected platform and functionality. Some automation capabilities are available within existing business software subscriptions. Any additional licensing requirements and associated costs are outlined in the project proposal." },
        { question: "How long does implementation take?", answer: "The timeline depends on the scope of custom AI agent development and the applications involved, with simpler automation requirements generally taking less time to implement. GS IT provides an estimated timeline after reviewing the project requirements." },
        { question: "Can AI agents handle Arabic and English documents?", answer: "AI solutions can process Arabic and English documents when supported by the selected platform. Extraction accuracy depends on the document format and quality. We assess representative document samples during implementation to determine suitability." },
        { question: "What should businesses look for when choosing an AI automation partner?", answer: "When evaluating the best AI agent development services for your business, consider the provider’s technical expertise and ability to integrate solutions with existing applications. Ongoing support and data protection capabilities are also important factors." },
        { question: "How are incorrect outputs and sensitive actions handled?", answer: "Depending on the selected platform and solution configuration, validation checks and human review can help manage inaccurate or incomplete AI outputs, with approval requirements for automated tasks that need additional oversight." },
        { question: "How can we measure the return on investment?", answer: "Reduced processing times and administrative effort are useful indicators of automation performance. By tracking these improvements over time and comparing them with implementation and operating costs, businesses can assess their return on investment." },
        { question: "What support is available after handover?", answer: "Our Dubai-based team provides ongoing technical assistance to businesses across the UAE through an annual maintenance contract (AMC) or an agreed support plan. Depending on the implemented solution, this can include troubleshooting and configuration updates." },
      ],
    },
  ],
  contact: {
    tag: "Get started",
    heading: "Discuss Your\nAutomation Requirements",
    text: "Speak with GS IT specialists to identify suitable automation opportunities and plan your next steps.",
    steps: [
      { title: "Suitable processes for automation", text: "" },
      { title: "Compatibility with your current software", text: "" },
      { title: "Expected costs and licensing", text: "" },
      { title: "Security and access requirements", text: "" },
    ],
    // Not in the handoff: the call / email line the store layout shows under the steps (as on the IoT page)
    links: [
      { text: "Prefer to talk? Call " },
      { text: contactData.phone, href: contactData.phoneHref },
      { text: " or email " },
      { text: contactData.email, href: `mailto:${contactData.email}` },
      { text: "." },
    ],
    messageLabel: "What do you need to solve?",
    messagePlaceholder: "For example: our finance team keys in supplier invoices from email by hand each day.",
    contacts: CONTACTS,
    formId: "enquiry",
    formTitle: "Request a Consultation",
    formSub: "Our specialists will get in touch to discuss your requirements.",
    select: {
      name: "area",
      label: "Process area",
      empty: "Select",
      options: ["Finance", "Human resources", "Sales and customer service", "IT operations", "Procurement", "Other"],
    },
    fields: [
      {
        name: "stage",
        label: "Current stage",
        type: "select",
        show: ["consultation"],
        empty: "Select",
        options: ["Mostly manual", "Some automation in place", "Planning AI agents", "Not sure yet"],
      },
    ],
    engineer: "AI automation specialist",
    submit: "Submit Request",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": `${SITE}/#organization`,
      "name": "GS IT",
      "legalName": "Global Surf IT Infrastructure",
      "alternateName": "GS IT (Global Surf IT Infrastructure)",
      "slogan": "One Partner. Every Layer of Your IT.",
      "description": "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
      "url": `${SITE}/`,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE}/assets/images/logo.svg`,
        "width": 136,
        "height": 41
      },
      "image": `${SITE}/assets/images/logo.svg`,
      "telephone": "+971 4 578 6518",
      "email": "hello@gs-it.ae",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "901, SIT Tower, Dubai Silicon Oasis",
        "addressLocality": "Dubai",
        "addressRegion": "Dubai",
        "postalCode": "13653",
        "addressCountry": "AE"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 25.117789,
        "longitude": 55.390675
      },
      "hasMap": "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday"
          ],
          "opens": "08:30",
          "closes": "17:30"
        }
      ],
      "areaServed": [
        {
          "@type": "City",
          "name": "Dubai"
        },
        {
          "@type": "Country",
          "name": "United Arab Emirates"
        }
      ],
      "sameAs": [
        "https://twitter.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.instagram.com/gsituae/"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${SITE}/ai-agents-automation#webpage`,
      "url": `${SITE}/ai-agents-automation`,
      "name": "AI Agent Development Services Dubai & UAE | AI Agents & Automation | GS IT",
      "description": "AI agent development services in Dubai and across the UAE. GS IT plans, builds and supports AI agents and workflow automation that connect to the systems you already use.",
      "inLanguage": "en",
      "isPartOf": {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        "url": `${SITE}/`,
        "name": "GS IT",
        "publisher": {
          "@id": `${SITE}/#organization`
        }
      },
      "publisher": {
        "@id": `${SITE}/#organization`
      },
      "about": {
        "@id": `${SITE}/ai-agents-automation#service`
      },
      "breadcrumb": {
        "@id": `${SITE}/ai-agents-automation#breadcrumb`
      },
      "mainEntity": {
        "@id": `${SITE}/ai-agents-automation#service`
      },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "@id": `${SITE}/ai-agents-automation#primaryimage`,
        "url": `${SITE}/assets/images/ai-agents-automation/ai-agents-automation-og.jpg`,
        "width": 1200,
        "height": 630,
        "caption": "AI agents and automation services in Dubai by GS IT"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/ai-agents-automation#breadcrumb`,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": `${SITE}/`
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Cloud Solutions",
          "item": `${SITE}/cloud-and-ai-solutions`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "AI Agents & Automation",
          "item": `${SITE}/ai-agents-automation`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/ai-agents-automation#service`,
      "name": "AI Agents & Automation Services",
      "serviceType": "AI agents, chatbots, workflow automation, document automation and reporting",
      "description": "AI agent development services in Dubai and across the UAE. GS IT plans, builds and supports AI agents and workflow automation that connect to the systems you already use.",
      "url": `${SITE}/ai-agents-automation`,
      "image": `${SITE}/assets/images/ai-agents-automation/ai-agents-automation-og.jpg`,
      "mainEntityOfPage": {
        "@id": `${SITE}/ai-agents-automation#webpage`
      },
      "provider": {
        "@id": `${SITE}/#organization`
      },
      "areaServed": [
        {
          "@type": "City",
          "name": "Dubai"
        },
        {
          "@type": "Country",
          "name": "United Arab Emirates"
        }
      ],
      "isRelatedTo": [
        {
          "@type": "Service",
          "name": "Microsoft Copilot",
          "url": `${SITE}/microsoft-copilot`
        },
        {
          "@type": "Service",
          "name": "Microsoft 365",
          "url": `${SITE}/microsoft-365`
        },
        {
          "@type": "Service",
          "name": "Azure Cloud Solutions",
          "url": `${SITE}/azure-cloud-solutions`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/ai-agents-automation#faq`,
      "isPartOf": {
        "@id": `${SITE}/ai-agents-automation#webpage`
      },
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How are AI agents different from chatbots and standard automation?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AI agents can interpret requests and perform supported actions within connected applications. Chatbots primarily provide a conversational interface, while workflow automation manages predefined business processes. These technologies can work together to support customer service and internal operations."
          }
        },
        {
          "@type": "Question",
          "name": "How much do AI agents and automation cost?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "As an AI agent development company, GS IT provides project-specific quotations based on the scope of automation and the software integrations required. Businesses looking for affordable AI agent development services can start with a smaller implementation and expand as needed."
          }
        },
        {
          "@type": "Question",
          "name": "Can we start with a single department or process?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. A GS IT AI agent developer can help identify suitable automation opportunities within a single department or process. The solution is configured around the initial requirements, with the option to incorporate additional processes as business needs evolve."
          }
        },
        {
          "@type": "Question",
          "name": "Will we need additional software licenses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Additional software licenses may be required depending on the selected platform and functionality. Some automation capabilities are available within existing business software subscriptions. Any additional licensing requirements and associated costs are outlined in the project proposal."
          }
        },
        {
          "@type": "Question",
          "name": "How long does implementation take?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The timeline depends on the scope of custom AI agent development and the applications involved, with simpler automation requirements generally taking less time to implement. GS IT provides an estimated timeline after reviewing the project requirements."
          }
        },
        {
          "@type": "Question",
          "name": "Can AI agents handle Arabic and English documents?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "AI solutions can process Arabic and English documents when supported by the selected platform. Extraction accuracy depends on the document format and quality. We assess representative document samples during implementation to determine suitability."
          }
        },
        {
          "@type": "Question",
          "name": "What should businesses look for when choosing an AI automation partner?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "When evaluating the best AI agent development services for your business, consider the provider’s technical expertise and ability to integrate solutions with existing applications. Ongoing support and data protection capabilities are also important factors."
          }
        },
        {
          "@type": "Question",
          "name": "How are incorrect outputs and sensitive actions handled?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Depending on the selected platform and solution configuration, validation checks and human review can help manage inaccurate or incomplete AI outputs, with approval requirements for automated tasks that need additional oversight."
          }
        },
        {
          "@type": "Question",
          "name": "How can we measure the return on investment?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Reduced processing times and administrative effort are useful indicators of automation performance. By tracking these improvements over time and comparing them with implementation and operating costs, businesses can assess their return on investment."
          }
        },
        {
          "@type": "Question",
          "name": "What support is available after handover?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our Dubai-based team provides ongoing technical assistance to businesses across the UAE through an annual maintenance contract (AMC) or an agreed support plan. Depending on the implemented solution, this can include troubleshooting and configuration updates."
          }
        }
      ]
    }
  ],
};
