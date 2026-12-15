import type { YealinkProductData } from "../../Index";
import { consoleCrumbs, heroButtons } from "../../shared";

// Generated from yealink-ct200.html
export const ct200: YealinkProductData = {
  slug: "yealink-ct200",
  seo: {
    title: "Yealink CT200 Room Device Navigator Dubai | AV Control | GS IT",
    description: "A room controller for AV-over-IP rooms: routes AV signals, switches displays and manages Yealink and third-party devices from one interface, with dual network",
  },
  name: "Yealink CT200",
  sku: "1303168",
  image: "/assets/images/yealink/products/yealink-ct200/gallery-1.webp",
  listing: { disable: false, order: 300, tag: "Room control", text: "Room controller for AV-over-IP rooms.", platforms: [], rooms: [] },
  phoneListing: { disable: false, order: 50, series: "navigator", features: ["avoip"], tag: "Device navigator", text: "Room device navigator for AV-over-IP signal routing and device control.", pills: ["Open API", "PoE"], bestFor: "AV-over-IP rooms" },
  heroData: {
    crumbs: [...consoleCrumbs, { label: "CT200" }],
    gallery: [
      { src: "/assets/images/yealink/products/yealink-ct200/gallery-1.webp", alt: "Yealink CT200, image 1" },
      { src: "/assets/images/yealink/products/yealink-ct200/gallery-2.webp", alt: "Yealink CT200, image 2" },
      { src: "/assets/images/yealink/products/yealink-ct200/gallery-3.webp", alt: "Yealink CT200, image 3" },
      { src: "/assets/images/yealink/products/yealink-ct200/gallery-4.webp", alt: "Yealink CT200, image 4" },
    ],
    tag: "Room device navigator",
    heading: "Yealink CT200\n Room device navigator",
    highlightLast: 3,
    description: "A room controller for AV-over-IP rooms: routes AV signals, switches displays and manages Yealink and third-party devices from one interface, with dual network ports and open APIs.",
    pills: ["In stock", "AV-over-IP control", "Rack or flat mount"],
    meta: [
      { label: "Brand", value: "Yealink" },
      { label: "Model", value: "CT200" },
      { label: "Part number", value: "1303168" },
      { label: "Warranty", value: "Yealink limited hardware warranty" },
    ],
    aboutTitle: "About this item",
    about: [
      { label: "Room control", text: "route AV signals, power displays and manage room devices." },
      { label: "Dual Network Ports", text: "separate management traffic from device control." },
      { label: "Open API", text: "integrate Yealink and third-party devices." },
      { label: "No coding", text: "customizable UI and control logic with auto-generated HTML5 interfaces." },
    ],
    buttons: heroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Key Features of the\n CT200",
    highlightLast: 1,
    subhead: "The displays and devices in an AV-over-IP room can be run from one controller, so the room is simple to start and use.",
    data: [
      {
        icon: "Network",
        title: "AV-over-IP Management",
        description: "Manage and monitor room devices including AV-over-IP, cameras and audio from one controller.",
      },
      {
        icon: "Waypoints",
        title: "Signal Routing & Display Control",
        description: "Route AV signals across devices and manage display power for an automated room.",
      },
      {
        icon: "EthernetPort",
        title: "Dual Network Ports",
        description: "Separate management and device-control networks for secure traffic and better system performance.",
      },
      { icon: "Code", title: "Open API Integration", description: "Control Yealink and third-party devices through Yealink open APIs." },
      {
        icon: "LayoutDashboard",
        title: "Customizable Interface",
        description: "Build the room interface and control logic without coding; Yealink generates the HTML5 pages.",
      },
      { icon: "Cloud", title: "Local & Cloud Management", description: "Unified local and cloud management for Yealink devices in the room." },
    ],
  },
  storyData: {
    tag: "Overview",
    heading: "One Controller\n for the Whole Room",
    highlightLast: 4,
    paragraphs: [
      "The CT200 is the control hub for rooms built on Yealink AV-over-IP. It routes signals between sources and displays, powers screens on and off and brings Yealink and third-party devices under one interface, so a room can start with one touch with no stack of remotes.",
      "GS IT designs the CT200 control logic and interface around the devices in each room during the AV build.",
    ],
    image: "/assets/images/yealink/products/yealink-ct200/overview.webp",
    alt: "Yealink CT200",
  },
  specsData: {
    tag: "Specifications",
    heading: "CT200\n Technical Specifications",
    highlightLast: 2,
    subhead: "Interface, power and installation details that AV teams need when planning a room around the CT200.",
    columns: [
      [
        {
          title: "Hardware Interface",
          rows: [{ value: "1 × PoE port" }, { value: "1 × RJ45 port" }, { value: "1 × MGMT port" }, { value: "1 × 12 V / 2 A power supply port" }],
        },
        {
          title: "Power",
          rows: [
            { label: "Consumption", value: "average 2 W, peak 3.5 W, standby 1.7 W" },
            { label: "Power adapter", value: "DC 12 V / 2 A" },
            { label: "PoE", value: "802.3af" },
          ],
        },
        { title: "Installation", rows: [{ value: "Rack installation" }, { value: "Flat installation" }] },
      ],
      [
        {
          title: "Package Contents",
          rows: [
            {
              label: "In the box",
              value: "CT200, 3 m Cat5e cable, 1.0 m USB 3.0 Type-C to Type-A cable (management port), 12 V / 2 A power adapter, mounting kit (wall, flat or rack, with mounting ears and screws), quick start guide",
            },
          ],
        },
        {
          title: "Environment",
          rows: [
            { label: "Operating humidity", value: "10 to 95%" },
            { label: "Operating temperature", value: "−10 to +45°C" },
            { label: "Storage temperature", value: "−30 to +70°C" },
          ],
        },
        {
          title: "Dimensions & Weight",
          rows: [
            { value: "Dimensions (W × D × H): 216 × 160 × 36 mm" },
            { label: "Weight", value: "1.46 kg" },
            { label: "Gift box", value: "259 × 193 × 124 mm" },
            { label: "Carton", value: "635 × 265 × 209 mm, 5 pcs, N.W. 8.530 kg, G.W. 9.252 kg" },
          ],
        },
      ],
    ],
    datasheet: { text: "View the Yealink datasheet", href: "/assets/datasheets/yealink/touch-console/ct200.pdf" },
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CT200\n Questions Answered",
    highlightLast: 2,
    faqData: [
      {
        question: "What does the CT200 do?",
        answer: "It manages and controls room devices in AV-over-IP rooms: routing AV signals, switching displays on and off, and controlling Yealink and third-party devices from one interface.",
      },
      {
        question: "Is the CT200 a touch panel?",
        answer: "No. It is a small controller box that mounts in a rack or on a flat surface. Users operate the room through the interface it serves.",
      },
      {
        question: "How is the CT200 different from the CT300?",
        answer: "The CT300 adds hardware control ports: RS232, RS422/485, relays, GPIO, IR output and IR learning, for rooms with serial or IR-controlled equipment.",
      },
      { question: "Can it control third-party devices?", answer: "Yes, through Yealink open APIs." },
      { question: "How is it powered?", answer: "By PoE (802.3af) or the 12 V / 2 A adapter in the box." },
      {
        question: "Can I see the CT200 before buying?",
        answer: "Yes. GS IT is a Yealink Gold Video Conferencing Partner and demos it in your own room. We order only after you approve the proposal.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n Other Yealink Room Devices",
    highlightLast: 4,
    subhead: "The CT200 is part of a wider Yealink room control range that also includes table consoles and panels.",
    linkLabel: "View product",
    items: [
      {
        title: "CT300",
        image: "/assets/images/yealink/products/yealink-ct300/gallery-1.webp",
        href: "/store/yealink-touch-consoles/yealink-ct300",
      },
      {
        title: "MTouch Plus-MB",
        image: "/assets/images/yealink/products/yealink-mtouch-plus-mb/gallery-1.webp",
        href: "/store/yealink-touch-consoles/yealink-mtouch-plus-mb",
      },
      {
        title: "MTouch Plus-EXT",
        image: "/assets/images/yealink/products/yealink-mtouch-plus-ext/gallery-1.webp",
        href: "/store/yealink-touch-consoles/yealink-mtouch-plus-ext",
      },
      {
        title: "MTouch Plus",
        image: "/assets/images/yealink/products/yealink-mtouch-plus/gallery-1.webp",
        href: "/store/yealink-touch-consoles/yealink-mtouch-plus",
      },
      {
        title: "CTP25",
        image: "/assets/images/yealink/products/yealink-ctp25/gallery-1.webp",
        href: "/store/yealink-touch-consoles/yealink-ctp25",
      },
    ],
  },
  enquiry: { text: "From a list of the devices in the room, a GS IT AV specialist will scope the CT200 control design and quote it." },
  footNote: "Yealink is a trademark of Yealink Network Technology Co., Ltd.",
};
