import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-deployment", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-deployment", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/endpoint/index.html
export const endpoint: SophosProductData = {
  slug: "endpoint",
  seo: {
    title: "Sophos Endpoint in Dubai & UAE | Endpoint Protection | GS IT",
    description: "Sophos Endpoint in Dubai: prevention-first protection for laptops, desktops and servers. Licensed, deployed and managed by GS IT, a Sophos Gold Partner.",
  },
  name: "Sophos Endpoint",
  image: "/assets/images/sophos/products/sophos-endpoint.webp",
  category: { label: "Sophos Endpoint Security", href: "/sophos-endpoint-security" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Endpoint Security" },
      { label: "Sophos", brand: true },
      { label: "Sophos Endpoint" },
    ],
    image: { src: "/assets/images/sophos/products/sophos-endpoint.webp", alt: "Sophos Endpoint product visual" },
    badge: sophosBadge,
    tag: "Next-Gen Antivirus & Prevention",
    heading: ["Sophos", "Endpoint"],
    lead: "Prevention-first protection for laptops, desktops and servers, blocking exploits, ransomware and attacker techniques with strong defaults. Licensed and deployed in Dubai and across the UAE by GS IT.",
    pills: ["60+ exploit mitigations", "CryptoGuard rollback", "Windows, macOS, Linux"],
    keys: [
      { label: "Platforms", value: "Windows, macOS, Linux" },
      { label: "Agent", value: "Single lightweight agent" },
      { label: "Exploit mitigations", value: "60+, on by default" },
      { label: "Ransomware", value: "CryptoGuard rollback" },
      { label: "Adaptive defense", value: "Adaptive Attack Protection" },
      { label: "AI controls", value: "Shadow AI visibility" },
      { label: "Management", value: "Sophos Fusion" },
      { label: "Upgrade path", value: "EDR, XDR or MDR" },
    ],
    summaryTitle: "In Short",
    summary: [
      { label: "Prevention", text: "blocks threats before, during and after execution" },
      { label: "Ransomware", text: "rolls back encrypted files automatically" },
      { label: "Controls", text: "web, app, device and data loss controls" },
      { label: "Console", text: "managed in Sophos Fusion" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_Endpoint_Data_Sheet.pdf",
  },
  trust: [
    {
      icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
      title: "Genuine Sophos Licensing",
      text: "Subscriptions issued through official Sophos channels",
    },
    {
      icon: "<path d=\"M14.5 5.5a4 4 0 0 0 5 5L12 18l-3 3-3-3 3-3 7.5-7.5\"/>",
      title: "Guided Rollout",
      text: "Agents deployed and policies tuned with your team",
    },
    {
      icon: "<path d=\"M9 14L4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-3\"/>",
      title: "Migration From Old Antivirus",
      text: "Previous tools removed in a planned order",
    },
    {
      icon: "<path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>",
      title: "Renewal Tracking",
      text: "Licenses and device counts reviewed before expiry",
    },
  ],
  optionsData: {
    tag: "Coverage Options",
    heading: "Add-Ons You Can Include",
    highlightLast: 3,
    subhead: "Extend protection to older systems, encrypt laptops or secure remote browsing from the same console.",
    groups: [
      {
        cards: [
          {
            image: "/assets/images/sophos/sophos-endpoint-for-legacy-platforms.webp",
            alt: "Sophos Endpoint for Legacy Platforms",
            title: "Legacy Platforms",
            badge: { text: "Optional" },
            text: "Extends protection to retired operating systems that cannot be upgraded yet. Sophos confirms which versions qualify.",
          },
          {
            image: "/assets/images/sophos/sophos-full-disk-encryption.webp",
            alt: "Sophos Full Disk Encryption",
            title: "Full Disk Encryption",
            badge: { text: "Optional" },
            text: "Manages BitLocker and FileVault on Windows and macOS endpoints. Not available for servers.",
          },
          {
            image: "/assets/images/sophos/sophos-workspace-protection.webp",
            alt: "Sophos Workspace Protection",
            title: "Workspace Protection",
            badge: { text: "Optional" },
            text: "Adds Protected Browser, ZTNA, DNS Protection and the Email Monitoring System for remote and hybrid staff.",
          },
        ],
      },
    ],
  },
  capabilitiesData: {
    tag: "Defense Layers",
    heading: "Endpoint Capability Overview",
    highlightLast: 2,
    subhead: "Each layer is managed in Sophos Fusion with the rest of your Sophos estate.",
    items: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
        title: "Deep Learning AI",
        text: "Several AI models judge files before they run, including new and AI-mutated malware.",
      },
      {
        icon: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>",
        title: "Anti-Exploitation",
        text: "More than 60 mitigations block memory attacks and app abuse with no per-app setup.",
      },
      {
        icon: "<path d=\"M9 14L4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-3\"/>",
        title: "CryptoGuard Rollback",
        text: "Detects malicious encryption, even from a remote device, and restores affected files.",
      },
      {
        icon: "<path d=\"M13 3L5 14h6l-1 7 8-11h-6l1-7z\"/>",
        title: "Adaptive Attack Protection",
        text: "Raises defenses on a device the moment a hands-on-keyboard attack is detected.",
      },
      {
        icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>",
        title: "Web & Application Control",
        text: "Blocks risky sites and apps by category, including generative AI tools.",
      },
      {
        icon: "<path d=\"M3 7l9-4 9 4-9 4-9-4z\"/><path d=\"M3 7v10l9 4 9-4V7\"/><path d=\"M12 11v10\"/>",
        title: "Peripheral & Data Controls",
        text: "Limits USB, Bluetooth and data transfers to reduce data loss.",
      },
    ],
  },
  fitData: {
    tag: "Who It Suits",
    heading: "Strong Defaults for IT Generalists",
    highlightLast: 3,
    factsFirst: true,
    paragraphs: [
      "Sophos Endpoint suits organizations that want strong protection without a security team watching alerts. Most protections are on by default, so a small IT team can roll it out quickly.",
      "It is the base layer for EDR, XDR and MDR. If you later want investigation tools or a 24/7 service, you upgrade the license and keep the same agent.",
    ],
    facts: [
      { value: "60+", label: "exploit mitigations on by default" },
      { value: "600,000+", label: "customers feeding Live Protection" },
      { value: "3", label: "operating system families covered" },
      { value: "1", label: "lightweight agent per device", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Sophos Endpoint in Detail",
    highlightLast: 2,
    subhead: "Details taken from Sophos product documentation, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "Sophos Endpoint datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_Endpoint_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Protection",
          rows: [
            {
              label: "Deep learning malware protection",
              value: "Multiple AI models block known and new malware before execution",
            },
            { label: "Anti-exploitation", value: "60+ proprietary mitigations on by default for each protected process" },
            {
              label: "Ransomware",
              value: "CryptoGuard detection with automatic file rollback; Master Boot Record protection",
            },
            { label: "Adaptive defenses", value: "Adaptive Attack Protection and Critical Attack Warning" },
            {
              label: "Attack surface controls",
              value: "Web protection, web control, application control, peripheral control, data loss prevention, download reputation",
            },
            {
              label: "Other layers",
              value: "AMSI protection, malicious traffic detection, application lockdown, tamper protection, Live Protection lookups",
            },
          ],
        },
        {
          title: "Platforms & Management",
          rows: [
            { label: "Platforms", value: "One agent for Windows, macOS and Linux endpoints and servers" },
            { label: "Management", value: "Sophos Fusion cloud console" },
            { label: "Synchronized Security", value: "Security Heartbeat with Sophos Firewall (conditions apply)" },
            { label: "Shadow AI", value: "Visibility and generative AI controls through web and application control" },
          ],
        },
      ],
      [
        {
          title: "Add-Ons",
          rows: [
            {
              label: "Full Disk Encryption",
              value: "Optional; BitLocker and FileVault on supported Windows and macOS endpoints",
            },
            { label: "Legacy Platforms", value: "Optional; eligible retired operating systems" },
            {
              label: "Workspace Protection",
              value: "Optional; Protected Browser, ZTNA, DNS Protection, Email Monitoring System",
            },
          ],
        },
      ],
    ],
    source: "Source: Sophos published specifications, Sophos Endpoint and EDR solution brochure. Features depend on operating system, configuration and license tier. We confirm entitlements with Sophos before you order.",
  },
  faqHeaderData: {
    tag: "Customer Answers",
    heading: "Common Questions on Sophos Endpoint",
    highlightLast: 3,
    faqData: [
      {
        question: "What does Sophos Endpoint protect?",
        answer: "It protects Windows, macOS and Linux laptops, desktops and servers with one agent. Protection covers malware, exploits, ransomware and attacker techniques, plus web, application and device controls. Policies follow devices whether staff work in the office, at home or on the road.",
      },
      {
        question: "Do I need to tune Sophos Endpoint after installing it?",
        answer: "Very little. Sophos enables its exploit mitigations and recommended policies by default. We still review policies with you so exclusions and web rules match how your team works. Strong defaults mean protection is active as soon as the agent installs.",
      },
      {
        question: "How does CryptoGuard stop ransomware?",
        answer: "CryptoGuard watches file contents for malicious encryption. If it spots an attack, it stops the process and rolls affected files back, including attacks run against network shares from another device.",
      },
      {
        question: "Can Sophos Endpoint control generative AI tools?",
        answer: "Yes. Web control and application control include generative AI categories, so you can allow, warn or block AI tools and see where staff use them. This helps you support approved AI tools while keeping data away from unapproved ones.",
      },
      {
        question: "What is the difference between Endpoint and EDR?",
        answer: "Sophos Endpoint focuses on prevention. Sophos EDR includes Endpoint and adds AI-prioritized detections, threat hunting, data lake access and Live Response for remote investigation. Moving to EDR later keeps the same agent and adds the new tools through the license.",
      },
      {
        question: "Can GS IT replace our existing antivirus?",
        answer: "Yes. We plan the removal of your existing product, deploy the Sophos agent in phases and confirm each group is protected before moving on. Each step is planned around your working hours to keep disruption low.",
      },
    ],
  },
  relatedData: {
    tag: "More Protection",
    heading: "Other Sophos Security Products",
    highlightLast: 2,
    subhead: "See which products work with this one or extend its coverage.",
    items: [
      {
        title: "Sophos EDR",
        text: "Endpoint protection plus investigation tools",
        image: "/assets/images/sophos/cards/sophos-edr-card.webp",
        href: "/store/endpoint-security/sophos/edr",
      },
      {
        title: "Sophos XDR",
        text: "One view across endpoint, network and cloud",
        image: "/assets/images/sophos/cards/sophos-xdr-card.webp",
        href: "/store/endpoint-security/sophos/xdr",
      },
      {
        title: "Sophos MDR",
        text: "24/7 managed detection and response",
        image: "/assets/images/sophos/cards/sophos-mdr-card.webp",
        href: "/store/endpoint-security/sophos/mdr",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-endpoint",
    product: "Sophos Endpoint",
    heading: "Get a Quote\nfor Sophos Endpoint",
    sub: "Tell us how many devices and servers you run, and we will propose the right license.",
    steps: [
      "Tell us how many laptops, servers and mobiles you run.",
      "We match the protection tier to your team and risk level.",
      "You get a proposal with the rollout plan, timeline and quote.",
    ],
    links: [
      { text: "Part of our range as a " },
      { text: "Sophos Gold Partner in Dubai", href: "/sophos-partner-dubai" },
      { text: ". See also our " },
      { text: "cyber security services in Dubai", href: "/cyber-security-solutions-dubai" },
      { text: "." },
    ],
    art: "/assets/images/sophos/sophos-quote-art-endpoint.webp",
    tabs: [
      { value: "new-deployment", label: "New deployment", title: "Request an Endpoint Security Quote" },
      { value: "add-edr-xdr-or-mdr", label: "Add EDR, XDR or MDR", title: "Add Detection & Response" },
      { value: "license-renewal", label: "License renewal", title: "Renew Your Sophos License" },
      { value: "move-from-another-vendor", label: "Move from another vendor", title: "Plan Your Move to Sophos" },
    ],
    fields: [
      {
        name: "product",
        label: "Product",
        type: "select",
        show: ["new-deployment"],
        full: true,
        empty: "Not sure yet",
        options: [
          "Sophos Endpoint",
          "Sophos EDR",
          "Sophos XDR",
          "Sophos MDR",
          "Sophos Workload Protection",
          "Sophos Mobile",
          "Sophos Workspace Protection",
        ],
      },
      {
        name: "devices",
        label: "Number of devices",
        type: "select",
        show: ["new-deployment"],
        options: ["Up to 25", "26 to 100", "101 to 500", "501 to 2,000", "Over 2,000"],
      },
      {
        name: "managed",
        label: "Who will run it?",
        type: "select",
        show: ["new-deployment"],
        empty: "Not sure",
        options: ["Our IT team", "Sophos MDR"],
      },
      {
        name: "timeline",
        label: "Timeline",
        type: "select",
        show: ["new-deployment"],
        full: true,
        empty: "Not sure yet",
        options: ["Within a month", "In 1 to 3 months", "Later this year"],
      },
      {
        name: "current",
        label: "Sophos product in use",
        type: "select",
        show: ["add-edr-xdr-or-mdr"],
        options: ["Sophos Endpoint", "Sophos EDR", "Sophos XDR"],
      },
      {
        name: "target",
        label: "Move to",
        type: "select",
        show: ["add-edr-xdr-or-mdr"],
        empty: "Not sure yet",
        options: ["Sophos EDR", "Sophos XDR", "Sophos MDR", "Sophos MDR Plus"],
      },
      {
        name: "devices",
        label: "Number of devices",
        type: "select",
        show: ["add-edr-xdr-or-mdr"],
        options: ["Up to 25", "26 to 100", "101 to 500", "501 to 2,000", "Over 2,000"],
      },
      {
        name: "timeline",
        label: "Timeline",
        type: "select",
        show: ["add-edr-xdr-or-mdr"],
        empty: "Not sure yet",
        options: ["Within a month", "In 1 to 3 months", "Later this year"],
      },
      {
        name: "product",
        label: "Product",
        type: "select",
        show: ["license-renewal"],
        empty: "Not sure yet",
        options: [
          "Sophos Endpoint",
          "Sophos EDR",
          "Sophos XDR",
          "Sophos MDR",
          "Sophos Workload Protection",
          "Sophos Mobile",
          "Sophos Workspace Protection",
        ],
      },
      {
        name: "devices",
        label: "Number of devices",
        type: "select",
        show: ["license-renewal"],
        options: ["Up to 25", "26 to 100", "101 to 500", "501 to 2,000", "Over 2,000"],
      },
      { name: "expiry", label: "License expiry date", type: "month", show: ["license-renewal"] },
      {
        name: "term",
        label: "Term",
        type: "select",
        show: ["license-renewal"],
        empty: "Not sure yet",
        options: ["1 year", "3 years"],
      },
      {
        name: "vendor",
        label: "Antivirus or EDR in use",
        type: "text",
        show: ["move-from-another-vendor"],
        placeholder: "e.g. the product you use today",
      },
      {
        name: "product",
        label: "Product",
        type: "select",
        show: ["move-from-another-vendor"],
        empty: "Not sure yet",
        options: [
          "Sophos Endpoint",
          "Sophos EDR",
          "Sophos XDR",
          "Sophos MDR",
          "Sophos Workload Protection",
          "Sophos Mobile",
          "Sophos Workspace Protection",
        ],
      },
      {
        name: "devices",
        label: "Number of devices",
        type: "select",
        show: ["move-from-another-vendor"],
        options: ["Up to 25", "26 to 100", "101 to 500", "501 to 2,000", "Over 2,000"],
      },
      {
        name: "timeline",
        label: "Timeline",
        type: "select",
        show: ["move-from-another-vendor"],
        empty: "Not sure yet",
        options: ["Within a month", "In 1 to 3 months", "Later this year"],
      },
    ],
    initial: { product: "Sophos Endpoint" },
    messagePlaceholder: "Operating systems, servers, cloud platforms, current antivirus",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
