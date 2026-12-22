// Generated word for word from the design handoff (web-hosting.html, 21 Dec 2026), on the shared solution-page sections.
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { CONTACTS, ROBOTS, SITE_NAME } from "../shared/it-infrastructure-shared";

const SLUG = "web-hosting";
const FORM = "#hosting-enquiry";
const IMG = "/assets/images/web-hosting";
const HERO = `${IMG}/web-hosting-hero.webp`;
const CLOUD_AI = "/cloud-and-ai-solutions";

const TITLE = "Web Hosting in Dubai | Managed, Cloud & VPS Hosting | GS IT";
const DESCRIPTION =
  "Managed web hosting in Dubai and across the UAE. GS IT plans, migrates and supports shared, VPS, dedicated and cloud hosting for business websites.";
const OG_TITLE = "Web Hosting in Dubai | GS IT";
const OG_DESCRIPTION = "Fast, protected hosting for business websites, with migration and ongoing support from GS IT engineers in the UAE.";

// Icons from the design (inner markup of 24×24 outline SVGs)
const I = {
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><path d="M12 14v3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  database: '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="M9 12h6"/>',
  panel: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18"/><path d="M7 13h4M7 15.5h7"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  download: '<path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M4 19h16"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  licence: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  sync: '<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
  redirect: '<path d="M4 7h16M4 12h10M4 17h7"/><path d="m16 15 2 2 4-4"/>',
};

export const webHosting: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: OG_TITLE,
    ogDescription: OG_DESCRIPTION,
    image: HERO, // share image: no mobile banner, so the desktop banner
    imageWidth: 1926,
    imageHeight: 817,
    imageType: "image/webp",
    imageAlt: "IT engineer reviewing website server performance in a Dubai office, for GS IT web hosting",
    twitterTitle: OG_TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Cloud & AI", href: CLOUD_AI }, { label: "Web Hosting" }],
    tag: "Business website hosting · Dubai & UAE · Since 2013",
    heading: "Managed Web Hosting\nin Dubai",
    highlightLast: 2,
    description:
      "Your website is often the first place a client meets your business. GS IT keeps it quick and protected with a managed web hosting service run by engineers who support companies from Dubai to Abu Dhabi and beyond.",
    buttons: [
      { text: "Get a hosting quote", href: FORM, outline: false, hideUrl: true },
      { text: "Compare hosting types", href: "#types", outline: true, hideUrl: true },
    ],
    points: [
      { value: `${portfolioData.years}+ Years`, desc: "Delivering IT in the UAE" },
      { value: `${portfolioFormatted.clients}+`, desc: "UAE clients" },
      { value: `${portfolioData.employees}+`, desc: "IT specialists" },
      { value: "24/7", desc: "Remote support" },
    ],
    image: {
      src: HERO,
      alt: "IT engineer reviewing website server performance on a monitor beside a glass-walled server room",
      width: 1926,
      height: 817,
    },
  },
  sections: [
    {
      id: "types",
      type: "typeTabs",
      head: {
        tag: "Hosting types",
        heading: "Match the Server\nto the Site",
        highlightLast: 3,
        subhead: "Our website hosting solutions vary in server resources, administrator access and monthly cost. Each type suits a different size of website.",
      },
      label: "Hosting types",
      items: [
        {
          name: "Shared Hosting",
          hint: "Lowest entry cost",
          title: "Shared Hosting",
          text: "Several websites use the resources of one server, which keeps the monthly price low. It works well for company profiles and small sites with steady, moderate traffic.",
          specs: [
            { label: "Server control", text: "Managed by our team" },
            { label: "Growth path", text: "Upgrade to a larger plan" },
            { label: "Good fit", text: "Brochure sites & startups" },
            { label: "Keep in mind", text: "Busy neighboring sites can affect speed" },
          ],
          art: "shared",
        },
        {
          name: "VPS Hosting",
          hint: "Isolated resources",
          title: "VPS Hosting",
          text: "With VPS hosting, one physical server is divided into isolated virtual servers. Your site receives its own allocation of processing power and memory, with administrator access for custom software.",
          specs: [
            { label: "Server control", text: "Full administrator access" },
            { label: "Growth path", text: "Resize processors & memory" },
            { label: "Good fit", text: "Growing sites & custom applications" },
            { label: "Keep in mind", text: "Needs regular upkeep, which we can manage" },
          ],
          art: "vps",
        },
        {
          name: "Dedicated Servers",
          hint: "A full machine",
          title: "Dedicated Servers",
          text: "Dedicated servers are among our enterprise hosting solutions and reserve an entire physical machine for your business. No resources are shared with other customers, which gives consistent performance and full freedom over the configuration.",
          specs: [
            { label: "Server control", text: "Complete hardware & software control" },
            { label: "Growth path", text: "Add servers or upgrade hardware" },
            { label: "Good fit", text: "High-traffic stores & heavy workloads" },
            { label: "Keep in mind", text: "Highest cost among hosting types" },
          ],
          art: "dedicated",
        },
        {
          name: "Cloud Hosting",
          hint: "Scales with demand",
          title: "Cloud Hosting",
          text: "Cloud hosting runs your site across a group of connected servers. Capacity can grow during busy periods and shrink when demand drops, with charges tied to the resources you use.",
          specs: [
            { label: "Server control", text: "Configurable, from managed to full access" },
            { label: "Growth path", text: "Automatic scaling on demand" },
            { label: "Good fit", text: "Online stores & seasonal traffic" },
            { label: "Keep in mind", text: "Usage-based bills need monitoring" },
          ],
          art: "cloud",
        },
      ],
      after: [
        {
          kind: "note",
          text: { text: "Our team helps you pick the best web hosting platform for your traffic, and each type can be fully managed by GS IT." },
        },
      ],
    },
    {
      id: "included",
      type: "sideCards",
      head: {
        tag: "What's included",
        heading: "What Comes Standard\nWith Each Hosting Plan",
        highlightLast: 4,
        subhead: "These essentials are part of our web hosting services in the UAE.",
      },
      items: [
        { icon: I.lock, title: "Free SSL Certificates", text: "HTTPS encryption is installed at launch and renewed before it expires." },
        { icon: I.globe, title: "Domain & DNS Control", text: "We manage DNS records and point your domain to the right server." },
        { icon: I.database, title: "Automated Backups", text: "Site files and databases are copied on a schedule agreed with you." },
        { icon: I.shield, title: "Firewall & DDoS Defense", text: "Hostile traffic is filtered out before it can reach your website." },
        { icon: I.panel, title: "Control Panel Access", text: "A web dashboard lets your team manage files, mailboxes and databases." },
        { icon: I.mail, title: "Email on Your Domain", text: "Mailboxes carry your company name and match your website address." },
      ],
    },
    {
      id: "buyer-checklist",
      type: "factorRows",
      head: {
        tag: "Buyer checklist",
        heading: "Choose With Clarity\nSize Hosting to Real Demand",
        highlightLast: 5,
        subhead:
          "Knowing how to choose a web hosting plan starts with your current traffic and the growth you expect. Our engineers review these factors with you before recommending a setup.",
      },
      items: [
        { title: "Traffic & Peak Demand", text: "Sales events and marketing campaigns can multiply visits within a few hours.", fit: "Cloud hosting for sharp traffic swings" },
        { title: "Purpose of the Website", text: "A company profile and a store that takes payments place very different loads on a server.", fit: "Shared for profiles, VPS or cloud for stores" },
        { title: "Level of Server Control", text: "Custom applications often need specific software versions and administrator rights.", fit: "A VPS or a dedicated server" },
        {
          title: "Data Location",
          text: "Regulated firms may need customer data kept local, which makes web hosting in Dubai a practical choice.",
          fit: "Cloud regions inside the UAE",
        },
        { title: "Budget & Billing Style", text: "Some finance teams want a fixed monthly figure, while others prefer paying for actual usage.", fit: "Fixed plans or pay-as-you-go" },
      ],
    },
    {
      id: "security",
      type: "layers",
      head: {
        tag: "Security & availability",
        heading: "Defenses at\nEvery Layer",
        highlightLast: 2,
        subhead:
          "Secure web hosting combines protection at the network edge, on the server and inside the application. We also plan recovery, because a well-defended site still needs a tested way back.",
      },
      items: [
        { tag: "Network edge", title: "Traffic Filtering", text: "Firewalls and DDoS mitigation stop hostile requests early.", depth: 1 },
        { tag: "Server", title: "Patching & Hardening", text: "Operating system updates follow a planned schedule.", depth: 2 },
        { tag: "Application", title: "Web Application Firewall", text: "Attacks such as SQL injection are detected and blocked.", depth: 3 },
        { tag: "Data", title: "Encryption & Isolation", text: "Data is encrypted at rest and backups are held elsewhere.", depth: 4 },
      ],
      dark: {
        title: "High Availability Design",
        text: "For sites that cannot afford long outages, our enterprise hosting solutions spread servers across physically separate data center zones. A load balancer then directs visitors to a healthy server if one of them fails.",
        zones: ["Zone 1", "Zone 2", "Zone 3"],
      },
      light: {
        title: "Restore Testing",
        text: "A backup is only useful when it restores cleanly. We run a test restore at launch and repeat it on a schedule for clients under a GS IT AMC.",
      },
    },
    {
      id: "migration",
      type: "steps",
      plain: true,
      columns: 5, // three to a row from 768px, five from 1280px
      head: {
        tag: "Migration support",
        heading: "Change Providers\nWhile Your Site Stays Live",
        highlightLast: 5,
        subhead: "Changing your website hosting provider should not interrupt sales or inquiries. We test your site on the new server before switching any traffic.",
      },
      items: [
        { number: "01", title: "Audit", description: "We record your site files, databases, email and DNS settings." },
        { number: "02", title: "Stage", description: "A full copy runs on the new server for your team to test." },
        { number: "03", title: "Cut Over", description: "DNS records are switched during a low-traffic window." },
        { number: "04", title: "Verify", description: "We check forms and HTTPS while the old host stays active." },
        { number: "05", title: "Maintain", description: "Under a GS IT AMC, we monitor uptime and apply updates." },
      ],
      after: [
        {
          kind: "pair",
          items: [
            { kind: "note", icon: I.sync, text: { text: "Mailboxes are moved with their messages, and the cut-over is timed to avoid lost email." } },
            { kind: "note", icon: I.redirect, text: { text: "Existing page addresses are kept or redirected to protect the search visibility you have earned." } },
          ],
        },
      ],
    },
    {
      id: "use-cases",
      type: "useCards",
      head: {
        tag: "Use cases",
        heading: "Fit for Stores,\nPortals & More",
        highlightLast: 3,
        subhead: "The best web hosting in Dubai for your business depends on what the site needs to do.",
      },
      items: [
        { title: "Corporate Websites", text: "Company profiles need dependable uptime and quick loading for visitors.", fit: "Shared or VPS" },
        { title: "Online Stores", text: "Checkout pages need strong encryption and extra capacity during sales.", fit: "Cloud or dedicated" },
        { title: "Customer Portals & Web Apps", text: "Logins and dashboards rely on databases and developer access to the server.", fit: "VPS or cloud" },
        { title: "Campaign & Event Sites", text: "Launch pages draw heavy traffic for a short time, then quiet down.", fit: "Cloud" },
        { title: "Multi-Brand Groups", text: "Several brand websites can share one plan while keeping separate domains.", fit: "VPS or cloud" },
        { title: "Staff & Partner Sites", text: "Access can be limited to approved users or office networks.", fit: "VPS or cloud" },
      ],
    },
    {
      id: "responsibility",
      type: "ownerMatrix",
      head: {
        tag: "Shared responsibility",
        heading: "Clear Ownership\nAfter Launch",
        highlightLast: 2,
        subhead: "Here is the usual split of tasks between your team and GS IT as your web hosting provider. The final scope is confirmed in your proposal.",
      },
      aside: {
        title: "Typical Task Split",
        text: "Your web agency or in-house team can keep working on the site while our engineers look after the hosting underneath it.",
        lead: "Leads the task",
        support: "Supports or approves",
      },
      label: "Hosting task split table",
      columns: ["Activity", "GS IT", "Your business"],
      rows: [
        { label: "Server setup & configuration", cells: [{ text: "Leads", lead: true }, { text: "Approves" }] },
        { label: "Security patches & updates", cells: [{ text: "Leads", lead: true }, { text: "Notified" }] },
        { label: "SSL renewal & DNS changes", cells: [{ text: "Leads", lead: true }, { text: "Requests" }] },
        { label: "Backups & restore tests", cells: [{ text: "Leads", lead: true }, { text: "Reviews results" }] },
        { label: "Website content & design", cells: [{ text: "Advises" }, { text: "Leads", lead: true }] },
        { label: "Domain registration renewal", cells: [{ text: "On request" }, { text: "Leads", lead: true }] },
      ],
    },
    {
      id: "pricing",
      type: "sideCards",
      head: {
        tag: "Pricing factors",
        heading: "Understand the Cost\nBefore You Choose a Plan",
        highlightLast: 5,
        subhead: "Pricing for web hosting in Dubai depends on a few planning decisions. Knowing them early makes budgeting easier.",
      },
      columns: 2,
      items: [
        {
          icon: I.server,
          title: "Hosting Type & Server Size",
          text: "Shared plans cost the least and dedicated servers the most. Server size then sets the price within each type.",
        },
        {
          icon: I.download,
          title: "Storage & Data Transfer",
          text: "Image-heavy sites need more disk space. Data transfer also grows with visitor numbers and downloads.",
        },
        {
          icon: I.calendar,
          title: "Billing Commitment",
          text: "Pay-as-you-go suits changing demand. Reserving cloud capacity for one or three years lowers the rate.",
        },
        {
          icon: I.licence,
          title: "Licenses & Add-Ons",
          text: "Operating system licenses and extra IP addresses add to the bill. Existing licenses can sometimes be reused.",
        },
      ],
      after: [
        {
          kind: "band",
          title: "Send us your website address and typical monthly visitors.",
          text: "We will return a clear web hosting cost estimate that reflects your traffic and preferred billing style.",
          buttons: [{ text: "Request a quote", href: FORM, hideUrl: true }],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "metricsAside",
      head: {
        tag: "Why GS IT",
        heading: "Support From a Team\nThat Knows Your Environment",
        highlightLast: 4,
        subhead:
          "GS IT has supported UAE businesses since 2013. As a web hosting company in Dubai that also manages networks, we can tell whether a slow site comes from the server, the code or the connection.",
      },
      metrics: [
        { value: `${portfolioData.employees}+`, text: "Engineers covering cloud platforms, networking and cybersecurity." },
        { value: `${portfolioFormatted.clients}+`, text: "Public and private sector clients supported across the Emirates." },
        { value: "98%", text: "Client retention, earned through support that continues after launch." },
        { value: "10 min", text: "Remote response on critical issues for clients with an AMC." },
      ],
      aside: {
        title: "One Contact for the Whole Stack",
        text: "Hosting, domains and email often depend on the same network and security setup. Working with a web hosting company that manages both shortens the path to a fix.",
        checks: ["Hosting & domains", "Business email & DNS", "Firewalls & backup"],
      },
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQ",
        heading: "Hosting Questions,\nAnswered",
        highlightLast: 1,
        subhead: "",
        contact: true,
      },
      left: 5,
      items: [
        {
          question: "What is web hosting, and what does a managed service add?",
          answer:
            "Web hosting is the service that stores your website on a server and makes it available to visitors through your domain name. A managed service adds a team that looks after updates, backups and security, leaving your staff free to focus on content and customers.",
        },
        {
          question: "How much does web hosting cost for a business?",
          answer:
            "There is no single price, because the cost depends on your hosting type and the resources your website needs. After a short review of your site, we send a written quote with the monthly or annual amount. The quote also lists the services included, which makes budgeting easier.",
        },
        {
          question: "Can our website be hosted on servers located in the UAE?",
          answer:
            "Yes, UAE web hosting is available through cloud regions inside the country, which keeps customer data local and shortens load times for visitors in the region. We confirm the region during setup and record it in your hosting documentation.",
        },
        {
          question: "Do you offer free web hosting?",
          answer:
            "No, GS IT offers paid plans only. Free web hosting often limits storage, displays advertising or leaves you without help when something breaks. As a web hosting company in Dubai, we include SSL certificates and backups in each plan. Our team also stays available after launch whenever your site needs attention.",
        },
        {
          question: "Does web hosting include business email?",
          answer:
            "Yes, our web hosting service can include mailboxes on your own domain, which is often enough for smaller teams. If you already use a dedicated email platform, you can keep it. In that case, we add the DNS records that link it to your domain.",
        },
        {
          question: "Can you host a website that another agency built?",
          answer:
            "Yes, our web hosting services in Dubai cover sites from any developer or agency once we receive the site files and database exports. Your agency can keep handling design and content while our engineers look after the server, and we define each party's role in the project scope before launch.",
        },
        {
          question: "How often are backups taken on enterprise web hosting plans?",
          answer:
            "Enterprise plans can run backups several times a day, which suits online stores and portals where orders or records change constantly. Most company websites need only one backup a day. We agree on the retention period with you during setup. Backup copies are held on storage separate from the live server.",
        },
        {
          question: "What happens if our website gets a sudden surge in visitors?",
          answer:
            "On cloud hosting, your site can draw extra server capacity automatically while traffic is high and scale back once it settles. Fixed plans have set limits, and we can raise them ahead of a planned campaign. Our web hosting support team also receives alerts if a site starts slowing under load.",
        },
        {
          question: "Does choosing a web hosting company in Dubai help search rankings?",
          answer:
            "Only to a small degree, mainly through faster load times for visitors in the UAE. Search engines do weigh page experience, and our team can review image sizes and site code during onboarding to improve speed further.",
        },
        {
          question: "Do you offer an uptime guarantee?",
          answer:
            "Yes, each proposal includes an uptime commitment that reflects how your hosting is designed. A single server carries more risk of downtime, while our enterprise hosting solutions spread critical sites across separate data center zones with load balancing. We explain what each design can achieve before you sign.",
        },
      ],
    },
  ],
  contact: {
    tag: "Next step",
    heading: "Plan Your\nHosting Move",
    text: "Tell us a little about your website, and we will recommend the right setup for web hosting in Dubai with an estimated monthly cost.",
    // Shown as numbered lines under the text: what to have ready
    steps: [
      { title: "Website address & current host", text: "" },
      { title: "Monthly visitors & busy periods", text: "" },
      { title: "Platform or code the site uses", text: "" },
      { title: "Email & domain requirements", text: "" },
    ],
    contacts: CONTACTS,
    formId: "hosting-enquiry",
    formTitle: "Request a hosting assessment",
    formSub: "A GS IT specialist will contact you to arrange it.",
    select: {
      name: "hosting_type",
      label: "Hosting type",
      empty: "Select",
      options: ["Shared hosting", "VPS hosting", "Dedicated server", "Cloud hosting", "Not sure yet"],
    },
    fields: [{ name: "website", label: "Website address", type: "text", show: ["consultation"], placeholder: "https://" }],
    engineer: "hosting engineer",
    submit: "Request assessment",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Web Hosting",
      serviceType: "Managed web hosting: shared, VPS, dedicated and cloud hosting",
      description: "Business web hosting planned, migrated and managed by GS IT for organizations across the UAE.",
      provider: {
        "@type": "Organization",
        name: "GS IT",
        url: SITE,
        telephone: contactData.phoneTel,
        email: contactData.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "SIT Tower, Dubai Silicon Oasis",
          postOfficeBoxNumber: "13653",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
      },
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      url: `${SITE}/${SLUG}`,
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Hosting types",
        itemListElement: ["Shared Hosting", "VPS Hosting", "Dedicated Servers", "Cloud Hosting"].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Cloud & AI", item: `${SITE}${CLOUD_AI}` },
        { "@type": "ListItem", position: 3, name: "Web Hosting", item: `${SITE}/${SLUG}` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [], // rebuilt from the visible FAQ by solutionJsonLd
    },
  ],
};
