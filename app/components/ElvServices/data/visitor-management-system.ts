// Generated word for word from the design handoff (ai-40-ganesh-gsit-elv-surveillance-handoff/pages/visitor-management-system.html).
import type { ElvPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { ELV_ROUTES as ROUTES, ROBOTS, callbackFields } from "./shared";

const IMG = "/assets/images/visitor-management-system";
const TITLE = "Visitor Management System Dubai | Check-In Kiosks | GS IT";
const DESCRIPTION =
  "Visitor management systems in Dubai with Emirates ID reading, QR pre-registration, visitor badges & access control links. Book a site survey with GS IT.";
const HERO_ALT = "Business visitors walking through a bright office building lobby";
const KICKER = "Access & Building Systems";

export const visitorManagementSystem: ElvPage = {
  slug: "visitor-management-system",
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogTitle: TITLE,
    ogDescription: DESCRIPTION,
    image: `${IMG}/visitor-management-system-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageAlt: HERO_ALT,
    twitterTitle: TITLE,
    twitterDescription: DESCRIPTION,
  },
  hero: {
    tag: "Visitor Management Systems · Dubai, UAE · Since 2013",
    heading: "Visitor Management Systems in Dubai\nfor Every Front Desk",
    highlightLast: 4,
    description: "GS IT deploys visitor management systems that register, verify and badge your guests for businesses across the UAE.",
    buttons: [
      { text: "Book a Site Survey", href: "#quote", outline: false },
      { text: "View Solutions", href: "#solutions", outline: true },
    ],
    points: [
      { value: `${portfolioData.years}+`, desc: "Years in UAE IT Deployment" },
      { value: "1 Team", desc: "Access Control & Visitor Systems" },
      { value: "End-to-End", desc: "Survey, Design & Installation" },
    ],
    image: { src: `${IMG}/vms-hero.webp`, alt: HERO_ALT, width: 2092, height: 752 },
  },
  sections: [
    {
      id: "overview",
      type: "overview",
      head: { tag: "Overview", heading: "What a Visitor Management System\nDoes at Your Reception", highlightLast: 4, subhead: "" },
      paragraphs: [
        "A visitor management system is front-desk software, with kiosks and ID readers, that registers each guest, checks their identity and issues a pass that expires. It replaces the paper logbook with a searchable, timestamped record of who visited, whom they met and when they left.",
        "GS IT surveys your reception and entry points, selects the software and hardware, and configures host alerts, badge printing and access rights. We connect it to your access control, test the full check-in flow with your reception team, and hand over admin training.",
      ],
      image: { src: `${IMG}/vms-overview.webp`, alt: "Receptionist greeting visitors at a front desk", width: 1400, height: 788 },
    },
    {
      id: "risks",
      type: "risks",
      head: {
        tag: "Why it matters",
        heading: "Where Paper Logbooks\n& Sticker Badges Fall Short",
        highlightLast: 5,
        subhead: "Most reception problems show up on a busy morning or right after an incident.",
      },
      items: [
        { title: "Logbooks Nobody Can Read", text: "Handwritten names and missing exit times leave you with no usable record after an incident." },
        { title: "Reception Queues at 9 AM", text: "Candidates, couriers and contractors arriving together back up the lobby while staff copy ID details." },
        { title: "Guests Walking Unescorted", text: "A sticker badge opens nothing and never expires, so nobody knows where a visitor went next." },
        { title: "Contractor Passes That Outlive the Job", text: "Weekly contractor badges stay active after the work ends unless someone remembers to collect them." },
        { title: "No Visitor Headcount in an Evacuation", text: "When the fire alarm sounds, wardens cannot tell which visitors are still inside the building." },
        { title: "ID Photocopies in a Drawer", text: "Copies of Emirates IDs and passports kept at reception expose personal data to anyone passing by." },
      ],
    },
    {
      id: "compare",
      type: "compare",
      head: {
        tag: "The difference",
        heading: "Paper Logbook\nvs Visitor Management System",
        highlightLast: 4,
        subhead: "The change is less about the screen and more about what gets recorded and enforced.",
      },
      columns: ["", "Paper logbook", "Visitor management system"],
      rows: [
        { label: "Identity check", values: ["Guard glances at an ID", "Emirates ID chip or passport page read and stored"] },
        { label: "Record", values: ["Handwriting, often incomplete", "Timestamped entry with host, purpose and exit time"] },
        { label: "Visitor pass", values: ["Sticker or reusable card", "Photo badge or QR pass that expires the same day"] },
        { label: "Door access", values: ["None, or a shared visitor card", "Pass opens only the turnstiles and floors the host approved"] },
        { label: "Evacuation", values: ["No reliable list", "Live list of visitors still on site"] },
        { label: "Personal data", values: ["Photocopies kept indefinitely", "Records deleted after a retention period you set"] },
      ],
    },
    {
      id: "solutions",
      type: "solutions",
      head: {
        tag: "Our solutions",
        heading: "Visitor Management Solutions\nfor UAE Offices & Sites",
        highlightLast: 5,
        subhead: "We set up the software, kiosks and readers your reception needs, sized to your daily visitor numbers.",
      },
      groups: [
        {
          items: [
            { icon: "<rect x=\"6\" y=\"2.5\" width=\"12\" height=\"12\" rx=\"1.5\"/><path d=\"M9 6h6M9 9h4M10 14.5v4h4v-4M7 21.5h10\"/>", title: "Self-Service Check-In Kiosks", text: "Visitors scan a QR invite or their ID at a floor or desk kiosk and print their own badge." },
            { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><circle cx=\"9\" cy=\"11\" r=\"2.2\"/><path d=\"M5.5 16a3.5 3.5 0 0 1 7 0M14 10h4M14 13h3\"/>", title: "Emirates ID & Passport Scanning", text: "Card readers pull the name and ID number from the Emirates ID chip, so reception stops typing details." },
            { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4M8 14h3\"/>", title: "Visitor Pre-Registration", text: "Hosts invite guests from Outlook or a web portal, and each guest receives a QR code for arrival." },
            { icon: "<path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>", title: "Host Notifications", text: "Your host gets an email, SMS or Teams message as soon as their guest checks in at reception." },
            { icon: "<rect x=\"5\" y=\"6\" width=\"14\" height=\"15\" rx=\"2\"/><path d=\"M10 3h4v4h-4zM9 17h6\"/><circle cx=\"12\" cy=\"12.5\" r=\"2\"/>", title: "Badges & Temporary Credentials", text: "Printed photo badges or QR passes expire at the end of the visit and can open linked turnstiles." },
            { icon: "<path d=\"M3 17h18v2H3z\"/><path d=\"M5 17a7 7 0 0 1 14 0\"/><path d=\"M10 10V6h4v4\"/>", title: "Contractor & Vendor Management", text: "Contractors upload trade licenses, insurance and induction records first, and passes work only for contract dates." },
            { icon: "<path d=\"M3 7l9-4 9 4v10l-9 4-9-4z\"/><path d=\"M3 7l9 4 9-4M12 11v10\"/>", title: "Delivery & Courier Handling", text: "Couriers log parcels on a desk tablet, and the recipient gets an alert to collect from reception." },
            { icon: "<path d=\"M3 21h18M5 21V8l5-3v16M14 21V10l5 2v9\"/>", title: "Multi-Site Visitor Dashboard", text: "Reception logs from every branch report to one dashboard, with reports by site, host or date." },
            { icon: "<path d=\"M5 21V4M5 4h12l-2 4 2 4H5\"/>", title: "Watchlist Checks", text: "Reception sees a flag when a visitor matches your internal list of people barred from the premises." },
          ],
        },
      ],
    },
    {
      id: "features",
      type: "features",
      head: {
        tag: "Core capabilities",
        heading: "How the System\nHandles Each Visit",
        highlightLast: 3,
        subhead: "Each feature below changes what reception does by hand and what your records can prove later.",
      },
      items: [
        { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><rect x=\"6\" y=\"9\" width=\"5\" height=\"5\" rx=\"1\"/><path d=\"M14 10h4M14 13h3\"/>", title: "Emirates ID Chip Reading", text: "Reading the card’s chip, not a photo of it, captures the exact name and ID number without typing errors." },
        { icon: "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\" rx=\"1\"/><path d=\"M14 14h3v3M21 14v.01M14 21h.01M17 21h4v-4\"/>", title: "QR Codes Tied to One Visit", text: "Each QR invite works only for its date and time window, so a forwarded code fails the next day." },
        { icon: "<path d=\"M4 21V8M20 21V8M4 8h5M20 8h-5\"/><path d=\"M9 8l3 3M15 8l-3 3\"/><path d=\"M2 21h20M12 14v7\"/>", title: "Access Control Link", text: "Visitor passes open only the turnstiles and lift floors their host approved, through your existing access control platform." },
        { icon: "<path d=\"M14 4h5v16h-5\"/><path d=\"M10 12h9M7 9l-3 3 3 3\"/>", title: "Live Evacuation List", text: "One tap sends the list of visitors still on site to fire wardens’ phones or the reception printer." },
        { icon: "<path d=\"M4 20h16\"/><path d=\"M6 16l9-9 3 3-9 9H6z\"/>", title: "On-Screen NDA & Induction Sign-Off", text: "Visitors sign NDAs, safety rules or site inductions on the kiosk before their badge prints." },
        { icon: "<path d=\"M4 7h16M10 11v6M14 11v6M6 7l1 14h10l1-14M9 7V4h6v3\"/>", title: "Automatic Data Deletion", text: "Visitor records and ID images delete after the retention period you set, instead of piling up for years." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z\"/>", title: "Arabic & English Screens", text: "Kiosk screens and badges can run in Arabic and English, depending on the software platform chosen." },
      ],
      cta: { icon: "<circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"m20 20-4-4\"/>", title: "See the check-in flow on your site", link: { text: "Book a reception walkthrough", href: "#quote" } },
    },
    {
      id: "industries",
      type: "industries",
      head: {
        tag: "Industries we serve",
        heading: "Where Visitor\nManagement Fits",
        highlightLast: 2,
        subhead: "The same platform runs differently in an office lobby, a hospital ward and a warehouse gate.",
      },
      items: [
        {
          image: { src: `${IMG}/vms-ind-corporate-offices-headquarters.webp`, alt: "Visitors checking in on a tablet kiosk at a corporate office reception", width: 1000, height: 562 },
          icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"18\" rx=\"1\"/><path d=\"M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3\"/>",
          title: "Corporate Offices & Headquarters",
          text: "Meeting guests, interview candidates and auditors check in quickly, and their hosts know they have arrived.",
        },
        {
          image: { src: `${IMG}/vms-ind-multi-tenant-towers.webp`, alt: "Visitor scanning a QR pass at a lobby kiosk beside turnstiles", width: 1000, height: 563 },
          icon: "<path d=\"M3 21h18M5 21V5h6v16M13 21V9h6v12M7.5 9h1M7.5 13h1M15.5 13h1M15.5 17h1\"/>",
          title: "Multi-Tenant Towers",
          text: "The building lobby registers each guest once, and every tenant sees only visitors coming to its floors.",
        },
        {
          image: { src: `${IMG}/vms-ind-healthcare-facilities.webp`, alt: "Hospital staff reviewing a visitor list in a ward corridor", width: 1000, height: 667 },
          icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"17\" rx=\"1\"/><path d=\"M12 8v6M9 11h6M10 21v-3h4v3\"/>",
          title: "Healthcare Facilities",
          text: "Visiting hours, contractor access and supplier deliveries each follow their own rules and time windows.",
        },
        {
          image: { src: `${IMG}/vms-ind-schools-universities.webp`, alt: "Students working together at a university study table", width: 1000, height: 563 },
          icon: "<path d=\"M2 9l10-5 10 5-10 5z\"/><path d=\"M6 11v5c3 2 9 2 12 0v-5\"/>",
          title: "Schools & Universities",
          text: "Parents and visitors are checked against an authorized list before entering areas where students are present.",
        },
        {
          image: { src: `${IMG}/vms-ind-industrial-sites-warehouses.webp`, alt: "Contractors and managers in hard hats inspecting a warehouse", width: 1000, height: 667 },
          icon: "<path d=\"M3 21V9l9-5 9 5v12\"/><path d=\"M7 21v-8h10v8M7 17h10\"/>",
          title: "Industrial Sites & Warehouses",
          text: "Contractors complete safety inductions and show valid permits before their site pass activates.",
        },
        {
          image: { src: `${IMG}/vms-ind-government-semi-government-offices.webp`, alt: "Host welcoming an Emirati visitor in a glass office atrium", width: 1000, height: 560 },
          icon: "<path d=\"M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z\"/>",
          title: "Government & Semi-Government Offices",
          text: "Emirates ID scanning and exportable logs suit offices that must record every external visitor.",
        },
      ],
    },
    {
      id: "ac-steps",
      type: "steps",
      head: {
        tag: "How we deploy",
        heading: "From Reception Walkthrough\nto Go-Live",
        highlightLast: 2,
        subhead: "We settle the process and the data rules before any kiosk or reader is ordered.",
      },
      items: [
        { title: "Assess", text: "We walk your reception and entry points and count daily visitors, couriers and contractors before choosing any hardware." },
        { title: "Design", text: "We select the software, kiosk count and ID readers, and agree badge design, host rules and retention periods with you." },
        { title: "Configure", text: "Engineers load hosts from Active Directory or your HR list, then set up templates, NDAs and alert channels." },
        { title: "Integrate & Test", text: "We link visitor passes to access control, test check-in end to end, and run a trial day at reception." },
        { title: "Handover", text: "Reception and admin teams get hands-on training, written procedures and admin access." },
        { title: "Support", text: "AMC plans cover software updates, kiosk printer servicing and reader faults after handover." },
      ],
    },
    {
      id: "ac-partners",
      type: "partners",
      head: {
        tag: "Our partners",
        heading: "Trusted Technology\nAlliances",
        highlightLast: 1,
        subhead: "We specify hardware from established vendors and match the brand to your reception, entry points and budget.",
      },
      logos: [
        { src: `${IMG}/logo-bosch.webp`, alt: "Bosch logo", width: 160, height: 40 },
        { src: `${IMG}/logo-honeywell.webp`, alt: "Honeywell logo", width: 214, height: 40 },
        { src: `${IMG}/logo-watchnet.webp`, alt: "WatchNET Access logo", width: 179, height: 40 },
        { src: `${IMG}/logo-bft.webp`, alt: "BFT logo", width: 55, height: 40 },
        { src: `${IMG}/logo-fermax.webp`, alt: "Fermax logo", width: 213, height: 40 },
      ],
    },
    {
      id: "why",
      type: "why",
      head: {
        tag: "Why choose us",
        heading: "How GS IT Runs\na Visitor Management Project",
        highlightLast: 4,
        subhead: "Each point below is a step in how we work, not a promise on a brochure.",
      },
      items: [
        { icon: "<path d=\"M12 3v18M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0zM19 7l-3 7a3.5 3.5 0 0 0 6 0z\"/>", title: "Software Picked for Your Process", text: "We compare platforms against your visitor volume, sites and integrations before recommending one." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"m8 12 3 3 5-6\"/>", title: "Integration Tested Before Go-Live", text: "Visitor passes get tested on your real turnstiles and lift readers before reception switches over." },
        { icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3M12 14v3\"/>", title: "Privacy Settings Agreed Up Front", text: "Retention periods, ID image storage and consent text are agreed with you before the first registration." },
        { icon: "<rect x=\"9\" y=\"2.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"16.5\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7.5V12M5 16.5v-3h14v3\"/>", title: "Same Team as Your Access Control", text: "The engineers who install your readers and turnstiles also configure visitor credentials." },
        { icon: "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>", title: "First Busy Morning Covered", text: "We support your reception team through the first live morning and adjust the workflow on the spot." },
      ],
      highlight: {
        value: `${portfolioData.years}+`,
        title: `${portfolioData.years}+ Years in UAE IT Deployment`,
        text: "Our team has deployed networks, security and access systems for UAE businesses since 2013.",
      },
    },
    {
      id: "related",
      type: "related",
      head: {
        tag: "Related services",
        heading: "More in\nAccess & Building Systems",
        highlightLast: 3,
        subhead: "Other systems in the same part of our ELV & Surveillance range.",
      },
      items: [
        { kicker: KICKER, title: "Access Control", text: "Card, biometric & vehicle access for every entry point.", href: ROUTES.accessControl },
        { kicker: KICKER, title: "Biometric Time & Attendance", text: "Fingerprint & face clock-in linked to payroll.", href: ROUTES.biometric },
        { kicker: KICKER, title: "Intercom Systems", text: "Audio & video door entry for buildings & villas.", href: ROUTES.intercom },
        { kicker: KICKER, title: "Queue Management", text: "Ticket kiosks, calling displays & wait-time reports.", href: ROUTES.queue },
      ],
    },
    {
      id: "quote",
      type: "callback",
      image: `${IMG}/vms-hero.webp`,
      imageRatio: 0.359,
      heading: "See How Your\nReception Would Run",
      highlightLast: 3,
      text: "Tell us how many visitors, couriers and contractors arrive each day, and we’ll plan the check-in flow with you.",
      ticks: ["Reception Walkthrough Before Any Quote", "Software Matched to Your Visitor Volume", "Tested With Your Access Control", "AMC Support After Handover"],
      // Hidden: the form beside this section is the only action
      // buttons: [
      //   { text: "Book a Site Survey", href: "#quote" },
      //   { text: "See How We Deploy", href: "#ac-steps" },
      // ],
      form: {
        title: "Request a Call Back",
        subtitle: "Share a few details about your reception, and an engineer will plan your walkthrough.",
        submitText: "Request Call Back",
        fields: callbackFields([
          "Visitor check-in kiosks",
          "Emirates ID & passport scanning",
          "Visitor pre-registration",
          "Contractor management",
          "Access control integration",
          "Multi-site rollout",
          "Visitor management AMC",
          "Other",
        ]),
      },
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Visitor Management Questions\nWe Hear Most",
        highlightLast: 3,
        subhead: "Answers on cost, Emirates ID, data rules and what happens after go-live.",
      },
      items: [
        {
          question: "How much does a visitor management system cost in Dubai?",
          answer: "Most of the cost of a visitor management system comes from the software license model, the number of reception points and the integrations needed. Cloud platforms are usually licensed per site or per host each year, while on-premise software is often a one-time license. Emirates ID readers, badge printers and kiosk enclosures add hardware cost at each check-in point. GS IT quotes after a reception walkthrough, once visitor volume and integrations are clear.",
        },
        {
          question: "How long does it take to set up a visitor management system?",
          answer: "Most single-site visitor management setups go live on a timeline confirmed at design approval, depending on kiosk lead times and integrations. Access control integration and Active Directory sync add testing time. Multi-site rollouts usually go live one branch at a time.",
        },
        {
          question: "Can a visitor management system read Emirates ID?",
          answer: "Yes, a visitor management system can read the Emirates ID chip through a connected card reader and fill in the visitor’s name and ID number automatically. Passports and other IDs are read with a document scanner that captures the photo page. Supported ID types depend on the software and reader model, so we test them with sample IDs during design.",
        },
        {
          question: "Is collecting visitor ID data allowed under UAE data protection law?",
          answer: "It can be, if you collect only what you need, tell visitors why, and delete records on a set schedule. On the mainland, visitor data falls under UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data, while DIFC and ADGM have their own data protection laws. As of December 2026, the law’s executive regulations have not been published, so detailed rules such as breach deadlines are still pending. We configure consent text, retention periods and access to ID images to match your policy. Your legal team should approve that policy before go-live.",
        },
        {
          question: "Does a visitor management system replace reception staff?",
          answer: "No, a visitor management system replaces the paper logbook, not your reception or security staff. Staff still greet guests, handle exceptions such as forgotten IDs, and escort visitors into restricted areas. What changes is that every check-in is recorded, timestamped and searchable.",
        },
        {
          question: "Can visitor passes open our turnstiles & doors?",
          answer: "Yes, visitor passes can open turnstiles, doors and lift floors when the visitor management software integrates with your access control platform. The pass is usually a QR code or a temporary card, limited to the areas and hours the host approved. We check that a supported integration exists for your access control systems brand before recommending software.",
          links: [{ text: "access control systems", href: ROUTES.accessControl }],
        },
        {
          question: "Cloud or on-premise visitor management: which suits my business?",
          answer: "Cloud visitor management suits businesses with several branches and a small IT team, because the provider handles updates and backups. On-premise suits sites that must keep visitor data on their own servers, such as some regulated entities. If you choose cloud and need data to stay in the UAE, we check the provider’s hosting region before you sign.",
        },
        {
          question: "Can we reuse our existing tablets, printers or ID readers?",
          answer: "Most existing tablets can run kiosk software if they support the vendor’s app and a current operating system version. Badge printers and ID readers need to be on the software’s supported hardware list, which we check model by model. Consumer tablets usually need a lockable stand or enclosure to work as unattended kiosks.",
        },
        {
          question: "Does SIRA require a visitor management system in Dubai?",
          answer: "It can, depending on your premises: the Security Industry Regulatory Agency (SIRA) sets security requirements by facility type in its Preventive Systems Manual. The manual has separate chapters for hotels, malls, healthcare facilities, warehouses, business centers and other premises. We check the chapter that applies to your site during design and build the visitor process to match it.",
        },
        {
          question: "Do you support the visitor management system after installation?",
          answer: "Yes, GS IT supports visitor management systems after handover under an Annual Maintenance Contract (AMC). The AMC covers software updates, kiosk and printer servicing, ID reader faults, and changes such as new hosts or badge designs. Cloud software subscriptions are renewed with the software vendor. Response times are set in the contract.",
        },
      ],
    },
  ],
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
      "@id": `${SITE}/visitor-management-system#webpage`,
      url: `${SITE}/visitor-management-system`,
      name: "Visitor Management System Dubai | Check-In Kiosks | GS IT",
      description: "Visitor management systems in Dubai with Emirates ID reading, QR pre-registration, visitor badges & access control links. Book a site survey with GS IT.",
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
      about: {
        "@id": `${SITE}/visitor-management-system#service`
      },
      breadcrumb: {
        "@id": `${SITE}/visitor-management-system#breadcrumb`
      },
      mainEntity: {
        "@id": `${SITE}/visitor-management-system#service`
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${SITE}/visitor-management-system#primaryimage`,
        url: `${SITE}/assets/images/visitor-management-system/visitor-management-system-og.jpg`,
        width: 1200,
        height: 630,
        caption: "Business visitors walking through a bright office building lobby"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${SITE}/visitor-management-system#breadcrumb`,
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
          name: "ELV Solutions",
          item: `${SITE}/elv-company-in-dubai`
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Visitor Management Systems",
          item: `${SITE}/visitor-management-system`
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/visitor-management-system#service`,
      name: "Visitor Management Systems in Dubai",
      serviceType: "Visitor Management System Design, Installation & Support",
      description: "GS IT deploys visitor management systems that register, verify and badge your guests for businesses across the UAE.",
      url: `${SITE}/visitor-management-system`,
      image: `${SITE}/assets/images/visitor-management-system/visitor-management-system-og.jpg`,
      mainEntityOfPage: {
        "@id": `${SITE}/visitor-management-system#webpage`
      },
      provider: {
        "@id": `${SITE}/#organization`
      },
      areaServed: {
        "@type": "Country",
        name: "United Arab Emirates"
      },
      isRelatedTo: [
        {
          "@type": "Service",
          name: "Access Control Systems",
          url: `${SITE}/access-control-systems`
        },
        {
          "@type": "Service",
          name: "Queue Management Systems",
          url: `${SITE}/queue-management-system`
        },
        {
          "@type": "Service",
          name: "Intercom Systems",
          url: `${SITE}/intercom-systems`
        }
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Visitor Management Solutions for UAE Offices & Sites",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Self-Service Check-In Kiosks",
              description: "Visitors scan a QR invite or their ID at a floor or desk kiosk and print their own badge."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Emirates ID & Passport Scanning",
              description: "Card readers pull the name and ID number from the Emirates ID chip, so reception stops typing details."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Visitor Pre-Registration",
              description: "Hosts invite guests from Outlook or a web portal, and each guest receives a QR code for arrival."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Host Notifications",
              description: "Your host gets an email, SMS or Teams message as soon as their guest checks in at reception."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Badges & Temporary Credentials",
              description: "Printed photo badges or QR passes expire at the end of the visit and can open linked turnstiles."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Contractor & Vendor Management",
              description: "Contractors upload trade licenses, insurance and induction records first, and passes work only for contract dates."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Delivery & Courier Handling",
              description: "Couriers log parcels on a desk tablet, and the recipient gets an alert to collect from reception."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Multi-Site Visitor Dashboard",
              description: "Reception logs from every branch report to one dashboard, with reports by site, host or date."
            }
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Watchlist Checks",
              description: "Reception sees a flag when a visitor matches your internal list of people barred from the premises."
            }
          }
        ]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${SITE}/visitor-management-system#faq`,
      isPartOf: {
        "@id": `${SITE}/visitor-management-system#webpage`
      },
      mainEntity: [
        {
          "@type": "Question",
          name: "How much does a visitor management system cost in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most of the cost of a visitor management system comes from the software license model, the number of reception points and the integrations needed. Cloud platforms are usually licensed per site or per host each year, while on-premise software is often a one-time license. Emirates ID readers, badge printers and kiosk enclosures add hardware cost at each check-in point. GS IT quotes after a reception walkthrough, once visitor volume and integrations are clear."
          }
        },
        {
          "@type": "Question",
          name: "How long does it take to set up a visitor management system?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most single-site visitor management setups go live on a timeline confirmed at design approval, depending on kiosk lead times and integrations. Access control integration and Active Directory sync add testing time. Multi-site rollouts usually go live one branch at a time."
          }
        },
        {
          "@type": "Question",
          name: "Can a visitor management system read Emirates ID?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, a visitor management system can read the Emirates ID chip through a connected card reader and fill in the visitor’s name and ID number automatically. Passports and other IDs are read with a document scanner that captures the photo page. Supported ID types depend on the software and reader model, so we test them with sample IDs during design."
          }
        },
        {
          "@type": "Question",
          name: "Is collecting visitor ID data allowed under UAE data protection law?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can be, if you collect only what you need, tell visitors why, and delete records on a set schedule. On the mainland, visitor data falls under UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data, while DIFC and ADGM have their own data protection laws. As of December 2026, the law’s executive regulations have not been published, so detailed rules such as breach deadlines are still pending. We configure consent text, retention periods and access to ID images to match your policy. Your legal team should approve that policy before go-live."
          }
        },
        {
          "@type": "Question",
          name: "Does a visitor management system replace reception staff?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No, a visitor management system replaces the paper logbook, not your reception or security staff. Staff still greet guests, handle exceptions such as forgotten IDs, and escort visitors into restricted areas. What changes is that every check-in is recorded, timestamped and searchable."
          }
        },
        {
          "@type": "Question",
          name: "Can visitor passes open our turnstiles & doors?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, visitor passes can open turnstiles, doors and lift floors when the visitor management software integrates with your access control platform. The pass is usually a QR code or a temporary card, limited to the areas and hours the host approved. We check that a supported integration exists for your access control systems brand before recommending software."
          }
        },
        {
          "@type": "Question",
          name: "Cloud or on-premise visitor management: which suits my business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Cloud visitor management suits businesses with several branches and a small IT team, because the provider handles updates and backups. On-premise suits sites that must keep visitor data on their own servers, such as some regulated entities. If you choose cloud and need data to stay in the UAE, we check the provider’s hosting region before you sign."
          }
        },
        {
          "@type": "Question",
          name: "Can we reuse our existing tablets, printers or ID readers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most existing tablets can run kiosk software if they support the vendor’s app and a current operating system version. Badge printers and ID readers need to be on the software’s supported hardware list, which we check model by model. Consumer tablets usually need a lockable stand or enclosure to work as unattended kiosks."
          }
        },
        {
          "@type": "Question",
          name: "Does SIRA require a visitor management system in Dubai?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "It can, depending on your premises: the Security Industry Regulatory Agency (SIRA) sets security requirements by facility type in its Preventive Systems Manual. The manual has separate chapters for hotels, malls, healthcare facilities, warehouses, business centers and other premises. We check the chapter that applies to your site during design and build the visitor process to match it."
          }
        },
        {
          "@type": "Question",
          name: "Do you support the visitor management system after installation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes, GS IT supports visitor management systems after handover under an Annual Maintenance Contract (AMC). The AMC covers software updates, kiosk and printer servicing, ID reader faults, and changes such as new hosts or badge designs. Cloud software subscriptions are renewed with the software vendor. Response times are set in the contract."
          }
        }
      ]
    }
  ],
};
