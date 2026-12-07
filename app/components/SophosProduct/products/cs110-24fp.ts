import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-switches", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-switches", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/cs110-24fp/index.html
export const cs110_24fp: SophosProductData = {
  slug: "cs110-24fp",
  seo: {
    title: "Sophos CS110-24FP Gigabit PoE Switch in Dubai & UAE | GS IT",
    description: "Sophos CS110-24FP in Dubai: 24 x 1 GE ports, 128 Gbps switching, 410 W PoE. Supplied and installed by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos Switch CS110-24FP",
  image: "/assets/images/sophos/products/sophos-cs110-24fp.webp",
  category: { label: "Sophos Switches", href: "/sophos-switch" },
  heroData: {
    crumbs: [{ label: "GS IT Store" }, { label: "Switches" }, { label: "Sophos", brand: true }, { label: "CS110-24FP" }],
    image: { src: "/assets/images/sophos/products/sophos-cs110-24fp.webp", alt: "Sophos CS110-24FP front view" },
    gallery: [
      {
        src: "/assets/images/sophos/products/sophos-cs110-24fp.webp",
        alt: "Sophos CS110-24FP front view",
        thumb: "/assets/images/sophos/thumbs/sophos-cs110-24fp-thumb-1.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs110-24fp-front-view-with-labelled-ports.webp",
        alt: "Sophos CS110-24FP front view with labelled ports",
        thumb: "/assets/images/sophos/thumbs/sophos-cs110-24fp-thumb-2.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs110-24fp-rear-view-with-labelled-parts.webp",
        alt: "Sophos CS110-24FP rear view with labelled parts",
        thumb: "/assets/images/sophos/thumbs/sophos-cs110-24fp-thumb-3.webp",
      },
    ],
    badge: sophosBadge,
    tag: "24-Port Gigabit PoE+ Access Layer",
    heading: ["Sophos Switch", "CS110-24FP"],
    lead: "Twenty-four gigabit PoE+ ports with a 410 W budget, for floors full of IP phones, cameras and Wi-Fi 6 access points. Supplied and installed in Dubai and across the UAE by GS IT.",
    pills: ["Gigabit (1 GE)", "24 x 1 GE PoE+", "410 W budget", "4 x SFP+ 10G"],
    keys: [
      { label: "Copper ports", value: "24 x 1 GE" },
      { label: "Uplinks", value: "4 x SFP+" },
      { label: "Switching capacity", value: "128 Gbps" },
      { label: "PoE budget", value: "410 W" },
      { label: "PoE standard", value: "802.3af/at" },
      { label: "MAC table", value: "16K" },
      { label: "Form factor", value: "1U" },
      { label: "Series", value: "100 Series" },
    ],
    summaryTitle: "Hardware Summary",
    summary: [
      { label: "PoE", text: "802.3af/at on ports 1 to 24" },
      { label: "Budget", text: "410 W in total" },
      { label: "Devices", text: "24 at 15.4 W or 13 at 30 W" },
      { label: "Uplinks", text: "four SFP+ 1G/10G" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_CS110-24FP_Data_Sheet.pdf",
  },
  trust: [
    {
      icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
      title: "Genuine Sophos Switches",
      text: "Supplied through authorized Sophos channels",
    },
    {
      icon: "<path d=\"M12 3v8\"/><path d=\"M6.5 6.5a8 8 0 1 0 11 0\"/>",
      title: "PoE Budget Planning",
      text: "Power checked per port and per switch",
    },
    {
      icon: "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10h2v4H7zM11 10h2v4h-2zM15 10h2v4h-2z\"/>",
      title: "Cabling & Patching",
      text: "Racked, patched and labelled by our team",
    },
    {
      icon: "<path d=\"M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z\"/>",
      title: "Fusion Registration",
      text: "Switches added to the same console as your Wi-Fi",
    },
  ],
  optionsData: {
    tag: "Per-Switch Subscription",
    heading: "What Support & Services Adds",
    highlightLast: 3,
    subhead: "Every switch works on local management out of the box. The optional yearly subscription unlocks the cloud features and faster help below.",
    columns: 4,
    data: [
      {
        icon: "<path d=\"M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z\"/>",
        title: "Fusion Management",
        description: "Manage switches in the same console as your Sophos firewalls, Wi-Fi and endpoints.",
      },
      {
        icon: "<path d=\"M12 3l9 5-9 5-9-5 9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
        title: "Virtual Stacking",
        description: "Group switches into a stack in Sophos Fusion and manage them as one unit.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
        title: "Active Threat Response",
        description: "Isolates compromised hosts on switch ports using Sophos MDR, XDR or third-party feeds.",
      },
      {
        icon: "<path d=\"M9 14L4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-3\"/>",
        title: "Firmware & Advanced RMA",
        description: "Firmware updates, 24x7 multi-channel support and Advanced RMA for faster replacement.",
      },
    ],
  },
  capabilitiesData: {
    tag: "Switching Features",
    heading: "CS110-24FP Feature Set",
    highlightLast: 2,
    subhead: "Sophos switches run the same software features across the range, managed locally or in Sophos Fusion.",
    items: [
      {
        icon: "<path d=\"M12 3l9 5-9 5-9-5 9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
        title: "VLANs & 802.1X",
        text: "Up to 256 active VLANs, 802.1X and MAC authentication keep users and devices in the right zone.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
        title: "Active Threat Response",
        text: "Isolates compromised hosts on the port when Sophos MDR, XDR or a third-party tool raises an alert.",
      },
      {
        icon: "<path d=\"M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z\"/>",
        title: "Fusion & Virtual Stacking",
        text: "Manage switches with your Sophos Wi-Fi and firewalls, and group them into stacks.",
      },
      {
        icon: "<path d=\"M2 18h3M7 14h3v4M12 10h3v8M17 6h3v12\"/>",
        title: "QoS & Voice VLAN",
        text: "802.1p and DSCP priority queuing, plus voice VLANs, keep calls clear on busy links.",
      },
      {
        icon: "<path d=\"M12 3v8\"/><path d=\"M6.5 6.5a8 8 0 1 0 11 0\"/>",
        title: "410 W PoE Budget",
        text: "Powers phones, cameras and access points on ports 1 to 24 using 802.3af/802.3at.",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M7 9l3 3-3 3M12 15h5\"/>",
        title: "Local Web, CLI & SNMP",
        text: "Manage a single switch locally with no subscription, using web, CLI or SNMP.",
      },
    ],
  },
  fitData: {
    tag: "Port Planning",
    heading: "Phones, Cameras & APs on One Floor",
    highlightLast: 5,
    factsFirst: true,
    paragraphs: [
      "The CS110-24FP suits floors that run IP phones, CCTV cameras and access points from the same switch. All 24 ports support PoE+.",
      "Its 410 W budget powers all 24 ports at 15.4 W, or 13 at 30 W. We map your devices to ports so the budget holds up when everything is on. Four SFP+ uplinks link the switch to the core or firewall at 10G.",
    ],
    facts: [
      { value: "24", label: "copper access ports" },
      { value: "128 Gbps", label: "switching capacity" },
      { value: "16K", label: "MAC address table" },
      { value: "410 W", label: "total PoE budget", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CS110-24FP Port & Power Details",
    highlightLast: 3,
    subhead: "Sophos Switch datasheet values, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "CS110-24FP datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_CS110-24FP_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Hardware",
          rows: [
            { label: "Series", value: "100 Series" },
            { label: "Form factor", value: "1U" },
            { label: "Mounting", value: "Rackmount" },
            { label: "Switching capacity", value: "128 Gbps" },
            { label: "MAC address table", value: "16K" },
            { label: "Packet buffer memory", value: "1.5 MB" },
            { label: "VLANs", value: "Up to 256 simultaneously (out of 4096 VLAN IDs)" },
          ],
        },
        {
          title: "Ports",
          rows: [
            { label: "10/100/1000Base-T ports", value: "24" },
            { label: "Uplink ports", value: "SFP+ 1G/10G: 4" },
            { label: "Other interfaces", value: "Console port, AC power socket" },
          ],
        },
      ],
      [
        {
          title: "Power over Ethernet",
          rows: [
            { label: "Power budget", value: "410 W" },
            { label: "PoE-capable ports", value: "1 to 24" },
            { label: "Supported PoE standard", value: "802.3af/802.3at" },
            { label: "Max. PoE devices", value: "24 (15.4 W) / 13 (30 W)" },
            { label: "Continuous PoE", value: "Supported" },
          ],
        },
        {
          title: "Software",
          rows: [
            { label: "Jumbo frames", value: "10K, per port setting" },
            { label: "Max. ACL groups", value: "8" },
            { label: "Link aggregation", value: "LAG group size up to 8; up to 8 groups" },
            { label: "Spanning tree", value: "STP, RSTP, MSTP" },
            { label: "Security", value: "802.1X, MAB, IP source guard, DHCP snooping, ACLs" },
            { label: "Stacking", value: "Virtual stacking in Sophos Fusion (needs Support and Services)" },
            { label: "Management", value: "Sophos Fusion, local web, CLI, SNMP v1/v2c/v3, REST API" },
            { label: "Warranty", value: "Limited lifetime warranty" },
          ],
        },
      ],
    ],
    source: "Source: Sophos published specifications, Sophos Switch Series datasheet. Sophos does not list dimensions, weight or power draw for the switches in this datasheet. We confirm them at order time if your rack plan needs them.",
  },
  faqHeaderData: {
    tag: "Deployment Answers",
    heading: "Common Questions on Sophos CS110-24FP",
    highlightLast: 3,
    faqData: [
      {
        question: "How many 30 W devices can the CS110-24FP power?",
        answer: "Sophos lists 13 devices at 30 W, or all 24 at 15.4 W, within a 410 W budget. Mixed loads fall in between, so we total each device draw before installation.",
      },
      {
        question: "Does it support PoE++ devices?",
        answer: "No. It supports 802.3af and 802.3at. For PoE++ access points such as the AP6 840E, Sophos recommends the CS210-8FP or CS1010-8FP. Wi-Fi 6 access points such as the AP6 420 and 840 run happily on PoE+.",
      },
      {
        question: "How does it compare with the CS210-24FP?",
        answer: "The CS210-24FP replaces eight 1 GE ports with 2.5 GE ports and lifts switching capacity to 152 Gbps. PoE budget and port count match. Choose the 24FP when all your access points use 1 GE uplinks, or budget is the priority.",
      },
      {
        question: "Does PoE stay on during a restart?",
        answer: "Sophos lists continuous PoE for all PoE models except the CS101-8FP, so this model supports it. That keeps phones and cameras online while the switch restarts after an update.",
      },
      {
        question: "Can I manage it with my AP6 access points?",
        answer: "Yes. With Support and Services, it sits in Sophos Fusion with your access points and firewalls. You see port status, PoE use and connected access points side by side in the console.",
      },
      {
        question: "Does GS IT install and label the switch?",
        answer: "Yes. We rack the switch, patch and label ports, and document VLANs and PoE allocation for your team. Port maps and VLAN notes are handed over in a short document your team can keep.",
      },
    ],
  },
  relatedData: {
    tag: "Compare Models",
    heading: "Other Sophos Access Switches",
    highlightLast: 2,
    subhead: "Check nearby models with different port counts, speeds or PoE budgets.",
    items: [
      {
        title: "Sophos CS110-24",
        text: "1 GE 24 gigabit ports with SFP+ uplinks",
        image: "/assets/images/sophos/cards/sophos-cs110-24-card.webp",
        href: "/store/network-switches/sophos/cs110-24",
      },
      {
        title: "Sophos CS210-24FP",
        text: "2.5 GE Eight 2.5 GE ports plus 16 x 1 GE, PoE+",
        image: "/assets/images/sophos/cards/sophos-cs210-24fp-card.webp",
        href: "/store/network-switches/sophos/cs210-24fp",
      },
      {
        title: "Sophos CS110-48P",
        text: "1 GE 48 PoE+ ports with a 410 W budget",
        image: "/assets/images/sophos/cards/sophos-cs110-48p-card.webp",
        href: "/store/network-switches/sophos/cs110-48p",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-cs110-24fp",
    product: "Sophos Switch CS110-24FP",
    heading: "Get a Quote\nfor the CS110-24FP",
    sub: "List the phones, cameras and APs per floor, and we will check the CS110-24FP budget.",
    steps: [
      "Tell us the ports and powered devices each room needs.",
      "We map switch models, uplinks and PoE budgets to your rooms.",
      "You get a proposal with the design, bill of materials, timeline and quote.",
    ],
    links: [
      { text: "Part of our range as a " },
      { text: "Sophos Gold Partner in Dubai", href: "/sophos-partner-dubai" },
      { text: ". See also our " },
      { text: "IT AMC in Dubai", href: "/it-amc-dubai" },
      { text: "." },
    ],
    art: "/assets/images/sophos/sophos-quote-art-switch.webp",
    artSolid: true,
    tabs: [
      { value: "new-switches", label: "New switches", title: "Request a Sophos Switch Quote" },
      { value: "expand-network", label: "Expand network", title: "Expand Your Switch Network" },
      { value: "support-renewal", label: "Support renewal", title: "Renew Switch Support" },
    ],
    fields: [
      {
        name: "model",
        label: "Switch model",
        type: "select",
        show: ["new-switches", "expand-network"],
        full: true,
        empty: "Not sure, help me choose",
        options: [
          { label: "CS101-8 (1 GE)", value: "CS101-8" },
          { label: "CS101-8FP (1 GE)", value: "CS101-8FP" },
          { label: "CS210-8FP (2.5 GE)", value: "CS210-8FP" },
          { label: "CS1010-8FP (10 GE)", value: "CS1010-8FP" },
          { label: "CS110-24 (1 GE)", value: "CS110-24" },
          { label: "CS110-24FP (1 GE)", value: "CS110-24FP" },
          { label: "CS210-24FP (2.5 GE)", value: "CS210-24FP" },
          { label: "CS110-48 (1 GE)", value: "CS110-48" },
          { label: "CS110-48P (1 GE)", value: "CS110-48P" },
          { label: "CS110-48FP (1 GE)", value: "CS110-48FP" },
          { label: "CS210-48FP (2.5 GE)", value: "CS210-48FP" },
        ],
      },
      {
        name: "ports",
        label: "Ports per switch",
        type: "select",
        show: ["new-switches"],
        options: ["8", "24", "48", "Mixed"],
      },
      { name: "qty", label: "Number of switches", type: "number", show: ["new-switches"], placeholder: "1" },
      {
        name: "timeline",
        label: "Timeline",
        type: "select",
        show: ["new-switches"],
        full: true,
        empty: "Not sure yet",
        options: ["Within a month", "In 1 to 3 months", "Later this year"],
      },
      {
        name: "installed",
        label: "Switches installed today",
        type: "number",
        show: ["expand-network"],
        placeholder: "1",
      },
      { name: "add", label: "Switches to add", type: "number", show: ["expand-network"], placeholder: "1" },
      {
        name: "poe",
        label: "PoE needed",
        type: "select",
        show: ["expand-network"],
        full: true,
        empty: "Not sure",
        options: ["No PoE", "PoE+", "PoE++"],
      },
      {
        name: "timeline",
        label: "Timeline",
        type: "select",
        show: ["expand-network"],
        full: true,
        empty: "Not sure yet",
        options: ["Within a month", "In 1 to 3 months", "Later this year"],
      },
      { name: "units", label: "Number of switches", type: "number", show: ["support-renewal"], placeholder: "1" },
      { name: "expiry", label: "Support expiry date", type: "month", show: ["support-renewal"] },
      {
        name: "term",
        label: "Term",
        type: "select",
        show: ["support-renewal"],
        full: true,
        empty: "Not sure yet",
        options: ["1 year", "3 years"],
      },
    ],
    initial: { model: "CS110-24FP" },
    messagePlaceholder: "PoE devices, uplinks, existing firewall, timeline",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
