import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-switches", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-switches", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/cs110-48p/index.html
export const cs110_48p: SophosProductData = {
  slug: "cs110-48p",
  seo: {
    title: "Sophos CS110-48P Gigabit PoE Switch in Dubai & UAE | GS IT",
    description: "Sophos CS110-48P in Dubai: 48 x 1 GE ports, 176 Gbps switching, 410 W PoE. Supplied and installed by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos Switch CS110-48P",
  image: "/assets/images/sophos/products/sophos-cs110-48p.webp",
  category: { label: "Sophos Switches", href: "/sophos-switch" },
  heroData: {
    crumbs: [{ label: "GS IT Store" }, { label: "Switches" }, { label: "Sophos", brand: true }, { label: "CS110-48P" }],
    image: { src: "/assets/images/sophos/products/sophos-cs110-48p.webp", alt: "Sophos CS110-48P front view" },
    gallery: [
      {
        src: "/assets/images/sophos/products/sophos-cs110-48p.webp",
        alt: "Sophos CS110-48P front view",
        thumb: "/assets/images/sophos/thumbs/sophos-cs110-48p-thumb-1.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs110-48p-front-view-with-labelled-ports.webp",
        alt: "Sophos CS110-48P front view with labelled ports",
        thumb: "/assets/images/sophos/thumbs/sophos-cs110-48p-thumb-2.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs110-48p-rear-view-with-labelled-parts.webp",
        alt: "Sophos CS110-48P rear view with labelled parts",
        thumb: "/assets/images/sophos/thumbs/sophos-cs110-48p-thumb-3.webp",
      },
    ],
    badge: sophosBadge,
    tag: "48-Port Gigabit PoE+ Access Layer",
    heading: ["Sophos Switch", "CS110-48P"],
    lead: "Forty-eight gigabit ports with PoE+ and a 410 W budget, for floors with many low-power devices such as phones. Supplied and installed in Dubai and across the UAE by GS IT.",
    pills: ["Gigabit (1 GE)", "48 x 1 GE PoE+", "410 W budget", "4 x SFP+ 10G"],
    keys: [
      { label: "Copper ports", value: "48 x 1 GE" },
      { label: "Uplinks", value: "4 x SFP+" },
      { label: "Switching capacity", value: "176 Gbps" },
      { label: "PoE budget", value: "410 W" },
      { label: "PoE standard", value: "802.3af/at" },
      { label: "MAC table", value: "32K" },
      { label: "Form factor", value: "1U" },
      { label: "Series", value: "100 Series" },
    ],
    summaryTitle: "Hardware Summary",
    summary: [
      { label: "PoE", text: "802.3af/at on ports 1 to 48" },
      { label: "Budget", text: "410 W in total" },
      { label: "Devices", text: "26 at 15.4 W or 13 at 30 W" },
      { label: "Uplinks", text: "four SFP+ 1G/10G" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_CS110-48P_Data_Sheet.pdf",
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
    heading: "CS110-48P Feature Set",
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
        text: "Powers phones, cameras and access points on ports 1 to 48 using 802.3af/802.3at.",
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
    heading: "Many Ports, Moderate Power",
    highlightLast: 2,
    factsFirst: true,
    paragraphs: [
      "The CS110-48P suits floors where most ports serve PCs and a share serve phones or cameras. All 48 ports support PoE+ from a 410 W budget.",
      "Sophos lists up to 26 devices at 15.4 W or 13 at 30 W. If most ports need power, the CS110-48FP doubles the budget to 740 W. Continuous PoE keeps phones powered through firmware restarts.",
    ],
    facts: [
      { value: "48", label: "copper access ports" },
      { value: "176 Gbps", label: "switching capacity" },
      { value: "32K", label: "MAC address table" },
      { value: "410 W", label: "total PoE budget", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CS110-48P Port & Power Details",
    highlightLast: 3,
    subhead: "Sophos Switch datasheet values, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "CS110-48P datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_CS110-48P_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Hardware",
          rows: [
            { label: "Series", value: "100 Series" },
            { label: "Form factor", value: "1U" },
            { label: "Mounting", value: "Rackmount" },
            { label: "Switching capacity", value: "176 Gbps" },
            { label: "MAC address table", value: "32K" },
            { label: "Packet buffer memory", value: "2 MB" },
            { label: "VLANs", value: "Up to 256 simultaneously (out of 4096 VLAN IDs)" },
          ],
        },
        {
          title: "Ports",
          rows: [
            { label: "10/100/1000Base-T ports", value: "48" },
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
            { label: "PoE-capable ports", value: "1 to 48" },
            { label: "Supported PoE standard", value: "802.3af/802.3at" },
            { label: "Max. PoE devices", value: "26 (15.4 W) / 13 (30 W)" },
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
    heading: "Common Questions on Sophos CS110-48P",
    highlightLast: 3,
    faqData: [
      {
        question: "How does the CS110-48P differ from the CS110-48FP?",
        answer: "Both have 48 PoE+ ports. The 48P has a 410 W budget; the 48FP has 740 W and can power 48 devices at 15.4 W or 24 at 30 W.",
      },
      {
        question: "How many phones can the CS110-48P power?",
        answer: "Sophos lists 26 devices at 15.4 W. Many IP phones draw less, so we check the actual models you use. Phones that draw less power let you connect more of them within the budget.",
      },
      {
        question: "Which PoE standards are supported?",
        answer: "802.3af and 802.3at, covering PoE and PoE+ devices. Both standards cover most phones, cameras and Wi-Fi 6 access points. PoE++ devices need a different model.",
      },
      {
        question: "Does it keep PoE on during a reboot?",
        answer: "Continuous PoE is listed for all Sophos PoE switches except the CS101-8FP, so the CS110-48P supports it. This keeps phones and cameras powered while firmware updates complete.",
      },
      {
        question: "What are the uplink options?",
        answer: "Four SFP+ ports at 1G or 10G for core, firewall or stack links. The ports run at 1G or 10G, linking the switch to a core switch, firewall or stack.",
      },
      {
        question: "Can GS IT manage the switch for us?",
        answer: "We can configure, document and support the switch. With Support and Services, we can also manage it in Sophos Fusion with your other Sophos products. Ongoing changes, such as new VLANs or port moves, can be handled remotely.",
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
        title: "Sophos CS110-48",
        text: "1 GE 48 gigabit ports in 1U",
        image: "/assets/images/sophos/cards/sophos-cs110-48-card.webp",
        href: "/store/network-switches/sophos/cs110-48",
      },
      {
        title: "Sophos CS110-48FP",
        text: "1 GE 48 PoE+ ports with a 740 W budget",
        image: "/assets/images/sophos/cards/sophos-cs110-48fp-card.webp",
        href: "/store/network-switches/sophos/cs110-48fp",
      },
      {
        title: "Sophos CS110-24FP",
        text: "1 GE 24 PoE+ ports with a 410 W budget",
        image: "/assets/images/sophos/cards/sophos-cs110-24fp-card.webp",
        href: "/store/network-switches/sophos/cs110-24fp",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-cs110-48p",
    product: "Sophos Switch CS110-48P",
    heading: "Get a Quote\nfor the CS110-48P",
    sub: "Tell us how many powered devices sit on the floor, and we will confirm the CS110-48P.",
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
    initial: { model: "CS110-48P" },
    messagePlaceholder: "PoE devices, uplinks, existing firewall, timeline",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
