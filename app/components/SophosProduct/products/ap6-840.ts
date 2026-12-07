import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-wi-fi", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-wi-fi", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/ap6-840/index.html
export const ap6_840: SophosProductData = {
  slug: "ap6-840",
  seo: {
    title: "Sophos AP6 840 Access Point in Dubai & UAE | GS IT",
    description: "Sophos AP6 840 in Dubai: Wi-Fi 6, 4 x 4:4, up to 1024 clients. Planned, mounted and supported by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos AP6 840",
  image: "/assets/images/sophos/products/sophos-ap6-840.webp",
  category: { label: "Sophos Access Points", href: "/sophos-access-points" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Access Points" },
      { label: "Sophos", brand: true },
      { label: "AP6 840" },
    ],
    image: { src: "/assets/images/sophos/products/sophos-ap6-840.webp", alt: "Sophos AP6 840 front view" },
    gallery: [
      {
        src: "/assets/images/sophos/products/sophos-ap6-840.webp",
        alt: "Sophos AP6 840 front view",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-840-thumb-1.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-ap6-840-front-view-with-labelled-led.webp",
        alt: "Sophos AP6 840 front view with labelled LED",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-840-thumb-2.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-ap6-840-rear-view-with-labelled-ports.webp",
        alt: "Sophos AP6 840 rear view with labelled ports",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-840-thumb-3.webp",
      },
    ],
    badge: sophosBadge,
    tag: "High-Density Indoor Access Point",
    heading: ["Sophos AP6", "840"],
    lead: "Four spatial streams per radio and room for up to 1,024 clients make this the indoor AP6 model for busy floors and large rooms. Supplied and installed in Dubai and across the UAE by GS IT.",
    pills: ["Wi-Fi 6, 4x4", "2.5G PoE+", "Up to 1,024 clients"],
    keys: [
      { label: "Wi-Fi standard", value: "Wi-Fi 6" },
      { label: "Radios", value: "Dual radio" },
      { label: "MIMO", value: "4 x 4:4" },
      { label: "Max. clients", value: "1024" },
      { label: "Uplink", value: "2.5G with PoE+" },
      { label: "PoE (min.)", value: "802.3at (PoE+)" },
      { label: "Max. power", value: "30 W" },
      { label: "Deployment", value: "Indoor" },
    ],
    summaryTitle: "Quick Facts",
    summary: [
      { label: "Radios", text: "dual radio with 4x4 MIMO" },
      { label: "Uplink", text: "one 2.5G port with PoE+" },
      { label: "Clients", text: "up to 1,024 in total" },
      { label: "Power", text: "30 W maximum" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_AP6_840_Data_Sheet.pdf",
  },
  trust: [
    {
      icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
      title: "Genuine Sophos Access Points",
      text: "Supplied through authorized Sophos channels",
    },
    {
      icon: "<path d=\"M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>",
      title: "Placement Planning",
      text: "Coverage and mounting points mapped per floor",
    },
    {
      icon: "<path d=\"M12 3v8\"/><path d=\"M6.5 6.5a8 8 0 1 0 11 0\"/>",
      title: "PoE Sizing",
      text: "Switch or injector matched to each access point",
    },
    {
      icon: "<path d=\"M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z\"/>",
      title: "Fusion Setup & Support",
      text: "Registration, SSIDs and ongoing changes handled",
    },
  ],
  optionsData: {
    tag: "Accessories & Support",
    heading: "Mounting, Power & Subscriptions",
    highlightLast: 2,
    subhead: "Plan how each access point is fixed, powered and managed before installation day.",
    columns: 4,
    data: [
      {
        icon: "<path d=\"M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>",
        title: "Mounting Kits",
        badge: { text: "Optional" },
        description: "Kits for flat-ceiling, plenum and suspended mounting. An indoor wall/T-bar bracket is included.",
      },
      {
        icon: "<path d=\"M12 3v8\"/><path d=\"M6.5 6.5a8 8 0 1 0 11 0\"/>",
        title: "PoE+ Injector",
        badge: { text: "Optional" },
        description: "Powers a single access point where no PoE+ switch port is available.",
      },
      {
        icon: "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10h2v4H7zM11 10h2v4h-2zM15 10h2v4h-2z\"/>",
        title: "Sophos PoE+ Switch",
        badge: { text: "Optional" },
        description: "A Sophos PoE+ switch powers the AP6 840 and shares the Fusion console with your Wi-Fi.",
      },
      {
        icon: "<path d=\"M4 15v-3a8 8 0 0 1 16 0v3\"/><rect x=\"3\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/><rect x=\"17\" y=\"14\" width=\"4\" height=\"6\" rx=\"1.5\"/>",
        title: "AP6 Support & Services",
        badge: { text: "Optional" },
        description: "Per-AP subscription for Fusion management, firmware updates, Advanced RMA and 24/7 support.",
      },
    ],
  },
  capabilitiesData: {
    tag: "Wireless Capabilities",
    heading: "AP6 840 Feature Set",
    highlightLast: 2,
    subhead: "Sophos Wireless features are managed in Sophos Fusion, with a local web interface for single units.",
    items: [
      {
        icon: "<rect x=\"5\" y=\"11\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 11V8a4 4 0 0 1 8 0v3\"/>",
        title: "WPA3 Security",
        text: "WPA3 and WPA3-Enterprise protect wireless logins and traffic on supported devices.",
      },
      {
        icon: "<path d=\"M7 18h10a4 4 0 0 0 .6-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18z\"/>",
        title: "Managed in Sophos Fusion",
        text: "Configure SSIDs, view usage and update firmware next to your firewalls and switches.",
      },
      {
        icon: "<path d=\"M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z\"/>",
        title: "Active Threat Response",
        text: "Isolates compromised hosts at the access layer using MDR, XDR, NDR or third-party detections.",
      },
      {
        icon: "<path d=\"M12 3l9 5-9 5-9-5 9-5z\"/><path d=\"M3 13l9 5 9-5\"/>",
        title: "Multiple & Scheduled SSIDs",
        text: "Run up to 16 SSIDs per radio and switch selected networks on or off by schedule.",
      },
      {
        icon: "<path d=\"M2 18h3M7 14h3v4M12 10h3v8M17 6h3v12\"/>",
        title: "4x4 MIMO Radios",
        text: "Four spatial streams per radio add capacity for dense rooms.",
      },
      {
        icon: "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10h2v4H7zM11 10h2v4h-2zM15 10h2v4h-2z\"/>",
        title: "Multi-Gig Uplink",
        text: "A 2.5G port matches the extra wireless capacity on the wired side.",
      },
    ],
  },
  fitData: {
    tag: "Coverage Planning",
    heading: "Busy Floors & Large Rooms",
    highlightLast: 3,
    factsFirst: true,
    paragraphs: [
      "The AP6 840 suits open-plan offices, training rooms, schools and retail floors with many devices online at once. Its 4x4 radios give each band more capacity than the 2x2 models.",
      "It runs on standard PoE+ at up to 30 W, so most PoE+ switches can power it. A 2.5G uplink keeps the link to the switch from becoming a limit. Its 4x4 radios support up to 512 clients on each band.",
    ],
    facts: [
      { value: "1024", label: "client devices in total" },
      { value: "4 x 4:4", label: "MIMO streams per radio" },
      { value: "30 W", label: "maximum power draw" },
      { value: "802.3at", label: "minimum PoE standard", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AP6 840 Radio & Hardware Details",
    highlightLast: 3,
    subhead: "Sophos Wireless datasheet values, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "AP6 840 datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_AP6_840_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Radio",
          rows: [
            { label: "WLAN standard", value: "802.11ax, Wi-Fi 6" },
            { label: "Radios", value: "Dual radio: 1 x 2.4 GHz, 1 x 5 GHz" },
            { label: "MIMO", value: "4 x 4:4" },
            { label: "Antennas", value: "Internal omnidirectional" },
            { label: "Antenna options", value: "Internal antennas only" },
            { label: "DFS", value: "Supported" },
            { label: "Client devices", value: "512 on 2.4 GHz, 512 on 5 GHz; 1024 total" },
            { label: "SSIDs", value: "Up to 16 per radio (local 5 GHz configuration)" },
          ],
        },
        {
          title: "Interfaces & Power",
          rows: [
            { label: "LAN interfaces", value: "1 x 2.5G with PoE+" },
            { label: "Power (max.)", value: "30 W" },
            { label: "Power-over-Ethernet (min.)", value: "802.3at (PoE+)" },
            { label: "PoE source", value: "Suitable PoE+ injector or PoE+ switch" },
            { label: "Other power", value: "Powered over Ethernet" },
          ],
        },
      ],
      [
        {
          title: "Physical & Compliance",
          rows: [
            { label: "Deployment", value: "Indoor; desktop, wall or ceiling mount" },
            { label: "Dimensions (W x H x D)", value: "225 x 43 x 225 mm" },
            { label: "Weight", value: "1.2 kg" },
            {
              label: "Certifications",
              value: "CB, UL, CE, FCC, ISED, RCM, TEC; plenum-rated (UL2043); EN 60601-1-2 (Medical Equipment Directive)",
            },
            { label: "Warranty", value: "Limited lifetime warranty" },
          ],
        },
        {
          title: "Management",
          rows: [
            { label: "Cloud management", value: "Sophos Fusion (needs AP6 Support and Services per AP)" },
            { label: "Local management", value: "Web interface for a single AP, included with hardware" },
            { label: "Firewall management", value: "Not supported; AP6 cannot be managed from a Sophos firewall" },
            {
              label: "Support subscription",
              value: "Fusion management, firmware updates, Advanced RMA, 24/7 multi-channel support",
            },
          ],
        },
      ],
    ],
    source: "Source: Sophos published specifications, Sophos Wireless datasheet and feature matrix. Client figures come from Sophos documentation and depend on configuration. 6 GHz is not available in all regions.",
  },
  faqHeaderData: {
    tag: "Wireless Answers",
    heading: "Common Questions on Sophos AP6 840",
    highlightLast: 4,
    faqData: [
      {
        question: "How many clients can the AP6 840 handle?",
        answer: "Sophos lists 512 clients on 2.4 GHz and 512 on 5 GHz, or 1,024 in total. That makes it the choice for crowded rooms among the dual-radio models. Actual capacity depends on the apps in use, so we plan density per room for video and calls.",
      },
      {
        question: "What PoE does the AP6 840 need?",
        answer: "The datasheet lists 802.3at PoE+ as the minimum, with up to 30 W draw. A Sophos PoE+ switch or a suitable injector works. Running on PoE+ keeps it compatible with most existing switches, unlike the PoE++ 840E.",
      },
      {
        question: "What is the difference between the AP6 840 and 840E?",
        answer: "The 840E adds a 6 GHz radio, a second 2.5G port and needs PoE++ at up to 45 W. The 840 sticks to 2.4 and 5 GHz on PoE+.",
      },
      {
        question: "Is the AP6 840 plenum-rated?",
        answer: "Yes. Sophos lists it as plenum-rated to UL2043, so it can go above false ceilings where building rules require it. An indoor wall and T-bar bracket comes in the box, with optional kits for other ceilings.",
      },
      {
        question: "Can the AP6 840 isolate infected devices?",
        answer: "With Active Threat Response in Sophos Fusion, AP6 access points can isolate compromised hosts using detections from Sophos MDR, XDR, NDR or third-party tools. That stops an infected laptop from spreading while your team investigates.",
      },
      {
        question: "How big is the AP6 840?",
        answer: "It measures 225 x 43 x 225 mm and weighs 1.2 kg, a little larger than the 420 models. We confirm mounting points and cable runs during the survey.",
      },
    ],
  },
  relatedData: {
    tag: "Other AP6 Models",
    heading: "Compare Sophos Access Points",
    highlightLast: 2,
    subhead: "See how nearby AP6 models differ in radios, power and placement.",
    items: [
      {
        title: "Sophos AP6 420",
        text: "Dual-radio Wi-Fi 6 with a 1 GE port",
        image: "/assets/images/sophos/cards/sophos-ap6-420e-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-420",
      },
      {
        title: "Sophos AP6 840E",
        text: "Tri-radio Wi-Fi 6E for up to 1,280 clients",
        image: "/assets/images/sophos/cards/sophos-ap6-420e-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-840e",
      },
      {
        title: "Sophos AP6 420E",
        text: "Tri-radio Wi-Fi 6E with a 2.5G uplink",
        image: "/assets/images/sophos/cards/sophos-ap6-420e-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-420e",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-ap6-840",
    product: "Sophos AP6 840",
    heading: "Get a Quote\nfor the AP6 840",
    sub: "Share your room sizes and peak device counts, and we will plan the AP6 840 layout.",
    steps: [
      "Share your floor plans or describe each space.",
      "We plan AP6 models, mounting and PoE for each area.",
      "You get a proposal with the coverage plan, bill of materials and quote.",
    ],
    links: [
      { text: "Part of our range as a " },
      { text: "Sophos Gold Partner in Dubai", href: "/sophos-partner-dubai" },
      { text: ". See also our " },
      { text: "IT AMC in Dubai", href: "/it-amc-dubai" },
      { text: "." },
    ],
    art: "/assets/images/sophos/sophos-quote-art-wireless.webp",
    tabs: [
      { value: "new-wi-fi", label: "New Wi-Fi", title: "Request an Access Point Quote" },
      { value: "expand-coverage", label: "Expand coverage", title: "Expand Your Wi-Fi Coverage" },
      { value: "replace-apx-models", label: "Replace APX models", title: "Replace Your APX Access Points" },
      { value: "support-renewal", label: "Support renewal", title: "Renew AP6 Support" },
    ],
    fields: [
      {
        name: "model",
        label: "AP6 model",
        type: "select",
        show: ["new-wi-fi", "expand-coverage"],
        full: true,
        empty: "Not sure, help me choose",
        options: ["AP6 420", "AP6 420E", "AP6 840", "AP6 840E", "AP6 420X"],
      },
      {
        name: "area",
        label: "Coverage area",
        type: "select",
        show: ["new-wi-fi"],
        options: ["Indoor", "Outdoor", "Indoor and outdoor"],
      },
      { name: "aps", label: "Number of access points", type: "number", show: ["new-wi-fi"], placeholder: "1" },
      {
        name: "timeline",
        label: "Timeline",
        type: "select",
        show: ["new-wi-fi"],
        full: true,
        empty: "Not sure yet",
        options: ["Within a month", "In 1 to 3 months", "Later this year"],
      },
      {
        name: "installed",
        label: "Access points installed today",
        type: "number",
        show: ["expand-coverage"],
        placeholder: "1",
      },
      { name: "add", label: "Access points to add", type: "number", show: ["expand-coverage"], placeholder: "1" },
      {
        name: "timeline",
        label: "Timeline",
        type: "select",
        show: ["expand-coverage"],
        full: true,
        empty: "Not sure yet",
        options: ["Within a month", "In 1 to 3 months", "Later this year"],
      },
      {
        name: "apx",
        label: "APX models in use",
        type: "select",
        show: ["replace-apx-models"],
        options: ["APX 120", "APX 320", "APX 320X", "APX 530", "APX 740", "A mix of models"],
      },
      {
        name: "apxqty",
        label: "Number of APX units",
        type: "number",
        show: ["replace-apx-models"],
        placeholder: "1",
      },
      {
        name: "model",
        label: "Preferred AP6 model",
        type: "select",
        show: ["replace-apx-models"],
        full: true,
        empty: "Not sure, help me choose",
        options: ["AP6 420", "AP6 420E", "AP6 840", "AP6 840E", "AP6 420X"],
      },
      {
        name: "timeline",
        label: "Timeline",
        type: "select",
        show: ["replace-apx-models"],
        full: true,
        empty: "Not sure yet",
        options: ["Within a month", "In 1 to 3 months", "Later this year"],
      },
      { name: "units", label: "Number of AP6 units", type: "number", show: ["support-renewal"], placeholder: "1" },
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
    initial: { model: "AP6 840" },
    messagePlaceholder: "Floor area, number of floors, existing switches, timeline",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
