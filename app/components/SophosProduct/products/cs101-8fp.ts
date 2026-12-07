import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-switches", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-switches", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/cs101-8fp/index.html
export const cs101_8fp: SophosProductData = {
  slug: "cs101-8fp",
  seo: {
    title: "Sophos CS101-8FP Gigabit PoE Switch in Dubai & UAE | GS IT",
    description: "Sophos CS101-8FP in Dubai: 8 x 1 GE ports, 20 Gbps switching, 110 W PoE. Supplied and installed by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos Switch CS101-8FP",
  image: "/assets/images/sophos/products/sophos-cs101-8fp.webp",
  category: { label: "Sophos Switches", href: "/sophos-switch" },
  heroData: {
    crumbs: [{ label: "GS IT Store" }, { label: "Switches" }, { label: "Sophos", brand: true }, { label: "CS101-8FP" }],
    image: { src: "/assets/images/sophos/products/sophos-cs101-8fp.webp", alt: "Sophos CS101-8FP front view" },
    gallery: [
      {
        src: "/assets/images/sophos/products/sophos-cs101-8fp.webp",
        alt: "Sophos CS101-8FP front view",
        thumb: "/assets/images/sophos/thumbs/sophos-cs101-8fp-thumb-1.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs101-8fp-front-view-with-labelled-ports.webp",
        alt: "Sophos CS101-8FP front view with labelled ports",
        thumb: "/assets/images/sophos/thumbs/sophos-cs101-8fp-thumb-2.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-cs101-8fp-rear-view-with-labelled-parts.webp",
        alt: "Sophos CS101-8FP rear view with labelled parts",
        thumb: "/assets/images/sophos/thumbs/sophos-cs101-8fp-thumb-3.webp",
      },
    ],
    badge: sophosBadge,
    tag: "Compact 8-Port PoE+ Access Layer",
    heading: ["Sophos Switch", "CS101-8FP"],
    lead: "The compact CS101-8 with PoE+ on all eight ports and a 110 W budget, for small sites powering phones, cameras or an access point. Supplied and installed in Dubai and across the UAE by GS IT.",
    pills: ["Gigabit (1 GE)", "8 x 1 GE PoE+", "110 W budget", "Desktop or wall"],
    keys: [
      { label: "Copper ports", value: "8 x 1 GE" },
      { label: "Uplinks", value: "2 x SFP" },
      { label: "Switching capacity", value: "20 Gbps" },
      { label: "PoE budget", value: "110 W" },
      { label: "PoE standard", value: "802.3af/at" },
      { label: "MAC table", value: "8K" },
      { label: "Form factor", value: "Desktop" },
      { label: "Series", value: "100 Series" },
    ],
    summaryTitle: "Hardware Summary",
    summary: [
      { label: "PoE", text: "802.3af/at on ports 1 to 8" },
      { label: "Budget", text: "110 W in total" },
      { label: "Uplinks", text: "two SFP 1G" },
      { label: "Devices", text: "up to 7 at 15.4 W or 3 at 30 W" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_CS101-8FP_Data_Sheet.pdf",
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
    heading: "CS101-8FP Feature Set",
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
        title: "110 W PoE Budget",
        text: "Powers phones, cameras and access points on ports 1 to 8 using 802.3af/802.3at.",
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
    heading: "Power a Few Devices Locally",
    highlightLast: 2,
    factsFirst: true,
    paragraphs: [
      "The CS101-8FP suits small offices and shops that need to power a handful of IP phones, cameras or an AP6 420 from one switch.",
      "Its 110 W budget supports up to seven 15.4 W devices or three 30 W devices. We add up the draw of everything you plan to connect before choosing it. Its two SFP uplinks can reach a main switch in another room over fiber.",
    ],
    facts: [
      { value: "8", label: "copper access ports" },
      { value: "20 Gbps", label: "switching capacity" },
      { value: "8K", label: "MAC address table" },
      { value: "110 W", label: "total PoE budget", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CS101-8FP Port & Power Details",
    highlightLast: 3,
    subhead: "Sophos Switch datasheet values, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "CS101-8FP datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_CS101-8FP_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Hardware",
          rows: [
            { label: "Series", value: "100 Series" },
            { label: "Form factor", value: "Desktop" },
            { label: "Mounting", value: "Wall mount" },
            { label: "Switching capacity", value: "20 Gbps" },
            { label: "MAC address table", value: "8K" },
            { label: "Packet buffer memory", value: "512 KB" },
            { label: "VLANs", value: "Up to 256 simultaneously (out of 4096 VLAN IDs)" },
          ],
        },
        {
          title: "Ports",
          rows: [
            { label: "10/100/1000Base-T ports", value: "8" },
            { label: "Uplink ports", value: "SFP 1G: 2" },
            { label: "Other interfaces", value: "DC-In, on/off switch" },
          ],
        },
      ],
      [
        {
          title: "Power over Ethernet",
          rows: [
            { label: "Power budget", value: "110 W" },
            { label: "PoE-capable ports", value: "1 to 8" },
            { label: "Supported PoE standard", value: "802.3af/802.3at" },
            { label: "Max. PoE devices", value: "7 (15.4 W) / 3 (30 W)" },
            { label: "Continuous PoE", value: "Not listed for this model" },
          ],
        },
        {
          title: "Software",
          rows: [
            { label: "Jumbo frames", value: "9K, per system setting" },
            { label: "Max. ACL groups", value: "2" },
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
    heading: "Common Questions on Sophos CS101-8FP",
    highlightLast: 3,
    faqData: [
      {
        question: "How many PoE devices can the CS101-8FP power?",
        answer: "Sophos lists up to seven devices at 15.4 W or three at 30 W, from a 110 W total budget. Mixed loads depend on each device draw. Leaving headroom in the budget avoids power cuts to devices when more are added later.",
      },
      {
        question: "Can the CS101-8FP power an AP6 840E?",
        answer: "No. The AP6 840E needs PoE++ (802.3bt), and the CS101-8FP supports 802.3af and 802.3at. Sophos recommends the CS210-8FP or CS1010-8FP for it. For the AP6 420, 420E, 840 or 420X, its PoE+ ports are suitable.",
      },
      {
        question: "Does the CS101-8FP support continuous PoE?",
        answer: "Sophos lists continuous PoE for all PoE models except the CS101-8FP. If devices must keep power through a switch restart, a CS210 or CS110 PoE model fits better. Continuous PoE matters most for cameras and door controllers that should never lose power.",
      },
      {
        question: "Can the CS101-8FP be mounted on a wall?",
        answer: "Yes. Sophos lists it as a desktop switch with wall mounting, so it can sit on a shelf or be fixed close to the devices it powers. Power comes from a DC adapter, so plan for a nearby socket.",
      },
      {
        question: "What uplinks does the CS101-8FP have?",
        answer: "It has two SFP 1G ports for fiber or copper modules, plus the eight copper ports. The SFP ports take fiber or copper transceivers, which we supply to match your main switch.",
      },
      {
        question: "Can GS IT manage it with our Sophos Wi-Fi?",
        answer: "Yes. With Support and Services, it joins your access points and firewalls in Sophos Fusion, so one team view covers the network. Sophos Fusion then shows switch ports, connected devices and Wi-Fi together for faster troubleshooting.",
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
        title: "Sophos CS101-8",
        text: "1 GE Eight 1 GE ports for desks and small rooms",
        image: "/assets/images/sophos/cards/sophos-cs101-8-card.webp",
        href: "/store/network-switches/sophos/cs101-8",
      },
      {
        title: "Sophos CS210-8FP",
        text: "2.5 GE Eight 2.5 GE PoE++ ports, 240 W",
        image: "/assets/images/sophos/cards/sophos-cs210-8fp-card.webp",
        href: "/store/network-switches/sophos/cs210-8fp",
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
    page: "sophos-cs101-8fp",
    product: "Sophos Switch CS101-8FP",
    heading: "Get a Quote\nfor the CS101-8FP",
    sub: "List the PoE devices you plan to connect, and we will check the CS101-8FP budget.",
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
    initial: { model: "CS101-8FP" },
    messagePlaceholder: "PoE devices, uplinks, existing firewall, timeline",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
