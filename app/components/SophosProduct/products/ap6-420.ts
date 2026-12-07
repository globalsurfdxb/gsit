import type { SophosProductData } from "../Index";
import { enquiryHref as enq } from "@/app/components/common/Sections/enquiry";
import { sophosBadge, sophosEnquiry } from "./sophos-shared";

// Links that open the quote form below
const quoteHref = enq("new-wi-fi", { src: "Hero: Get a Quote" });
const askUsHref = enq("new-wi-fi", { src: "Specs: Ask us" });

// From the Sophos pages handoff: pages/store/endpoint-security/sophos/ap6-420/index.html
export const ap6_420: SophosProductData = {
  slug: "ap6-420",
  seo: {
    title: "Sophos AP6 420 Access Point in Dubai & UAE | GS IT",
    description: "Sophos AP6 420 in Dubai: Wi-Fi 6, 2 x 2:2, up to 256 clients. Planned, mounted and supported by GS IT, a Sophos Gold Partner. Request a quote.",
  },
  name: "Sophos AP6 420",
  image: "/assets/images/sophos/products/sophos-ap6-420.webp",
  category: { label: "Sophos Access Points", href: "/sophos-access-points" },
  heroData: {
    crumbs: [
      { label: "GS IT Store" },
      { label: "Access Points" },
      { label: "Sophos", brand: true },
      { label: "AP6 420" },
    ],
    image: { src: "/assets/images/sophos/products/sophos-ap6-420.webp", alt: "Sophos AP6 420 front view" },
    gallery: [
      {
        src: "/assets/images/sophos/products/sophos-ap6-420.webp",
        alt: "Sophos AP6 420 front view",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-420-thumb-1.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-ap6-420-front-view-with-labelled-led.webp",
        alt: "Sophos AP6 420 front view with labelled LED",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-420-thumb-2.webp",
      },
      {
        src: "/assets/images/sophos/products/sophos-ap6-420-side-view-with-labelled-ports.webp",
        alt: "Sophos AP6 420 side view with labelled ports",
        thumb: "/assets/images/sophos/thumbs/sophos-ap6-420-thumb-3.webp",
      },
    ],
    badge: sophosBadge,
    tag: "Indoor Wi-Fi 6 Access Point",
    heading: ["Sophos AP6", "420"],
    lead: "A compact dual-radio Wi-Fi 6 access point for small offices, meeting rooms and shops, managed in the cloud or on its own. Supplied and installed in Dubai and across the UAE by GS IT.",
    pills: ["Wi-Fi 6, 2x2", "1 GE PoE+", "Indoor"],
    keys: [
      { label: "Wi-Fi standard", value: "Wi-Fi 6" },
      { label: "Radios", value: "Dual radio" },
      { label: "MIMO", value: "2 x 2:2" },
      { label: "Max. clients", value: "256" },
      { label: "Uplink", value: "1 GE with PoE+" },
      { label: "PoE (min.)", value: "802.3at (PoE+)" },
      { label: "Max. power", value: "17.5 W" },
      { label: "Deployment", value: "Indoor" },
    ],
    summaryTitle: "Quick Facts",
    summary: [
      { label: "Radios", text: "dual radio, 2.4 GHz and 5 GHz" },
      { label: "Uplink", text: "one 1 GE port with PoE+" },
      { label: "Power", text: "PoE+ or an optional external supply" },
      { label: "Size", text: "183 x 35 x 183 mm, 0.7 kg" },
    ],
    quoteHref: quoteHref,
    datasheet: "/assets/datasheets/sophos/Sophos_AP6_420_Data_Sheet.pdf",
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
        icon: "<path d=\"M12 3v8\"/><path d=\"M6.5 6.5a8 8 0 1 0 11 0\"/>",
        title: "External Power Supply",
        badge: { text: "Optional" },
        description: "Runs the AP6 420 from mains power where PoE is not available.",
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
    heading: "AP6 420 Feature Set",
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
        icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0\"/><circle cx=\"12\" cy=\"19.5\" r=\"1\"/>",
        title: "Guest Access Portal",
        text: "Captive portal options give visitors a simple, controlled way online.",
      },
      {
        icon: "<path d=\"M12 3v8\"/><path d=\"M6.5 6.5a8 8 0 1 0 11 0\"/>",
        title: "Flexible Power",
        text: "Runs from PoE+ or an optional external supply where no PoE switch exists.",
      },
    ],
  },
  fitData: {
    tag: "Coverage Planning",
    heading: "Small Rooms & Light Traffic",
    highlightLast: 3,
    factsFirst: true,
    paragraphs: [
      "The AP6 420 suits small offices, meeting rooms, clinics and shops where devices mostly browse, email and use cloud apps. Sophos lists up to 256 client devices across its two radios.",
      "It is the only AP6 model with a 1 GE uplink and the option of an external power supply. That makes it easy to add to an older network or a spot with no PoE switch.",
    ],
    facts: [
      { value: "256", label: "client devices in total" },
      { value: "2 x 2:2", label: "MIMO streams per radio" },
      { value: "17.5 W", label: "maximum power draw" },
      { value: "802.3at", label: "minimum PoE standard", dark: true },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AP6 420 Radio & Hardware Details",
    highlightLast: 3,
    subhead: "Sophos Wireless datasheet values, grouped by category.",
    note: "Need a side-by-side with another model?",
    noteLink: { text: "Ask us.", href: askUsHref },
    datasheet: { text: "AP6 420 datasheet (PDF)", href: "/assets/datasheets/sophos/Sophos_AP6_420_Data_Sheet.pdf" },
    columns: [
      [
        {
          title: "Radio",
          rows: [
            { label: "WLAN standard", value: "802.11ax, Wi-Fi 6" },
            { label: "Radios", value: "Dual radio: 1 x 2.4 GHz, 1 x 5 GHz" },
            { label: "MIMO", value: "2 x 2:2" },
            { label: "Antennas", value: "Internal omnidirectional" },
            { label: "Antenna options", value: "Internal antennas only" },
            { label: "DFS", value: "Supported" },
            { label: "Client devices", value: "128 on 2.4 GHz, 128 on 5 GHz; 256 total" },
            { label: "SSIDs", value: "Up to 16 per radio (local 5 GHz configuration)" },
          ],
        },
        {
          title: "Interfaces & Power",
          rows: [
            { label: "LAN interfaces", value: "1 x 1 GE with PoE+" },
            { label: "Power (max.)", value: "17.5 W" },
            { label: "Power-over-Ethernet (min.)", value: "802.3at (PoE+)" },
            { label: "PoE source", value: "Suitable PoE+ injector or PoE+ switch" },
            { label: "Other power", value: "External power supply available" },
          ],
        },
      ],
      [
        {
          title: "Physical & Compliance",
          rows: [
            { label: "Deployment", value: "Indoor; desktop, wall or ceiling mount" },
            { label: "Dimensions (W x H x D)", value: "183 x 35 x 183 mm" },
            { label: "Weight", value: "0.7 kg" },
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
    heading: "Common Questions on Sophos AP6 420",
    highlightLast: 4,
    faqData: [
      {
        question: "Which networks suit the AP6 420 best?",
        answer: "It fits small and medium spaces with moderate traffic, such as offices, clinics and retail floors. Sophos lists 128 clients per radio and 256 in total. For dense areas, the AP6 840 offers 4x4 radios.",
      },
      {
        question: "Can I power the AP6 420 without a PoE switch?",
        answer: "Yes. Sophos offers an external power supply for the AP6 420, and a PoE+ injector works too. It is the only AP6 model listed with an external supply option.",
      },
      {
        question: "Does the AP6 420 support WPA3?",
        answer: "Yes. The AP6 Series supports WPA3, including WPA3-Enterprise, for stronger wireless security. We pick the right mode for your client devices during setup. WPA3 needs client support, so we can run mixed modes during a transition from older devices.",
      },
      {
        question: "Do I need a subscription to use the AP6 420?",
        answer: "No for basic use: the local web interface is included with the hardware. Cloud management in Sophos Fusion, firmware updates and Advanced RMA need the AP6 Support and Services subscription per AP.",
      },
      {
        question: "How does the AP6 420 differ from the AP6 420E?",
        answer: "The 420E adds a 6 GHz radio and a 2.5G uplink, and is plenum-rated. The 420 has two radios and a 1 GE port, and costs less to run at 17.5 W maximum.",
      },
      {
        question: "What warranty comes with the AP6 420?",
        answer: "Sophos gives AP6 Series access points a limited lifetime warranty. The support subscription adds Advanced RMA, so a replacement can ship sooner. We handle warranty claims with Sophos on your behalf.",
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
        title: "Sophos AP6 420E",
        text: "Tri-radio Wi-Fi 6E with a 2.5G uplink",
        image: "/assets/images/sophos/cards/sophos-ap6-420e-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-420e",
      },
      {
        title: "Sophos AP6 840",
        text: "4x4 Wi-Fi 6 for up to 1,024 clients",
        image: "/assets/images/sophos/cards/sophos-ap6-840-card.webp",
        href: "/store/wireless-access-points/sophos/ap6-840",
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
    page: "sophos-ap6-420",
    product: "Sophos AP6 420",
    heading: "Get a Quote\nfor the AP6 420",
    sub: "Share your floor plan and device count, and we will plan where each AP6 420 goes.",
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
    initial: { model: "AP6 420" },
    messagePlaceholder: "Floor area, number of floors, existing switches, timeline",
    smallText: "Our team will review your request and reply with next steps.",
  }),
};
