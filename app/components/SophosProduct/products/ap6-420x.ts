import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-wi-fi", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-wi-fi", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/ap6-420x/index.html
export const ap6_420x: SophosProductData = {
  slug: "ap6-420x",
  seo: {
    title: "Sophos AP6 420X Access Point in Dubai & UAE | GS IT",
    description: "Sophos AP6 420X in Dubai: Wi-Fi 6, 2 x 2:2, up to 256 clients. Planned, mounted and supported by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos AP6 420X",
  image: "/assets/images/sophos/products/sophos-ap6-420x.webp",
  category: { label: "Sophos Access Points", href: "/sophos-access-points" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Access Points" },
      { label: "Sophos", brand: true },
      { label: "AP6 420X" },
    ],
    image: {
      src: "/assets/images/sophos/products/sophos-ap6-420x.webp",
      alt: "Sophos AP6 420X front view with antennas",
    },
    gallery: [
      {
        src: "/assets/images/sophos/products/sophos-ap6-420x.webp",
        alt: "Sophos AP6 420X front view with antennas",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-420x-thumb-1.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-ap6-420x-front-view.webp",
        alt: "Sophos AP6 420X front view",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-420x-thumb-2.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-ap6-420x-rear-view-with-labelled-ports.webp",
        alt: "Sophos AP6 420X rear view with labelled ports",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-420x-thumb-3.webp",
      },
    ],
    badge: sophosBadge,
    tag: "Outdoor IP67 Access Point",
    heading: ["Sophos AP6", "420X"],
    lead: "A weatherproof Wi-Fi 6 access point with external antennas, for courtyards, car parks, logistics yards and outdoor seating. Supplied and installed in Dubai and across the UAE by GS IT.",
    pills: ["IP67 outdoor", "Wi-Fi 6, 2x2", "External antennas"],
    keys: [
      { label: "Wi-Fi standard", value: "Wi-Fi 6" },
      { label: "Radios", value: "Dual radio" },
      { label: "MIMO", value: "2 x 2:2" },
      { label: "Max. clients", value: "256" },
      { label: "Uplink", value: "2.5G with PoE+" },
      { label: "PoE (min.)", value: "802.3at (PoE+)" },
      { label: "Max. power", value: "30 W" },
      { label: "Deployment", value: "Outdoor, IP67" },
    ],
    summaryTitle: "Quick Facts",
    summary: [
      { label: "Rating", text: "IP67 for outdoor use" },
      { label: "Antennas", text: "external omni, sector or directional options" },
      { label: "Uplink", text: "one 2.5G port with PoE+" },
      { label: "Mounting", text: "pole or wall" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_AP6_420X_Data_Sheet.pdf",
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
        icon: "<path d=\"M12 10v11M8 21h8\"/><path d=\"M8.5 6.5a5 5 0 0 1 7 0M5.5 3.5a9 9 0 0 1 13 0\"/><circle cx=\"12\" cy=\"9.5\" r=\"1.3\"/>",
        title: "120° Sector Antenna",
        badge: { text: "Optional" },
        description: "Focuses coverage across a wide outdoor area such as a car park or courtyard.",
      },
      {
        icon: "<path d=\"M12 10v11M8 21h8\"/><path d=\"M8.5 6.5a5 5 0 0 1 7 0M5.5 3.5a9 9 0 0 1 13 0\"/><circle cx=\"12\" cy=\"9.5\" r=\"1.3\"/>",
        title: "30° Directional Antenna",
        badge: { text: "Optional" },
        description: "Narrows the beam for long, thin areas or links toward a far building.",
      },
      {
        icon: "<path d=\"M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z\"/><circle cx=\"12\" cy=\"9\" r=\"2.5\"/>",
        title: "Wall & Pole Bracket",
        badge: { text: "Included", included: true },
        description: "The bracket and clamps for wall or pole mounting come with the access point.",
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
    heading: "AP6 420X Feature Set",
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
        icon: "<path d=\"M12 10v11M8 21h8\"/><path d=\"M8.5 6.5a5 5 0 0 1 7 0M5.5 3.5a9 9 0 0 1 13 0\"/><circle cx=\"12\" cy=\"9.5\" r=\"1.3\"/>",
        title: "Outdoor IP67 Design",
        text: "Sealed housing and external antennas suit yards, terraces and campus walkways.",
      },
      {
        icon: "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 10h2v4H7zM11 10h2v4h-2zM15 10h2v4h-2z\"/>",
        title: "2.5G PoE+ Uplink",
        text: "One 2.5G port carries data and power over a single cable run.",
      },
    ],
  },
  fitData: {
    tag: "Coverage Planning",
    heading: "Wi-Fi Beyond the Building",
    highlightLast: 2,
    factsFirst: true,
    paragraphs: [
      "The AP6 420X suits outdoor spaces such as hotel pool areas, campus walkways, logistics yards and restaurant terraces. Its IP67 housing handles dust and water.",
      "Optional sector and directional antennas let you shape coverage to the space. It runs on 2.4 GHz and 5 GHz, and we plan placement around poles, walls and cable routes. Its 2.5G uplink with PoE+ means one outdoor cable carries both power and data.",
    ],
    facts: [
      { value: "256", label: "client devices in total" },
      { value: "2 x 2:2", label: "MIMO streams per radio" },
      { value: "30 W", label: "maximum power draw" },
      { value: "802.3at", label: "minimum PoE standard", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AP6 420X Radio & Hardware Details",
    highlightLast: 3,
    subhead: "Sophos Wireless datasheet values, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "AP6 420X datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_AP6_420X_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Radio",
          rows: [
            { label: "WLAN standard", value: "802.11ax, Wi-Fi 6" },
            { label: "Radios", value: "Dual radio: 1 x 2.4 GHz, 1 x 5 GHz" },
            { label: "MIMO", value: "2 x 2:2" },
            { label: "Antennas", value: "External omnidirectional" },
            { label: "Antenna options", value: "120° sector, 30° directional" },
            { label: "DFS", value: "Supported" },
            { label: "Client devices", value: "128 on 2.4 GHz, 128 on 5 GHz; 256 total" },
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
            { label: "Deployment", value: "Outdoor, IP67; pole or wall mount" },
            { label: "Dimensions (W x H x D)", value: "260.5 x 69 x 180 mm" },
            { label: "Weight", value: "1.6 kg" },
            {
              label: "Certifications",
              value: "CB, UL, CE, FCC, ISED, RCM, TEC; EN 60601-1-2 (Medical Equipment Directive)",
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
    heading: "Common Questions on Sophos AP6 420X",
    highlightLast: 4,
    faqData: [
      {
        question: "Can the AP6 420X handle outdoor weather?",
        answer: "It is rated IP67, which covers dust and water. We still plan the mounting, cabling and grounding to suit the site. Placement still matters, so we avoid spots with standing water or direct heat where possible.",
      },
      {
        question: "Which antennas work with the AP6 420X?",
        answer: "It ships with external omnidirectional antennas. Sophos also offers a 120° sector antenna and a 30° directional antenna for focused coverage. The right antenna depends on the shape of the area, which we check during the outdoor survey.",
      },
      {
        question: "Does the 420X support 6 GHz?",
        answer: "No. The AP6 420X uses 2.4 GHz and 5 GHz radios. The 6 GHz models in the range, the AP6 420E and 840E, are indoor units. For outdoor areas, 2.4 GHz gives range while 5 GHz adds capacity close to the access point.",
      },
      {
        question: "How is the AP6 420X powered?",
        answer: "It needs 802.3at PoE+ and draws up to 30 W through its 2.5G port. We size the switch or injector and protect the cable run. Outdoor cable runs need weather-rated cable, which we include in the design.",
      },
      {
        question: "How many clients can the 420X serve?",
        answer: "Sophos lists 128 clients per radio, or 256 in total. That suits most courtyards, terraces and yards. Busy outdoor events may need more than one unit, which we plan with your expected crowd size.",
      },
      {
        question: "What mounting hardware comes with the 420X?",
        answer: "The Sophos operating guide lists a wall and pole bracket with clamps in the box. We confirm the pole size and mounting height during the survey. Optional antenna mounts are planned at the same time, so the installation happens in one visit.",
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
        title: "Sophos AP6 840",
        text: "4x4 Wi-Fi 6 for up to 1,024 clients",
        image: "/assets/images/sophos/cards/sophos-ap6-840-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-840",
      },
      {
        title: "Sophos AP6 840E",
        text: "Tri-radio Wi-Fi 6E for up to 1,280 clients",
        image: "/assets/images/sophos/cards/sophos-ap6-420e-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-840e",
      },
    ],
  },
  enquiry: sophosEnquiry({
    page: "sophos-ap6-420x",
    product: "Sophos AP6 420X",
    heading: "Get a Quote\nfor the AP6 420X",
    sub: "Describe the outdoor area and mounting points, and we will plan the AP6 420X coverage.",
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
    initial: { model: "AP6 420X" },
    messagePlaceholder: "Floor area, number of floors, existing switches, timeline",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
