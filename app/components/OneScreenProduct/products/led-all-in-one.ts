import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { OS_IMG as IMG, OS_DATASHEETS as DS, osLedCrumbs, osSizes, osHeroButtons, osEnquiry } from "./shared";

// Generated from the OneScreen handoff: store/led-video-walls/onescreen/led-all-in-one.html
const SIZES = ["136″", "163″", "217″"];
const COLS = ["Specification", "LED All-in-One 136″", "LED All-in-One 163″", "LED All-in-One 217″"];
const same = (v: string) => [v, v, v];

export const ledAllInOne: LogitechProductData = {
  slug: "led-all-in-one",
  seo: {
    title: "OneScreen LED All-in-One Video Wall in Dubai | GS IT",
    description: "An all-in-one COB flip-chip LED video wall in 136, 163 and 217 inch sizes with an Android 13 controller, optional Windows i5 module and optional infrared touch.",
  },
  name: "OneScreen LED All-in-One",
  image: `${IMG}/led-all-in-one-video-wall.jpg`,
  heroData: {
    crumbs: osLedCrumbs("LED All-in-One"),
    gallery: [
      { src: `${IMG}/led-all-in-one-video-wall.jpg`, alt: "OneScreen LED All-in-One video wall on its stand, front view" },
      { src: `${IMG}/angled-view-of-the-onescreen-led-all-in-one-video-wall.jpg`, alt: "Angled view of the OneScreen LED All-in-One video wall" },
      { src: `${IMG}/side-profile-of-the-onescreen-led-all-in-one-video-wall.jpg`, alt: "Side profile of the OneScreen LED All-in-One video wall" },
      { src: `${IMG}/rear-of-the-onescreen-led-all-in-one-video-wall.jpg`, alt: "Rear of the OneScreen LED All-in-One video wall" },
    ],
    tag: "Chip-on-Board Video Wall",
    heading: "OneScreen LED All-in-One",
    highlightLast: 0,
    description: "Halls and lobbies get a large LED wall without a separate media player, since the controller, speakers and sharing come inside the unit.",
    keys: [
      { label: "Brightness", value: "750 cd/m²" },
      { label: "Resolution", value: "1920 × 1080 (3840 × 2160 on 217″)" },
      { label: "Platform", value: "Android 13, optional Windows i5" },
      { label: "Audio", value: "2 × 15W speakers" },
    ],
    models: osSizes(SIZES),
    buttons: [osHeroButtons[0], { ...osHeroButtons[1], text: "See Full Specifications" }],
  },
  featuresData: {
    tag: "Features",
    heading: "Sharp Picture\n on a Tough LED Surface",
    highlightLast: 5,
    subhead: "Image quality and a tough surface suit lobbies and halls where people pass close to the screen.",
    data: [
      {
        icon: "<path d=\"M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
        title: "Protected Surface",
        description: "COB flip-chip LEDs carry protection against moisture, dust, static and collision in busy spaces.",
        highlight: true,
      },
      {
        icon: "<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"/>",
        title: "Picture Quality",
        description: "A high refresh rate, 10,000:1 contrast and a wide color gamut show video and slides clearly.",
      },
      {
        icon: "<rect x=\"5\" y=\"9\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 9a4 4 0 0 1 8 0M8 6 7 4M16 6l1-2\"/>",
        title: "Android or Windows",
        description: "Android 13 runs onboard, and an i5 Windows module can be added for desktop software.",
      },
      {
        icon: "<path d=\"M9 11V5a2 2 0 0 1 4 0v6\"/><path d=\"M13 10a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-2a6 6 0 0 1-5-2.7L5 15a2 2 0 0 1 3-2.6l1 1\"/>",
        title: "Infrared Touch",
        description: "Multi-point infrared touch turns the wall into an interactive surface.",
        badge: { text: "Optional" },
      },
      {
        icon: "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z\"/>",
        title: "Front Maintenance",
        description: "Technicians reach and service the components from the front of the wall.",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
        title: "Wireless Sharing",
        description: "OneScreen EShare streams and mirrors content from phones, tablets and computers.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Screen, Sound & Controller",
    highlightLast: 2,
    paragraphs: [
      "LED All-in-One brings its LED cabinets, controller, speakers and wireless links together as a single product. It can be wall-mounted or set on a mobile bracket, and wall mounting is recommended for the 217″ model. Content management software comes with the purchase.",
    ],
    checks: [
      "Inputs include three HDMI ports, USB 3.0, USB 2.0, a 3.5 mm jack and RJ45.",
      "Wi-Fi covers the 2.4 GHz and 5 GHz bands, with hotspot support.",
      "A Bluetooth remote control operates the wall.",
      "Lifespan is 100,000 hours.",
    ],
    image: `${IMG}/led-all-in-one-showing-a-science-fair-notice-in-a-scho.jpg`,
    imageMaxHeight: 514,
    imagePhoto: true,
    alt: "OneScreen LED All-in-One showing a science fair notice in a school hall",
  },
  focusData: {
    tag: "Software",
    heading: "Content Tools\n That Come With the Wall",
    highlightLast: 5,
    subhead: "The wall arrives ready to present and run signage, with EShare preloaded and the cloud service free in year one.",
    imageFit: "cover",
    data: [
      {
        image: `${IMG}/cloud-studio-creatives-library.jpg`,
        alt: "OneScreen Cloud Studio creatives library",
        title: "OneScreen Cloud Studio",
        description: "Teams build creatives from 200+ templates, then schedule them and manage devices from the cloud.",
      },
      {
        image: `${IMG}/eshare-on-a-laptop.jpg`,
        alt: "OneScreen EShare on a laptop",
        title: "OneScreen EShare",
        description: "Presenters mirror or stream from iOS, Android, Windows, Chrome and macOS devices without a cable.",
      },
      {
        image: `${IMG}/led-wall-android-home-screen-with-eshare-cloud-studio.jpg`,
        alt: "OneScreen LED wall Android home screen with EShare, Cloud Studio and Settings",
        title: "Android 13 Controller",
        description: "An onboard Android 13 controller with 4 GB RAM and 64 GB storage runs apps and signage without an external player.",
      },
    ],
  },
  packageData: {
    tag: "Package Content",
    heading: "Everything in\n the All-in-One",
    highlightLast: 2,
    layout: "two",
    items: [
      { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>", text: "LED All-in-One display" },
      {
        icon: "<rect x=\"5\" y=\"3\" width=\"14\" height=\"9\" rx=\"1\"/><path d=\"M12 12v6M7 18h10\"/><circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"16\" cy=\"21\" r=\"1\"/>",
        text: "Mobile or wall-mount bracket",
      },
      {
        icon: "<rect x=\"8\" y=\"2\" width=\"8\" height=\"20\" rx=\"3\"/><circle cx=\"12\" cy=\"7\" r=\"1.5\"/><path d=\"M10.5 12h3M10.5 15h3\"/>",
        text: "Bluetooth remote control",
      },
      { icon: "<path d=\"M7 18a4.5 4.5 0 1 1 .9-8.9A6 6 0 0 1 19 11a3.5 3.5 0 0 1-.5 7z\"/>", text: "Content management software" },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"8\" height=\"7\"/><rect x=\"13\" y=\"4\" width=\"8\" height=\"7\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"7\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"7\"/>",
        text: "Windows i5 module (optional)",
      },
      {
        icon: "<path d=\"M9 11V5a2 2 0 0 1 4 0v6\"/><path d=\"M13 10a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-2a6 6 0 0 1-5-2.7L5 15a2 2 0 0 1 3-2.6l1 1\"/>",
        text: "Infrared touch (optional)",
      },
      { icon: "<path d=\"M21 12a9 9 0 1 1-3-6.7\"/><path d=\"M21 4v5h-5\"/>", text: "Subscription purchase (optional)" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "All-in-One\n Sizes Compared",
    highlightLast: 2,
    subhead: "Compare the three sizes side by side, with values that apply to both education and business versions.",
    datasheet: { text: "Download datasheet (PDF)", href: `${DS}/OneScreen_LED_All-in-One_Education_Data_Sheet.pdf` },
    tables: [
      {
        title: "Physical",
        columns: COLS,
        rows: [
          { label: "Pixel pitch (mm)", values: ["1.5625 mm", "1.875 mm", "1.25 mm"] },
          { label: "Technology", values: same("COB flip-chip") },
          { label: "Screen diagonal", values: SIZES },
          { label: "Screen dimensions", values: ["118.1″ x 66.4″", "141.7″ x 79.7″", "189″ x 106.3″"] },
          { label: "Cabinet dimensions", values: ["23.6″ x 13.3″", "47.2″ x 26.6″", "23.6″ x 13.3″"] },
          { label: "Material", values: same("Die-cast aluminum / plastic back cover") },
          { label: "Module dimensions", values: same("300 x 168.75 mm (11.8″ x 6.6″)") },
          { label: "Weight", values: ["242.5 lbs", "352.7 lbs", "608.5 lbs"] },
          { label: "Bracket type", values: ["Mobile / wall-mount", "Mobile / wall-mount", "Mobile / wall-mount (wall-mount recommended)"] },
        ],
      },
      {
        title: "Display",
        columns: COLS,
        rows: [
          { label: "Resolution", values: ["1920 x 1080 (pixels)", "1920 x 1080 (pixels)", "3840 x 2160 (pixels)"] },
          { label: "Refresh rate", values: same("3840") },
          { label: "Frame rate", values: same("50/60 Hz") },
          { label: "Viewing angle", values: same("170°") },
          { label: "Screen brightness", values: same("750 cd/m²") },
          { label: "Brightness uniformity", values: same("≥ 98%") },
          { label: "Contrast ratio", values: same("10,000:1") },
          { label: "Gray scale", values: same("14 bit") },
        ],
      },
      {
        title: "Power",
        columns: COLS,
        rows: [
          { label: "Operating voltage", values: same("100–240 V") },
          { label: "Max power consumption", values: ["1850 W (max)", "2600 W (max)", "4600 W (max)"] },
          { label: "Avg power consumption", values: ["617 W (typical)", "867 W (typical)", "1533 W (typical)"] },
        ],
      },
      {
        title: "Computing",
        columns: COLS,
        rows: [
          { label: "Android version", values: same("Android 13, 4G + 64G") },
          { label: "Windows (optional)", values: same("i5 (8G + 128G)") },
          { label: "Interface", values: same("HDMI x3, 3.5mm x1, USB 3.0 x1, USB 2.0 x1, RJ45 x1") },
          { label: "Wi-Fi", values: same("2.4 GHz / 5 GHz, hotspot") },
          { label: "Bluetooth", values: same("5.0") },
          { label: "Remote control", values: same("Bluetooth") },
          { label: "Audio", values: same("15W x 2") },
          { label: "Touch mode (optional)", values: same("Multi-point infrared touch") },
          {
            label: "Screen sharing",
            values: same("OneScreen EShare screen sharing and streaming from up to 9 devices (iOS, Android, Windows, Chrome, macOS)"),
          },
        ],
      },
      {
        title: "Environmental & Other Features",
        columns: COLS,
        rows: [
          { label: "Operating temperature", values: same("14°F – 104°F") },
          { label: "Operating humidity", values: same("10% – 80%") },
          { label: "Lifespan", values: same("100,000 hrs") },
          { label: "Maintenance mode", values: same("Front") },
          { label: "Certifications", values: same("CE, FCC, CB, ETL") },
        ],
      },
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common Questions on\n OneScreen LED All-in-One",
    highlightLast: 3,
    faqData: [
      {
        question: "What sizes does LED All-in-One come in?",
        answer: "136″, 163″ and 217″. The 217″ runs at 3840 × 2160 with a 1.25 mm pitch, and the two smaller models run at 1920 × 1080. GS IT can help match the size to your room depth and audience.",
      },
      {
        question: "Can the LED All-in-One be moved?",
        answer: "It takes either a mobile bracket or a wall-mount bracket. The mobile option lets a smaller model move between spaces, while wall mounting is recommended for the 217″, which weighs 608.5 lbs.",
      },
      {
        question: "Does the wall need a separate PC?",
        answer: "No. Android 13 runs on a built-in controller with 4 GB of RAM and 64 GB of storage, which handles signage, video and screen sharing. An optional i5 Windows module with 8 GB and 128 GB suits organizations that need desktop software on the wall.",
      },
      {
        question: "Can LED All-in-One support touch?",
        answer: "Optional multi-point infrared touch turns it into an interactive display. Presenters can then write, tap and annotate on the wall during a session.",
      },
      {
        question: "How is content scheduled on the wall?",
        answer: "Through OneScreen Cloud Studio, which is free for the first year with OneScreen LED walls. Teams pick from 200+ templates, set play times and track device use, and they can pull in content from Facebook, YouTube, X, Instagram and Canva. When the wall needs ready-made visuals for notices or events, GS IT can produce them from your brief.",
      },
      {
        question: "What warranty comes with LED All-in-One?",
        answer: "OneScreen LED walls come with an advanced 3-year warranty, and a subscription option adds a price lock and hardware and software renewal every 3 years. GS IT confirms the warranty terms for your order in the proposal.",
      },
      {
        question: "How much power does it use?",
        answer: "Typical draw is 617 W on the 136″, 867 W on the 163″ and 1533 W on the 217″. Maximum draw reaches 1850 W, 2600 W and 4600 W for the same three sizes.",
      },
      {
        question: "Can presenters share wirelessly?",
        answer: "Yes. Built-in EShare handles screen sharing and streaming for as many as 9 devices on iOS, Android, Windows, Chrome or macOS. Wired sources connect through three HDMI ports.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Compare Other\n OneScreen LED Displays",
    highlightLast: 3,
    subhead: "Modular, foldable and poster formats suit spaces where a fixed-size wall is the wrong fit.",
    linkLabel: "View product",
    columns: 3,
    items: [
      {
        title: "LED Modular",
        image: `${IMG}/led-modular-video-wall-module.jpg`,
        href: "/store/led-video-walls/onescreen/led-modular",
        text: "Walls are sized with 27″ and 54″ cabinets.",
      },
      {
        title: "LED Foldable",
        image: `${IMG}/led-foldable-video-wall.jpg`,
        href: "/store/led-video-walls/onescreen/led-foldable",
        text: "It folds on its stand for transport.",
      },
      {
        title: "LED Digital Poster",
        image: `${IMG}/led-digital-poster.jpg`,
        href: "/store/led-video-walls/onescreen/led-digital-poster",
        text: "A 70.5″ portrait poster rolls on wheels.",
      },
    ],
  },
  enquiry: osEnquiry({
    tag: "Enquiry",
    heading: "Size an LED Wall With GS IT",
    highlightLast: 3,
    text: "Send us the wall width and viewing distance, and we will recommend a model and plan the mounting as per your requirements.",
  }, SIZES),
};
