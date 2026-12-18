import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-deployment", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-deployment", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/mdr/index.html
export const mdr: SophosProductData = {
  slug: "mdr",
  seo: {
    title: "Sophos MDR in Dubai & UAE | Managed Detection | GS IT",
    description: "Sophos MDR in Dubai: 24/7 managed detection and response by Sophos analysts. Licensed and onboarded by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos Managed Detection & Response (MDR)",
  image: "/assets/images/sophos/products/sophos-mdr.webp",
  category: { label: "Sophos Endpoint Security", href: "/sophos-endpoint-security" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Endpoint Security" },
      { label: "Sophos", brand: true },
      { label: "Sophos MDR" },
    ],
    image: { src: "/assets/images/sophos/products/sophos-mdr.webp", alt: "Sophos MDR product visual" },
    badge: sophosBadge,
    tag: "24/7 Security Operations Service",
    heading: ["Sophos", "Managed Detection & Response (MDR)"],
    lead: "A fully managed service where Sophos analysts and agentic AI detect, investigate and stop attacks around the clock. Licensed and deployed in Dubai and across the UAE by GS IT.",
    pills: ["24/7 analyst response", "500+ integrations", "MDR and MDR Plus"],
    keys: [
      { label: "Coverage", value: "24/7 monitoring" },
      { label: "Response", value: "Unlimited, no hourly caps" },
      { label: "Alert to action", value: "89 seconds (automated)" },
      { label: "Integrations", value: "500+" },
      { label: "Tiers", value: "MDR, MDR Plus" },
      { label: "Incident Response", value: "Included with MDR Plus" },
      { label: "Breach warranty", value: "MDR Plus, qualifying customers" },
      { label: "Platform", value: "Sophos Fusion" },
    ],
    summaryTitle: "In Short",
    summary: [
      { label: "Service", text: "detection, investigation and response 24/7" },
      { label: "Speed", text: "AI resolves many cases end to end" },
      { label: "Tools", text: "works with your existing security stack" },
      { label: "Plus tier", text: "named Incident Response Advisor" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_MDR_Data_Sheet.pdf",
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
    subhead: "Cover older systems, encrypt laptops and secure browser-based work under the same managed service.",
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
    heading: "MDR Capability Overview",
    highlightLast: 1,
    subhead: "Each layer is managed in Sophos Fusion with the rest of your Sophos estate.",
    items: [
      {
        icon: "<path d=\"M4 15v-3a8 8 0 0 1 16 0v3\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/>",
        title: "Around-the-Clock Analysts",
        text: "Sophos experts monitor, investigate and respond at any hour, with no caps.",
      },
      {
        icon: "<path d=\"M13 3L5 14h6l-1 7 8-11h-6l1-7z\"/>",
        title: "Agentic AI SOC",
        text: "AI investigates and acts in seconds inside set boundaries, with analysts owning outcomes.",
      },
      {
        icon: "<path d=\"M12 3l9 5-9 5-9-5 9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
        title: "Works With Your Tools",
        text: "Integrates with hundreds of security and IT products, including Microsoft security.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
        title: "Full-Scale Response",
        text: "Confirmed threats are contained and eradicated, with no extra fees for response.",
      },
      {
        icon: "<circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"M20 20l-4.5-4.5\"/>",
        title: "Threat Hunting",
        text: "Analysts hunt for attacker behavior that automated tools miss.",
      },
      {
        icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/>",
        title: "Email Monitoring System",
        text: "Included with MDR, giving analysts deeper visibility into advanced email threats without changing mail flow.",
      },
    ],
  },
  fitData: {
    tag: "Who It Suits",
    heading: "When You Need a SOC Without Building One",
    highlightLast: 3,
    factsFirst: true,
    paragraphs: [
      "Sophos MDR suits organizations without a 24/7 security team, or teams that want backup outside office hours. Sophos analysts handle detection and response on your behalf.",
      "Choose MDR for round-the-clock monitoring and unlimited response. MDR Plus adds Incident Response team access, a named advisor and a Sophos-underwritten breach protection warranty for qualifying customers. Sophos reports that AI resolves about half of all cases end to end, with analysts handling the rest.",
    ],
    facts: [
      { value: "24/7", label: "monitoring, detection and response" },
      { value: "89 sec", label: "alert to automated response time" },
      { value: "500+", label: "integrations with security and IT tools" },
      { value: "52%", label: "of cases resolved end to end by AI", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Sophos MDR in Detail",
    highlightLast: 2,
    subhead: "Details taken from Sophos product documentation, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "Sophos MDR datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_MDR_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Service",
          rows: [
            { label: "Coverage", value: "24/7 threat monitoring, detection, investigation and response" },
            { label: "Threat response", value: "Unlimited, with no hourly caps or extra fees" },
            { label: "Approach", value: "Agentic AI with human analysts owning outcomes" },
            { label: "Integrations", value: "500+ security and IT tools, including Microsoft security" },
            { label: "Email monitoring", value: "Sophos Email Monitoring System (EMS) included" },
            { label: "Platform", value: "Sophos Fusion" },
          ],
        },
        {
          title: "Tiers",
          rows: [
            {
              label: "Sophos MDR",
              value: "24/7 monitoring, detection, investigation and response; unlimited threat response",
            },
            {
              label: "Sophos MDR Plus",
              value: "Adds Incident Response team access, a named Incident Response Advisor, full threat neutralization, remediation guidance and a post-incident summary",
            },
            { label: "Breach protection", value: "Sophos-underwritten warranty with MDR Plus for qualifying customers" },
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
    source: "Source: Sophos published specifications, Sophos MDR solution brochure. Features depend on operating system, configuration and license tier. We confirm entitlements with Sophos before you order.",
  },
  faqHeaderData: {
    tag: "Customer Answers",
    heading: "Common Questions on Sophos MDR",
    highlightLast: 3,
    faqData: [
      {
        question: "What does Sophos MDR actually do for us?",
        answer: "Sophos analysts and AI watch your environment 24/7, investigate alerts and respond to confirmed threats. Response is unlimited, with no hourly caps or extra fees. Response is unlimited, so a busy month does not bring extra fees.",
      },
      {
        question: "What is the difference between MDR and MDR Plus?",
        answer: "MDR Plus adds access to the Incident Response team, a named Incident Response Advisor, full neutralization, remediation guidance and a post-incident summary. It also adds a breach protection warranty for qualifying customers.",
      },
      {
        question: "Can MDR use our existing security tools?",
        answer: "Yes. Sophos lists more than 500 integrations, including deep Microsoft security integration. Analysts can work with telemetry from tools you already own. That protects earlier investments while adding round-the-clock analyst coverage.",
      },
      {
        question: "How fast does Sophos MDR respond?",
        answer: "Sophos reports an 89-second time between alert and automated response, and says AI resolves 52% of cases end to end. Analysts handle the rest. Fast automated steps buy time while analysts confirm and complete the response.",
      },
      {
        question: "Do we still need an IT team with MDR?",
        answer: "Yes, for daily IT work. MDR handles threat detection and response, and Sophos works with your contacts when action is needed on your systems. Your team stays informed through reports and direct contact when an incident occurs.",
      },
      {
        question: "How does GS IT support an MDR rollout?",
        answer: "We deploy the agents, connect integrations, set up contact and response preferences and check coverage before Sophos starts monitoring. We remain your local contact for licensing, device changes and questions about reports.",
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
        title: "Sophos XDR",
        text: "One view across endpoint, network and cloud",
        image: "/assets/images/sophos/cards/sophos-xdr-card.webp",
        href: "/store/endpoint-security/sophos/xdr",
      },
      {
        title: "Sophos EDR",
        text: "Endpoint protection plus investigation tools",
        image: "/assets/images/sophos/cards/sophos-edr-card.webp",
        href: "/store/endpoint-security/sophos/edr",
      },
      {
        title: "Sophos Endpoint",
        text: "Prevention-first protection for devices",
        image: "/assets/images/sophos/cards/sophos-endpoint-card.webp",
        href: "/store/endpoint-security/sophos/endpoint",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-mdr",
    product: "Sophos Managed Detection & Response (MDR)",
    heading: "Get a Quote\nfor Sophos MDR",
    sub: "Tell us about your environment and on-call coverage, and we will scope Sophos MDR.",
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
    initial: { product: "Sophos MDR" },
    messagePlaceholder: "Operating systems, servers, cloud platforms, current antivirus",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
