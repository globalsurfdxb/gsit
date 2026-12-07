import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-wi-fi", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-wi-fi", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/ap6-840e/index.html
export const ap6_840e: SophosProductData = {
  slug: "ap6-840e",
  seo: {
    title: "Sophos AP6 840E Access Point in Dubai & UAE | GS IT",
    description: "Sophos AP6 840E in Dubai: Wi-Fi 6/6E, 4 x 4:4, up to 1280 clients. Planned, mounted and supported by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos AP6 840E",
  image: "/assets/images/sophos/products/sophos-ap6-420.webp",
  category: { label: "Sophos Access Points", href: "/sophos-access-points" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Access Points" },
      { label: "Sophos", brand: true },
      { label: "AP6 840E" },
    ],
    image: { src: "/assets/images/sophos/products/sophos-ap6-420.webp", alt: "Sophos AP6 840E front view" },
    gallery: [
      {
        src: "/assets/images/sophos/products/sophos-ap6-420.webp",
        alt: "Sophos AP6 840E front view",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-420-thumb-1.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-ap6-420-front-view-with-labelled-led.webp",
        alt: "Sophos AP6 840E front view with labelled LED",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-420-thumb-2.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-ap6-840e-rear-view-with-labelled-ports.webp",
        alt: "Sophos AP6 840E rear view with labelled ports",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-840e-thumb-3.webp",
      },
    ],
    badge: sophosBadge,
    tag: "Flagship Tri-Band Access Point",
    heading: ["Sophos AP6", "840E"],
    lead: "The top AP6 model, with 4x4 MIMO, a third radio for 6 GHz, two 2.5G ports and capacity for up to 1,280 clients. Supplied and installed in Dubai and across the UAE by GS IT.",
    pills: ["Wi-Fi 6E, tri-radio", "PoE++", "Up to 1,280 clients"],
    keys: [
      { label: "Wi-Fi standard", value: "Wi-Fi 6/6E" },
      { label: "Radios", value: "Tri-radio" },
      { label: "MIMO", value: "4 x 4:4" },
      { label: "Max. clients", value: "1280" },
      { label: "Uplink", value: "2.5G with PoE++" },
      { label: "PoE (min.)", value: "802.3bt (PoE++)" },
      { label: "Max. power", value: "45 W" },
      { label: "Deployment", value: "Indoor" },
    ],
    summaryTitle: "Quick Facts",
    summary: [
      { label: "Radios", text: "2.4, 5 and 6 GHz with 4x4 MIMO" },
      { label: "Ports", text: "2.5G with PoE++, plus 2.5G without PoE" },
      { label: "Clients", text: "up to 1,280 in total" },
      { label: "Power", text: "45 W maximum, 802.3bt" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_AP6_840E_Data_Sheet.pdf",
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
        title: "PoE++ Injector",
        badge: { text: "Optional" },
        description: "The Sophos PoE++ 60 W injector powers a single 840E where no PoE++ switch is available.",
      },
      {
        icon: "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10h2v4H7zM11 10h2v4h-2zM15 10h2v4h-2z\"/>",
        title: "CS210-8FP or CS1010-8FP",
        badge: { text: "Optional" },
        description: "Sophos recommends these PoE++ switches to power the AP6 840E from the same Fusion console.",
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
    heading: "AP6 840E Feature Set",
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
        title: "6 GHz Wi-Fi 6E Radio",
        text: "A third radio serves Wi-Fi 6E devices on the 6 GHz band, where available.",
      },
      {
        icon: "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10h2v4H7zM11 10h2v4h-2zM15 10h2v4h-2z\"/>",
        title: "Multi-Gig Uplink",
        text: "A 2.5G port matches multi-gig switches and avoids a wired bottleneck.",
      },
    ],
  },
  fitData: {
    tag: "Coverage Planning",
    heading: "Highest Capacity in the AP6 Range",
    highlightLast: 4,
    factsFirst: true,
    paragraphs: [
      "The AP6 840E suits lecture halls, event spaces, large offices and busy public areas. It combines 4x4 radios with a 6 GHz band for Wi-Fi 6E devices, where available.",
      "It needs PoE++ at up to 45 W. Sophos recommends the CS210-8FP or CS1010-8FP switch, or its 60 W PoE++ injector. We size the power budget with the rest of your PoE devices.",
    ],
    facts: [
      { value: "1280", label: "client devices in total" },
      { value: "4 x 4:4", label: "MIMO streams per radio" },
      { value: "45 W", label: "maximum power draw" },
      { value: "802.3bt", label: "minimum PoE standard", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AP6 840E Radio & Hardware Details",
    highlightLast: 3,
    subhead: "Sophos Wireless datasheet values, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "AP6 840E datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_AP6_840E_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Radio",
          rows: [
            { label: "WLAN standard", value: "802.11ax, Wi-Fi 6/6E" },
            { label: "Radios", value: "Tri-radio: 1 x 2.4 GHz, 1 x 5 GHz, 1 x 6 GHz" },
            { label: "MIMO", value: "4 x 4:4" },
            { label: "Antennas", value: "Internal omnidirectional" },
            { label: "Antenna options", value: "Internal antennas only" },
            { label: "DFS", value: "Supported" },
            { label: "Client devices", value: "512 on 2.4 GHz, 512 on 5 GHz, 256 on 6 GHz; 1280 total" },
            { label: "SSIDs", value: "Up to 16 per radio (local 5 GHz configuration)" },
          ],
        },
        {
          title: "Interfaces & Power",
          rows: [
            { label: "LAN interfaces", value: "1 x 2.5G with PoE++, 1 x 2.5G without PoE" },
            { label: "Power (max.)", value: "45 W" },
            { label: "Power-over-Ethernet (min.)", value: "802.3bt (PoE++)" },
            { label: "PoE source", value: "Suitable PoE++ injector, or Sophos CS210-8FP or CS1010-8FP switch" },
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
    heading: "Common Questions on Sophos AP6 840E",
    highlightLast: 4,
    faqData: [
      {
        question: "What powers the AP6 840E?",
        answer: "It needs 802.3bt PoE++ and draws up to 45 W. Sophos recommends the CS210-8FP or CS1010-8FP switches, or the Sophos PoE++ 60 W injector. If your switch only supports PoE+, the 840E may not get enough power for full operation.",
      },
      {
        question: "What is the second port on the 840E for?",
        answer: "The 840E has one 2.5G port with PoE++ and a second 2.5G port without PoE. It gives you an extra wired link for a nearby device or network. Only the PoE++ port powers the access point; the second port carries data alone.",
      },
      {
        question: "How many clients does the AP6 840E support?",
        answer: "Sophos lists 512 clients on 2.4 GHz, 512 on 5 GHz and 256 on 6 GHz, or 1,280 in total. It is the highest figure in the AP6 range.",
      },
      {
        question: "Can a CS1010-8FP power several 840E units?",
        answer: "Sophos states that its 410 W budget covers up to eight PoE++ devices with slightly lower draw, such as the AP6 840E. We check the full budget once other devices are added.",
      },
      {
        question: "Can the 840E be managed without the cloud?",
        answer: "Yes. A local web interface manages a single AP. For several APs, Sophos Fusion with the AP6 Support and Services subscription is far simpler. The local interface suits a single AP in a small site or a temporary setup.",
      },
      {
        question: "Which spaces need an 840E over an 840?",
        answer: "Pick the 840E where many Wi-Fi 6E devices gather, such as campuses and new offices. If your devices are mostly Wi-Fi 6 or older, the AP6 840 on PoE+ is enough.",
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
        title: "Sophos AP6 840",
        text: "4x4 Wi-Fi 6 for up to 1,024 clients",
        image: "/assets/images/sophos/cards/sophos-ap6-840-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-840",
      },
      {
        title: "Sophos AP6 420E",
        text: "Tri-radio Wi-Fi 6E with a 2.5G uplink",
        image: "/assets/images/sophos/cards/sophos-ap6-420e-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-420e",
      },
      {
        title: "Sophos AP6 420X",
        text: "IP67 outdoor Wi-Fi 6 with external antennas",
        image: "/assets/images/sophos/cards/sophos-ap6-420x-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-420x",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-ap6-840e",
    product: "Sophos AP6 840E",
    heading: "Get a Quote\nfor the AP6 840E",
    sub: "Tell us about your venue and PoE switches, and we will plan the AP6 840E rollout.",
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
    initial: { model: "AP6 840E" },
    messagePlaceholder: "Floor area, number of floors, existing switches, timeline",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
