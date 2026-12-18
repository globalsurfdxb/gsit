import { portfolioData, portfolioFormatted } from "@/app/components/common/data";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import type { TrustItem } from "@/app/components/SophosProduct/Sections/Trust";
import type { CapabilitiesData } from "@/app/components/SophosProduct/Sections/Capabilities";
import type { OverviewData } from "@/app/components/CiscoProduct/Sections/OverviewBlock";
import { SOPHOS_IMG, sophosBadge, sophosEnquiry } from "@/app/components/SophosProduct/products/sophos-shared";
import type { PartnerHeroData } from "./Sections/Hero";
import type { RangeData, RangeFamily } from "./Sections/Range";

// Content for /sophos-partner-dubai

export const seo = {
  title: "Sophos Partner in Dubai | Sophos Gold Partner | GS IT",
  description:
    "GS IT is a Sophos Gold Partner in Dubai. We supply, license, deploy and support Sophos firewalls, endpoint, email, Wi-Fi and switches across the UAE.",
  image: `${SOPHOS_IMG}/sophos-quote-art-firewall.webp`,
};

export const heroData: PartnerHeroData = {
  art: `${SOPHOS_IMG}/sophos-quote-art-firewall.webp`,
  badge: sophosBadge,
  tag: "Sophos Gold Partner in Dubai",
  heading: ["Sophos Partner in Dubai", "From Firewall to Inbox"],
  sub: "GS IT is a Sophos Gold Partner. We supply, license, deploy and support Sophos firewalls, endpoint, email, Wi-Fi and switches for businesses across Dubai and the UAE, from one office to many.",
  primary: { text: "Explore Sophos products", href: "#range" },
  secondary: { text: "Talk to a Sophos specialist", href: "#start" },
  stats: [
    { value: `${portfolioData.years}+ years`, label: "in the UAE" },
    { value: `${portfolioFormatted.clients}+`, label: "clients" },
    { value: "150+", label: "specialists" },
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
  ],
};

export const trust: TrustItem[] = [
  {
    icon: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/>',
    title: "Genuine Sophos Licensing",
    text: "Hardware and subscriptions from official Sophos channels",
  },
  {
    icon: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/>',
    title: "Sized Before You Buy",
    text: "Links, users and sites checked first",
  },
  {
    icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
    title: "Deployed by Our Engineers",
    text: "Setup, policy migration and handover",
  },
  {
    icon: '<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
    title: "Renewals Tracked",
    text: "Licences reviewed before they expire",
  },
];

export const whySophosData: CapabilitiesData = {
  tag: "Why Sophos",
  heading: "One Platform.\nEvery Layer Covered.",
  highlightLast: 3,
  subhead:
    "Sophos protects your network, devices and inbox, and lets each layer share what it sees. That shortens the time between a threat appearing and someone acting on it.",
  wide: true,
  items: [
    {
      icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
      title: "One Console",
      text: "Firewall, endpoint, email, Wi-Fi and switches are managed together in Sophos Fusion, so your team works from one view.",
    },
    {
      icon: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
      title: "Synchronized Security",
      text: "Firewall and endpoint share device health through Security Heartbeat and can isolate an infected device automatically.",
    },
    {
      icon: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
      title: "Analysts on Call",
      text: "Sophos MDR adds 24/7 Sophos analysts who detect, investigate and stop attacks on your behalf.",
    },
    {
      icon: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
      title: "Sized for Any Scale",
      text: "From the fanless XGS 88 in a small office to the XGS 8500 in a data center, on one operating system.",
    },
  ],
};

// "Ask about it": opens the quote form with the product family picked
const ask = (area: string) => ({ text: "Ask about it", href: enquiryHref("quote", { fields: { area } }) });

const families: RangeFamily[] = [
  {
    id: "firewall",
    image: { src: `${SOPHOS_IMG}/products/sophos-xgs-4580.webp`, alt: "Sophos XGS 4580 firewall front view" },
    tag: "Network Security",
    title: "Sophos Firewall",
    lead: "XGS appliances that inspect encrypted traffic, connect branches and apply one policy across every site.",
    cats: [
      { title: "Desktop", text: "XGS 88 to XGS 138, including fanless and Wi-Fi models for offices and branches." },
      { title: "1U Rackmount", text: "XGS 2100 to XGS 4500 for head offices and campuses." },
      { title: "1U Rackmount, x80 Series", text: "XGS 2380 to XGS 5580, the newer 1U models with multi-gig copper and faster fiber ports." },
      { title: "2U Rackmount", text: "XGS 5500 to XGS 8500 for data centers and large campuses." },
      { title: "Network Detection & Response", text: "Sophos NDR watches internal traffic for threats that never cross the firewall." },
    ],
    foot: { label: "Licensing:", text: "Xstream Protection or Xstream Plus bundles" },
    view: { text: "View Sophos Firewall range", href: "/sophos-firewall-products" },
    ask: ask("Sophos Firewall"),
  },
  {
    id: "endpoint",
    image: { src: `${SOPHOS_IMG}/products/sophos-xdr.webp`, alt: "Sophos XDR console in Sophos Fusion" },
    tag: "Endpoint & Response",
    title: "Sophos Endpoint Security",
    lead: "Protection for laptops, servers and phones, with options that scale up to a fully managed 24/7 service.",
    cats: [
      { title: "Endpoint & Response", text: "Sophos Endpoint, EDR, XDR and MDR, from prevention-first protection to a managed SOC." },
      { title: "Servers, Mobile & Workspace", text: "Workload Protection, Sophos Mobile and Workspace Protection for servers, phones and hybrid teams." },
    ],
    foot: { label: "Managed in:", text: "Sophos Fusion" },
    view: { text: "View Sophos Endpoint Security range", href: "/sophos-endpoint-security" },
    ask: ask("Sophos Endpoint Security"),
  },
  {
    id: "email",
    image: { src: `${SOPHOS_IMG}/products/sophos-email.webp`, alt: "Sophos Email protection features" },
    tag: "Email Security",
    title: "Sophos Email Security",
    lead: "Cloud email security that stops phishing, business email compromise and malware before it reaches your users.",
    cats: [
      { title: "Sophos Email", text: "Spam, malware and phishing protection, with data loss prevention for outbound mail." },
      { title: "Sophos Email Plus", text: "Everything in Sophos Email, plus DMARC Manager, Message Replay and extended message history." },
    ],
    foot: { label: "Managed in:", text: "Sophos Fusion" },
    view: { text: "View Sophos Email Security range", href: "/sophos-email-security" },
    ask: ask("Sophos Email Security"),
  },
  {
    id: "wireless",
    image: { src: `${SOPHOS_IMG}/products/sophos-ap6-840.webp`, alt: "Sophos AP6 840 access point" },
    tag: "Wireless",
    title: "Sophos Access Points",
    lead: "Wi-Fi 6 and 6E access points for offices, warehouses and outdoor areas.",
    cats: [
      { title: "Indoor", text: "AP6 420, 420E, 840 and 840E, from standard office floors to dense meeting spaces." },
      { title: "Outdoor", text: "AP6 420X with external antennas for yards, terraces and loading areas." },
    ],
    foot: { label: "Models:", text: "5 current AP6 access points" },
    view: { text: "View Sophos Access Points range", href: "/sophos-access-points" },
    ask: ask("Sophos Access Points"),
  },
  {
    id: "switches",
    image: { src: `${SOPHOS_IMG}/products/sophos-cs210-24fp.webp`, alt: "Sophos CS210-24FP switch front view" },
    tag: "Switching",
    title: "Sophos Switches",
    lead: "Access switches with PoE for phones, cameras and access points, from 8 to 48 ports.",
    cats: [
      { title: "1 GE", text: "CS101 and CS110 gigabit switches, with and without PoE." },
      { title: "2.5 GE", text: "CS210 multi-gig switches for Wi-Fi 6 and 6E access points." },
      { title: "10 GE", text: "CS1010-8FP for high-bandwidth links and PoE++ devices." },
    ],
    foot: { label: "Models:", text: "11 current CS switches" },
    view: { text: "View Sophos Switches range", href: "/sophos-switch" },
    ask: ask("Sophos Switches"),
  },
];

export const rangeData: RangeData = {
  tag: "Sophos Product Range",
  heading: "Sophos Products\nWe Supply in Dubai",
  highlightLast: 4,
  subhead:
    "Five product families, grouped the way you buy them. Each is quoted, configured and supported by our team, with licences tracked from the first order.",
  families,
};

export const servicesData: CapabilitiesData = {
  tag: "What We Do With Sophos",
  heading: "From First Quote to Every Renewal",
  highlightLast: 3,
  subhead: "You get one team for the whole lifecycle, so nothing falls between the reseller, the installer and the support desk.",
  wide: true,
  items: [
    {
      icon: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/>',
      title: "Supply & Licensing",
      text: "Genuine hardware and subscriptions, quoted to your user count and growth plans.",
    },
    {
      icon: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
      title: "Design & Sizing",
      text: "We match models and licences to your links, users and sites before you order.",
    },
    {
      icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
      title: "Deployment & Migration",
      text: "Our engineers install, configure and move policies from your current firewall or antivirus.",
    },
    {
      icon: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
      title: "Support & Renewals",
      text: "Ongoing support and renewals tracked before they lapse. AMC clients get a 10-minute remote critical response.",
    },
  ],
};

export const whyGsitData: OverviewData = {
  tag: "Why GS IT",
  heading: "One Partner. Every Layer of Your IT.",
  highlightLast: 5,
  paragraphs: [
    "Sophos is one part of what we run for clients. GS IT also covers core IT, cabling, AV and cloud, so the team securing your network understands everything connected to it.",
    `Our 150+ specialists support organizations including Dubai Municipality, Emaar and Nakheel, and clients rate us ${portfolioData.google_score}/5 on Google.`,
  ],
  facts: [
    { value: `${portfolioData.years}+ years`, label: "delivering IT in the UAE" },
    { value: `${portfolioFormatted.clients}+`, label: "clients across the UAE" },
    { value: "98%", label: "client retention" },
    { value: "10 min", label: "remote critical response for AMC clients", dark: true },
  ],
  factsFirst: true,
};

export const faqHeaderData = {
  tag: "Common Questions",
  heading: "Buying Sophos in Dubai",
  highlightLast: 2,
  faqData: [
    {
      question: "Is GS IT an authorized Sophos partner in Dubai?",
      answer:
        "Yes. GS IT is a Sophos Gold Partner. We source hardware and subscriptions through official Sophos channels, and our team supplies, configures and supports Sophos products for businesses across Dubai and the UAE, from single offices to multi-site organizations.",
    },
    {
      question: "Which Sophos products can we buy from GS IT?",
      answer:
        "The full range on this page: XGS firewalls and Sophos NDR, Sophos Endpoint, EDR, XDR and MDR, Workload Protection, Sophos Mobile and Workspace Protection, Sophos Email and Email Plus, AP6 access points and Sophos switches. Each one is quoted, deployed and supported by our team.",
    },
    {
      question: "Can you renew our existing Sophos licences?",
      answer:
        "Yes. Share your current licence details or serial numbers and we will check expiry dates and coverage, then quote the renewal. If your licences sit with another partner today, we can take over renewals and support without changing how your setup runs.",
    },
    {
      question: "Can you migrate us from another firewall or antivirus?",
      answer:
        "Yes. We review your current rules and policies, rebuild them on Sophos and plan the cutover around your working hours. On endpoints, the old antivirus is removed in a planned order, so devices are never left without protection during the move.",
    },
    {
      question: "Do we need our own security team to run Sophos?",
      answer:
        "No. Sophos MDR gives you 24/7 monitoring and response from Sophos analysts. If you prefer to run it in-house, we set up the console, policies and alerts, and walk your IT team through day-to-day use before we hand it over to them.",
    },
    {
      question: "What support do we get after installation?",
      answer:
        "Every deployment ends with a documented handover and ongoing support from our team. Clients on a GS IT AMC get a 10-minute remote critical response and licence tracking, so renewals are raised well before anything expires and your protection never lapses.",
    },
  ],
};

export const enquiry: EnquiryTabsData = {
  ...sophosEnquiry({
    page: "sophos-partner-dubai",
    product: "Sophos (partner page)",
    heading: "Talk to a\nSophos Specialist",
    sub: "Tell us what you need to protect. We will recommend the right Sophos products and licences, and send a clear proposal.",
    steps: [
      "Share your sites, users and what you run today.",
      "We size the products and licences to fit.",
      "You get a proposal with the design, timeline and quote.",
    ],
    links: [
      { text: "Looking beyond Sophos? See our " },
      { text: "cyber security services in Dubai", href: "/cyber-security-solutions-dubai" },
      { text: "." },
    ],
    art: `${SOPHOS_IMG}/sophos-quote-art-endpoint.webp`,
    tabs: [{ value: "quote", label: "Quote", title: "Request a Sophos Quote" }],
    fields: [
      {
        name: "area",
        label: "Product family",
        type: "select",
        show: ["quote"],
        empty: "Not sure yet",
        options: families.map((f) => f.title), // same names as the "Ask about it" links
      },
      {
        name: "need",
        label: "What do you need?",
        type: "select",
        show: ["quote"],
        noEmpty: true,
        options: ["New purchase", "Licence renewal", "Migration to Sophos", "Support for an existing setup"],
      },
      {
        name: "users",
        label: "Users or devices",
        type: "select",
        show: ["quote"],
        options: ["Up to 25", "26 to 100", "101 to 500", "501 to 2,000", "Over 2,000"],
      },
      {
        name: "sites",
        label: "Number of sites",
        type: "select",
        show: ["quote"],
        options: ["1", "2 to 5", "6 to 20", "More than 20"],
      },
    ],
    initial: { need: "New purchase" },
    messagePlaceholder: "Current firewall or antivirus, renewal dates, sites to cover",
    smallText: "Our team will review your request and reply with next steps.",
  }),
  linkFields: ["area"],
};
