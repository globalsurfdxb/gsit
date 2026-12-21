import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import type { SpecGroup } from "@/app/components/common/Sections/SpecGroups";
import { OS_IMG as IMG, OS_DATASHEETS as DS, osCrumbs, osSizes, osEnquiry } from "./shared";

// Generated from the OneScreen handoff: store/interactive-displays/onescreen/touchscreen-core.html

const SIZES = ["65″", "75″", "86″", "98″"];

// Figures that differ between sizes; everything else is the same on every model
type SizeSpec = {
  size: string;
  pdf: string;
  brightness: string;
  contrast: string;
  touch: string;
  accuracy: string;
  os: string;
  nfc: string;
  touchUsb: string;
  power: string;
  weight: string;
  shipWeight: string;
  dims: string;
  shipDims: string;
  mount: string;
  accessories: string;
  big?: boolean; // 98″: subwoofer and microphone array
};

const sizeSpecs: SizeSpec[] = [
  {
    size: "65″", pdf: "OneScreen_Touchscreen_Core_65_Data_Sheet.pdf", brightness: "400 cd/m²", contrast: "5000:1",
    touch: "Up to 40 points", accuracy: "±1.5 mm", os: "Android 14 with EDLA", nfc: "Optional (included in Sensor Box Module)",
    touchUsb: "2x USB 3.0", power: "180 W", weight: "70.7 lbs", shipWeight: "90.4 lbs", dims: "58.7″ x 35.4″ x 3.9″",
    shipDims: "64.1″ x 39.9″ x 7.3″", mount: "VESA Standard 600 x 400 flush wall mount",
    accessories: "2x stylus pens with anti-bacterial coating, 1x magnetic eraser, 1x remote control for display",
  },
  {
    size: "75″", pdf: "OneScreen_Touchscreen_Core_75_Data_Sheet.pdf", brightness: "400 cd/m²", contrast: "5500:1",
    touch: "Up to 40 points", accuracy: "±1.5 mm", os: "Android 14 with EDLA", nfc: "Optional (included in Sensor Box Module)",
    touchUsb: "2x USB 3.0", power: "170 W", weight: "92.2 lbs", shipWeight: "117.7 lbs", dims: "67.4″ x 40.2″ x 3.9″",
    shipDims: "73.4″ x 45.2″ x 8.9″", mount: "VESA Standard 800 x 400 flush wall mount",
    accessories: "2x stylus pens with anti-bacterial coating, 1x magnetic eraser, 1x remote control for display",
  },
  {
    size: "86″", pdf: "OneScreen_Touchscreen_Core_86_Data_Sheet.pdf", brightness: "400 cd/m²", contrast: "1200:1",
    touch: "Up to 40 points", accuracy: "±1.5 mm", os: "Android 14 with EDLA", nfc: "Optional (included in Sensor Box Module)",
    touchUsb: "2x USB 3.0", power: "230 W", weight: "112.3 lbs", shipWeight: "147.0 lbs", dims: "77.0″ x 45.7″ x 3.8″",
    shipDims: "83.1″ x 50.5″ x 8.9″", mount: "VESA Standard 800 x 600 flush wall mount",
    accessories: "2x stylus pens with anti-bacterial coating, 1x magnetic eraser, 1x remote control for display",
  },
  {
    size: "98″", pdf: "OneScreen_Touchscreen_Core_98_Data_Sheet.pdf", brightness: "450 cd/m²", contrast: "1200:1",
    touch: "Up to 50 points", accuracy: "1 mm", os: "Android 14", nfc: "Yes (allows OneScreen Account login using NFC cards)",
    touchUsb: "2x USB 3.0 (1x front & 1x side)", power: "360 W", weight: "185.96 lbs", shipWeight: "239.16 lbs",
    dims: "87.4″ x 51.9″ x 3.5″", shipDims: "94.7″ x 58.0″ x 11.0″", mount: "VESA Standard 800 x 600 flush wall mount",
    accessories: "2x stylus pens with anti-bacterial coating, 1x magnetic eraser, 1x remote control for display, 1x NFC card, 1x extendable stylus",
    big: true,
  },
];

const specColumns = (s: SizeSpec): SpecGroup[][] => [
  [
    {
      title: "Display",
      open: true,
      rows: [
        { label: "Size", value: s.size },
        { label: "Resolution", value: "3840 × 2160" },
        { label: "Refresh rate", value: "60 Hz" },
        { label: "Backlight", value: "DLED" },
        { label: "Display colors", value: "1.07 billion colors" },
        { label: "Brightness", value: s.brightness },
        { label: "Contrast ratio", value: s.contrast },
        { label: "NTSC", value: "72%" },
        { label: "Viewing angle", value: "178° (H/V)" },
      ],
    },
    {
      title: "Touch",
      rows: [
        { label: "Technology", value: "IR touch with zero bonding Gen2" },
        { label: "Touch", value: s.touch },
        { label: "Touch accuracy", value: s.accuracy },
        { label: "Touch resolution", value: "32768 x 32768" },
        { label: "Touch response time", value: "<5 ms" },
        { label: "Palm rejection", value: "Yes" },
        { label: "Pen and touch differentiation", value: "Yes" },
        { label: "Annotation", value: "Yes (over any source)" },
        { label: "Surface protection", value: "Anti-glare, anti-fingerprint, 9H hardness" },
      ],
    },
    {
      title: "Computing",
      rows: [
        { label: "OS version", value: s.os },
        { label: "CPU", value: "Octa-core processor (4x A53 + 4x A72)" },
        { label: "GPU", value: "Mali G52 MC3" },
        { label: "NPU", value: "6 TOPS (for AI processing)" },
        { label: "RAM", value: "8 GB" },
        { label: "Storage", value: "128 GB" },
      ],
    },
    {
      title: "Sound",
      rows: [
        { label: "Speaker type", value: "2 built-in, left/right" },
        { label: "Speaker output", value: "2x 20W" },
        ...(s.big
          ? [
              { label: "Subwoofer", value: "20W" },
              { label: "Microphone", value: "Built-in 8-array microphone with noise reduction" },
            ]
          : []),
      ],
    },
    {
      title: "Other Features",
      rows: [
        { label: "Voice commands", value: "Supported (requires microphone)" },
        { label: "Ambient light sensor", value: "Yes for auto brightness adjustment" },
        { label: "Blue-light filter", value: "Yes" },
        { label: "Wake-on-LAN", value: "Supported" },
        { label: "Wake-on-HDMI", value: "Supported" },
        { label: "NFC card reader", value: s.nfc },
      ],
    },
  ],
  [
    {
      title: "Ports & Connectivity",
      open: true,
      rows: [
        { label: "HDMI input", value: "3x (1x front, 2x side)" },
        { label: "HDMI output", value: "1x" },
        { label: "VGA input", value: "1x" },
        { label: "DP 1.2", value: "1x" },
        { label: "Type-C in", value: "1x front 65W, 1x rear 15W" },
        { label: "Type-C functionality", value: "Full feature Type-C with USB, video, audio, network and touch support" },
        { label: "Audio in", value: "1x 3.5mm" },
        { label: "Audio out", value: "1x 3.5mm" },
        { label: "SPDIF", value: "1x" },
        { label: "Touch USB ports", value: s.touchUsb },
        { label: "USB ports", value: "5x (2x front USB 3.0, 2x side USB 3.0, 1x side USB 2.0)" },
        { label: "OPS PC slot", value: "1x OPS PC slot" },
        { label: "SD card slot", value: "1x" },
        { label: "Serial port", value: "1x RS232 (DB9)" },
        { label: "Wi-Fi", value: "Wi-Fi 6E (2.4 GHz / 5 GHz / 6 GHz)" },
        { label: "Bluetooth", value: "5.3" },
        { label: "Ethernet (RJ45)", value: "2x RJ45 (Gigabit Ethernet 10M/100M/1000M in/out)" },
      ],
    },
    {
      title: "Power",
      rows: [
        { label: "Power (standby)", value: "0.5 W" },
        { label: "Power consumption", value: s.power },
      ],
    },
    {
      title: "Physical",
      rows: [
        { label: "Operating temperature", value: "32°F – 104°F" },
        { label: "Operating humidity", value: "10% – 90% RH" },
        { label: "Product weight", value: s.weight },
        { label: "Shipping weight", value: s.shipWeight },
        { label: "Product dimensions", value: s.dims },
        { label: "Shipping dimensions", value: s.shipDims },
      ],
    },
    {
      title: "Included Accessories",
      rows: [
        { label: "Wall mount", value: s.mount },
        { label: "Included cables", value: "1x HDMI cable, 1x power cable, 1x USB touch cable" },
        { label: "Accessories", value: s.accessories },
      ],
    },
    {
      title: "Optional Accessories",
      rows: [
        { label: "Amplifyr", value: "Optional (includes 2x wireless mics and 1x receiver), supports audio amplification" },
        { label: "Wireless Mic Kit", value: "Optional (includes 2x wireless mics and 1x receiver)" },
        {
          label: "Sensors",
          value: "Optional Sensor Box Module (motion, humidity, temperature, TVOC and particulate matter detection)",
        },
        { label: "Wireless Keyboard", value: "Optional" },
        { label: "Camera", value: "Optional" },
      ],
    },
  ],
];

const ICON = {
  display: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
  mount: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M9 14v4M15 14v4M6 21h12\"/>",
  cable: "<path d=\"M4 20c0-6 4-6 8-8s8-2 8-8\"/><rect x=\"2\" y=\"18\" width=\"4\" height=\"4\" rx=\"1\"/><rect x=\"18\" y=\"2\" width=\"4\" height=\"4\" rx=\"1\"/>",
  plug: "<path d=\"M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0z\"/><path d=\"M12 17v4\"/>",
  pen: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>",
  eraser: "<path d=\"M3 16 12 7l6 6-6 6H6z\"/><path d=\"M9 21h12\"/>",
  remote: "<rect x=\"8\" y=\"2\" width=\"8\" height=\"20\" rx=\"3\"/><circle cx=\"12\" cy=\"7\" r=\"1.5\"/><path d=\"M10.5 12h3M10.5 15h3\"/>",
  card: "<rect x=\"3\" y=\"6\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M7 14h4\"/><path d=\"M15 10a3 3 0 0 1 0 4\"/>",
  bolt: "<path d=\"M13 2 4 14h7l-1 8 9-12h-7z\"/>",
  camera: "<rect x=\"3\" y=\"6.5\" width=\"12.5\" height=\"11\" rx=\"2\"/><path d=\"m15.5 10.5 5.5-3v9l-5.5-3\"/>",
  mic: "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>",
  speaker: "<path d=\"M4 9h4l5-4v14l-5-4H4z\"/><path d=\"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12\"/>",
  pc: "<rect x=\"3\" y=\"4\" width=\"8\" height=\"7\"/><rect x=\"13\" y=\"4\" width=\"8\" height=\"7\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"7\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"7\"/>",
  keyboard: "<rect x=\"3\" y=\"4\" width=\"8\" height=\"7\" rx=\"1\"/><rect x=\"13\" y=\"4\" width=\"8\" height=\"7\" rx=\"1\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"7\" rx=\"1\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"7\" rx=\"1\"/>",
  cart: "<rect x=\"5\" y=\"3\" width=\"14\" height=\"9\" rx=\"1\"/><path d=\"M12 12v6M7 18h10\"/><circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"16\" cy=\"21\" r=\"1\"/>",
  lift: "<path d=\"M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4\"/>",
};

export const touchscreenCore: LogitechProductData = {
  slug: "touchscreen-core",
  seo: {
    title: "OneScreen Touchscreen Core in Dubai, 65″–98″ Sizes | GS IT",
    description: "OneScreen Touchscreen Core in Dubai from GS IT. Android 14 with Google EDLA, AI teaching apps and 65, 75, 86 and 98 inch 4K sizes. Request a quote today.",
  },
  name: "OneScreen Touchscreen Core",
  image: `${IMG}/touchscreen-core-interactive-touchscreen.jpg`,
  heroData: {
    crumbs: osCrumbs("Touchscreen Core"),
    gallery: [
      {
        src: `${IMG}/touchscreen-core-interactive-touchscreen.jpg`,
        alt: "Front view of the OneScreen Touchscreen Core showing its home screen",
      },
      {
        src: `${IMG}/angled-view-of-the-onescreen-touchscreen-core.jpg`,
        alt: "Angled view of the OneScreen Touchscreen Core",
      },
      {
        src: `${IMG}/side-profile-of-the-onescreen-touchscreen-core.jpg`,
        alt: "Side profile of the OneScreen Touchscreen Core",
      },
    ],
    tag: "Interactive Classroom Display",
    heading: "OneScreen Touchscreen Core",
    highlightLast: 2,
    description: "Core brings AI teaching apps and Google services to the front of the class at a price that suits school budgets.",
    keys: [
      { label: "Resolution", value: "3840 × 2160" },
      { label: "Platform", value: "Android 14, EDLA on 65″–86″" },
      { label: "Memory", value: "8 GB RAM, 128 GB storage" },
      { label: "Touch", value: "Up to 40 points (50 on 98″)" },
    ],
    models: osSizes(SIZES),
    buttons: [
      { text: "Send an Enquiry", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#enquiry", hideUrl: true },
      { text: "See Full Specifications", icon: "", bgButton: "bg-white", dark: false, href: "#specs", hideUrl: true },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Made for Lessons &\n Everyday Teaching Work",
    highlightLast: 3,
    subhead: "Core behaves much like the tablets teachers already carry, which keeps lessons moving with very little training.",
    data: [
      {
        icon: "<rect x=\"7\" y=\"2\" width=\"10\" height=\"20\" rx=\"2.5\"/><path d=\"M10 18h4M9.5 9.5l2.5-2.5 2.5 2.5\"/>",
        title: "Phone-Like Controls",
        description: "Swipe gestures and floating toolbars mirror a phone, and the screen responds to finger, stylus, voice or remote.",
        highlight: true,
      },
      {
        icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 12h7\"/><path d=\"M15.5 6A7 7 0 1 0 19 12\"/>",
        title: "Google EDLA Access",
        description: "On the 65″, 75″ and 86″, certification opens Google Play services, Google Drive, Voice Assistant and Workspace on the panel.",
      },
      {
        icon: "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4\"/>",
        title: "Octa-Core With NPU",
        description: "An octa-core processor pairs with a 6 TOPS NPU for AI processing in the teaching apps.",
      },
      {
        icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>",
        title: "Wi-Fi 6E & Bluetooth 5.3",
        description: "Wireless links cover the 2.4, 5 and 6 GHz bands, and two gigabit Ethernet ports handle wired networks.",
      },
      {
        icon: "<rect x=\"5\" y=\"8\" width=\"14\" height=\"8\" rx=\"4\"/><path d=\"M9 12h6\"/>",
        title: "Full-Feature USB-C",
        description: "One cable from a laptop carries video, audio, network and touch through the front port, with 65W charging.",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"1.5\"/><path d=\"M7 13l4-5M11 13l3-4\"/>",
        title: "9H Anti-Glare Glass",
        description: "Anti-glare, anti-fingerprint glass with 9H hardness works with a 178° viewing angle for clear views across the room.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Core at a Glance",
    highlightLast: 2,
    paragraphs: [
      "Touchscreen Core gives schools a full-feature interactive board at a budget-friendly price. It pairs 8 GB of RAM and 128 GB of storage with Android 14, and OneScreen Account adds single sign-on for Google and Microsoft users.",
    ],
    checks: [
      "Stopwatch, timer, screen recorder, spotlight, screen capture, cloud drive, freeze and multitasking come preloaded.",
      "Up to 30 devices running iOS, Android, Windows, Chrome or macOS can share to the screen through OneScreen Share.",
      "Ambient light sensing adjusts brightness automatically, and a blue-light filter is built in.",
      "An OPS slot accepts an optional OPS PC when a classroom needs Windows.",
    ],
    image: `${IMG}/teacher-using-classroom-tools-on-a-onescreen-touchscreen-core.jpg`,
    imageMaxHeight: 514,
    imagePhoto: true,
    alt: "Teacher using classroom tools on a OneScreen Touchscreen Core",
  },
  focusData: {
    tag: "Software",
    heading: "AI Apps for Planning,\n Teaching & Review",
    highlightLast: 3,
    subhead: "Some of these apps come preloaded on Core and others are compatible with it, all free for the first year with a subscription afterwards.",
    imageFit: "cover",
    data: [
      {
        image: `${IMG}/write-whiteboard-on-a-touchscreen-2.jpg`,
        alt: "OneScreen Write whiteboard on a touchscreen",
        title: "OneScreen Write",
        description: "Cloud drive access, a built-in browser, several pen types and text recognition keep notes and web content on one canvas.",
      },
      {
        image: `${IMG}/lessn-lesson-builder.jpg`,
        alt: "OneScreen Lessn lesson builder",
        title: "Lessn",
        description: "Teachers build standards-based or AI-generated lessons and open them straight in Write.",
      },
      {
        image: `${IMG}/quizwiz-quiz-creator.jpg`,
        alt: "OneScreen QuizWiz quiz creator",
        title: "QuizWiz",
        description: "Polls and quizzes are generated in seconds, edited freely and linked with Google Drive and Forms.",
      },
      {
        image: `${IMG}/scrybe-live-captions.jpg`,
        alt: "OneScreen Scrybe live captions",
        title: "Scrybe",
        description: "Spoken lessons get live captions, translation and AI summaries, which helps hearing-impaired students follow along.",
      },
      {
        image: `${IMG}/suprnotes-lecture-summary.jpg`,
        alt: "OneScreen SuprNotes lecture summary",
        title: "SuprNotes",
        description: "Recordings, annotations and on-screen documents turn into study guides that students can review after class.",
      },
      {
        image: `${IMG}/central-device-management-dashboard.jpg`,
        alt: "OneScreen Central device management dashboard",
        title: "OneScreen Central",
        description: "IT staff manage settings, policies, apps and broadcast messages for many touchscreens from one place.",
      },
    ],
  },
  packageData: {
    tag: "Package Content",
    heading: "What Comes\n With Core",
    highlightLast: 1,
    intro: "The 98″ model also ships with an NFC card and an extendable stylus.",
    layout: "two",
    items: [
      { icon: ICON.display, text: "Touchscreen Core display" },
      { icon: ICON.mount, text: "VESA flush wall mount" },
      { icon: ICON.cable, text: "1x HDMI cable" },
      { icon: ICON.plug, text: "1x power cable" },
      { icon: ICON.cable, text: "1x USB touch cable" },
      { icon: ICON.pen, text: "2x stylus pens" },
      { icon: ICON.eraser, text: "1x magnetic eraser" },
      { icon: ICON.remote, text: "1x remote control" },
      { icon: ICON.card, text: "OneScreen Sensor Box (optional)" },
      { icon: ICON.card, text: "OneScreen NFC Card (optional)" },
      { icon: ICON.bolt, text: "OneScreen Beacon Badge (optional)" },
      { icon: ICON.camera, text: "OneScreen Web Camera (optional)" },
      { icon: ICON.camera, text: "OneScreen Track Cam (optional)" },
      { icon: ICON.camera, text: "OneScreen SnapCam 2 (optional)" },
      { icon: ICON.mic, text: "Wireless Mic Kit (optional)" },
      { icon: ICON.speaker, text: "OneScreen Amplifyr (optional)" },
      { icon: ICON.display, text: "OneScreen Cast2 (optional)" },
      { icon: ICON.pc, text: "OPS PC i5 or i7 11th Gen (optional)" },
      { icon: ICON.keyboard, text: "Wireless Keyboard (optional)" },
      { icon: ICON.cart, text: "OneScreen Mobile Cart (optional)" },
      { icon: ICON.cart, text: "Mobile Cart (MC200) (optional)" },
      { icon: ICON.lift, text: "Electric Cart (optional)" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Technical Details by\n Touchscreen Core Size",
    highlightLast: 3,
    subhead: "Pick a screen size to see its weight, power and mounting details.",
    panes: sizeSpecs.map((s) => ({
      label: s.size,
      model: s.size,
      datasheet: { text: "Download Datasheet", href: `${DS}/${s.pdf}` },
      columns: specColumns(s),
    })),
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common Questions on\n OneScreen Touchscreen Core",
    highlightLast: 3,
    faqData: [
      {
        question: "What sizes does Touchscreen Core come in?",
        answer: "Core is offered in 65″, 75″, 86″ and 98″ sizes, and each one runs at 3840 × 2160. The 98″ model has its own hardware, with 50 touch points, a built-in NFC reader, an 8-mic array and a 20W subwoofer.",
      },
      {
        question: "Does Core need a separate computer?",
        answer: "No. Android 14 runs on an octa-core processor with 8 GB of RAM and 128 GB of storage, so whiteboarding, apps and screen sharing work directly on the panel. If your school relies on Windows software, an optional OPS PC fits the OPS slot and runs Windows on the same screen.",
      },
      {
        question: "How do teachers sign in to Core?",
        answer: "OneScreen Account supports Google and Microsoft single sign-on as well as QR code login, and it opens each teacher's own cloud drive. NFC card login also works: the 65″, 75″ and 86″ need the optional Sensor Box for it, while the 98″ has a reader built in.",
      },
      {
        question: "Which apps come with Touchscreen Core?",
        answer: "Write, Share and the classroom tools are built in, and OneScreen's AI teaching apps, including QuizWiz, Lessn, Scrybe and SuprNotes, run on the panel too. Everything is free for the first year. After that, schools can keep a subscription for the apps their teachers use most.",
      },
      {
        question: "Can student devices share to the screen?",
        answer: "Yes. Up to 30 devices running iOS, Android, Windows, Chrome or macOS can mirror content through OneScreen Share. Teachers can bring a student's work onto the board for discussion without passing cables around the room.",
      },
      {
        question: "Does Core support video calls?",
        answer: "A camera is optional on Core. OneScreen offers the Web Camera, Track Cam and SnapCam 2 for its touchscreens, and the Hubware option pairs Core with an i7 OPS PC and a webcam for video conferencing. Our team can suggest the right camera for your room size.",
      },
      {
        question: "How is Touchscreen Core mounted?",
        answer: "Each unit ships with a VESA flush wall mount: 600 × 400 on the 65″, 800 × 400 on the 75″, and 800 × 600 on the 86″ and 98″. Rooms that share one screen can use an optional mobile or electric cart, and GS IT handles the installation either way.",
      },
      {
        question: "Can Core monitor classroom conditions?",
        answer: "With the optional Sensor Box, Core detects motion, humidity, temperature, TVOC and particulate matter in the room. The same add-on brings NFC card sign-in to the 65″, 75″ and 86″ models, which saves teachers typing passwords at the board.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Explore Other OneScreen\n Touchscreens & Walls",
    highlightLast: 4,
    subhead: "Need a bigger screen, a mobile option or signage for the hall? These models fit the same school.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "Touchscreen TL7",
        text: "Education and business versions reach 105″.",
        image: `${IMG}/touchscreen-tl7-interactive-touchscreen.jpg`,
        href: "/store/interactive-displays/onescreen/touchscreen-tl7",
      },
      {
        title: "Wandr",
        text: "A 32″ battery touchscreen rolls on wheels.",
        image: `${IMG}/wandr-portable-touchscreen-on-its-stand.jpg`,
        href: "/store/interactive-displays/onescreen/wandr",
      },
      {
        title: "LED All-in-One",
        text: "COB LED walls serve halls and lobbies.",
        image: `${IMG}/led-all-in-one-video-wall.jpg`,
        href: "/store/led-video-walls/onescreen/led-all-in-one",
      },
      {
        title: "LED Digital Poster",
        text: "Portrait LED signage moves on wheels.",
        image: `${IMG}/led-digital-poster.jpg`,
        href: "/store/led-video-walls/onescreen/led-digital-poster",
      },
    ],
  },
  enquiry: osEnquiry({
    tag: "Enquiry",
    heading: "Ask GS IT About Core",
    highlightLast: 2,
    text: "Share your classroom count and room sizes so we can suggest the right Core models and plan the installation.",
    product: "OneScreen Touchscreen Core",
  }, SIZES),
};
