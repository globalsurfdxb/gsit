import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-deployment", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-deployment", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/edr/index.html
export const edr: SophosProductData = {
  slug: "edr",
  seo: {
    title: "Sophos EDR in Dubai & UAE | Endpoint Detection | GS IT",
    description: "Sophos EDR in Dubai: Sophos Endpoint plus AI-prioritized detections and threat hunting. Licensed and deployed by GS IT, a Sophos Gold Partner. Get a quote.",
  },
  name: "Sophos Endpoint Detection & Response (EDR)",
  image: "/assets/images/sophos/products/sophos-edr.webp",
  category: { label: "Sophos Endpoint Security", href: "/sophos-endpoint-security" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Endpoint Security" },
      { label: "Sophos", brand: true },
      { label: "Sophos EDR" },
    ],
    image: { src: "/assets/images/sophos/products/sophos-edr.webp", alt: "Sophos EDR product visual" },
    badge: sophosBadge,
    tag: "Investigation & Threat Hunting",
    heading: ["Sophos", "Endpoint Detection & Response (EDR)"],
    lead: "Sophos Endpoint plus AI-prioritized detections, threat hunting and remote response, for IT teams that want to investigate threats themselves. Licensed and deployed in Dubai and across the UAE by GS IT.",
    pills: ["Includes Sophos Endpoint", "Live Response", "MITRE ATT&CK mapping"],
    keys: [
      { label: "Includes", value: "Sophos Endpoint" },
      { label: "Detections", value: "AI-prioritized" },
      { label: "Investigation", value: "Data lake + device data" },
      { label: "Remote access", value: "Live Response terminal" },
      { label: "Framework", value: "MITRE ATT&CK mapping" },
      { label: "Root cause", value: "RCA threat graphs" },
      { label: "Platforms", value: "Windows, macOS, Linux" },
      { label: "Management", value: "Sophos Fusion" },
    ],
    summaryTitle: "In Short",
    summary: [
      { label: "Protection", text: "all Sophos Endpoint layers included" },
      { label: "Detection", text: "AI highlights activity that needs attention" },
      { label: "Response", text: "secure remote terminal to devices" },
      { label: "Users", text: "IT generalists and security analysts" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_EDR_Data_Sheet.pdf",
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
    subhead: "Cover older systems, encrypt laptops and secure remote work alongside your EDR license.",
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
    heading: "EDR Capability Overview",
    highlightLast: 1,
    subhead: "Each layer is managed in Sophos Fusion with the rest of your Sophos estate.",
    items: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
        title: "Endpoint Protection Inside",
        text: "Each EDR license includes the full Sophos Endpoint prevention stack.",
      },
      {
        icon: "<circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"M20 20l-4.5-4.5\"/>",
        title: "AI-Prioritized Detections",
        text: "Highlights suspicious activity that needs immediate attention, with context.",
      },
      {
        icon: "<path d=\"M4 20V10M10 20V4M16 20v-8M22 20H2\"/>",
        title: "Data Lake & Device Data",
        text: "Query recent activity in the Sophos data lake, even when a device is offline.",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 9l3 3-3 3M12 15h5\"/>",
        title: "Live Response",
        text: "Open a secure, audited terminal session on a device to investigate and fix issues.",
      },
      {
        icon: "<path d=\"M12 3l9 5-9 5-9-5 9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
        title: "MITRE ATT&CK Mapping",
        text: "Detections map to attacker tactics so you can see gaps in coverage.",
      },
      {
        icon: "<path d=\"M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1\"/><path d=\"M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1\"/>",
        title: "Root Cause Analysis",
        text: "Threat graphs show how an attack started and which files and processes it touched.",
      },
    ],
  },
  fitData: {
    tag: "Who It Suits",
    heading: "For Teams That Investigate In-House",
    highlightLast: 2,
    factsFirst: true,
    paragraphs: [
      "Sophos EDR suits IT teams that want to look into suspicious activity themselves. It keeps the prevention of Sophos Endpoint and adds tools to understand what happened on a device.",
      "If you want detections from firewalls, email and cloud in one place, Sophos XDR is the next step. If you would rather hand investigation to experts, Sophos MDR covers it 24/7. Live Response lets your team fix issues on remote devices without a site visit.",
    ],
    facts: [
      { value: "30 days", label: "detection data retained as standard" },
      { value: "1 year", label: "optional extended data retention" },
      { value: "3", label: "OS families: Windows, macOS, Linux" },
      { value: "1", label: "agent for prevention and EDR", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Sophos EDR in Detail",
    highlightLast: 2,
    subhead: "Details taken from Sophos product documentation, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "Sophos EDR datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_EDR_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Detection & Response",
          rows: [
            { label: "Detections", value: "AI-prioritized threat detections" },
            { label: "Investigation", value: "Sophos data lake plus on-device data, including historical activity" },
            { label: "Live Response", value: "Secure, audited remote terminal access" },
            { label: "Data retention", value: "30 days in the Sophos data lake as standard, upgradeable to 1 year" },
            { label: "MITRE ATT&CK", value: "Automatic mapping of detections" },
            { label: "RCA threat graphs", value: "Included" },
            { label: "AI tools", value: "Outcome-focused AI to speed investigation" },
          ],
        },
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
      [
        {
          title: "Platforms & Management",
          rows: [
            { label: "Platforms", value: "One agent for Windows, macOS and Linux endpoints and servers" },
            { label: "Management", value: "Sophos Fusion cloud console" },
            { label: "Synchronized Security", value: "Security Heartbeat with Sophos Firewall (conditions apply)" },
          ],
        },
      ],
    ],
    source: "Source: Sophos published specifications, Sophos Endpoint and EDR solution brochure. Features depend on operating system, configuration and license tier. We confirm entitlements with Sophos before you order.",
  },
  faqHeaderData: {
    tag: "Customer Answers",
    heading: "Common Questions on Sophos EDR",
    highlightLast: 3,
    faqData: [
      {
        question: "Does Sophos EDR include antivirus?",
        answer: "Yes. Sophos EDR includes Sophos Endpoint, so you get the full prevention stack and the detection and response tools in one license and one agent. Policies and exclusions carry over, so upgrading from Sophos Endpoint is straightforward.",
      },
      {
        question: "Who is Sophos EDR designed for?",
        answer: "Sophos designed it for IT generalists and security analysts. Guided detections and AI tools help a smaller team work through alerts without deep security training. Experienced analysts still get deep data access and query tools when they need them.",
      },
      {
        question: "What is Live Response?",
        answer: "Live Response opens a secure, audited command line session on a protected device. Your team can investigate and fix issues remotely, without visiting the machine. Sessions are audited, which helps with compliance reviews.",
      },
      {
        question: "Can EDR look at devices that are offline?",
        answer: "Yes, in part. Sophos keeps data in its cloud data lake, so you can review historical activity from a device even while it is offline. Detection data stays for 30 days as standard, upgradeable to one year, which helps when a laptop is lost or switched off during an investigation.",
      },
      {
        question: "How is EDR different from XDR?",
        answer: "EDR works with endpoint and server data. XDR adds data from firewalls, email, cloud, identity and third-party tools, so you can investigate attacks that span several systems. Both use the same agent, so moving to XDR does not require a new rollout.",
      },
      {
        question: "Can GS IT help us use EDR day to day?",
        answer: "We deploy the agent, set up policies and walk your team through investigations and Live Response. If you prefer experts to watch alerts 24/7, Sophos MDR is the option.",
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
        title: "Sophos Endpoint",
        text: "Prevention-first protection for devices",
        image: "/assets/images/sophos/cards/sophos-endpoint-card.webp",
        href: "/store/endpoint-security/sophos/endpoint",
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
    page: "sophos-edr",
    product: "Sophos Endpoint Detection & Response (EDR)",
    heading: "Get a Quote\nfor Sophos EDR",
    sub: "Tell us about your IT team and devices, and we will confirm whether EDR fits.",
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
    initial: { product: "Sophos EDR" },
    messagePlaceholder: "Operating systems, servers, cloud platforms, current antivirus",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
