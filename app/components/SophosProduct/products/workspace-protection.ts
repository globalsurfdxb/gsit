import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-deployment", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-deployment", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/workspace-protection/index.html
export const workspaceProtection: SophosProductData = {
  slug: "workspace-protection",
  seo: {
    title: "Sophos Workspace Protection in Dubai & UAE | GS IT",
    description: "Sophos Workspace Protection in Dubai: Protected Browser, ZTNA and DNS protection for hybrid teams. Deployed by GS IT, a Sophos Gold Partner. Get a quote.",
  },
  name: "Sophos Workspace Protection",
  image: "/assets/images/sophos/products/sophos-workspace-protection.webp",
  category: { label: "Sophos Endpoint Security", href: "/sophos-endpoint-security" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Endpoint Security" },
      { label: "Sophos", brand: true },
      { label: "Sophos Workspace Protection" },
    ],
    image: {
      src: "/assets/images/sophos/products/sophos-workspace-protection.webp",
      alt: "Sophos Workspace Protection product visual",
    },
    badge: sophosBadge,
    tag: "Secure Browser & Zero Trust Access",
    heading: ["Sophos Workspace", "Protection"],
    lead: "Secures remote and hybrid work through the browser, combining Protected Browser, ZTNA, DNS Protection and email monitoring. Licensed and deployed in Dubai and across the UAE by GS IT.",
    pills: ["Protected Browser", "ZTNA", "DNS Protection"],
    keys: [
      { label: "Browser", value: "Hardened Chromium" },
      { label: "Extension", value: "For Chromium browsers" },
      { label: "App access", value: "ZTNA" },
      { label: "Web filtering", value: "DNS Protection" },
      { label: "Email", value: "Email Monitoring System" },
      { label: "Data controls", value: "Copy, paste, transfer" },
      { label: "Backhaul", value: "None needed" },
      { label: "Console", value: "Sophos Fusion" },
    ],
    summaryTitle: "In Short",
    summary: [
      { label: "Access", text: "private apps reachable only by approved users" },
      { label: "Browsing", text: "web, SaaS and generative AI controls" },
      { label: "Data", text: "controls on copy, paste and uploads" },
      { label: "Guests", text: "temporary access for contractors" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_Workspace_Protection_Data_Sheet.pdf",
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
    heading: "Included Components",
    highlightLast: 1,
    subhead: "One license brings these components together, managed from Sophos Fusion.",
    groups: [
      {
        cards: [
          {
            image: "/assets/images/sophos/sophos-protected-browser.webp",
            alt: "Sophos Protected Browser",
            title: "Protected Browser",
            badge: { text: "Included", included: true },
            text: "A hardened Chromium browser with ZTNA, DNS protection, SaaS controls and data controls built in.",
          },
          {
            image: "/assets/images/sophos/sophos-ztna.webp",
            alt: "Sophos ZTNA",
            title: "Sophos ZTNA",
            badge: { text: "Included", included: true },
            text: "Gives users access to only the apps they need and hides those apps from everyone else.",
          },
          {
            image: "/assets/images/sophos/sophos-dns-protection-for-endpoints.webp",
            alt: "Sophos DNS Protection for Endpoints",
            title: "DNS Protection",
            badge: { text: "Included", included: true },
            text: "Blocks malicious and unwanted web content in the browser and in web-enabled apps.",
          },
        ],
      },
    ],
  },
  capabilitiesData: {
    tag: "Defense Layers",
    heading: "Workspace Protection Capability Overview",
    highlightLast: 2,
    subhead: "Each layer is managed in Sophos Fusion with the rest of your Sophos estate.",
    items: [
      {
        icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18\"/>",
        title: "Protected Browser",
        text: "A familiar Chromium browser that becomes the secure entry point to your apps.",
      },
      {
        icon: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>",
        title: "Zero Trust Access",
        text: "Users reach private apps by policy, with device health checked first.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
        title: "DNS Protection",
        text: "Filters malicious domains wherever staff work, on any network.",
      },
      {
        icon: "<path d=\"M3 7l9-4 9 4-9 4-9-4z\"/><path d=\"M3 7v10l9 4 9-4V7\"/><path d=\"M12 11v10\"/>",
        title: "Data Loss Controls",
        text: "Limits copying, pasting and sharing of sensitive data with sites and apps.",
      },
      {
        icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"/><path d=\"M3 7l9 6 9-6\"/>",
        title: "Email Monitoring System",
        text: "Adds visibility into advanced email threats next to your existing mail security.",
      },
      {
        icon: "<path d=\"M12 3l9 5-9 5-9-5 9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
        title: "Synchronized Security",
        text: "Temporarily blocks compromised devices from important apps and systems.",
      },
    ],
  },
  fitData: {
    tag: "Who It Suits",
    heading: "Remote Staff, Contractors & Guests",
    highlightLast: 3,
    factsFirst: true,
    paragraphs: [
      "Sophos Workspace Protection suits hybrid teams, contractors and partners who need secure access to company apps from anywhere. It works through the browser, so there is no traffic backhaul or cloud decryption.",
      "Sophos ZTNA is now part of Workspace Protection and is no longer sold as a standalone product. Xstream Plus firewall bundles also include Workspace Protection allocations. All components are managed in Sophos Fusion with your firewalls and endpoints.",
    ],
    facts: [
      { value: "4", label: "components in one license" },
      { value: "0", label: "traffic backhaul to cloud points of presence" },
      { value: "ZTNA", label: "gateway built into Sophos Firewall" },
      { value: "1", label: "console: Sophos Fusion", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Workspace Protection in Detail",
    highlightLast: 3,
    subhead: "Details taken from Sophos product documentation, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: {
      text: "Sophos Workspace Protection datasheet (PDF)",
      href: "/assets/datasheets/sophos/Sophos_Workspace_Protection_Data_Sheet.pdf",
    },
    columns: [
      [
        {
          title: "Components",
          rows: [
            {
              label: "Sophos Protected Browser",
              value: "Hardened Chromium browser with ZTNA, DNS protection, SaaS controls, secure web gateway and local data controls; extension for existing Chromium browsers",
            },
            {
              label: "Sophos ZTNA",
              value: "Policy-based access to private apps; RDP and SSH client in Protected Browser",
            },
            {
              label: "DNS Protection for Endpoints",
              value: "Blocks malicious and unwanted web content in browsers and web-enabled apps",
            },
            {
              label: "Email Monitoring System",
              value: "Works with your existing email solution to add visibility into advanced threats",
            },
          ],
        },
        {
          title: "Access & Integration",
          rows: [
            {
              label: "ZTNA gateway",
              value: "Built into Sophos Firewall; extra virtual gateways on premises or in cloud",
            },
            { label: "Device health", value: "Synchronized Security Heartbeat status used in access policies" },
            {
              label: "Identity providers",
              value: "Microsoft Active Directory (on-premises), Microsoft Entra ID and Okta for ZTNA and DNS Protection; Entra ID and Okta for Protected Browser",
            },
            { label: "Management", value: "Sophos Fusion" },
          ],
        },
      ],
      [
        {
          title: "Licensing",
          rows: [
            {
              label: "Availability",
              value: "Standalone, or allocations within eligible endpoint or Xstream Plus firewall bundles",
            },
            { label: "Endpoint protection", value: "Needs its own entitlement unless bought as a combined bundle" },
            {
              label: "Standalone ZTNA",
              value: "No longer sold separately; standalone availability ended in late April/early May 2026",
            },
          ],
        },
      ],
    ],
    source: "Source: Sophos published specifications, Sophos Workspace Protection solution brochure and ZTNA datasheet. Features depend on operating system, configuration and license tier. We confirm entitlements with Sophos before you order.",
  },
  faqHeaderData: {
    tag: "Customer Answers",
    heading: "Common Questions on Sophos Workspace Protection",
    highlightLast: 2,
    faqData: [
      {
        question: "What comes with Sophos Workspace Protection?",
        answer: "It includes Sophos Protected Browser, Sophos ZTNA, DNS Protection for Endpoints and the Email Monitoring System, all managed in Sophos Fusion. Each component can also be configured separately to match your access policies.",
      },
      {
        question: "Do staff have to switch browsers?",
        answer: "Not necessarily. The Protected Browser is a hardened Chromium browser, and Sophos also offers an extension for existing Chromium-based browsers. The extension adds protection to browsers people already use, which eases adoption.",
      },
      {
        question: "Does Workspace Protection replace our VPN?",
        answer: "For app access, it can. ZTNA gives users access to specific apps by policy, without the broad network access a VPN grants. We review which apps should move first.",
      },
      {
        question: "Is Workspace Protection included with any firewall bundle?",
        answer: "Yes. Xstream Plus firewall bundles include Workspace Protection allocations. It can also be bought standalone or with eligible endpoint bundles. We check your existing licenses before quoting, so you do not pay twice.",
      },
      {
        question: "Can contractors use it without a company laptop?",
        answer: "Yes. Sophos lists secure guest access for contractors, partners or acquisition staff, giving them controlled access to the apps they need. Access can be time-limited and removed when the engagement ends.",
      },
      {
        question: "How does GS IT set up Workspace Protection?",
        answer: "We connect your identity provider, publish apps through ZTNA, configure browser and DNS policies and roll out to a pilot group before everyone else. We also train your administrators on adding apps and users.",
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
        title: "Sophos Mobile",
        text: "Mobile management and threat defense",
        image: "/assets/images/sophos/cards/sophos-mobile-card.webp",
        href: "/store/endpoint-security/sophos/mobile",
      },
      {
        title: "Sophos XDR",
        text: "One view across endpoint, network and cloud",
        image: "/assets/images/sophos/cards/sophos-xdr-card.webp",
        href: "/store/endpoint-security/sophos/xdr",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-workspace-protection",
    product: "Sophos Workspace Protection",
    heading: "Get a Quote\nfor Sophos Workspace Protection",
    sub: "Tell us about your remote users and private apps, and we will scope Workspace Protection.",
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
    initial: { product: "Sophos Workspace Protection" },
    messagePlaceholder: "Operating systems, servers, cloud platforms, current antivirus",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
