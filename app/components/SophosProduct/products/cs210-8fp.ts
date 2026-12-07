import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-switches", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-switches", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/cs210-8fp/index.html
export const cs210_8fp: SophosProductData = {
  slug: "cs210-8fp",
  seo: {
    title: "Sophos CS210-8FP 2.5 GE PoE Switch in Dubai & UAE | GS IT",
    description: "Sophos CS210-8FP in Dubai: 8 x 2.5 GE ports, 120 Gbps switching, 240 W PoE. Supplied and installed by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos Switch CS210-8FP",
  image: "/assets/images/sophos/products/sophos-cs210-8fp.webp",
  category: { label: "Sophos Switches", href: "/sophos-switch" },
  heroData: {
    crumbs: [{ label: "GS IT Store" }, { label: "Switches" }, { label: "Sophos", brand: true }, { label: "CS210-8FP" }],
    image: { src: "/assets/images/sophos/products/sophos-cs210-8fp.webp", alt: "Sophos CS210-8FP front view" },
    gallery: [
      {
        src: "/assets/images/sophos/products/sophos-cs210-8fp.webp",
        alt: "Sophos CS210-8FP front view",
        thumb: "/assets/images/sophos/thumbs/sophos-cs210-8fp-thumb-1.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs210-8fp-front-view-with-labelled-ports.webp",
        alt: "Sophos CS210-8FP front view with labelled ports",
        thumb: "/assets/images/sophos/thumbs/sophos-cs210-8fp-thumb-2.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs210-8fp-rear-view-with-labelled-parts.webp",
        alt: "Sophos CS210-8FP rear view with labelled parts",
        thumb: "/assets/images/sophos/thumbs/sophos-cs210-8fp-thumb-3.webp",
      },
    ],
    badge: sophosBadge,
    tag: "8-Port Multi-Gig PoE++ Access Layer",
    heading: ["Sophos Switch", "CS210-8FP"],
    lead: "Eight 2.5 GE ports with PoE++, four SFP+ uplinks and a 240 W budget, recommended by Sophos to power the AP6 840E. Supplied and installed in Dubai and across the UAE by GS IT.",
    pills: ["Multi-gig 2.5 GE", "8 x 2.5 GE PoE++", "4 x SFP+ 10G", "240 W budget"],
    keys: [
      { label: "Copper ports", value: "8 x 2.5 GE" },
      { label: "Uplinks", value: "4 x SFP+" },
      { label: "Switching capacity", value: "120 Gbps" },
      { label: "PoE budget", value: "240 W" },
      { label: "PoE standard", value: "802.3af/at/bt" },
      { label: "MAC table", value: "8K" },
      { label: "Form factor", value: "1U" },
      { label: "Series", value: "200 Series" },
    ],
    summaryTitle: "Hardware Summary",
    summary: [
      { label: "Ports", text: "eight 2.5 GE copper" },
      { label: "PoE", text: "802.3af/at/bt on ports 1 to 8" },
      { label: "Uplinks", text: "four SFP+ 1G/10G" },
      { label: "Form factor", text: "1U rackmount" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_CS210-8FP_Data_Sheet.pdf",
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
    heading: "CS210-8FP Feature Set",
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
        title: "240 W PoE Budget",
        text: "Powers phones, cameras and access points on ports 1 to 8 using 802.3af/802.3at/802.3bt.",
      },
      {
        icon: "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10h2v4H7zM11 10h2v4h-2zM15 10h2v4h-2z\"/>",
        title: "Multi-Gig Copper",
        text: "Ports at 2.5 GE or 10 GE match modern access points and fast workstations.",
      },
    ],
  },
  fitData: {
    tag: "Port Planning",
    heading: "Multi-Gig Power for New Wi-Fi",
    highlightLast: 3,
    factsFirst: true,
    paragraphs: [
      "The CS210-8FP suits sites rolling out Wi-Fi 6 and 6E. Its 2.5 GE ports match the uplinks on AP6 420E, 840 and 840E access points, and PoE++ covers the 840E.",
      "It can power up to four 60 W devices or eight 30 W devices from its 240 W budget. Four SFP+ ports connect back to the core at 10G. It sits in a 1U rack space next to your firewall.",
    ],
    facts: [
      { value: "8", label: "copper access ports" },
      { value: "120 Gbps", label: "switching capacity" },
      { value: "8K", label: "MAC address table" },
      { value: "240 W", label: "total PoE budget", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CS210-8FP Port & Power Details",
    highlightLast: 3,
    subhead: "Sophos Switch datasheet values, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "CS210-8FP datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_CS210-8FP_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Hardware",
          rows: [
            { label: "Series", value: "200 Series" },
            { label: "Form factor", value: "1U" },
            { label: "Mounting", value: "Rackmount" },
            { label: "Switching capacity", value: "120 Gbps" },
            { label: "MAC address table", value: "8K" },
            { label: "Packet buffer memory", value: "512 KB" },
            { label: "VLANs", value: "Up to 256 simultaneously (out of 4096 VLAN IDs)" },
          ],
        },
        {
          title: "Ports",
          rows: [
            { label: "100/1000Base-T/2500Base-T ports", value: "8" },
            { label: "Uplink ports", value: "SFP+ 1G/10G: 4" },
            { label: "Other interfaces", value: "Console port, AC power socket" },
            { label: "Port note", value: "10M full and half duplex and 100M half duplex are not supported" },
          ],
        },
      ],
      [
        {
          title: "Power over Ethernet",
          rows: [
            { label: "Power budget", value: "240 W" },
            { label: "PoE-capable ports", value: "1 to 8" },
            { label: "Supported PoE standard", value: "802.3af/802.3at/802.3bt" },
            { label: "Max. PoE devices", value: "8 (15.4 W) / 8 (30 W) / 4 (60 W)" },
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
    heading: "Common Questions on Sophos CS210-8FP",
    highlightLast: 3,
    faqData: [
      {
        question: "Can the CS210-8FP power the AP6 840E?",
        answer: "Yes. Sophos recommends it for the AP6 840E. It supports 802.3bt PoE++ and lists up to four 60 W devices from a 240 W budget. That makes it a natural pair for a small AP6 840E deployment in a meeting space or classroom block.",
      },
      {
        question: "What speeds do the copper ports support?",
        answer: "The eight ports run at 100 Mbps, 1 Gbps and 2.5 Gbps. Sophos notes that 10M duplex and 100M half duplex are not supported on this model. Most modern access points and PCs connect at 1 Gbps or 2.5 Gbps, so this rarely causes issues.",
      },
      {
        question: "Why choose 2.5 GE over 1 GE ports?",
        answer: "Wi-Fi 6 and 6E access points can pass more traffic than 1 GE comfortably carries. 2.5 GE ports remove that limit for AP6 models with 2.5G uplinks. Existing Cat5e or Cat6 cabling often supports 2.5 GE, which we check during the survey.",
      },
      {
        question: "How many SFP+ uplinks does it have?",
        answer: "Four SFP+ ports that run at 1G or 10G, useful for linking to a core switch, firewall or another stack member. A 10G uplink matches the combined traffic of several Wi-Fi 6E access points.",
      },
      {
        question: "Is the CS210-8FP rack-mountable?",
        answer: "Yes. It is a 1U rackmount switch, so it fits a standard comms cabinet next to your firewall. It suits a comms cabinet next to your firewall, with power and console access at the rear.",
      },
      {
        question: "Does it support virtual stacking?",
        answer: "Yes, in Sophos Fusion with an active Support and Services subscription. Stacking lets you manage several switches as one group. Stacks can link over standard Ethernet, SFP or SFP+ ports, and use LAGs for extra bandwidth.",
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
        title: "Sophos CS1010-8FP",
        text: "10 GE Eight 10 GE PoE++ ports, 410 W",
        image: "/assets/images/sophos/cards/sophos-cs1010-8fp-card.webp",
        href: "/store/network-switches/sophos/cs1010-8fp",
      },
      {
        title: "Sophos CS101-8FP",
        text: "1 GE Eight PoE+ ports with a 110 W budget",
        image: "/assets/images/sophos/cards/sophos-cs101-8fp-card.webp",
        href: "/store/network-switches/sophos/cs101-8fp",
      },
      {
        title: "Sophos CS210-24FP",
        text: "2.5 GE Eight 2.5 GE ports plus 16 x 1 GE, PoE+",
        image: "/assets/images/sophos/cards/sophos-cs210-24fp-card.webp",
        href: "/store/network-switches/sophos/cs210-24fp",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-cs210-8fp",
    product: "Sophos Switch CS210-8FP",
    heading: "Get a Quote\nfor the CS210-8FP",
    sub: "Tell us which access points you are deploying, and we will size the CS210-8FP.",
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
    initial: { model: "CS210-8FP" },
    messagePlaceholder: "PoE devices, uplinks, existing firewall, timeline",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
