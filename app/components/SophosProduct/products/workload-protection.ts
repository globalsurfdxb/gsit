import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-deployment", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-deployment", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/workload-protection/index.html
export const workloadProtection: SophosProductData = {
  slug: "workload-protection",
  seo: {
    title: "Sophos Workload Protection for Servers in Dubai | GS IT",
    description: "Sophos Workload Protection in Dubai: security for Windows and Linux servers, containers and cloud workloads. Deployed by GS IT, a Sophos Gold Partner.",
  },
  name: "Sophos Workload Protection",
  image: "/assets/images/sophos/products/sophos-workload-protection.webp",
  category: { label: "Sophos Endpoint Security", href: "/sophos-endpoint-security" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Endpoint Security" },
      { label: "Sophos", brand: true },
      { label: "Sophos Workload Protection" },
    ],
    image: {
      src: "/assets/images/sophos/products/sophos-workload-protection.webp",
      alt: "Sophos Workload Protection product visual",
    },
    badge: sophosBadge,
    tag: "Server & Container Security",
    heading: ["Sophos Workload", "Protection"],
    lead: "Protects Windows and Linux servers, containers and cloud workloads, feeding one investigation workflow in XDR or MDR. Licensed and deployed in Dubai and across the UAE by GS IT.",
    pills: ["Windows & Linux servers", "Kubernetes runtime", "AWS, Azure, GCP, OCI"],
    keys: [
      { label: "Operating systems", value: "Windows and Linux" },
      { label: "Architectures", value: "x86_64, ARM64" },
      { label: "Containers", value: "Docker, containerd, CRI-O, runC" },
      { label: "Kubernetes", value: "Runtime detection" },
      { label: "Cloud telemetry", value: "AWS, Azure, GCP, OCI" },
      { label: "Log sources", value: "Cloud APIs, syslog" },
      { label: "Service models", value: "XDR or MDR" },
      { label: "Console", value: "Sophos Fusion" },
    ],
    summaryTitle: "In Short",
    summary: [
      { label: "Servers", text: "Windows and major Linux distributions" },
      { label: "Containers", text: "runtime detection on Kubernetes nodes" },
      { label: "Cloud", text: "telemetry from four major platforms" },
      { label: "Operations", text: "self-managed XDR or Sophos MDR" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_Workload_Protection_Data_Sheet.pdf",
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
    heading: "Supported Platforms & Clouds",
    highlightLast: 3,
    subhead: "Check where your workloads run. Sophos covers common server, container and cloud setups.",
    columns: 4,
    data: [
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 9l3 3-3 3M12 15h5\"/>",
        title: "Server Operating Systems",
        description: "Windows and Linux, including RHEL, Ubuntu LTS, Amazon Linux, Debian, Oracle Linux and CentOS Stream.",
      },
      {
        icon: "<path d=\"M3 7l9-4 9 4-9 4-9-4z\"/><path d=\"M3 7v10l9 4 9-4V7\"/><path d=\"M12 11v10\"/>",
        title: "Container Runtimes",
        description: "Runtime detection for Docker, containerd, CRI-O and runC, including non-root namespaces.",
      },
      {
        icon: "<path d=\"M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z\"/>",
        title: "Cloud Integrations",
        description: "Telemetry from AWS, Microsoft Azure, Google Cloud and Oracle Cloud Infrastructure.",
      },
      {
        icon: "<path d=\"M12 3l9 5-9 5-9-5 9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
        title: "Service Options",
        description: "Run it yourself with Sophos XDR, or let Sophos MDR monitor workloads 24/7.",
      },
    ],
  },
  capabilitiesData: {
    tag: "Defense Layers",
    heading: "Workload Protection Capability Overview",
    highlightLast: 2,
    subhead: "Each layer is managed in Sophos Fusion with the rest of your Sophos estate.",
    items: [
      {
        icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
        title: "Server Protection",
        text: "Prevention layers protect Windows and Linux servers against malware and exploits.",
      },
      {
        icon: "<path d=\"M3 7l9-4 9 4-9 4-9-4z\"/><path d=\"M3 7v10l9 4 9-4V7\"/><path d=\"M12 11v10\"/>",
        title: "Container Runtime Detection",
        text: "Spots suspicious behavior inside containers and on Kubernetes nodes.",
      },
      {
        icon: "<path d=\"M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z\"/>",
        title: "Cloud Telemetry",
        text: "Pulls control-plane activity, network flows and identity events from cloud logs.",
      },
      {
        icon: "<circle cx=\"11\" cy=\"11\" r=\"6\"/><path d=\"M20 20l-4.5-4.5\"/>",
        title: "Unified Investigation",
        text: "Agent and cloud data feed one investigation workflow.",
      },
      {
        icon: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>",
        title: "File Integrity Monitoring",
        text: "Watches server files for unexpected changes, where supported.",
      },
      {
        icon: "<path d=\"M4 15v-3a8 8 0 0 1 16 0v3\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/>",
        title: "Managed Option",
        text: "Sophos MDR analysts can watch and respond to workload threats for you.",
      },
    ],
  },
  fitData: {
    tag: "Who It Suits",
    heading: "Servers, Containers & Cloud Estates",
    highlightLast: 3,
    factsFirst: true,
    paragraphs: [
      "Sophos Workload Protection suits organizations running servers on site, in data centers or across public clouds. It covers Linux on x86_64 and ARM64, plus Windows servers.",
      "Teams with DevOps pipelines gain runtime detection for containers and Kubernetes nodes. Detections flow into Sophos XDR or MDR, so server threats sit next to the rest of your alerts. File integrity monitoring adds a check on important server files.",
    ],
    facts: [
      { value: "4", label: "cloud platforms with telemetry integrations" },
      { value: "2", label: "Linux architectures: x86_64 and ARM64" },
      { value: "4", label: "container runtimes listed" },
      { value: "XDR", label: "or MDR operating models", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Workload Protection in Detail",
    highlightLast: 2,
    subhead: "Details taken from Sophos product documentation, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: {
      text: "Sophos Workload Protection datasheet (PDF)",
      href: "/assets/datasheets/sophos/Sophos_Workload_Protection_Data_Sheet.pdf",
    },
    columns: [
      [
        {
          title: "Workloads",
          rows: [
            {
              label: "Operating systems",
              value: "Windows and Linux (RHEL, Ubuntu LTS, Amazon Linux, Debian, Oracle Linux, CentOS Stream among listed distributions)",
            },
            { label: "Linux architectures", value: "x86_64 and ARM64" },
            {
              label: "Containers & Kubernetes",
              value: "Runtime detection for Kubernetes nodes and containers, including non-root namespaces",
            },
            { label: "Container runtimes", value: "Docker, containerd, CRI-O, runC" },
          ],
        },
        {
          title: "Cloud & Telemetry",
          rows: [
            { label: "Cloud platforms", value: "AWS, Microsoft Azure, Google Cloud, Oracle Cloud Infrastructure" },
            {
              label: "Telemetry sources",
              value: "Cloud APIs, syslog, supported third-party sources, workload agent telemetry",
            },
            { label: "Cloud logs", value: "Control-plane activity, network flows, identity events" },
          ],
        },
      ],
      [
        {
          title: "Operations",
          rows: [
            { label: "Deployment", value: "Workload agent plus cloud integrations feeding one investigation workflow" },
            { label: "Operating models", value: "Self-managed Sophos XDR or Sophos MDR" },
            { label: "Licensing", value: "XDR and MDR service options; entitlement confirmed per deployment" },
          ],
        },
      ],
    ],
    source: "Source: Sophos published specifications, Sophos Workload Protection technical specifications. Features depend on operating system, configuration and license tier. We confirm entitlements with Sophos before you order.",
  },
  faqHeaderData: {
    tag: "Customer Answers",
    heading: "Common Questions on Sophos Workload Protection",
    highlightLast: 2,
    faqData: [
      {
        question: "Which server operating systems does Workload Protection support?",
        answer: "Windows and Linux. Sophos lists RHEL, Ubuntu LTS, Amazon Linux, Debian, Oracle Linux and CentOS Stream among supported distributions, on x86_64 and ARM64. We check exact versions before deployment.",
      },
      {
        question: "Does it protect containers?",
        answer: "Yes. It provides runtime detection for Kubernetes nodes and containers, including those in non-root namespaces, across Docker, containerd, CRI-O and runC. That covers common Kubernetes setups used by development and operations teams.",
      },
      {
        question: "Which clouds can it connect to?",
        answer: "Sophos lists telemetry integrations for AWS, Microsoft Azure, Google Cloud and Oracle Cloud Infrastructure. Available log sources vary by platform. Cloud logs add context such as control-plane activity, network flows and identity events.",
      },
      {
        question: "Do I need XDR or MDR with Workload Protection?",
        answer: "Sophos offers it through XDR and MDR service options. Choose XDR to run investigations yourself, or MDR for 24/7 monitoring by Sophos analysts. Both options feed the same investigation workflow, so you can switch later.",
      },
      {
        question: "Can it watch for file changes on servers?",
        answer: "Yes. File integrity monitoring is available for servers where supported, helping spot unexpected changes to important files. Alerts on changed system files help catch tampering early.",
      },
      {
        question: "Can GS IT deploy agents across our servers?",
        answer: "Yes. We plan agent rollout by server group, connect cloud accounts and confirm telemetry arrives in Sophos Fusion. Rollout is staged so production servers are covered after testing on a pilot group.",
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
        title: "Sophos MDR",
        text: "24/7 managed detection and response",
        image: "/assets/images/sophos/cards/sophos-mdr-card.webp",
        href: "/store/endpoint-security/sophos/mdr",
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
    page: "sophos-workload-protection",
    product: "Sophos Workload Protection",
    heading: "Get a Quote\nfor Sophos Workload Protection",
    sub: "Share your server count and cloud platforms, and we will scope Workload Protection.",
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
    initial: { product: "Sophos Workload Protection" },
    messagePlaceholder: "Operating systems, servers, cloud platforms, current antivirus",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
