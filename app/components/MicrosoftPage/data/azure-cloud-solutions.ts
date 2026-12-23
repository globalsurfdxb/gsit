import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
// Generated from the Microsoft pages handoff (a131-gsit-microsoft-pages), word for word.
import type { MicrosoftPageData } from "../types";
import { SITE, CANONICAL_SITE } from "@/app/components/common/site";
import { businessRef } from "@/app/components/common/businessSchema";

// og:url and schema IDs on the live domain; images stay on SITE, where the files are served
const URL = `${CANONICAL_SITE}/azure-cloud-solutions`;
const IMAGE = `${SITE}/assets/images/microsoft/azure-cloud-solutions-photo-mob-banner.jpeg`;

export const page: MicrosoftPageData = {
  slug: "azure-cloud-solutions",
  seo: {
    title: "Azure Cloud Solutions in Dubai | Hosted in the UAE | GS IT",
    description:
      "Azure cloud solutions in Dubai: servers, virtual desktops, backup and disaster recovery in Azure UAE regions, migrated and managed by GS IT.",
    ogTitle: "Microsoft Azure Cloud Solutions and Services | GS IT",
    ogDescription:
      "Build, migrate and manage your Microsoft Azure environment with GS IT. Explore cloud servers, virtual desktops, hybrid cloud and disaster recovery solutions in Dubai.",
    // Share image: the page's mobile banner
    image:
      "/assets/images/microsoft/azure-cloud-solutions-photo-mob-banner.jpeg",
    imageWidth: 980,
    imageHeight: 817,
    imageType: "image/jpeg",
    imageAlt:
      "Cloud engineer explaining a cloud architecture diagram on a monitor",
  },
  jsonLd: [
    // From the SEO handoff. Its Organization item is the site-wide business entity (printed by the shared layout),
    // so it is left out here and referenced with businessRef.
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "CollectionPage",
          "@id": `${URL}#webpage`,
          name: "Azure Cloud Solutions in Dubai",
          url: URL,
          description:
            "Microsoft Azure cloud solutions, migration, deployment and managed support in Dubai.",
          image: IMAGE,
          publisher: businessRef,
          mainEntity: [
            { "@id": `${URL}#service` },
            { "@id": `${URL}#services` },
          ],
        },
        {
          "@type": "Service",
          "@id": `${URL}#service`,
          name: "Microsoft Azure Cloud Solutions",
          serviceType: "Azure Cloud Implementation and Managed Services",
          description:
            "Azure cloud infrastructure, virtual desktops, backup, disaster recovery, networking, migration and hybrid cloud management services.",
          url: URL,
          image: IMAGE,
          provider: businessRef,
          areaServed: { "@type": "Country", name: "United Arab Emirates" },
          mainEntityOfPage: { "@id": `${URL}#webpage` },
        },
        {
          "@type": "ItemList",
          "@id": `${URL}#services`,
          name: "Microsoft Azure Cloud Services",
          numberOfItems: 6,
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Azure Virtual Machines",
              url: `${URL}#virtual-machines`,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Azure Virtual Desktop and Windows 365",
              url: `${URL}#virtual-desktops`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: "Azure Backup and Site Recovery",
              url: `${URL}#backup-dr`,
            },
            {
              "@type": "ListItem",
              position: 4,
              name: "Azure Files and Storage",
              url: `${URL}#storage`,
            },
            {
              "@type": "ListItem",
              position: 5,
              name: "Azure networking and security",
              url: `${URL}#networking`,
            },
            {
              "@type": "ListItem",
              position: 6,
              name: "Azure Arc and Azure Local",
              url: `${URL}#hybrid`,
            },
          ],
        },
      ],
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
          item: "https://www.gs-it.ae/microsoft-partner-dubai",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Azure",
          item: "https://www.gs-it.ae/azure-cloud-solutions",
        },
      ],
    },
  ],
  heroOverlay: true, // white fade on the left, behind the copy
  heroPhoto: true, // full-width photo banner (was a framed illustration)
  hero: {
    tag: "Microsoft partner in Dubai",
    heading: "Azure cloud solutions in Dubai\nhosted in the UAE",
    highlightLast: 4,
    description:
      "Run servers, virtual desktops, backup and disaster recovery on Microsoft Azure, from data center regions in Dubai and Abu Dhabi. GS IT designs the environment, migrates your workloads and keeps the monthly bill under control.",
    // Previous hero: framed illustration /assets/images/microsoft/azure-cloud-solutions-hero.svg
    backgroundImage:
      "/assets/images/microsoft/azure-cloud-solutions-banner.jpg",
    backgroundImageAlt:
      "Cloud engineer explaining a cloud architecture diagram on a monitor",
    mobbanner:
      "/assets/images/microsoft/azure-cloud-solutions-banner-mobile.webp",
    buttons: [
      {
        text: "Explore Azure services",
        icon: "ArrowDown",
        bgButton: "bg-primary",
        dark: true,
        href: "#services",
        hideUrl: true,
      },
      {
        text: "Get an Azure quote",
        icon: "",
        bgButton: "bg-white",
        dark: false,
        href: "#enq=quote&src=Hero%3A+Get+an+Azure+quote",
        hideUrl: true,
      },
    ],
    points: [
      {
        value: "2",
        desc: "Azure regions in the UAE",
      },
      {
        value: "3",
        desc: "availability zones in UAE North",
      },
      {
        value: "Monthly",
        desc: "cost reviews by GS IT",
      },
    ],
  },
  sections: [
    {
      type: "bento",
      data: {
        tag: "Why Azure",
        heading:
          "Cloud servers in the UAE,\nrun on the platform you already use",
        highlightLast: 7,
        subhead:
          "If your team signs in to Microsoft 365 every day, Azure uses the same accounts, security tools and support partner, so the cloud is not a separate system to run.",
        data: [
          {
            variant: "light",
            big: "In-country",
            title: "Hosted in Dubai and Abu Dhabi",
            dim: "UAE North and UAE Central",
            text: [
              "Supported workloads and backups can remain within the UAE, with in-country recovery subject to service availability and UAE Central access.",
            ],
          },
          {
            variant: "light",
            title: "Pay for what runs",
            dim: "Reservations, savings plans, autoscale",
            text: [
              "We assess eligible always-on workloads for reservations or savings plans and configure autoscaling where appropriate.",
            ],
          },
          {
            variant: "dark",
            title: "Same sign-in, same security",
            dim: "Entra ID and Defender for Cloud",
            text: [
              "Admins sign in to Azure with the same Entra ID accounts, MFA and Conditional Access as Microsoft 365.",
              "Defender for Cloud watches servers in Azure and on-premises from one place.",
            ],
          },
        ],
      },
    },
    {
      type: "products",
      id: "services",
      data: {
        tag: "Azure services",
        heading: "Six Azure services,\nmanaged by one team",
        highlightLast: 4,
        subhead:
          "The Azure services UAE businesses use most, grouped by the job they do. We design, deploy and manage each one.",
        data: [
          {
            id: "virtual-machines",
            icon: '<rect x="4" y="4" width="16" height="7" rx="1.5"></rect><rect x="4" y="13" width="16" height="7" rx="1.5"></rect><path d="M8 7.5h.01M8 16.5h.01"></path>',
            kicker: "Compute",
            title: "Azure Virtual Machines",
            lead: "Windows Server and Linux servers in UAE North, sized to the workload and scaled up or down as demand changes.",
            points: [
              "Hosting for line-of-business apps, file and database servers",
              "Availability zones for high availability within Dubai",
              "Reserved instances and savings plans for always-on servers",
              "Azure Hybrid Benefit to reuse eligible Windows Server and SQL Server licenses.",
              "Scale sets that add capacity automatically",
            ],
            licence: {
              label: "Licensing",
              text: "Pay as you go, or reserved for 1 or 3 years.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Azure+Virtual+Machines&src=Product%3A+Azure+Virtual+Machines",
              hideUrl: true,
            },
          },
          {
            id: "virtual-desktops",
            icon: '<rect x="3" y="4" width="18" height="12" rx="1.5"></rect><path d="M8 20h8M12 16v4"></path>',
            kicker: "Desktop as a service",
            title: "Azure Virtual Desktop and Windows 365",
            lead: "Secure Windows desktops delivered from the cloud, with access from supported devices and policies that help prevent local storage of company data.",
            points: [
              "Azure Virtual Desktop with multi-session Windows 11",
              "Windows 365 Cloud PCs at a fixed price per user",
              "Access from Windows, Mac, iOS, Android and the browser",
              "Managed with Intune, protected by Entra Conditional Access",
              "Suits contractors, call centers and remote teams",
            ],
            licence: {
              label: "Licensing",
              text: "Azure Virtual Desktop: eligible user licenses plus Azure resource usage. Windows 365: per user, per month.",
            },
            link: {
              text: "Learn more",
              href: "/desktop-as-a-service",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Azure+Virtual+Desktop+or+Windows+365&src=Product%3A+Azure+Virtual+Desktop+and+Windows+365",
              hideUrl: true,
            },
          },
          {
            id: "backup-dr",
            icon: '<path d="M4 12a8 8 0 1 0 2.3-5.6L4 8.7"></path><path d="M4 4v4.7h4.7"></path><path d="M12 8v4l3 2"></path>',
            kicker: "Business continuity",
            title: "Azure Backup and Site Recovery",
            lead: "Backups and disaster recovery for servers, whether they run in Azure or in your own server room.",
            points: [
              "Backup for Azure VMs, on-premises servers, SQL and files",
              "Immutable vaults and soft delete against ransomware",
              "Site Recovery replication with tested failover",
              "In-country failover between UAE North and UAE Central, subject to service availability and regional access.",
              "Recovery drills documented for your auditors",
            ],
            licence: {
              label: "Licensing",
              text: "Billed by protected instances and storage used.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Azure+Backup+and+Site+Recovery&src=Product%3A+Azure+Backup+and+Site+Recovery",
              hideUrl: true,
            },
          },
          {
            id: "storage",
            icon: '<ellipse cx="12" cy="6" rx="8" ry="3"></ellipse><path d="M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"></path>',
            kicker: "Storage",
            title: "Azure Files and Storage",
            lead: "Cloud file shares and storage that replace aging file servers, with access controlled by your Microsoft accounts.",
            points: [
              "Azure Files shares mapped as network drives",
              "Azure File Sync to keep a fast local cache in the office",
              "Blob storage with hot, cool and archive tiers",
              "Identity-based access with Entra ID",
              "Geo-redundant options within the UAE regions",
            ],
            licence: {
              label: "Licensing",
              text: "Billed by capacity, tier and transactions.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Azure+Files+and+Storage&src=Product%3A+Azure+Files+and+Storage",
              hideUrl: true,
            },
          },
          {
            id: "networking",
            icon: '<circle cx="12" cy="5" r="2.5"></circle><circle cx="5" cy="19" r="2.5"></circle><circle cx="19" cy="19" r="2.5"></circle><path d="M12 7.5v4M12 11.5L5 16.5M12 11.5l7 5"></path>',
            kicker: "Networking and security",
            title: "Azure networking and security",
            lead: "Private, secure connections between your offices and Azure, with the same security standards as your on-site network.",
            points: [
              "Site-to-site VPN Gateway and ExpressRoute private links",
              "Azure Firewall and network security groups",
              "Microsoft Defender for Cloud posture and threat protection",
              "Private endpoints for databases and storage",
              "Azure Monitor alerts and log collection",
            ],
            licence: {
              label: "Licensing",
              text: "Billed per gateway, firewall and protected resource.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Azure+networking+and+security&src=Product%3A+Azure+networking+and+security",
              hideUrl: true,
            },
          },
          {
            id: "hybrid",
            icon: '<path d="M7 18a4 4 0 0 1-.6-8A5.5 5.5 0 0 1 17 8.5 3.8 3.8 0 0 1 17.5 16"></path><rect x="9" y="14" width="8" height="6" rx="1"></rect>',
            kicker: "Hybrid",
            title: "Azure Arc and Azure Local",
            lead: "One set of tools for servers in Azure, in your data center and in other clouds.",
            points: [
              "Azure Arc brings on-premises servers into Azure management",
              "Update, policy and Defender for Cloud on every server",
              "Azure Local runs Azure services on your own hardware",
              "A path to move workloads at your own pace",
            ],
            licence: {
              label: "Licensing",
              text: "Azure Arc core management features are available at no additional charge, with costs for enabled Azure services. Azure Local is generally licensed per physical core, subject to applicable licensing benefits.",
            },
            enquire: {
              text: "Ask about it",
              href: "#enq=quote&model=Azure+Arc+and+Azure+Local&src=Product%3A+Azure+Arc+and+Azure+Local",
              hideUrl: true,
            },
          },
        ],
      },
    },
    {
      type: "steps",
      buttons: [
        {
          text: "Cloud migration service",
          icon: "ArrowRight",
          bgButton: "bg-primary",
          dark: true,
          href: "/cloud-migration",
        },
        {
          text: "Plan an Azure migration",
          icon: "",
          bgButton: "bg-white",
          dark: false,
          href: "#enq=migrate&src=Migration%3A+Plan+an+Azure+migration",
          hideUrl: true,
        },
      ],
      data: {
        tag: "Moving to Azure",
        heading: "Migrate in tested waves,\none group of workloads at a time",
        highlightLast: 7,
        subhead:
          "We move workloads in planned waves, starting with the ones that carry the least risk, so every cutover is tested before the next one starts.",
        data: [
          {
            title: "Assess",
            text: "Server inventory, dependencies and sizing with Azure Migrate.",
          },
          {
            title: "Design",
            text: "Landing zone, network, identity, backup and cost model.",
          },
          {
            title: "Pilot",
            text: "A low-risk workload moved first to prove the design.",
          },
          {
            title: "Migrate",
            text: "Remaining workloads in waves, with cutovers outside working hours.",
          },
          {
            title: "Optimize",
            text: "Right-sizing, reservations and monthly cost reviews.",
          },
        ],
      },
    },
    {
      type: "options",
      data: {
        tag: "Cost control",
        heading: "A cloud bill\nthat follows real use",
        highlightLast: 4,
        subhead:
          "Azure costs climb when servers are oversized or left running. We set the cost model at design time and review it with you every month.",
        data: [
          {
            kicker: "Reservations",
            title: "1 or 3-year terms",
            text: "Lower rates for servers that run all the time.",
          },
          {
            kicker: "Savings plans",
            title: "Flexible commitment",
            text: "A fixed hourly spend that applies across server sizes and regions.",
          },
          {
            kicker: "Hybrid Benefit",
            title: "Reuse your licenses",
            text: "Existing Windows Server and SQL Server licenses applied to Azure.",
          },
          {
            kicker: "Reviews",
            title: "Monthly cost check",
            text: "Idle resources removed and oversized servers resized.",
          },
        ],
        columns: 4,
        buttons: [
          {
            text: "Review my Azure costs",
            icon: "ArrowRight",
            bgButton: "bg-primary",
            dark: true,
            href: "#enq=review&src=Cost%3A+Review+my+Azure+costs",
            hideUrl: true,
          },
        ],
      },
    },
    {
      type: "steps",
      data: {
        tag: "How we deliver",
        heading: "From first assessment\nto a managed cloud",
        highlightLast: 4,
        subhead:
          "Each step ends with a clear output, from the cost estimate to the runbook your team keeps.",
        data: [
          {
            title: "Assess",
            text: "Workloads, performance, licenses and data residency needs.",
          },
          {
            title: "Design and estimate",
            text: "Architecture, security and a monthly cost estimate in one proposal.",
          },
          {
            title: "Build",
            text: "Subscriptions, network, identity, backup and monitoring set up.",
          },
          {
            title: "Migrate",
            text: "Workloads moved in tested waves.",
          },
          {
            title: "Manage",
            text: "Monitoring, updates, backup checks and monthly cost reviews.",
          },
        ],
      },
    },
  ],
  faq: {
    tag: "FAQs",
    heading: "Azure\nquestions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Does Microsoft Azure have data centers in the UAE?",
        answer:
          "Yes. Azure has two UAE regions: UAE North in Dubai, with three availability zones, and UAE Central in Abu Dhabi, its paired region for in-country disaster recovery. UAE Central has restricted access and is used mainly for disaster recovery, so production normally runs in UAE North.",
      },
      {
        question: "Can our data stay in the UAE on Azure?",
        answer:
          "Yes, for eligible regional Azure services configured to meet your data residency requirements. We review the services, available regions, replication and backup settings to design production and recovery workloads that remain within the UAE where supported. UAE Central access and service availability are confirmed before deployment.",
      },
      {
        question: "How is Azure billed?",
        answer:
          "Azure is billed by usage: compute hours, storage, data transfer and the services you run. Reserved instances and savings plans lower the cost of servers that run all the time, and Azure Hybrid Benefit lets you reuse eligible Windows Server and SQL Server licenses.",
      },
      {
        question: "Should we choose Azure Virtual Desktop or Windows 365?",
        answer:
          "Windows 365 gives each user a dedicated Cloud PC at a fixed monthly price. Azure Virtual Desktop supports pooled or personal desktops, with costs based on eligible user licenses and Azure resource usage. We size both against your users before you decide.",
        links: [
          { text: "Windows 365", href: "/microsoft-windows-365-cloud-pc" },
        ],
      },
      {
        question: "Can we keep some servers on-premises?",
        answer:
          "Yes. Azure Arc brings on-premises servers into the same management, policy and security tools as Azure, and Azure Local runs Azure services on hardware in your own data center.",
      },
      {
        question: "Do you manage Azure after migration?",
        answer:
          "Yes. We monitor performance, apply updates, manage backups, review costs every month and handle changes. Clients on a GS IT AMC contract get a 10-minute remote response on critical issues.",
        links: [{ text: "GS IT AMC contract", href: "/it-amc-dubai" }],
      },
    ],
  },
  enquiry: {
    tag: "Get started",
    heading: "Plan your Azure environment\nwith a cloud specialist",
    highlightLast: 4,
    steps: [
      "Tell us your servers, users and where they run today.",
      "We design the environment and estimate the monthly cost.",
      "You get a proposal with architecture, migration plan and quote.",
    ],
    note: "Clicked Ask about it on a service? The form is already filled in with what you picked.",
    glance: {
      strong: "Microsoft partner in Dubai",
      text: `· ${portfolioFormatted.clients}+ UAE clients · ${portfolioData.years}+ years. See every Microsoft product we supply on our Microsoft partner page.`,
      links: [
        {
          text: "Microsoft partner page",
          href: "/microsoft-partner-dubai",
        },
      ],
    },
    legend: "What do you need?",
    tabs: [
      {
        value: "quote",
        label: "New Azure setup",
        title: "Request an Azure quote",
        pickName: "New Azure setup",
        doneName: "new azure setup",
        modelField: "service",
      },
      {
        value: "migrate",
        label: "Migration",
        title: "Plan an Azure migration",
        pickName: "Migration",
        doneName: "migration",
        modelField: "service",
      },
      {
        value: "review",
        label: "Cost or security review",
        title: "Review your Azure environment",
        pickName: "Cost or security review",
        doneName: "cost or security review",
        modelField: "service",
      },
    ],
    fields: [
      {
        name: "service",
        label: "Azure service",
        type: "select",
        show: ["quote", "migrate", "review"],
        full: true,
        empty: "Not sure, help me choose",
        options: [
          "Azure Virtual Machines",
          "Azure Virtual Desktop or Windows 365",
          "Azure Backup and Site Recovery",
          "Azure Files and Storage",
          "Azure networking and security",
          "Azure Arc and Azure Local",
          "Several of these",
        ],
      },
      {
        name: "servers",
        label: "Number of servers",
        type: "select",
        show: ["quote", "migrate", "review"],
        empty: "Select",
        options: ["1 to 5", "6 to 20", "21 to 50", "Over 50", "None yet"],
      },
      {
        name: "users",
        label: "Number of users",
        type: "select",
        show: ["quote", "migrate"],
        empty: "Select",
        options: ["Up to 25", "26 to 100", "101 to 300", "Over 300"],
      },
      {
        name: "current_hosting",
        label: "Where workloads run today",
        type: "select",
        show: ["migrate", "review"],
        empty: "Select",
        options: [
          "Own server room",
          "Data center or colocation",
          "Another cloud provider",
          "Already on Azure",
        ],
      },
      {
        name: "data_residency",
        label: "Data must stay in the UAE?",
        type: "select",
        show: ["quote", "migrate"],
        empty: "Select",
        options: ["Yes", "No", "Not sure"],
      },
    ],
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder:
      "Applications, data volumes, deadlines, compliance needs",
    page: "azure-cloud-solutions",
    formKey: "service_tabbed_enquiry",
    endpoint: "/api/lets-talk",
    submitText: "Send request",
    sendingText: "Sending…",
    smallText:
      "A GS IT Microsoft specialist will review your request and reply with next steps.",
    errorText:
      "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thank you. Your request is in.",
    engineer: "Microsoft specialist",
    againText: "Send another request",
  },
  footNote:
    "Microsoft, Microsoft 365, Azure, Microsoft Defender, Microsoft Entra, Microsoft Intune, Microsoft Purview, Microsoft Sentinel, Copilot, Teams, Windows and Windows 365 are trademarks of the Microsoft group of companies.",
};
