// Generated word for word from the design handoff (gsit-virtualization-handoff/virtualization.html).
import type { CyberSolutionPage } from "../types";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CONTACTS, ROBOTS } from "../shared/it-infrastructure-shared";

const START = "#enquiry";
const IMG = "/assets/images/virtualization";
const SLUG = "virtualization";
const TITLE = "Virtualization Services in Dubai | Server, Storage & VDI | GS IT";
const DESCRIPTION =
  "Virtualization services in Dubai and across the UAE. GS IT plans, builds and supports server, storage, network and desktop virtualization.";
const OG_DESCRIPTION = "Turn underused servers into a shared pool of virtual machines that are easier to scale and quicker to recover.";

export const virtualization: CyberSolutionPage = {
  slug: SLUG,
  seo: {
    title: TITLE,
    description: DESCRIPTION,
    robots: ROBOTS,
    ogSiteName: "GS IT",
    ogLocale: "en_AE",
    ogTitle: TITLE,
    ogDescription: OG_DESCRIPTION,
    image: `${IMG}/virtualization-mobile.webp`,
    imageWidth: 1086,
    imageHeight: 1448,
    imageType: "image/webp",
    imageAlt: "Rows of server racks in a data centre",
    twitterTitle: TITLE,
    twitterDescription: OG_DESCRIPTION,
  },
  hero: {
    tag: "Server & desktop virtualization · Dubai & UAE · Since 2013",
    heading: "Virtualization Services\nin Dubai",
    highlightLast: 2,
    description:
      "GS IT turns underused servers into a shared pool of virtual machines that are easier to scale and quicker to recover. Our engineers plan, build and support these environments across the UAE.",
    buttons: [
      { text: "Book a virtualization assessment", href: START, outline: false },
      { text: "See what we virtualize", href: "#offer", outline: true },
    ],
    points: [
      {
        value: `${portfolioData.years}+ Years`,
        desc: "Delivering IT in the UAE",
      },
      { value: "1,500+", desc: "UAE clients" },
      { value: "150+", desc: "IT specialists" },
      { value: "10 min", desc: "AMC critical response" },
    ],
    image: {
      src: `${IMG}/virtualization-bnr.webp`,
      alt: "Rows of server racks in a data centre",
      width: 1983,
      height: 793,
    },
    mobileImage: `${IMG}/virtualization-mobile.webp`,
  },
  sections: [
    {
      id: "overview",
      type: "grid",
      columns: 3,
      head: {
        tag: "Overview",
        heading: "How One Server\nCan Do the Work of Several",
        highlightLast: 5,
        subhead:
          "GS IT's virtualization services in Dubai move business systems off separate, underused servers onto shared hardware, where they continue to run independently.",
      },
      items: [
        {
          kicker: "Step 01",
          icon: '<rect x="3" y="4" width="5" height="16" rx="1"/><rect x="9.5" y="4" width="5" height="16" rx="1"/><rect x="16" y="4" width="5" height="16" rx="1"/>',
          title: "Systems Become Virtual Machines",
          description:
            "Each business system is moved into a virtual machine. It keeps its own software and settings and behaves like a separate computer.",
        },
        {
          kicker: "Step 02",
          icon: '<rect x="3" y="3" width="5" height="6" rx="1"/><rect x="9.5" y="3" width="5" height="6" rx="1"/><rect x="16" y="3" width="5" height="6" rx="1"/><rect x="3" y="12" width="18" height="3" rx="1"/><rect x="3" y="17" width="18" height="4" rx="1"/>',
          title: "Several Share One Server",
          description:
            "A layer of software called a hypervisor divides the server's processing power and memory among the systems it hosts.",
        },
        {
          kicker: "Step 03",
          icon: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="m6 14 3-3 3 2 3-4 3 2"/><path d="M8 21h8"/>',
          title: "Managed From One Screen",
          description:
            "Your IT team can add, copy or move systems from one management screen, using spare capacity on existing servers.",
        },
      ],
    },
    {
      id: "why-it-matters",
      type: "problems",
      head: {
        tag: "Why it matters",
        heading: "Problems It Solves\nfor Growing Businesses",
        highlightLast: 3,
        subhead:
          "One server per system was standard practice for years, but that setup grows costly and slow to change as a business expands. Virtualization solutions address this by letting several systems share the same hardware.",
      },
      problemLabel: "Without Virtualization",
      solutionLabel: "With Virtualization",
      rows: [
        {
          problem: {
            title: "Paying for Idle Hardware",
            text: "Each server typically runs a single system and uses only a fraction of its capacity, yet still has to be purchased, powered and supported.",
          },
          solution: {
            title: "Reduced Hardware Costs",
            text: "Several systems run on one server, which reduces the hardware you need to buy and maintain.",
          },
        },
        {
          problem: {
            title: "Long Waits for New Systems",
            text: "Launching a new application usually means buying and configuring a dedicated server first, which can take weeks.",
          },
          solution: {
            title: "Setup From Existing Capacity",
            text: "When spare capacity is available, new systems can be created on existing servers in minutes from ready-made templates.",
          },
        },
        {
          problem: {
            title: "Disruptive Hardware Upgrades",
            text: "Replacing an old server means reinstalling its operating system and applications, then moving the data across manually.",
          },
          solution: {
            title: "Upgrades Without Rebuilds",
            text: "Virtual machines move to new hardware with their software and data intact, which shortens upgrades and reduces disruption.",
          },
        },
        {
          problem: {
            title: "Server Room Space & Cooling",
            text: "Each additional server takes up rack space and adds to the power and cooling load in the server room.",
          },
          solution: {
            title: "Freed Rack Space & Energy Savings",
            text: "Consolidating onto fewer physical servers frees rack space and lowers power and cooling demand.",
          },
        },
      ],
    },
    {
      id: "offer",
      type: "grid",
      columns: 3,
      head: {
        tag: "What we offer",
        heading: "Coverage for Servers,\nStorage, Networks & Desktops",
        highlightLast: 4,
        subhead:
          "Many projects begin with servers and later extend to storage, desktops or business apps as needs change.",
      },
      items: [
        {
          icon: '<rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/>',
          title: "Server Virtualization",
          description:
            "Business systems move onto fewer servers and continue to run independently.",
          cost: { label: "Best for", text: "Ageing server rooms" },
        },
        {
          icon: '<ellipse cx="12" cy="5" rx="8" ry="2.5"/><path d="M4 5v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5V5"/><path d="M4 11v6c0 1.4 3.6 2.5 8 2.5s8-1.1 8-2.5v-6"/>',
          title: "Storage Virtualization",
          description:
            "Storage virtualization solutions pool several devices into one growing resource.",
          cost: { label: "Best for", text: "Growing file and data volumes" },
        },
        {
          icon: '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-2.5h14V17M12 12v2.5"/>',
          title: "Network Virtualization",
          description:
            "Network rules are set in software, keeping sensitive systems apart without recabling.",
          cost: { label: "Best for", text: "Separating sensitive systems" },
        },
        {
          icon: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/><path d="M6 8h5v5H6z"/>',
          title: "Desktop Virtualization",
          description:
            "Virtual desktop infrastructure (VDI) runs staff desktops on central servers. See our Desktop as a Service.",
          links: [
            { text: "Desktop as a Service", href: "/desktop-as-a-service" },
          ],
          cost: { label: "Best for", text: "Hybrid and remote teams" },
        },
        {
          icon: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><path d="M17 14v6M14 17h6"/>',
          title: "Application Virtualization",
          description:
            "Business apps are delivered from one central server and updated in one place.",
          cost: { label: "Best for", text: "Shared business software" },
        },
        {
          icon: '<rect x="2" y="6" width="7" height="12" rx="1.5"/><rect x="15" y="6" width="7" height="12" rx="1.5" stroke-dasharray="2 2"/><path d="M10 12h4M12 10l2 2-2 2"/>',
          title: "Moving Existing Servers",
          description:
            "Current servers are converted into virtual machines with their data intact.",
          cost: { label: "Best for", text: "First-time projects" },
        },
      ],
    },
    {
      id: "trade-offs",
      type: "table",
      head: {
        tag: "Trade-offs",
        heading: "Know the Overhead\nBefore You Consolidate",
        highlightLast: 3,
        subhead:
          "Shared servers need regular monitoring, and the move can affect software licensing costs. We factor both into the scope, which helps keep running costs predictable.",
      },
      label: "Virtualization trade-offs and how GS IT plans for them",
      columns: ["Consideration", "What to expect", "How we plan for it"],
      plainLast: true,
      accentLast: true,
      rows: [
        {
          label: "Management Complexity",
          cells: [
            "Several business systems now depend on the same servers, which need closer monitoring.",
            "We set up monitoring with alerts and hand over clear documentation to your IT team.",
          ],
        },
        {
          label: "Licensing Costs",
          cells: [
            "Some software is priced per server or per processor, which affects the total cost.",
            "We size servers with licensing in mind and show the cost of each option upfront.",
          ],
        },
        {
          label: "Performance Overhead",
          cells: [
            "The virtualization layer uses a small share of each server's capacity.",
            "Servers are sized from real usage data, with spare capacity kept for busy periods.",
          ],
        },
      ],
    },
    {
      id: "continuity",
      type: "grid",
      columns: 4,
      head: {
        tag: "Business continuity",
        heading: "Keeping Your Systems Available",
        highlightLast: 1,
        subhead:
          "Each design includes a recovery plan for hardware faults, failed updates and site outages, scaled to the level of protection you need.",
      },
      items: [
        {
          kicker: "Planned Maintenance",
          icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
          title: "Live Migration",
          description:
            "Updates can be applied during business hours, as running systems move to another server first.",
        },
        {
          kicker: "Host Failure",
          icon: '<rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 6.5h.01M17 15.5l-3 3M14 15.5l3 3"/>',
          title: "Clustered Failover",
          description:
            "If a server fails, another server in the cluster restarts the affected systems automatically.",
        },
        {
          kicker: "Faulty Update",
          icon: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
          title: "Snapshot Rollback",
          description:
            "If an update causes problems, the system returns to its earlier working state, limiting downtime.",
        },
        {
          kicker: "Site Outage",
          icon: '<path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7z"/><circle cx="12" cy="9" r="2.5"/>',
          title: "Replica Start-Up",
          description:
            "A replicated copy kept at a second site or in the cloud is brought online to restore service.",
        },
      ],
      after: [
        {
          kind: "note",
          icon: "ShieldAlert",
          text: {
            text: "Snapshots and replicas help with recovery but do not replace backup. We pair each design with a backup copy stored outside the virtual environment.",
          },
        },
      ],
    },
    {
      id: "hosting",
      type: "table",
      head: {
        tag: "Hosting options",
        heading: "Deployment Models for Your Data",
        highlightLast: 3,
        subhead:
          "Virtual machines can be hosted in your office, in the Azure cloud or across both, depending on your data requirements.",
      },
      label:
        "Comparison of on-premises, cloud and hybrid hosting for virtual machines",
      columns: [
        "Consideration",
        "On-Premises Servers",
        "Cloud Virtual Machines",
        "Hybrid",
      ],
      plainLast: true,
      rows: [
        {
          label: "Best for",
          cells: [
            "Steady workloads and data that must stay on site",
            "Short projects and workloads with changing demand",
            "Organisations moving to the cloud in phases",
          ],
        },
        {
          label: "Cost model",
          cells: [
            "Hardware purchase, followed by support and power costs",
            "Monthly usage billing, with discounts for steady long-term use",
            "Owned hardware for core systems plus cloud usage",
          ],
        },
        {
          label: "Scaling",
          cells: [
            "Limited to the servers you have installed",
            "Capacity added or removed as demand changes",
            "Core load on site with cloud capacity for peaks",
          ],
        },
        {
          label: "Data location",
          cells: [
            "Your own server room or rack space",
            "The cloud region you select, including regions in the UAE",
            "Each system placed according to your data policies",
          ],
        },
        {
          label: "Ongoing care",
          cells: [
            "Servers monitored and maintained by GS IT under an AMC",
            "Data centre run by the cloud provider, with your systems managed by GS IT under an AMC",
            "Both environments managed from one view where the tools allow",
          ],
        },
      ],
    },
    {
      id: "security",
      type: "choices",
      columns: 3,
      head: {
        tag: "Security controls",
        heading: "Safeguards Across\nServers, Systems & Networks",
        highlightLast: 4,
        subhead:
          "Security is central to enterprise virtualization solutions in Dubai and the UAE, as one weak point on a shared server can put several business systems at risk.",
      },
      groups: [
        {
          items: [
            {
              badge: "L1",
              title: "Server Level",
              checks: [
                { text: "Unused features removed to reduce weak points" },
                { text: "Security updates applied on a set schedule" },
                {
                  text: "Admin access limited to named staff with two-step sign-in",
                },
              ],
            },
            {
              badge: "L2",
              title: "System Level",
              dark: true,
              checks: [
                { text: "Each virtual machine kept separate from the others" },
                { text: "Encryption for systems holding sensitive data" },
                { text: "Sensitive systems allowed only on approved servers" },
              ],
            },
            {
              badge: "L3",
              title: "Network Level",
              checks: [
                { text: "Admin traffic kept apart from everyday traffic" },
                { text: "Systems grouped by role and risk" },
                { text: "Firewall rules applied between groups" },
              ],
            },
          ],
        },
      ],
    },
    {
      id: "process",
      type: "steps",
      head: {
        tag: "Implementation",
        heading: "A Phased Rollout\nWith Sign-Off at Each Stage",
        highlightLast: 5,
        subhead:
          "IT virtualization solutions from GS IT are delivered in planned stages, and the next stage begins only after your team approves.",
      },
      items: [
        {
          number: "01",
          title: "Discover",
          description:
            "We review your servers and how much of their capacity each system uses.",
        },
        {
          number: "02",
          title: "Design",
          description:
            "You receive a design covering server sizing, storage and licensing costs.",
        },
        {
          number: "03",
          title: "Build",
          description:
            "We install and test the new servers before any business system moves.",
        },
        {
          number: "04",
          title: "Migrate",
          description:
            "Systems move in planned groups, with access checked after each move.",
        },
        {
          number: "05",
          title: "Manage",
          description:
            "Ongoing care continues under an IT AMC, with updates and regular reviews.",
          links: [{ text: "IT AMC", href: "/it-amc-dubai" }],
        },
      ],
    },
    {
      id: "why-gs-it",
      type: "choices",
      columns: 4,
      head: {
        tag: "Why GS IT",
        heading: "Server & Cloud\nExpertise in One Team",
        highlightLast: 4,
        subhead:
          "GS IT delivers virtualization solutions in Dubai with engineers who also handle storage and networking. You have a single point of contact, even when an issue involves more than one area.",
      },
      groups: [
        {
          items: [
            {
              title: "150+",
              text: {
                text: "IT specialists covering servers, cloud platforms and security.",
              },
            },
            {
              title: "1,500+",
              text: {
                text: "Organisations across the UAE supported with IT infrastructure.",
              },
            },
            {
              title: "98%",
              text: {
                text: "Client retention, with support continuing well beyond go-live.",
              },
            },
            {
              title: "10 min",
              text: {
                text: "Remote response on critical issues for clients on an AMC.",
              },
              dark: true,
            },
          ],
        },
      ],
    },
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Frequently Asked Questions",
        highlightLast: 3,
        subhead: "",
      },
      items: [
        {
          question:
            "What should we budget for virtualization services in Dubai?",
          answer:
            "Your budget for virtualization services in Dubai depends mainly on how many servers are needed and which licences you already own. The level of backup and redundancy you choose also affects the total. After the assessment, you receive an itemised proposal covering hardware, licensing and labour.",
        },
        {
          question: "Can we reuse our existing servers and storage?",
          answer:
            "Often, yes, if the servers are still supported by the vendor and powerful enough to run several systems at once. Existing disk arrays can often remain in service. During the assessment, we confirm which equipment can be retained and which is due for replacement.",
        },
        {
          question: "Will our business applications work on virtual machines?",
          answer:
            "Most business applications run unchanged, since a virtual machine behaves like a standard computer. Programs that depend on a USB licence key or specialist hardware are the usual exceptions. We test these during planning and connect the device to the virtual machine where possible.",
        },
        {
          question: "How long does a virtualization project take?",
          answer:
            "A single-site project with a few dozen servers often takes several weeks once the design is approved. Hardware delivery times and the availability of after-hours windows determine the overall timeline. Your proposal includes a schedule showing when each system moves.",
        },
        {
          question: "Do we need new storage hardware?",
          answer:
            "Only if you want systems to move or restart automatically between servers. A single server can run from its own disks, though a hardware fault would then stop all of its systems. For multi-server setups, we either add a shared storage unit or use storage virtualization solutions to pool the drives your servers already have.",
          links: [{ text: "shared storage unit", href: "/server-storage" }],
        },
        {
          question: "Do you offer VDI solutions for remote and hybrid staff?",
          answer:
            "Yes. We design and build VDI infrastructure that runs staff desktops on central servers, and employees open them as a virtual remote desktop from home or while travelling. Company data stays on central servers, and copying it to personal devices can be blocked. For a fully managed cloud option, our Desktop as a Service is also available.",
          links: [
            { text: "Desktop as a Service", href: "/desktop-as-a-service" },
          ],
        },
        {
          question: "How is virtual desktop pricing worked out?",
          answer:
            "Virtual desktop pricing depends on the number of users and how much computing power their desktops need. On-site virtual desktop hosting involves a server purchase followed by ongoing support costs. Desktops hosted in the cloud are usually billed monthly, which spreads the cost over time.",
        },
        {
          question:
            "How is storage virtualization different from data virtualization?",
          answer:
            "Storage virtualization solutions pool physical disks into one shared resource, whereas data virtualization solutions give applications a single view of information held in separate sources such as databases and business applications. The first makes better use of storage capacity, and the second mainly supports reporting and analytics. Server projects often include storage virtualization, and the assessment shows whether data virtualization would also add value.",
        },
        {
          question: "Can you take over from our current VDI provider?",
          answer:
            "In most cases, yes. Environments set up by other VDI solution providers can be moved to a new platform in planned groups. We review how the current setup is configured and test the move on a copy first. Users keep working in their current virtual desktop environment until the new one is confirmed.",
        },
        {
          question: "Can we reuse the server licences we already own?",
          answer:
            "In many cases you can, depending on the licence type and whether your support agreement is still active. Some server licences cover an unlimited number of virtual machines on one licensed server, which can make larger virtualization solutions more economical. Existing licences may also reduce the cost of running virtual machines in the cloud.",
        },
      ],
    },
  ],
  contact: {
    tag: "Get started",
    heading: "Plan Your\nVirtual Infrastructure",
    text: "Share a few details about your servers and the systems they run. Our engineers will review your setup and recommend the right approach, along with a cost estimate.",
    steps: [
      { title: "Number of servers and office locations", text: "" },
      { title: "Main business systems you rely on", text: "" },
      { title: "Age of your current hardware", text: "" },
      { title: "Software licences already in place", text: "" },
    ],
    links: [
      { text: "Prefer to talk? Call " },
      { text: contactData.phone, href: contactData.phoneHref },
      { text: " or email " },
      { text: contactData.email, href: `mailto:${contactData.email}` },
      { text: "." },
    ],
    messageLabel: "What do you need to solve?",
    messagePlaceholder:
      "For example: our file and accounting servers are out of warranty and running short on storage.",
    contacts: CONTACTS,
    formId: "enquiry",
    formTitle: "Request a virtualization assessment",
    formSub: "A GS IT specialist will contact you to arrange it.",
    select: {
      name: "servers",
      label: "Number of servers",
      empty: "Select",
      options: ["1 to 3", "4 to 10", "11 to 50", "More than 50"],
    },
    fields: [
      {
        name: "setup",
        label: "Current setup",
        type: "select",
        show: ["consultation"],
        empty: "Select",
        options: [
          "All physical servers",
          "Partly virtualized",
          "Fully virtualized, planning a change",
          "Not sure yet",
        ],
      },
    ],
    engineer: "infrastructure engineer",
    submit: "Request assessment",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE}/#organization`,
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      url: `${SITE}/`,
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
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${SITE}/${SLUG}#service`,
      name: "Virtualization Services",
      serviceType: "Server, storage, network and desktop virtualization",
      description:
        "Virtualization services planned, built and supported by GS IT for businesses across the UAE.",
      url: `${SITE}/${SLUG}`,
      areaServed: { "@type": "Country", name: "United Arab Emirates" },
      provider: { "@id": `${SITE}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: "IT Infrastructure",
          item: `${SITE}/ict-solutions-dubai`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Virtualization",
          item: `${SITE}/${SLUG}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [],
    },
  ],
};
