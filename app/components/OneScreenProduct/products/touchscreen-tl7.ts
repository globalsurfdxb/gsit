import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { OS_IMG as IMG, OS_DATASHEETS as DS, osCrumbs, osSizes, osHeroButtons, osEnquiry } from "./shared";

const SIZES = ["55″", "65″", "75″", "86″", "98″", "105″"];
const CAM = "<rect x=\"3\" y=\"6.5\" width=\"12.5\" height=\"11\" rx=\"2\"/><path d=\"m15.5 10.5 5.5-3v9l-5.5-3\"/>";
const CABLE = "<path d=\"M4 20c0-6 4-6 8-8s8-2 8-8\"/><rect x=\"2\" y=\"18\" width=\"4\" height=\"4\" rx=\"1\"/><rect x=\"18\" y=\"2\" width=\"4\" height=\"4\" rx=\"1\"/>";
const SCREEN = "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>";
const USBC = "<rect x=\"5\" y=\"8\" width=\"14\" height=\"8\" rx=\"4\"/><path d=\"M9 12h6\"/>";
const CART = "<rect x=\"5\" y=\"3\" width=\"14\" height=\"9\" rx=\"1\"/><path d=\"M12 12v6M7 18h10\"/><circle cx=\"8\" cy=\"21\" r=\"1\"/><circle cx=\"16\" cy=\"21\" r=\"1\"/>";

// Generated from the OneScreen handoff: store/interactive-displays/onescreen/touchscreen-tl7.html
export const touchscreenTl7: LogitechProductData = {
  slug: "touchscreen-tl7",
  seo: {
    title: "OneScreen Touchscreen TL7, Education & Business | GS IT",
    description: "OneScreen Touchscreen TL7 from GS IT in Dubai, in education and business versions. Zero-bonded touch, 55–105 inch sizes and supply with installation.",
  },
  name: "OneScreen Touchscreen TL7",
  image: `${IMG}/touchscreen-tl7-interactive-touchscreen.jpg`,
  heroData: {
    crumbs: osCrumbs("Touchscreen TL7"),
    gallery: [
      { src: `${IMG}/touchscreen-tl7-interactive-touchscreen.jpg`, alt: "Front view of the OneScreen Touchscreen TL7 showing its home screen" },
      { src: `${IMG}/angled-view-of-the-onescreen-touchscreen-tl7.jpg`, alt: "Angled view of the OneScreen Touchscreen TL7" },
      { src: `${IMG}/side-profile-of-the-onescreen-touchscreen-tl7.jpg`, alt: "Side profile of the OneScreen Touchscreen TL7" },
      { src: `${IMG}/rear-panel-of-the-onescreen-touchscreen-tl7.jpg`, alt: "Rear panel of the OneScreen Touchscreen TL7" },
    ],
    tag: "Interactive Display for Schools & Offices",
    heading: "OneScreen {{Touchscreen TL7}}",
    highlightLast: 0,
    description: "TL7 comes in education and business versions, with zero-bonded touch that keeps writing precise on screens sized for meeting rooms and lecture halls.",
    keys: [
      { label: "Resolution", value: "3840 × 2160 (5120 × 2160 on 105″)" },
      { label: "Platform", value: "Android 11 (Android 13 on 105″)" },
      { label: "Memory", value: "8 GB RAM, 64 GB storage" },
      { label: "Touch", value: "40 points (50 on 105″)" },
    ],
    models: osSizes(SIZES),
    buttons: osHeroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Quick Response With\n a Natural Writing Feel",
    highlightLast: 4,
    subhead: "Responsive touch and flexible connections keep TL7 comfortable in rooms shared by many users.",
    data: [
      {
        icon: "<path d=\"M9 11V5a2 2 0 0 1 4 0v6\"/><path d=\"M13 10a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-2a6 6 0 0 1-5-2.7L5 15a2 2 0 0 1 3-2.6l1 1\"/>",
        title: "Zero-Bonded IR Touch",
        description: "Gen 2 zero bonding tracks 40 points with 1.5 mm accuracy on most sizes, and the 105″ reaches 50 points at 1 mm.",
        highlight: true,
      },
      {
        icon: "<circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6\"/><path d=\"M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .6 3.5 2.6 3.5 6\"/>",
        title: "Works Across Platforms",
        description: "Devices on Google, Microsoft and Apple platforms connect to the panel for sharing and control.",
      },
      {
        icon: "<path d=\"M3 9 12 4l9 5-9 5z\"/><path d=\"M7 11v5c3 2 7 2 10 0v-5\"/>",
        title: "Learning Platforms",
        description: "Schoology, Canvas, Moodle and similar classroom platforms work with the education version.",
      },
      {
        icon: USBC,
        title: "65W USB-C Up Front",
        description: "A front USB-C port supplies 65W power delivery, so a connected laptop charges while it presents.",
      },
      {
        icon: "<path d=\"M7 18a4.5 4.5 0 1 1 .9-8.9A6 6 0 0 1 19 11a3.5 3.5 0 0 1-.5 7z\"/>",
        title: "Personal Home Screens",
        description: "Signed-in users reach their own cloud drive and favorite app shortcuts on the panel.",
      },
      {
        icon: "<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10.5V7.5a4 4 0 0 1 8 0v3\"/>",
        title: "IT Admin Controls",
        description: "Settings lock, network lock, OTA firmware updates and device cloning help IT keep panels consistent.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "TL7 for Classrooms\n & Boardrooms",
    highlightLast: 2,
    paragraphs: [
      "Both TL7 versions use the same display at each size. The education version adds LearningHub for lesson capture and student engagement.",
      "The business version adds OneScreen Hype for multi-party calls with transcription, translation, polling and live captions.",
    ],
    checks: [
      "The 55″, 65″, 75″ and 86″ models run Android 11 with 8 GB RAM and 64 GB storage.",
      "Android 13, a 5120 × 2160 panel and an 8-mic array set the 105″ model apart.",
      "An OPS slot on the panel accepts an optional Windows module.",
      "Wi-Fi 6 and Bluetooth 5.2 handle wireless links on sizes up to 86″.",
    ],
    image: `${IMG}/touchscreen-tl7-on-the-wall-of-a-boardroom.jpg`,
    imageMaxHeight: 514,
    imagePhoto: true,
    alt: "OneScreen Touchscreen TL7 on the wall of a boardroom",
  },
  focusData: {
    tag: "Software",
    heading: "Apps for Teaching &\n Meeting Room Work",
    highlightLast: 4,
    subhead: "TL7 ships with a preloaded suite for teaching or meetings, and the education and business versions each add their own focus app.",
    imageFit: "cover",
    data: [
      {
        image: `${IMG}/write-whiteboard-on-a-touchscreen-2.jpg`,
        alt: "OneScreen Write whiteboard",
        title: "OneScreen Write",
        description: "Pressure-sensitive, multi-user writing comes with text and shape recognition for clean notes.",
      },
      {
        image: `${IMG}/learninghub-lesson-recording.jpg`,
        alt: "OneScreen LearningHub lesson recording",
        title: "LearningHub",
        description: "On the education version, lessons are recorded with audio and captions, then shared to Moodle, Google Classroom or Canvas.",
      },
      {
        image: `${IMG}/quizwiz-on-a-tl7.jpg`,
        alt: "OneScreen QuizWiz on a TL7",
        title: "QuizWiz",
        description: "QuizWiz creates quizzes with AI from your own teaching material, links with Google Drive and Forms, and also runs on other devices.",
      },
      {
        image: `${IMG}/share-on-a-laptop-and-phone.jpg`,
        alt: "OneScreen Share on a laptop and phone",
        title: "OneScreen Share",
        description: "Screens from iOS, Android, Windows, Chrome and macOS devices stream to the panel without cables.",
      },
      {
        image: `${IMG}/account-sign-in-screen.jpg`,
        alt: "OneScreen Account sign-in screen",
        title: "OneScreen Account",
        description: "Google or Microsoft single sign-on links each user to their own profile and cloud drive.",
      },
      {
        image: `${IMG}/central-device-management-dashboard.jpg`,
        alt: "OneScreen Central management dashboard",
        title: "OneScreen Central",
        description: "IT teams install apps, change settings and send messages to groups of panels remotely.",
      },
    ],
  },
  packageData: {
    tag: "Package Content",
    heading: "Inside Each\n TL7 Box",
    highlightLast: 2,
    intro: "The wall mount comes with the 55″, 65″, 75″ and 86″ models, and the 105″ ships without a Type-C cable.",
    items: [
      { icon: SCREEN, text: "Touchscreen TL7 display" },
      { icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"11\" rx=\"1.5\"/><path d=\"M9 14v4M15 14v4M6 21h12\"/>", text: "VESA flush wall mount" },
      { icon: CABLE, text: "1x HDMI cable" },
      { icon: "<path d=\"M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0z\"/><path d=\"M12 17v4\"/>", text: "1x power cable" },
      { icon: CABLE, text: "1x USB touch cable" },
      { icon: USBC, text: "1x Type-C cable" },
      { icon: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>", text: "2x stylus pens" },
      { icon: "<rect x=\"8\" y=\"2\" width=\"8\" height=\"20\" rx=\"3\"/><circle cx=\"12\" cy=\"7\" r=\"1.5\"/><path d=\"M10.5 12h3M10.5 15h3\"/>", text: "1x remote control" },
      { icon: CAM, text: "OneScreen Web Camera (optional)" },
      { icon: CAM, text: "OneScreen Track Cam (optional)" },
      { icon: CAM, text: "OneScreen SnapCam 2 (optional)" },
      { icon: "<rect x=\"9\" y=\"3\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>", text: "Wireless Mic Kit (optional)" },
      { icon: "<path d=\"M4 9h4l5-4v14l-5-4H4z\"/><path d=\"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12\"/>", text: "OneScreen Amplifyr (optional)" },
      { icon: SCREEN, text: "OneScreen Cast2 (optional)" },
      { icon: "<rect x=\"3\" y=\"4\" width=\"8\" height=\"7\"/><rect x=\"13\" y=\"4\" width=\"8\" height=\"7\"/><rect x=\"3\" y=\"13\" width=\"8\" height=\"7\"/><rect x=\"13\" y=\"13\" width=\"8\" height=\"7\"/>", text: "OPS PC i5 or i7 11th Gen (optional)" },
      { icon: CART, text: "OneScreen Mobile Cart (optional)" },
      { icon: CART, text: "Mobile Cart (MC200) (optional)" },
      { icon: "<path d=\"M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4\"/>", text: "Electric Cart (optional)" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Size-by-Size\n Technical Details",
    highlightLast: 2,
    subhead: "The 98″ and 105″ models run on a separate platform, so their values differ from the smaller sizes.",
  panes: [
    {
      label: "55″",
      model: "55″",
      datasheet: { text: "Download datasheet (PDF)", href: `${DS}/OneScreen_Touchscreen_TL7_Education_55_Data_Sheet.pdf` },
      columns: [
        [
          {
            title: "Computing",
            open: true,
            rows: [
              { label: "Operating system", value: "Android 11" },
              { label: "RAM", value: "8 GB" },
              { label: "Storage", value: "64 GB" },
              { label: "Processor", value: "1 Quad-core ARM Cortex A55 (up to 1.8 GHz)" },
            ],
          },
          {
            title: "Panel",
            rows: [
              { label: "Screen size (diagonal)", value: "55″" },
              { label: "Panel backlight", value: "LED" },
              { label: "Resolution", value: "4K UHD (3840 × 2160)" },
              { label: "Brightness", value: "400 cd/m²" },
              { label: "Aspect ratio", value: "16:9" },
              { label: "Refresh rate", value: "60Hz" },
              { label: "Viewing angle", value: "178°" },
              { label: "Blue light filter", value: "Yes" },
              { label: "Display colors", value: "1.07 billion (10 bit)" },
            ],
          },
          {
            title: "Touch",
            rows: [
              { label: "Touch type", value: "Zero Bonding IR (Gen 2)" },
              { label: "Touch points", value: "40" },
              { label: "Touch accuracy", value: "1.5 mm" },
              { label: "Touch response time", value: "<7 ms" },
            ],
          },
          {
            title: "Glass",
            rows: [
              { label: "Surface protection", value: "Level 7 MoHS anti-glare and anti-fingerprint" },
            ],
          },
          {
            title: "Ports & Connectivity",
            rows: [
              { label: "Sensors", value: "1x ambient light sensor for adaptive screen brightness" },
              { label: "Connectivity", value: "Wi-Fi 6 (2.4 GHz & 5 GHz), Gigabit Ethernet (1000M), Bluetooth 5.2" },
              { label: "Input/output ports (side)", value: "2x HDMI-in, 1x VGA-in, 1x VGA audio-in, 1x HDMI-out, 1x USB touch, 1x audio-out (3.5mm), 1x RS-232, 2x RJ-45, 2x USB 3.0, 1x USB 2.0, 1x OPS PC slot" },
              { label: "Input/output ports (front)", value: "1x HDMI-in, 1x USB touch, 2x USB 3.0, 1x USB Type-C (65W PD)" },
            ],
          },
        ],
        [
          {
            title: "Power",
            open: true,
            rows: [
              { label: "Power requirements", value: "100–240V AC 50–60 Hz" },
              { label: "Power consumption (typical)", value: "160 W" },
              { label: "Power consumption (maximum)", value: "320 W" },
            ],
          },
          {
            title: "Physical",
            rows: [
              { label: "Product weight", value: "57.54 lbs" },
              { label: "Product dimensions (L x H x W)", value: "50.04″ x 30.47″ x 3.43″" },
              { label: "Shipping weight", value: "75.95 lbs" },
              { label: "Shipping dimensions (L x H x W)", value: "55.16″ x 33.82″ x 8.66″" },
            ],
          },
          {
            title: "Audio",
            rows: [
              { label: "Speakers", value: "2x 16W with stereo output" },
            ],
          },
          {
            title: "Accessories & Mounting",
            rows: [
              { label: "Wall mount", value: "VESA Standard 400 x 200 flush wall mount" },
              { label: "Cables & accessories", value: "1x HDMI cable, 1x power cable, 1x USB touch cable, 1x Type-C cable, 2x stylus pens with anti-bacterial coating, 1x remote control for display" },
            ],
          },
          {
            title: "Warranty & Certifications",
            rows: [
              { label: "Warranty", value: "3 years standard warranty with options for advanced hardware warranty or extended warranty" },
              { label: "Certifications", value: "RoHS, FCC" },
            ],
          },
        ],
      ],
    },
    {
      label: "65″",
      model: "65″",
      datasheet: { text: "Download datasheet (PDF)", href: `${DS}/OneScreen_Touchscreen_TL7_Education_65_Data_Sheet.pdf` },
      columns: [
        [
          {
            title: "Computing",
            open: true,
            rows: [
              { label: "Operating system", value: "Android 11" },
              { label: "RAM", value: "8 GB" },
              { label: "Storage", value: "64 GB" },
              { label: "Processor", value: "1 Quad-core ARM Cortex A55 (up to 1.8 GHz)" },
            ],
          },
          {
            title: "Panel",
            rows: [
              { label: "Screen size (diagonal)", value: "65″" },
              { label: "Panel backlight", value: "LED" },
              { label: "Resolution", value: "4K UHD (3840 × 2160)" },
              { label: "Brightness", value: "400 cd/m²" },
              { label: "Aspect ratio", value: "16:9" },
              { label: "Refresh rate", value: "60Hz" },
              { label: "Viewing angle", value: "178°" },
              { label: "Blue light filter", value: "Yes" },
              { label: "Display colors", value: "1.07 billion (10 bit)" },
            ],
          },
          {
            title: "Touch",
            rows: [
              { label: "Touch type", value: "Zero Bonding IR (Gen 2)" },
              { label: "Touch points", value: "40" },
              { label: "Touch accuracy", value: "1.5 mm" },
              { label: "Touch response time", value: "<7 ms" },
            ],
          },
          {
            title: "Glass",
            rows: [
              { label: "Surface protection", value: "Level 7 MoHS anti-glare and anti-fingerprint" },
            ],
          },
          {
            title: "Ports & Connectivity",
            rows: [
              { label: "Sensors", value: "1x ambient light sensor for adaptive screen brightness" },
              { label: "Connectivity", value: "Wi-Fi 6 (2.4 GHz & 5 GHz), Gigabit Ethernet (1000M), Bluetooth 5.2" },
              { label: "Input/output ports (side)", value: "2x HDMI-in, 1x VGA-in, 1x VGA audio-in, 1x HDMI-out, 1x USB touch, 1x audio-out (3.5mm), 1x RS-232, 2x RJ-45, 2x USB 3.0, 1x USB 2.0, 1x OPS PC slot" },
              { label: "Input/output ports (front)", value: "1x HDMI-in, 1x USB touch, 2x USB 3.0, 1x USB Type-C (65W PD)" },
            ],
          },
        ],
        [
          {
            title: "Power",
            open: true,
            rows: [
              { label: "Power requirements", value: "100–240V AC 50–60 Hz" },
              { label: "Power consumption (typical)", value: "200 W" },
              { label: "Power consumption (maximum)", value: "360 W" },
              { label: "Energy Star", value: "78.4 W" },
            ],
          },
          {
            title: "Physical",
            rows: [
              { label: "Product weight", value: "77.05 lbs" },
              { label: "Product dimensions (L x H x W)", value: "58.60″ x 35.30″ x 3.43″" },
              { label: "Shipping weight", value: "98.55 lbs" },
              { label: "Shipping dimensions (L x H x W)", value: "64.09″ x 39.57″ x 8.19″" },
            ],
          },
          {
            title: "Audio",
            rows: [
              { label: "Speakers", value: "2x 16W with stereo output" },
            ],
          },
          {
            title: "Accessories & Mounting",
            rows: [
              { label: "Wall mount", value: "VESA Standard 600 x 400 flush wall mount" },
              { label: "Cables & accessories", value: "1x HDMI cable, 1x power cable, 1x USB touch cable, 1x Type-C cable, 2x stylus pens with anti-bacterial coating, 1x remote control for display" },
            ],
          },
          {
            title: "Warranty & Certifications",
            rows: [
              { label: "Warranty", value: "3 years standard warranty with options for advanced hardware warranty or extended warranty" },
              { label: "Certifications", value: "RoHS, FCC, Energy Star, UL, CE, WEEE, CB" },
            ],
          },
        ],
      ],
    },
    {
      label: "75″",
      model: "75″",
      datasheet: { text: "Download datasheet (PDF)", href: `${DS}/OneScreen_Touchscreen_TL7_Education_75_Data_Sheet.pdf` },
      columns: [
        [
          {
            title: "Computing",
            open: true,
            rows: [
              { label: "Operating system", value: "Android 11" },
              { label: "RAM", value: "8 GB" },
              { label: "Storage", value: "64 GB" },
              { label: "Processor", value: "1 Quad-core ARM Cortex A55 (up to 1.8 GHz)" },
            ],
          },
          {
            title: "Panel",
            rows: [
              { label: "Screen size (diagonal)", value: "75″" },
              { label: "Panel backlight", value: "LED" },
              { label: "Resolution", value: "4K UHD (3840 × 2160)" },
              { label: "Brightness", value: "400 cd/m²" },
              { label: "Aspect ratio", value: "16:9" },
              { label: "Refresh rate", value: "60Hz" },
              { label: "Viewing angle", value: "178°" },
              { label: "Blue light filter", value: "Yes" },
              { label: "Display colors", value: "1.07 billion (10 bit)" },
            ],
          },
          {
            title: "Touch",
            rows: [
              { label: "Touch type", value: "Zero Bonding IR (Gen 2)" },
              { label: "Touch points", value: "40" },
              { label: "Touch accuracy", value: "1.5 mm" },
              { label: "Touch response time", value: "<7 ms" },
            ],
          },
          {
            title: "Glass",
            rows: [
              { label: "Surface protection", value: "Level 7 MoHS anti-glare and anti-fingerprint" },
            ],
          },
          {
            title: "Ports & Connectivity",
            rows: [
              { label: "Sensors", value: "1x ambient light sensor for adaptive screen brightness" },
              { label: "Connectivity", value: "Wi-Fi 6 (2.4 GHz & 5 GHz), Gigabit Ethernet (1000M), Bluetooth 5.2" },
              { label: "Input/output ports (side)", value: "2x HDMI-in, 1x VGA-in, 1x VGA audio-in, 1x HDMI-out, 1x USB touch, 1x audio-out (3.5mm), 1x RS-232, 2x RJ-45, 2x USB 3.0, 1x USB 2.0, 1x OPS PC slot" },
              { label: "Input/output ports (front)", value: "1x HDMI-in, 1x USB touch, 2x USB 3.0, 1x USB Type-C (65W PD)" },
            ],
          },
        ],
        [
          {
            title: "Power",
            open: true,
            rows: [
              { label: "Power requirements", value: "100–240V AC 50–60 Hz" },
              { label: "Power consumption (typical)", value: "200 W (0.5W standby)" },
              { label: "Power consumption (maximum)", value: "360 W" },
              { label: "Energy Star", value: "109.05 W" },
            ],
          },
          {
            title: "Physical",
            rows: [
              { label: "Product weight", value: "104.28 lbs" },
              { label: "Product dimensions (L x H x W)", value: "67.28″ x 40.16″ x 3.46″" },
              { label: "Shipping weight", value: "133.49 lbs" },
              { label: "Shipping dimensions (L x H x W)", value: "73.34″ x 44.88″ x 8.86″" },
            ],
          },
          {
            title: "Audio",
            rows: [
              { label: "Speakers", value: "2x 16W with stereo output" },
            ],
          },
          {
            title: "Accessories & Mounting",
            rows: [
              { label: "Wall mount", value: "VESA Standard 800 x 400 flush wall mount" },
              { label: "Cables & accessories", value: "1x HDMI cable, 1x power cable, 1x USB touch cable, 1x Type-C cable, 2x stylus pens with anti-bacterial coating, 1x remote control for display" },
            ],
          },
          {
            title: "Warranty & Certifications",
            rows: [
              { label: "Warranty", value: "3 years standard warranty with options for advanced hardware warranty or extended warranty" },
              { label: "Certifications", value: "RoHS, FCC, Energy Star, UL, CE, WEEE, CB" },
            ],
          },
        ],
      ],
    },
    {
      label: "86″",
      model: "86″",
      datasheet: { text: "Download datasheet (PDF)", href: `${DS}/OneScreen_Touchscreen_TL7_Education_86_Data_Sheet.pdf` },
      columns: [
        [
          {
            title: "Computing",
            open: true,
            rows: [
              { label: "Operating system", value: "Android 11" },
              { label: "RAM", value: "8 GB" },
              { label: "Storage", value: "64 GB" },
              { label: "Processor", value: "1 Quad-core ARM Cortex A55 (up to 1.8 GHz)" },
            ],
          },
          {
            title: "Panel",
            rows: [
              { label: "Screen size (diagonal)", value: "86″" },
              { label: "Panel backlight", value: "LED" },
              { label: "Resolution", value: "4K UHD (3840 × 2160)" },
              { label: "Brightness", value: "400 cd/m²" },
              { label: "Aspect ratio", value: "16:9" },
              { label: "Refresh rate", value: "60Hz" },
              { label: "Viewing angle", value: "178°" },
              { label: "Blue light filter", value: "Yes" },
              { label: "Display colors", value: "1.07 billion (10 bit)" },
            ],
          },
          {
            title: "Touch",
            rows: [
              { label: "Touch type", value: "Zero Bonding IR (Gen 2)" },
              { label: "Touch points", value: "40" },
              { label: "Touch accuracy", value: "1.5 mm" },
              { label: "Touch response time", value: "<7 ms" },
            ],
          },
          {
            title: "Glass",
            rows: [
              { label: "Surface protection", value: "Level 7 MoHS anti-glare and anti-fingerprint" },
            ],
          },
          {
            title: "Ports & Connectivity",
            rows: [
              { label: "Sensors", value: "1x ambient light sensor for adaptive screen brightness" },
              { label: "Connectivity", value: "Wi-Fi 6 (2.4 GHz & 5 GHz), Gigabit Ethernet (1000M), Bluetooth 5.2" },
              { label: "Input/output ports (side)", value: "2x HDMI-in, 1x VGA-in, 1x VGA audio-in, 1x HDMI-out, 1x USB touch, 1x audio-out (3.5mm), 1x RS-232, 2x RJ-45, 2x USB 3.0, 1x USB 2.0, 1x OPS PC slot" },
              { label: "Input/output ports (front)", value: "1x HDMI-in, 1x USB touch, 2x USB 3.0, 1x USB Type-C (65W PD)" },
            ],
          },
        ],
        [
          {
            title: "Power",
            open: true,
            rows: [
              { label: "Power requirements", value: "100–240V AC 50–60 Hz" },
              { label: "Power consumption (typical)", value: "350 W" },
              { label: "Power consumption (maximum)", value: "520 W" },
              { label: "Energy Star", value: "110.26 W" },
            ],
          },
          {
            title: "Physical",
            rows: [
              { label: "Product weight", value: "129.08 lbs" },
              { label: "Product dimensions (L x H x W)", value: "77.04″ x 45.66″ x 3.93″" },
              { label: "Shipping weight", value: "167.33 lbs" },
              { label: "Shipping dimensions (L x H x W)", value: "83.07″ x 50.51″ x 8.86″" },
            ],
          },
          {
            title: "Audio",
            rows: [
              { label: "Speakers", value: "2x 16W with stereo output" },
            ],
          },
          {
            title: "Accessories & Mounting",
            rows: [
              { label: "Wall mount", value: "VESA Standard 800 x 600 flush wall mount" },
              { label: "Cables & accessories", value: "1x HDMI cable, 1x power cable, 1x USB touch cable, 1x Type-C cable, 2x stylus pens with anti-bacterial coating, 1x remote control for display" },
            ],
          },
          {
            title: "Warranty & Certifications",
            rows: [
              { label: "Warranty", value: "3 years standard warranty with options for advanced hardware warranty or extended warranty" },
              { label: "Certifications", value: "RoHS, FCC, Energy Star, UL, CE, WEEE, CB" },
            ],
          },
        ],
      ],
    },
    {
      label: "98″",
      model: "98″",
      datasheet: { text: "Download datasheet (PDF)", href: `${DS}/OneScreen_Touchscreen_TL7_Education_98_Data_Sheet.pdf` },
      columns: [
        [
          {
            title: "Operating System",
            open: true,
            rows: [
              { label: "System version", value: "Android 11.0" },
              { label: "RAM", value: "8G" },
              { label: "ROM", value: "64G" },
              { label: "CPU", value: "A55×4" },
              { label: "GPU", value: "Mali G52MP2" },
            ],
          },
          {
            title: "Display",
            rows: [
              { label: "Screen size", value: "98″" },
              { label: "Panel type", value: "ADS" },
              { label: "Response time", value: "8ms" },
              { label: "Aspect ratio", value: "16:9" },
              { label: "Display area", value: "2158.848 (H) × 1214.352 (V) mm" },
              { label: "Pixel pitch", value: "0.5622 × 0.5622 mm" },
              { label: "Resolution", value: "3840 (H) × 2160 (V)" },
              { label: "Refreshing frequency", value: "60Hz" },
              { label: "Display color", value: "1.07G (10bit)" },
              { label: "NTSC", value: "72%" },
              { label: "Contrast ratio", value: "1200:1" },
              { label: "Viewing angle", value: "178° (H/V)" },
              { label: "Back light unit", value: "DLED" },
              { label: "Life time", value: "≥30000 hours" },
              { label: "Brightness with glass", value: "400 cd/m² (min and typ)" },
            ],
          },
          {
            title: "Touch System",
            rows: [
              { label: "Sensing type", value: "Infrared recognition" },
              { label: "Touch tool", value: "Passive infrared pen" },
              { label: "Accuracy", value: "±1.5mm" },
              { label: "Touch point", value: "40 points touch" },
              { label: "Minimum object size", value: "3mm" },
              { label: "Writing height", value: "≤3mm" },
              { label: "Interpolation resolution", value: "32768 (W) × 32768 (D)" },
              { label: "Response time", value: "≤10ms" },
              { label: "System", value: "Windows 10/Windows 8/Windows 7/Windows XP/Android/Linux/Mac OS X/Chrome" },
            ],
          },
          {
            title: "Audio",
            rows: [
              { label: "Sound channel", value: "2.0" },
              { label: "Speaker", value: "2×16W" },
              { label: "Sound pressure level", value: "80dB" },
              { label: "Peak power", value: "54W" },
            ],
          },
          {
            title: "Power",
            rows: [
              { label: "Power requirements", value: "100–240V~ 50/60Hz 5.5A" },
              { label: "Typical power", value: "360W" },
              { label: "Max power", value: "558W (with OPS)" },
              { label: "Standby power", value: "≤0.5W" },
            ],
          },
        ],
        [
          {
            title: "I/O Port",
            open: true,
            rows: [
              { label: "HDMI in", value: "(3) up to 4K @60Hz, HDCP 2.1, CEC, ARC (HDMI 1)" },
              { label: "HDMI out", value: "(1) up to 4K @60Hz" },
              { label: "USB 2.0", value: "(1) for system upgrades" },
              { label: "USB 3.0", value: "(4) front×2, rear×2, all USB 3.0 can auto switch to current channel" },
              { label: "USB Type-C", value: "(1) video, audio, touch, PD 65W, LAN network sharing" },
              { label: "Touch 2.0", value: "(1) 2.0" },
              { label: "Touch 3.0", value: "(1) 3.0" },
              { label: "VGA in", value: "(1) up to 1080P @60Hz" },
              { label: "Audio in", value: "(1) 3.5mm phone jack" },
              { label: "RS232", value: "(1) baud rate 9600" },
              { label: "RJ45 in", value: "(1) 10M/100M/1000Mbps" },
              { label: "RJ45 out", value: "(1) 10M/100M/1000Mbps" },
            ],
          },
          {
            title: "Physical Specifications",
            rows: [
              { label: "Product dimension (L×H×D)", value: "2245 × 1323 × 92mm" },
              { label: "Shipping dimension (L×W×H)", value: "2406 × 280 × 1474mm" },
              { label: "Thickness of machine and wall mount", value: "138mm (WIB9060F)" },
              { label: "Wall-hanging screw spec", value: "M8 × 25mm" },
              { label: "VESA", value: "800 × 600 mm" },
              { label: "Net weight", value: "98.5 kg" },
              { label: "Gross weight", value: "128.1 kg" },
            ],
          },
          {
            title: "Accessories",
            rows: [
              { label: "In the box", value: "Power cord ×1, HDMI cable ×1, USB touch cable (Type A-B), USB Type-C cable ×1, remote control ×1, writing pen ×2" },
            ],
          },
          {
            title: "Environment",
            rows: [
              { label: "Operation temperature", value: "0 °C – 40 °C" },
              { label: "Operation humidity", value: "10% – 90% RH" },
              { label: "Storage temperature", value: "−20 °C – 60 °C" },
              { label: "Storage humidity", value: "10% – 90% RH" },
              { label: "Altitude", value: "Below 5000 meters" },
            ],
          },
        ],
      ],
    },
    {
      label: "105″",
      model: "105″",
      datasheet: { text: "Download datasheet (PDF)", href: `${DS}/OneScreen_Touchscreen_TL7_Education_105_Data_Sheet.pdf` },
      columns: [
        [
          {
            title: "Operating System",
            open: true,
            rows: [
              { label: "System version", value: "Android 13" },
              { label: "RAM", value: "8G" },
              { label: "ROM", value: "64G" },
              { label: "CPU", value: "A76×4 + A55×4" },
              { label: "GPU", value: "Mali-G610 MP4" },
            ],
          },
          {
            title: "Display",
            rows: [
              { label: "Screen size", value: "105″" },
              { label: "Panel type", value: "VA" },
              { label: "Response time", value: "6.5ms" },
              { label: "Display area", value: "2449.92 (H) × 1033.56 (V) mm" },
              { label: "Pixel pitch", value: "0.4785 × 0.4785 mm" },
              { label: "Resolution", value: "5120 (H) × 2160 (V)" },
              { label: "Refreshing frequency", value: "60Hz" },
              { label: "Display color", value: "1.07G (10bit)" },
              { label: "NTSC", value: "90%" },
              { label: "Contrast ratio", value: "4000:1" },
              { label: "Viewing angle", value: "178° (H/V)" },
              { label: "Back light unit", value: "DLED" },
              { label: "Life time", value: "≥30000 hours" },
              { label: "Brightness with glass", value: "400 cd/m² (min and typ)" },
            ],
          },
          {
            title: "Touch System",
            rows: [
              { label: "Sensing type", value: "Infrared recognition" },
              { label: "Touch tool", value: "Passive infrared pen, active infrared pen" },
              { label: "Accuracy", value: "±1mm" },
              { label: "Touch point", value: "50 points touch" },
              { label: "Minimum object size", value: "2mm" },
              { label: "Writing height", value: "≤2mm" },
              { label: "Interpolation resolution", value: "32768 (W) × 32768 (D)" },
              { label: "Response time", value: "≤5ms" },
              { label: "System", value: "Windows 10/Windows 8/Windows 7/Android/Linux/Mac OS X/Chrome" },
            ],
          },
          {
            title: "Audio & Microphone",
            rows: [
              { label: "Sound channel", value: "2.1" },
              { label: "Speaker", value: "2×16W + 15W" },
              { label: "Sound pressure level", value: "80dB" },
              { label: "Microphone quantity", value: "8" },
              { label: "Distance of a pickup", value: "0–8m" },
            ],
          },
          {
            title: "Power",
            rows: [
              { label: "Power requirements", value: "100–240V~ 50/60Hz 5.5A" },
              { label: "Typical power", value: "410W" },
              { label: "Max power", value: "558W (with OPS)" },
              { label: "Standby power", value: "≤0.5W" },
            ],
          },
        ],
        [
          {
            title: "I/O Port",
            open: true,
            rows: [
              { label: "HDMI in", value: "(3) up to 4K @60Hz, HDCP 2.3, CEC" },
              { label: "HDMI out", value: "(1) up to 4K @60Hz" },
              { label: "USB 2.0", value: "(1) onboard (software update)" },
              { label: "USB 3.0", value: "(6) onboard×2, top×2, front×2, all USB 3.0 can auto switch to current channel" },
              { label: "USB Type-C in", value: "(2) PD 20V 5A, video, audio, touch, LAN network sharing; front: PD 5V 3A" },
              { label: "Touch 2.0", value: "(3) 2.0" },
              { label: "DP in", value: "(1) 4K 30Hz, HDCP 1.3 & 2.3" },
              { label: "Audio out", value: "(1) 3.5mm phone jack" },
              { label: "RS232", value: "(1) baud rate 9600" },
              { label: "RJ45 in", value: "(1) 10M/100M/1000Mbps" },
              { label: "RJ45 out", value: "(1) 10M/100M/1000Mbps" },
            ],
          },
          {
            title: "Physical Specifications",
            rows: [
              { label: "Product dimension (L×H×D)", value: "2507.2 × 1130.1 × 103.2mm" },
              { label: "Shipping dimension (L×W×H)", value: "2668 × 280 × 1305mm" },
              { label: "Thickness of machine and wall mount", value: "135.1mm (WIB1060A)" },
              { label: "Wall-hanging screw spec", value: "M8 × 25mm" },
              { label: "VESA", value: "1000 × 400 mm" },
              { label: "Net weight", value: "91.4 kg" },
              { label: "Gross weight", value: "119.5 kg" },
            ],
          },
          {
            title: "Accessories",
            rows: [
              { label: "In the box", value: "Power cord ×1, HDMI cable ×1, USB touch cable (Type A-B), remote control ×1, writing pen ×2" },
            ],
          },
          {
            title: "Environment",
            rows: [
              { label: "Operation temperature", value: "0 °C – 40 °C" },
              { label: "Operation humidity", value: "10% – 90% RH" },
              { label: "Storage temperature", value: "−20 °C – 60 °C" },
              { label: "Storage humidity", value: "10% – 90% RH" },
              { label: "Altitude", value: "Below 5000 meters" },
            ],
          },
        ],
      ],
    },
  ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common Questions on\n OneScreen Touchscreen TL7",
    highlightLast: 3,
    faqData: [
      {
        question: "What is the difference between TL7 Education and TL7 Business?",
        answer: "Both versions share the same display hardware at each size, so the choice comes down to software. Education adds LearningHub for recording lessons and student engagement, while Business adds OneScreen Hype for multi-party video calls with live captions, polling and webcasting.",
      },
      {
        question: "Which TL7 sizes are available?",
        answer: "TL7 comes in 55″, 65″, 75″, 86″, 98″ and 105″. The 105″ uses a 5120 × 2160 panel with Android 13 and an 8-mic array, and the other sizes run at 3840 × 2160. Our team can match a size to your room and seating plan.",
      },
      {
        question: "Can TL7 run Windows?",
        answer: "Yes. An optional OPS PC fits the OPS slot on the panel and runs Windows on the same screen. OneScreen offers i5 and i7 11th Gen OPS modules, and the i7 module is the one for heavier tasks.",
      },
      {
        question: "How many people can write on TL7 at once?",
        answer: "Up to 40 touch points work at the same time on most sizes, and the 105″ handles 50. OneScreen Write supports several users writing together, which helps group work at the board.",
      },
      {
        question: "Does TL7 work with our learning platform?",
        answer: "Schoology, Canvas and Moodle work with the education version. LearningHub also shares recorded lessons to Moodle, Google Classroom and Canvas, so students can rewatch a class from their own devices.",
      },
      {
        question: "How do IT teams manage many TL7 panels?",
        answer: "Through OneScreen Central, which handles remote app installs, settings changes and messages for groups of panels. On the panel itself, settings lock, network lock, OTA updates and device cloning keep a fleet configured the same way.",
      },
      {
        question: "Is a wall mount included with TL7?",
        answer: "The 55″, 65″, 75″ and 86″ models ship with a VESA flush wall mount. VESA patterns run 400 × 200 on the 55″ up to 1000 × 400 on the 105″. Optional mobile and electric carts suit rooms that share one screen.",
      },
      {
        question: "What warranty does TL7 carry?",
        answer: "A three-year standard warranty applies, with options for an advanced hardware warranty or extended cover. GS IT confirms the warranty terms for your order in the proposal and handles claims with OneScreen while units are covered.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Compare With Other\n OneScreen Models",
    highlightLast: 2,
    subhead: "For tighter budgets, mobile use or large signage in the same building, these models complement TL7.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "Touchscreen Core",
        text: "Android 14 and AI teaching apps suit classrooms.",
        image: `${IMG}/touchscreen-core-interactive-touchscreen.jpg`,
        href: "/store/interactive-displays/onescreen/touchscreen-core",
      },
      {
        title: "Wandr",
        text: "A 32″ screen runs on battery.",
        image: `${IMG}/wandr-portable-touchscreen-on-its-stand.jpg`,
        href: "/store/interactive-displays/onescreen/wandr",
      },
      {
        title: "LED Foldable",
        text: "This LED wall folds for events.",
        image: `${IMG}/led-foldable-video-wall.jpg`,
        href: "/store/led-video-walls/onescreen/led-foldable",
      },
      {
        title: "LED All-in-One",
        text: "COB walls come in 136″, 163″ and 217″.",
        image: `${IMG}/led-all-in-one-video-wall.jpg`,
        href: "/store/led-video-walls/onescreen/led-all-in-one",
      },
    ],
  },
  enquiry: osEnquiry({
    tag: "Enquiry",
    heading: "Plan a TL7 Rollout",
    highlightLast: 2,
    text: "Our team can size TL7 panels for each room and confirm which version suits your users. You receive a written proposal covering units, mounting and installation.",
    product: "Touchscreen TL7",
  }, SIZES),
};
