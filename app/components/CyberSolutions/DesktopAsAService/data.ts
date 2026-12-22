// Generated word for word from the design handoff (gsit-desktop-as-a-service/desktop-as-a-service.html).
import type { CyberSolutionPage } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CONTACTS, ROBOTS } from "../shared/it-infrastructure-shared";

const START = "#desktop-assessment";
const IMG = "/assets/images/desktop-as-a-service";
const SLUG = "desktop-as-a-service";
const PAGE = `${CANONICAL_SITE}/${SLUG}`; // og:url and schema addresses on the live domain, as in the SEO handoff
const TITLE = "Desktop as a Service in Dubai | Virtual Desktop Services | GS IT";
const OG_TITLE = "Desktop as a Service in Dubai | GS IT";
const DESCRIPTION =
  "Desktop as a service in Dubai and across the UAE. GS IT plans, deploys and manages secure cloud desktops your staff can open from any device.";
const OG_DESCRIPTION = "Secure cloud desktops your staff can open from any device, planned and managed by GS IT across the UAE.";
// Share image: the page's own daas-og.jpg, as in the handoff (user's choice over the mobile banner, 2026-12-22)
const OG_IMAGE = `${SITE}${IMG}/daas-og.jpg`;
const OG_CAPTION = "A laptop, monitor and tablet on an office desk, each showing the same cloud desktop";

export const desktopAsAService: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogUrl: PAGE,
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: `${IMG}/daas-og.jpg`,
    imageWidth: 1200,
    imageHeight: 630,
    imageType: "image/jpeg",
    imageAlt: "GS IT Desktop as a Service: a laptop, monitor and tablet on an office desk, each showing the same cloud desktop",
    twitterSite: "@gsituae",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {
    
    tag: "Cloud desktop services · Dubai & UAE",
    heading: "Desktop as a Service\nin Dubai",
    highlightLast: 2,
    description:
      "GS IT builds and manages secure desktop as a service for businesses across the UAE, helping teams log in from any location and pick up right where they left off.",
    buttons: [
      { text: "Book a desktop assessment", href: START, outline: false, hideUrl: true },
      { text: "Explore delivery models", href: "#models", outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Delivering IT in the UAE" },
      { value: "1,500+", desc: "UAE clients" },
      { value: "150+", desc: "IT specialists" },
      { value: "24/7", desc: "Remote support" },
    ],
    image: {
      src: `${IMG}/daas-hero.webp`,
      alt: "A laptop, monitor and tablet on an office desk, each showing the same cloud desktop",
      width: 1983,
      height: 793,
    },
    mobileImage: `${IMG}/daas-hero-mobile.webp`,
  },
  sections: [
    {
      id: "common-triggers",
      type: "grid",
      columns: 4,
      head: {
        tag: "Common triggers",
        heading: "When Office PCs\nSlow You Down",
        highlightLast: 3,
        subhead: "Ageing PCs and spread-out teams make desktops harder to manage. Many UAE businesses turn to virtual desktop solutions for this reason.",
      },
      items: [
        { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 20h8M12 16v4\"/><path d=\"M15 8.5a3.5 3.5 0 1 0 .5 2.5\"/><path d=\"M15.5 6.5v2.5H13\"/>", title: "Hardware Refresh Due", description: "A fleet-wide PC replacement needs a large upfront budget." },
        { icon: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M3 20a6 6 0 0 1 12 0\"/><path d=\"M18 8v6M15 11h6\"/>", title: "New Hires Wait for Laptops", description: "Onboarding stalls while laptops are bought and set up." },
        { icon: "<rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2\"/><path d=\"M11 18.5h2\"/><path d=\"M3 9l2 2-2 2M21 9l-2 2 2 2\"/>", title: "Files on Personal Devices", description: "Company files end up on remote devices IT cannot manage." },
        { icon: "<path d=\"M12 3v12\"/><path d=\"m7 10 5 5 5-5\"/><path d=\"M4 19h16\"/>", title: "Updates & Patches Lag", description: "Remote laptops fall behind on updates and security fixes." },
      ],
    },
    {
      id: "how-it-works",
      type: "grid",
      columns: 4,
      head: {
        tag: "How it works",
        heading: "From Any Screen\n To a Desktop Hosted in the UAE",
        highlightLast: 7,
        subhead:
          "Desktop as a service (DaaS) hosts your staff's desktops, apps and files in a secure data centre, and they open them from whichever device they have at hand. This approach to desktop virtualisation keeps company apps and files in one protected place.",
      },
      items: [
        { kicker: "01", icon: "<rect x=\"2\" y=\"5\" width=\"14\" height=\"10\" rx=\"1.5\"/><path d=\"M1 18h16\"/><rect x=\"18\" y=\"8\" width=\"4.5\" height=\"10\" rx=\"1\"/>", title: "Any Device", description: "Staff open their desktop from a laptop, tablet or browser." },
        { kicker: "02", icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/><path d=\"M12 14v3\"/>", title: "Protected Connection", description: "Each session is encrypted from the device to the desktop." },
        { kicker: "03", icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"7\" rx=\"1.5\"/><rect x=\"3\" y=\"14\" width=\"18\" height=\"7\" rx=\"1.5\"/><path d=\"M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6\"/>", title: "Hosted Desktop", description: "The desktop and its apps run on cloud servers in the UAE." },
        { kicker: "04", icon: "<path d=\"M4 14v-2a8 8 0 0 1 16 0v2\"/><rect x=\"2.5\" y=\"13\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17.5\" y=\"13\" width=\"4\" height=\"6\" rx=\"1.5\"/><path d=\"M19.5 19a3 3 0 0 1-3 3H13\"/>", title: "Managed by GS IT", description: "We keep the desktops running and assist your users if needed.", dark: true },
      ],
      after: [{ kind: "note", icon: "Info", text: { text: "If a device breaks, staff can sign in from another one and continue where they left off." } }],
    },
    {
      id: "models",
      type: "choices",
      columns: 3,
      head: {
        tag: "Delivery models",
        heading: "Shared, Dedicated\nor App-Only",
        highlightLast: 2,
        subhead: "Choosing the right DaaS setup depends on the work your teams do and the budget you plan for.",
      },
      groups: [
        {
          items: [
            {
              title: "Shared Desktops",
              text: { text: "Several users work on one cloud server, and each person's settings load at sign-in. Servers can switch off after hours to save cost." },
              rows: [
                { label: "Billing", text: "Usage-based compute" },
                { label: "Suits", text: "Task & knowledge workers" },
                { label: "Personal settings", text: "Roam with each user" },
              ],
            },
            {
              title: "Dedicated Cloud PCs",
              text: { text: "Each person keeps a personal cloud PC with their own apps and settings. A fixed monthly price per user keeps budgets predictable." },
              rows: [
                { label: "Billing", text: "Fixed monthly per user" },
                { label: "Suits", text: "Developers & finance roles" },
                { label: "Personal settings", text: "Full control per user" },
              ],
            },
            {
              title: "Published Apps",
              text: { text: "Users open one business application from their device without a full desktop. This suits older software that must run from one central place." },
              rows: [
                { label: "Billing", text: "Usage-based compute" },
                { label: "Suits", text: "Contractors & partners" },
                { label: "Personal settings", text: "App preferences only" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "security",
      type: "grid",
      columns: 4,
      head: {
        tag: "Security & UAE hosting",
        heading: "Controls That Travel\nWith Each User Session",
        highlightLast: 4,
        subhead:
          "Security rules check each sign-in and stay active for the whole session on any device. With managed virtual desktops, company data stays in the hosted environment and access is limited to approved users.",
      },
      items: [
        { icon: "<circle cx=\"8\" cy=\"14\" r=\"4\"/><path d=\"m11 11 9-9M16 6l3 3M14 8l2 2\"/>", title: "Multi-Factor Sign-In", description: "Users confirm identity with a second factor at sign-in." },
        { icon: "<path d=\"M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z\"/><path d=\"m9 12 2 2 4-4\"/>", title: "Conditional Access Rules", description: "Sign-ins can be limited by location or device health." },
        { icon: "<rect x=\"6\" y=\"4\" width=\"12\" height=\"17\" rx=\"2\"/><path d=\"M9 4V2.5h6V4\"/><path d=\"m9.5 11 5 5M14.5 11l-5 5\"/>", title: "Copy & Download Controls", description: "Copying files to personal devices can be blocked." },
        { icon: "<path d=\"M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M3 3l18 18\"/>", title: "Screen Capture Protection", description: "Screenshots can be blocked on supported client apps." },
      ],
      after: [
        {
          kind: "note",
          icon: "MapPin",
          tint: true,
          title: "Data Residency & Lost Devices",
          text: {
            text: "Desktops and user profiles can run in cloud regions located inside the UAE. This helps businesses that must keep working data within the country. If a laptop goes missing or an employee leaves, access is revoked centrally. Files saved inside the hosted desktop stay in the data centre and off that device.",
          },
        },
      ],
    },
    {
      id: "where-it-fits",
      type: "grid",
      columns: 3,
      head: {
        tag: "Where it fits",
        heading: "Teams That\nGain the Most",
        highlightLast: 3,
        subhead: "Businesses with hybrid staff, growing teams or several locations benefit most from virtual desktop solutions.",
      },
      items: [
        { title: "Hybrid & Remote Staff", description: "Staff move between office, home and client sites while keeping one desktop." },
        { title: "Contractors & Partners", description: "External users can access approved apps from personal devices until their contract ends." },
        { title: "Shift & Call Centre Teams", description: "Staff on each shift can sign in at any workstation and start from a ready, consistent setup." },
        { title: "Seasonal & Project Hiring", description: "Desktops are added for a busy season or project and removed once it ends." },
        { title: "Finance & Regulated Data", description: "Sensitive records stay in the hosted environment and off laptops that travel." },
        { title: "Mergers & New Branches", description: "A new branch or acquired team can use company systems while its network is set up." },
      ],
    },
    {
      id: "managed-service",
      type: "choices",
      columns: 3,
      head: {
        tag: "Managed service",
        heading: "We Run the Platform\nSo Your Teams Can Focus",
        highlightLast: 5,
        subhead:
          "Hosted desktop services need regular image updates and user support long after launch. Under a GS IT AMC, our engineers handle this work and keep your IT contact informed of changes.",
      },
      groups: [
        {
          items: [
            {
              badge: "Before go-live",
              title: "Setup & Launch",
              checks: [
                { text: "Desktop images with your business apps" },
                { text: "Profile storage and sign-in policies" },
                { text: "Secure links to office file servers" },
                { text: "User guides and first-week support" },
              ],
            },
            {
              badge: "Ongoing",
              title: "Day-to-Day Operations",
              checks: [
                { text: "Health monitoring of hosts and sessions" },
                { text: "Scheduled OS and app patching" },
                { text: "Help desk for sign-in and app issues" },
                { text: "Adding and removing user accounts" },
              ],
            },
            {
              badge: "Periodic",
              title: "Cost & Capacity Tuning",
              checks: [
                { text: "Scaling schedules reviewed as hours change" },
                { text: "Right-sizing hosts as usage changes" },
                { text: "Backup of profiles and shared data" },
                { text: "Periodic security policy reviews" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "pricing-factors",
      type: "choices",
      columns: 2,
      head: {
        tag: "Pricing factors",
        heading: "What Drives\nthe Monthly Bill",
        highlightLast: 3,
        subhead:
          "Desktop as a service pricing depends on a few design decisions made during planning. Understanding them early makes budgeting more accurate.",
      },
      groups: [
        {
          items: [
            {
              title: "Shared or Dedicated Desktops",
              text: { text: "Shared desktops spread compute across several users, which lowers the cost per person. Dedicated desktops cost more per user but stay steady from month to month." },
            },
            {
              title: "Hours of Use",
              text: { text: "Desktops billed by usage cost less when they are switched off outside working hours. Schedules can turn them off automatically at night and on weekends, when no one is using them." },
            },
            {
              title: "Desktop Size & Graphics Needs",
              text: { text: "The apps people run decide how much processing power and memory a desktop needs. Heavier software such as design tools calls for larger hosts and a higher compute cost." },
            },
            {
              title: "Licences You Already Hold",
              text: { text: "Many business productivity plans already include virtual desktop access rights for your internal users. Reusing them avoids paying for those rights a second time." },
            },
          ],
        },
      ],
      after: [
        {
          kind: "band",
          title: "Storage for profiles and shared files is billed by capacity on top of compute.",
          text: "After the assessment, we turn these factors into a monthly estimate for your team.",
          buttons: [{ text: "Request an estimate", href: START, hideUrl: true }],
        },
      ],
    },
    {
      id: "process",
      type: "steps",
      head: {
        tag: "Rollout plan",
        heading: "Pilot First,\nThen Move the Whole Office",
        highlightLast: 5,
        subhead:
          "GS IT rolls out DaaS solutions in the UAE in phases, starting with a small pilot group. Performance and user feedback are reviewed at each stage before more people move across.",
      },
      items: [
        { number: "01", title: "Assess", description: "We review your apps, user roles and network links to size the hosted environment." },
        { number: "02", title: "Design", description: "Each role is matched to a delivery model, with security policies planned to suit." },
        { number: "03", title: "Pilot", description: "A small group works on hosted desktops and reports any app or speed issues." },
        { number: "04", title: "Migrate", description: "Remaining users move across in planned groups, with our team supporting them at each stage." },
        { number: "05", title: "Support", description: "Under a GS IT AMC, our engineers keep the platform patched, monitored and tuned." },
      ],
    },
    {
      id: "why-gs-it",
      type: "choices",
      columns: 4,
      head: {
        tag: "Why GS IT",
        heading: "Cloud Expertise\nYou Can Rely On",
        highlightLast: 4,
        subhead:
          `GS IT has supported businesses across the UAE with IT and cloud services for more than ${portfolioData.years} years. As a DaaS provider in Dubai, we give you one contact for both your desktops and the network.`,
      },
      groups: [
        {
          items: [
            { title: "150+", titleAs: "p", text: { text: "IT specialists across cloud, identity and security." } },
            { title: "1,500+", titleAs: "p", text: { text: "Clients served across the UAE in both public and private sectors." } },
            { title: "98%", titleAs: "p", text: { text: "Client retention, reflecting long-term support relationships." } },
            { title: "10 min", titleAs: "p", text: { text: "Remote response time on critical issues for clients under an AMC." } },
          ],
        },
      ],
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQ",
        heading: "What Businesses Ask\nAbout DaaS",
        highlightLast: 2,
        subhead: "Direct answers to the cost and compatibility questions businesses raise before a cloud desktop rollout.",
      },
      items: [
        { question: "How much does desktop as a service cost per user?", answer: "There is no single per-user rate because cost depends on the delivery model, the desktop size and the hours each desktop runs. Dedicated cloud PCs carry a fixed monthly fee per user, whereas shared desktops are billed for the compute they consume. Existing productivity licences can lower the total, and a short pilot with real users confirms the figures before a wider rollout." },
        { question: "How long does it take to move our team to virtual desktops?", answer: "A team of around 50 users running standard business apps can often move within a few weeks of the assessment. Timelines grow when older software needs extra testing or adjustment before it runs in the cloud. The pilot phase brings these issues to light early and gives a firmer date for the full move." },
        { question: "Will our current business applications work on a cloud desktop?", answer: "Most applications that run on a standard office PC also run on a hosted desktop without changes. Software locked to a USB licence key or to specialist local hardware needs testing during the pilot. Apps that rely on an on-site database may also need a secure link to your office or a move of that database to the cloud.", links: [{ text: "move of that database to the cloud", href: "/cloud-migration" }] },
        { question: "What internet connection do our users need?", answer: "Everyday office work depends more on a steady connection with little delay than on high download speeds. Hosting desktops in a UAE region keeps the round trip short for users based here. Roles that work heavily with video need more bandwidth, and we test connections from your main sites as part of the assessment." },
        { question: "Do we still need a VPN for remote desktop access?", answer: "No, in most setups users reach their desktops over the internet without a VPN. Remote desktop access then works the same way from home, a client site or a hotel. A site-to-site link is still useful when hosted desktops need to reach file servers kept in your office.", links: [{ text: "site-to-site link", href: "/sd-wan-branch-connectivity-dubai" }] },
        { question: "What happens if our office loses internet or power?", answer: "Staff can carry on from any other location with internet access because the desktops run in a data centre. Sessions left open during the outage can be resumed from another device, subject to the disconnect timeout you set. This makes hosted desktops a practical part of a business continuity plan.", links: [{ text: "business continuity plan", href: "/business-continuity-disaster-recovery-dubai" }] },
        { question: "Can you migrate our existing virtual desktop infrastructure (VDI) to the cloud?", answer: "Yes. We move on-premises virtual desktop infrastructure (VDI) to a hosted platform in phases, beginning with a review of your current images and user profiles. Some of these can be reused while others are cleaner to rebuild. Users switch over in groups with the old environment kept available as a fallback until sign-off." },
        { question: "Is desktop as a service practical for a business with fewer than 20 users?", answer: "It can be, particularly when staff work remotely or a hardware refresh is due. Dedicated cloud PCs suit small teams because there are no host servers to size or schedule. For a handful of office-only users, we may advise that cloud-managed laptops cost less than virtual desktop solutions." },
        { question: "Do video calls work well on a hosted desktop?", answer: "Yes, once media optimisation is enabled, audio and video for supported meeting apps are processed on the user's own device. This reduces lag during calls and lowers the load on hosted servers. We configure it during setup and test it with your headsets and webcams in the pilot." },
        { question: "Do our users need new hardware to use cloud desktops?", answer: "Usually not, since existing PCs, laptops and thin clients can connect through a client app or a web browser. Older machines that cannot run the latest operating system can still open a current hosted desktop, which extends their working life. When devices do need replacing, lower-specification models are often enough." },
      ],
    },
  ],
  contact: {
    tag: "Next step",
    heading: "Scope Your\nVirtual Desktops",
    text: "Share these few details about your team, and we will recommend the right desktop setup along with an estimated cost.",
    steps: [
      { title: "Number of users and locations", text: "" },
      { title: "Main business applications", text: "" },
      { title: "Current devices and desktop setup", text: "" },
      { title: "Productivity licences already in place", text: "" },
    ],
    links: [
      { text: "Prefer to talk? Call " },
      { text: contactData.phone, href: contactData.phoneHref },
      { text: " or email " },
      { text: contactData.email, href: `mailto:${contactData.email}` },
      { text: "." },
    ],
    messageLabel: "What do you need to solve?",
    messagePlaceholder: "For example: contractors need our accounting software without company laptops.",
    contacts: CONTACTS,
    formId: "desktop-assessment",
    formTitle: "Request a desktop assessment",
    formSub: "A GS IT specialist will contact you to arrange it.",
    select: { name: "users", label: "Number of users", empty: "Select", options: ["Up to 25", "26 to 100", "101 to 500", "More than 500"] },
    fields: [
      {
        name: "setup",
        label: "Current setup",
        type: "select",
        show: ["consultation"],
        empty: "Select",
        options: ["Physical PCs and laptops", "On-premises VDI", "A mix of both", "Not sure yet"],
      },
    ],
    engineer: "cloud engineer",
    submit: "Request assessment",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${PAGE}#webpage`,
      url: PAGE,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: "en-US",
      isPartOf: { "@id": `${CANONICAL_SITE}/#website` },
      publisher: businessRef,
      about: { "@id": `${PAGE}#service` },
      mainEntity: { "@id": `${PAGE}#service` },
      breadcrumb: { "@id": `${PAGE}#breadcrumb` },
      primaryImageOfPage: {
        "@type": "ImageObject",
        "@id": `${PAGE}#primaryimage`,
        url: OG_IMAGE,
        contentUrl: OG_IMAGE,
        width: 1200,
        height: 630,
        caption: OG_CAPTION,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${PAGE}#service`,
      name: "Desktop as a Service in Dubai",
      serviceType: ["Desktop as a Service (DaaS)", "Managed virtual desktops", "Cloud desktops"],
      description: "GS IT plans, deploys and manages secure cloud desktops that businesses across Dubai and the UAE can open from any device.",
      url: PAGE,
      image: { "@id": `${PAGE}#primaryimage` },
      mainEntityOfPage: { "@id": `${PAGE}#webpage` },
      provider: businessRef,
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Desktop as a Service Delivery Models",
        itemListElement: [
          ["Shared Desktops", "Several users work on one cloud server, and each person's settings load at sign-in. Servers can switch off after hours to save cost."],
          ["Dedicated Cloud PCs", "Each person keeps a personal cloud PC with their own apps and settings. A fixed monthly price per user keeps budgets predictable."],
          ["Published Apps", "Users open one business application from their device without a full desktop. This suits older software that must run from one central place."],
        ].map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${PAGE}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CANONICAL_SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cloud & AI Solutions", item: `${CANONICAL_SITE}/cloud-and-ai-solutions` },
        { "@type": "ListItem", position: 3, name: "Desktop as a Service", item: PAGE },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${PAGE}#faq`,
      url: PAGE,
      inLanguage: "en-US",
      mainEntityOfPage: { "@id": `${PAGE}#webpage` },
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
