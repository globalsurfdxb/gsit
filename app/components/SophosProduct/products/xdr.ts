import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-deployment", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-deployment", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/xdr/index.html
export const xdr: SophosProductData = {
  slug: "xdr",
  seo: {
    title: "Sophos XDR in Dubai & UAE | Extended Detection | GS IT",
    description: "Sophos XDR in Dubai: one view across endpoint, firewall, email and cloud signals. Licensed, deployed and supported by GS IT, a Sophos Gold Partner.",
  },
  name: "Sophos Extended Detection & Response (XDR)",
  image: "/assets/images/sophos/products/sophos-xdr.webp",
  category: { label: "Sophos Endpoint Security", href: "/sophos-endpoint-security" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Endpoint Security" },
      { label: "Sophos", brand: true },
      { label: "Sophos XDR" },
    ],
    image: { src: "/assets/images/sophos/products/sophos-xdr.webp", alt: "Sophos XDR product visual" },
    badge: sophosBadge,
    tag: "Cross-Product Threat Visibility",
    heading: ["Sophos", "Extended Detection & Response (XDR)"],
    lead: "Brings endpoint, firewall, email, cloud and third-party signals into one platform, so your team can detect and respond to multi-stage attacks. Licensed and deployed in Dubai and across the UAE by GS IT.",
    pills: ["Open integrations", "GenAI investigation", "90-day data lake"],
    keys: [
      { label: "Includes", value: "Sophos Endpoint and EDR" },
      { label: "Data retention", value: "90 days standard" },
      { label: "Extended retention", value: "1 year, optional" },
      { label: "GenAI tools", value: "Assistant, Summary, Search" },
      { label: "Integrations", value: "Sophos and third-party" },
      { label: "Microsoft 365", value: "Response actions" },
      { label: "Case handling", value: "Automatic cases" },
      { label: "Optional add-ons", value: "NDR, ITDR" },
    ],
    summaryTitle: "In Short",
    summary: [
      { label: "Visibility", text: "endpoint, firewall, email, cloud and identity data" },
      { label: "Speed", text: "AI-prioritized detections and automatic cases" },
      { label: "Search", text: "natural language, no SQL needed" },
      { label: "Response", text: "isolation, rollback and Microsoft 365 actions" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_XDR_Data_Sheet.pdf",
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
    subhead: "Extend coverage to legacy systems, encrypted laptops and remote browsing from the same platform.",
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
    heading: "XDR Capability Overview",
    highlightLast: 1,
    subhead: "Each layer is managed in Sophos Fusion with the rest of your Sophos estate.",
    items: [
      {
        icon: "<path d=\"M12 3l9 5-9 5-9-5 9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
        title: "Open XDR Platform",
        text: "Integrates Sophos and third-party firewall, email, identity, cloud and backup tools.",
      },
      {
        icon: "<circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"M20 20l-4.5-4.5\"/>",
        title: "Natural Language Search",
        text: "Find data for investigations in plain language or from ready-made queries.",
      },
      {
        icon: "<path d=\"M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2z\"/><path d=\"M10 20a2 2 0 0 0 4 0\"/>",
        title: "AI-Prioritized Detections",
        text: "Risk-based scores and MITRE ATT&CK mapping focus effort on real threats.",
      },
      {
        icon: "<path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/>",
        title: "GenAI Investigation",
        text: "AI Assistant, AI Case Summary, AI Command Analysis and AI Search are included.",
      },
      {
        icon: "<path d=\"M3 7l9-4 9 4-9 4-9-4z\"/><path d=\"M3 7v10l9 4 9-4V7\"/><path d=\"M12 11v10\"/>",
        title: "Case Management",
        text: "Cases are created automatically, with tools for team collaboration.",
      },
      {
        icon: "<path d=\"M13 3L5 14h6l-1 7 8-11h-6l1-7z\"/>",
        title: "Automated Response",
        text: "Process termination, ransomware rollback, isolation and adaptive defense act fast.",
      },
    ],
  },
  fitData: {
    tag: "Who It Suits",
    heading: "For In-House Security Operations",
    highlightLast: 2,
    factsFirst: true,
    paragraphs: [
      "Sophos XDR suits organizations with an internal security or IT team that wants one view of threats across endpoints, firewalls, email and cloud. It works with many non-Sophos tools too.",
      "Detection data is kept for 90 days as standard, with one-year retention available. Teams that prefer a 24/7 managed service can move to Sophos MDR. GenAI tools such as AI Assistant and AI Search come included at no extra charge.",
    ],
    facts: [
      { value: "90 days", label: "detection data in the data lake" },
      { value: "1 year", label: "optional data retention" },
      { value: "4", label: "GenAI features included" },
      { value: "5", label: "native Sophos product integrations", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Sophos XDR in Detail",
    highlightLast: 2,
    subhead: "Details taken from Sophos product documentation, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "Sophos XDR datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_XDR_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Platform",
          rows: [
            { label: "Included", value: "Sophos Endpoint and EDR (or use an existing non-Sophos endpoint product)" },
            { label: "Detections", value: "AI-generated threat scores and prioritized detections" },
            { label: "Case management", value: "Automatic case creation, collaboration and response actions" },
            { label: "Search", value: "Natural language AI search and query templates" },
            { label: "GenAI", value: "AI Assistant, AI Case Summary, AI Command Analysis, AI Search" },
            { label: "Data lake", value: "90 days standard; 1-year retention optional" },
          ],
        },
        {
          title: "Integrations",
          rows: [
            { label: "Native Sophos", value: "Endpoint, Mobile, Firewall, ZTNA, Email" },
            {
              label: "Third-party",
              value: "Endpoint, firewall, network, email, cloud, identity, backup, Microsoft 365, Google Workspace",
            },
            { label: "Optional add-ons", value: "Sophos NDR, Sophos ITDR" },
          ],
        },
      ],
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
      ],
    ],
    source: "Source: Sophos published specifications, Sophos XDR solution brochure. Features depend on operating system, configuration and license tier. We confirm entitlements with Sophos before you order.",
  },
  faqHeaderData: {
    tag: "Customer Answers",
    heading: "Common Questions on Sophos XDR",
    highlightLast: 3,
    faqData: [
      {
        question: "Do I need Sophos products everywhere to use XDR?",
        answer: "No. Sophos XDR integrates with many non-Sophos firewall, email, identity, cloud and backup tools. You can even use an existing non-Sophos endpoint product. This lets you keep useful tools you already own while gaining one investigation view.",
      },
      {
        question: "How long is detection data kept?",
        answer: "Sophos keeps detection data in its data lake for 90 days as standard. One-year retention is available for longer investigations or compliance needs. Longer retention helps with slow, quiet attacks that take weeks to surface.",
      },
      {
        question: "What GenAI features come with XDR?",
        answer: "AI Assistant, AI Case Summary, AI Command Analysis and AI Search are included automatically. They help analysts of any skill level move through cases faster. They work in plain language, which lowers the skill needed for complex investigations.",
      },
      {
        question: "Can XDR respond inside Microsoft 365?",
        answer: "Yes. Sophos lists analyst response actions that include Microsoft 365 environments, alongside endpoint actions like isolation and ransomware rollback. That lets your team act on a compromised mailbox or account from the same console.",
      },
      {
        question: "How does XDR relate to Sophos NDR?",
        answer: "Sophos NDR is an optional add-on for XDR. It adds network detections from inside your environment, which XDR then correlates with endpoint and other data. Identity threat detection (ITDR) is another optional add-on for account-based attacks.",
      },
      {
        question: "Does GS IT connect our other tools to XDR?",
        answer: "Yes. We plan which integrations to enable, connect supported tools and confirm data reaches Sophos Fusion. We then review detections with your team. We also tune detections so your team sees fewer, more useful alerts.",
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
        title: "Sophos MDR",
        text: "24/7 managed detection and response",
        image: "/assets/images/sophos/cards/sophos-mdr-card.webp",
        href: "/store/endpoint-security/sophos/mdr",
      },
      {
        title: "Sophos Workload Protection",
        text: "Servers, containers and cloud workloads",
        image: "/assets/images/sophos/cards/sophos-workload-protection-card.webp",
        href: "/store/endpoint-security/sophos/workload-protection",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-xdr",
    product: "Sophos Extended Detection & Response (XDR)",
    heading: "Get a Quote\nfor Sophos XDR",
    sub: "List your security tools and team size, and we will scope the XDR rollout.",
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
    initial: { product: "Sophos XDR" },
    messagePlaceholder: "Operating systems, servers, cloud platforms, current antivirus",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
