import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-switches", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-switches", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/cs210-48fp/index.html
export const cs210_48fp: SophosProductData = {
  slug: "cs210-48fp",
  seo: {
    title: "Sophos CS210-48FP 2.5 GE PoE Switch in Dubai & UAE | GS IT",
    description: "Sophos CS210-48FP in Dubai: 32 x 1 GE + 16 x 2.5 GE ports, 224 Gbps switching, 740 W PoE. Supplied by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos Switch CS210-48FP",
  image: "/assets/images/sophos/products/sophos-cs210-48fp.webp",
  category: { label: "Sophos Switches", href: "/sophos-switch" },
  heroData: {
    crumbs: [{ label: "GS IT Store" }, { label: "Switches" }, { label: "Sophos", brand: true }, { label: "CS210-48FP" }],
    image: { src: "/assets/images/sophos/products/sophos-cs210-48fp.webp", alt: "Sophos CS210-48FP front view" },
    gallery: [
      {
        src: "/assets/images/sophos/products/sophos-cs210-48fp.webp",
        alt: "Sophos CS210-48FP front view",
        thumb: "/assets/images/sophos/thumbs/sophos-cs210-48fp-thumb-1.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs210-48fp-front-view-with-labelled-ports.webp",
        alt: "Sophos CS210-48FP front view with labelled ports",
        thumb: "/assets/images/sophos/thumbs/sophos-cs210-48fp-thumb-2.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs210-48fp-rear-view-with-labelled-parts.webp",
        alt: "Sophos CS210-48FP rear view with labelled parts",
        thumb: "/assets/images/sophos/thumbs/sophos-cs210-48fp-thumb-3.webp",
      },
    ],
    badge: sophosBadge,
    tag: "48-Port Multi-Gig PoE+ Access Layer",
    heading: ["Sophos Switch", "CS210-48FP"],
    lead: "Thirty-two gigabit and sixteen 2.5 GE ports, all PoE+, with a 740 W budget and 224 Gbps capacity for large floors. Supplied and installed in Dubai and across the UAE by GS IT.",
    pills: ["Multi-gig 2.5 GE", "32 x 1 GE + 16 x 2.5 GE", "PoE+ 740 W", "224 Gbps"],
    keys: [
      { label: "Copper ports", value: "32 x 1 GE + 16 x 2.5 GE" },
      { label: "Uplinks", value: "4 x SFP+" },
      { label: "Switching capacity", value: "224 Gbps" },
      { label: "PoE budget", value: "740 W" },
      { label: "PoE standard", value: "802.3af/at" },
      { label: "MAC table", value: "32K" },
      { label: "Form factor", value: "1U" },
      { label: "Series", value: "200 Series" },
    ],
    summaryTitle: "Hardware Summary",
    summary: [
      { label: "Ports", text: "32 x 1 GE and 16 x 2.5 GE copper" },
      { label: "PoE", text: "802.3af/at, 740 W" },
      { label: "Capacity", text: "224 Gbps switching" },
      { label: "Uplinks", text: "four SFP+ 1G/10G" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_CS210-48FP_Data_Sheet.pdf",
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
    heading: "CS210-48FP Feature Set",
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
        title: "740 W PoE Budget",
        text: "Powers phones, cameras and access points on ports 1 to 48 using 802.3af/802.3at.",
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
    heading: "Large Floors With Fast Wi-Fi",
    highlightLast: 3,
    factsFirst: true,
    paragraphs: [
      "The CS210-48FP suits large floors that combine many desk devices with Wi-Fi 6 access points. Sixteen 2.5 GE ports serve the access points, and 32 gigabit ports serve the rest.",
      "With 224 Gbps of switching capacity and a 740 W PoE+ budget, it is the highest-capacity 48-port model in the Sophos range. Four SFP+ uplinks connect it to the core or firewall at 10G.",
    ],
    facts: [
      { value: "48", label: "copper access ports" },
      { value: "224 Gbps", label: "switching capacity" },
      { value: "32K", label: "MAC address table" },
      { value: "740 W", label: "total PoE budget", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CS210-48FP Port & Power Details",
    highlightLast: 3,
    subhead: "Sophos Switch datasheet values, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "CS210-48FP datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_CS210-48FP_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Hardware",
          rows: [
            { label: "Series", value: "200 Series" },
            { label: "Form factor", value: "1U" },
            { label: "Mounting", value: "Rackmount" },
            { label: "Switching capacity", value: "224 Gbps" },
            { label: "MAC address table", value: "32K" },
            { label: "Packet buffer memory", value: "2 MB" },
            { label: "VLANs", value: "Up to 256 simultaneously (out of 4096 VLAN IDs)" },
          ],
        },
        {
          title: "Ports",
          rows: [
            { label: "10/100/1000Base-T ports", value: "32" },
            { label: "100/1000Base-T/2500Base-T ports", value: "16" },
            { label: "Uplink ports", value: "SFP+ 1G/10G: 4" },
            { label: "Other interfaces", value: "Console port, AC power socket" },
          ],
        },
      ],
      [
        {
          title: "Power over Ethernet",
          rows: [
            { label: "Power budget", value: "740 W" },
            { label: "PoE-capable ports", value: "1 to 48" },
            { label: "Supported PoE standard", value: "802.3af/802.3at" },
            { label: "Max. PoE devices", value: "48 (15.4 W) / 24 (30 W)" },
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
    heading: "Common Questions on Sophos CS210-48FP",
    highlightLast: 3,
    faqData: [
      {
        question: "How many 2.5 GE ports does the CS210-48FP have?",
        answer: "Sixteen ports support 100/1000/2500 Mbps. The other 32 are 10/100/1000 ports. The 2.5 GE ports suit Wi-Fi 6 access points with multi-gig uplinks. Phones, PCs and printers use the gigabit ports.",
      },
      {
        question: "What is its PoE budget?",
        answer: "740 W, enough for 48 devices at 15.4 W or 24 at 30 W, using 802.3af and 802.3at. The budget is shared across all ports, so we plan allocation before installation.",
      },
      {
        question: "What switching capacity does it offer?",
        answer: "Sophos lists 224 Gbps, the highest among the 48-port models, with a 32K MAC table and 2 MB buffer. The extra capacity comes from the sixteen 2.5 GE ports, which carry more traffic than gigabit ports.",
      },
      {
        question: "Can it power PoE++ access points?",
        answer: "Its PoE ports are rated for 802.3af and 802.3at. For the AP6 840E, Sophos recommends the CS210-8FP or CS1010-8FP. PoE+ access points such as the AP6 420E and 840 work well on this switch.",
      },
      {
        question: "Does it support Active Threat Response?",
        answer: "Yes, through Sophos Fusion with Support and Services. It can isolate hosts flagged by Sophos MDR, XDR or third-party tools. Isolation happens at the switch port, so the device is cut off from the rest of the floor.",
      },
      {
        question: "Can GS IT plan a full floor around it?",
        answer: "Yes. We map access points to 2.5 GE ports, desk devices to 1 GE ports and check the PoE budget before installation. We also document the layout so your team can add devices later without guesswork.",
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
        title: "Sophos CS210-24FP",
        text: "2.5 GE Eight 2.5 GE ports plus 16 x 1 GE, PoE+",
        image: "/assets/images/sophos/cards/sophos-cs210-24fp-card.webp",
        href: "/store/network-switches/sophos/cs210-24fp",
      },
      {
        title: "Sophos CS110-48FP",
        text: "1 GE 48 PoE+ ports with a 740 W budget",
        image: "/assets/images/sophos/cards/sophos-cs110-48fp-card.webp",
        href: "/store/network-switches/sophos/cs110-48fp",
      },
      {
        title: "Sophos CS1010-8FP",
        text: "10 GE Eight 10 GE PoE++ ports, 410 W",
        image: "/assets/images/sophos/cards/sophos-cs1010-8fp-card.webp",
        href: "/store/network-switches/sophos/cs1010-8fp",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-cs210-48fp",
    product: "Sophos Switch CS210-48FP",
    heading: "Get a Quote\nfor the CS210-48FP",
    sub: "Share your access point and desk counts, and we will size the CS210-48FP.",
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
    initial: { model: "CS210-48FP" },
    messagePlaceholder: "PoE devices, uplinks, existing firewall, timeline",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
