import type { NeatProductData } from "../types";
import { NEAT_IMG as IMG, neatHeroButtons } from "../shared";

// Generated from the Neat handoff: store/video-conferencing-devices/neat/center/index.html
export const neatCenter: NeatProductData = {
  slug: "center",
  seo: {
    title: "Neat Center Dubai | 360° Meeting Room Camera | GS IT",
    description: "Neat Center in Dubai: a 360° camera and 16-mic companion that frames faces from the middle of the table. Pairs with Neat Bars and Boards. Installed by GS IT.",
  },
  name: "Neat Center",
  image: `${IMG}/neat-center-front.webp`,
  heroData: {
    crumbs: [
      { label: "GS IT Store", href: "" },
      { label: "Video Conferencing" },
      { label: "Neat", href: "/neat-video-conferencing" },
      { label: "Neat Center" },
    ],
    gallery: [
      { src: `${IMG}/neat-center-front.webp`, alt: "Neat Center, image 1" },
      { src: `${IMG}/neat-center-room.webp`, alt: "Neat Center, image 2" },
      { src: `${IMG}/neat-center-training.webp`, alt: "Neat Center, image 3" },
    ],
    tag: "360° companion for Neat rooms",
    heading: "Neat Center\n 360° camera for the middle of the table",
    highlightLast: 8,
    description: "Three cameras and 16 microphones in one column that sits on the table or hangs from the ceiling. It pairs with your Neat Bar or Board over the network, so remote attendees see faces, not profiles. GS IT supplies and installs the Neat Center in Dubai and across the UAE.",
    pills: ["Teams and Zoom", "360° view", "Single PoE cable"],
    meta: [
      { label: "Brand", value: "Neat" },
      { label: "Model", value: "Neat Center" },
      { label: "Warranty", value: "1-year Neat standard warranty" },
    ],
    aboutTitle: "About this item",
    about: [
      { label: "Camera", text: "3 x 8 MP cameras, 162° horizontal each, for a 360° view with automatic people framing." },
      { label: "Audio", text: "16-mic beamforming array, 5 m maximum and 3 m optimal pickup." },
      { label: "Pairs with", text: "Neat Bar Gen 2, Neat Bar Pro, Neat Board 50 and Neat Board Pro." },
      { label: "Power", text: "one PoE cable for power and network; pairs over the network." },
      { label: "Mounting", text: "table mount and ceiling mount included." },
    ],
    buttons: neatHeroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Key features of the\n Neat Center",
    highlightLast: 2,
    subhead: "What the Neat Center does in the room.",
    data: [
      {
        icon: "<rect x=\"3\" y=\"6\" width=\"13\" height=\"12\" rx=\"2\"/><path d=\"M16 10l5-3v10l-5-3\"/>",
        title: "360° view",
        description: "Three 162° cameras capture everyone around the table face-on, including people facing each other.",
      },
      {
        icon: "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>",
        title: "16-mic array",
        description: "Beamforming pickup from the centre of the room, up to 5 m in every direction.",
      },
      {
        icon: "<path d=\"M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/><path d=\"M7 18c1-2.5 3-3.5 5-3.5s4 1 5 3.5\"/>",
        title: "Face-on framing",
        description: "Frames people from the front, even when they are turned away from the main screen.",
      },
      {
        icon: "<path d=\"M7 3v5M17 3v5M5 8h14v4a7 7 0 0 1-14 0zM12 19v3\"/>",
        title: "One cable",
        description: "Power and network over PoE, paired with the front-of-room device over the network.",
      },
      {
        icon: "<rect x=\"4\" y=\"4\" width=\"16\" height=\"12\" rx=\"1.5\"/><path d=\"M9 20h6M12 16v4\"/>",
        title: "Table or ceiling",
        description: "Fix it to the table or hang it above, to keep the table clear.",
      },
      {
        icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 8v8M8 12h8\"/>",
        title: "Scales with the room",
        description: "Neat's design guide shows one or two Centers with a Bar Pro for rooms up to 13 m deep.",
      },
    ],
  },
  storyData: {
    tag: "Overview",
    heading: "Neat Center\n so remote attendees see faces, not profiles",
    highlightLast: 7,
    paragraphs: [
      "A camera at the front of the room sees the people at a long table side-on. When they turn to talk to each other, the remote team loses them. Neat Center sits in the middle of the table and frames each person from the front.",
      "It is a companion device: it pairs with a Neat Bar Gen 2, Bar Pro, Board 50 or Board Pro, and adds 360° video and a 16-mic array. Neat's design guide pairs one Center with a Bar Gen 2 for rooms 3 to 5 m deep, and one or two Centers with a Bar Pro for rooms up to about 13 m deep.",
      "GS IT plans its position against the table layout, runs the PoE cable through the table or ceiling, fixes the mount and pairs it with the room system.",
      "Planning several rooms? See the full Neat video conferencing range, or read about GS IT as a Neat partner in Dubai and our AV support and maintenance.",
    ],
    links: [
      { text: "Neat video conferencing range", href: "/neat-video-conferencing" },
      { text: "Neat partner in Dubai", href: "/neat-partner-dubai" },
      { text: "AV support and maintenance", href: "/av-annual-maintenance-contract" },
    ],
    image: `${IMG}/neat-center-training.webp`,
    alt: "Neat Center in a meeting room",
  },
  boxData: {
    tag: "Package content",
    heading: "What comes\n in the box",
    highlightLast: 3,
    subhead: "As listed by Neat. Optional items depend on the configuration ordered.",
    items: ["Neat Center", "Ethernet cable (3 m)", "Table mount", "Ceiling mount"],
    note: "A PoE adapter is optional, depending on your switch.",
  },
  specsData: {
    tag: "Specifications",
    heading: "Neat Center\n technical specifications",
    highlightLast: 2,
    subhead: "From Neat's published specifications. Open a group to see the details.",
    columns: [
      [
        {
          title: "Video",
          open: true,
          rows: [
            { label: "Cameras", value: "3 x 8 MP, f/2.4, 162° horizontal each (360° total)" },
            { label: "Zoom", value: "Adaptive digital, up to 4x" },
            { label: "People video", value: "Up to 1080p/30" },
            { label: "Pickup", value: "3 m optimal, 5 m maximum" },
            { label: "Framing", value: "Automatic people framing" },
          ],
        },
        {
          title: "Audio",
          rows: [
            { label: "Microphones", value: "16-mic beamforming array" },
            { label: "Pickup", value: "Up to 5 m, 360° horizontal" },
            { label: "Processing", value: "Echo cancellation, noise suppression, automatic gain control, dereverberation" },
          ],
        },
        {
          title: "General",
          rows: [
            { label: "Indicators", value: "LED ring status" },
            { label: "Sensors", value: "Accelerometer (orientation)" },
            { label: "Security", value: "Kensington-compatible slot" },
            { label: "Mounting", value: "Table, ceiling, tripod thread (1/4-20 UNC)" },
          ],
        },
      ],
      [
        {
          title: "Compatibility",
          open: true,
          rows: [
            { label: "Front-of-room devices", value: "Neat Bar Gen 2, Bar Pro, Board 50, Board Pro" },
            { label: "Platforms", value: "Zoom Rooms, Microsoft Teams" },
            { label: "Per room", value: "One or two in Neat's design guide" },
          ],
        },
        {
          title: "Power and environment",
          rows: [
            { label: "Power", value: "PoE, single cable" },
            { label: "Power draw", value: "2 W idle, 6 to 9 W in call" },
            { label: "Operating temperature", value: "0 to 35 °C" },
          ],
        },
        {
          title: "Size and weight",
          rows: [
            { label: "Dimensions", value: "297 mm high, 84 x 84 mm" },
            { label: "Weight", value: "1.47 kg" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Neat Center\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "What does Neat Center do?",
        answer: "It is a 360° camera and microphone column for the middle of a meeting table. It pairs with a Neat Bar or Board and frames each person face-on, so remote attendees can see who is talking.",
      },
      {
        question: "Which Neat devices does Neat Center work with?",
        answer: "Neat's design guide lists Neat Bar Gen 2, Neat Bar Pro, Neat Board 50 and Neat Board Pro as front-of-room devices for Neat Center.",
      },
      {
        question: "How many Neat Centers can one room use?",
        answer: "Neat's design examples use one or two. Two Centers with a Neat Bar Pro cover rooms up to about 13 m deep.",
      },
      {
        question: "Can Neat Center be ceiling-mounted?",
        answer: "Yes. Both a table mount and a ceiling mount are in the box. We plan the cable route through the table or ceiling during the survey.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n other Neat devices",
    highlightLast: 3,
    subhead: "Nearby room sizes and devices that pair with the Neat Center.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "Neat Bar Pro",
        image: `${IMG}/neat-bar-pro-buy-1.webp`,
        href: "/store/video-conferencing-devices/neat/bar-pro",
      },
      {
        title: "Neat Board Pro",
        image: `${IMG}/neat-board-pro-front.webp`,
        href: "/store/video-conferencing-devices/neat/board-pro",
      },
      {
        title: "Neat Bar Gen 2",
        image: `${IMG}/neat-bar-gen-2-buy-1.webp`,
        href: "/store/video-conferencing-devices/neat/bar-gen-2",
      },
      {
        title: "Neat Board 50",
        image: `${IMG}/neat-board-50-front.webp`,
        href: "/store/video-conferencing-devices/neat/board-50",
      },
    ],
  },
  enquiry: {
    text: "Share your details and a GS IT specialist will contact you about the Neat Center, availability and a room survey.",
  },
};
