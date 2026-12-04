import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { CT_IMG as IMG, CT_DATASHEETS as DS, ctCrumbs, ctSizes, ctHeroButtons, ctEnquiry } from "./shared";

// Generated from the Clevertouch preview export for Clevertouch IMPACT Lux
export const impactLux: LogitechProductData = {
  slug: "impact-lux",
  seo: {
    title: "Clevertouch IMPACT Lux",
    description: "Clevertouch IMPACT Lux interactive display from GS IT in Dubai. Google EDLA certified, Android 13, 50 touch points, in 65, 75 and 86 inch 4K sizes.",
  },
  name: "Clevertouch IMPACT Lux",
  image: `${IMG}/front-view-of-the-clevertouch-impact-lux-showing-its-home-screen.webp`,
  heroData: {
    crumbs: ctCrumbs("IMPACT Lux"),
    gallery: [
      {
        src: `${IMG}/front-view-of-the-clevertouch-impact-lux-showing-its-home-screen.webp`,
        alt: "Front view of the Clevertouch IMPACT Lux showing its home screen",
      },
      {
        src: `${IMG}/angled-view-of-the-clevertouch-impact-lux.webp`,
        alt: "Angled view of the Clevertouch IMPACT Lux",
      },
      {
        src: `${IMG}/side-profile-of-the-clevertouch-impact-lux.webp`,
        alt: "Side profile of the Clevertouch IMPACT Lux",
      },
      {
        src: `${IMG}/clevertouch-impact-lux-in-65-75-and-86-inch-sizes.webp`,
        alt: "Clevertouch IMPACT Lux in 65, 75 and 86 inch sizes",
      },
    ],
    tag: "Interactive Display for Teaching & Meetings",
    heading: "Clevertouch\n IMPACT Lux",
    highlightLast: 2,
    description: "An all-in-one interactive touchscreen for presenting, writing and sharing content with people in the room or joining remotely.",
    keys: [
      { label: "Resolution", value: "4K UHD, 3840 × 2160" },
      { label: "Touch", value: "50 touch points" },
      { label: "Operating system", value: "Android 13, EDLA certified" },
      { label: "Memory", value: "8GB RAM, 128GB storage" },
    ],
    models: ctSizes(["65″", "75″", "86″"]),
    buttons: ctHeroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Effortless Sharing,\n Interactive Collaboration",
    highlightLast: 2,
    subhead: "The IMPACT Lux brings familiar productivity apps, responsive multi-user touch, and clear audio together through one screen.",
    data: [
      {
        icon: "<path d=\"M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
        title: "Google EDLA Certified",
        description: "Google Play, Google Workspace and Microsoft 365 apps can be used directly on the display.",
        highlight: true,
      },
      {
        icon: "<path d=\"M9 11V5.5a1.5 1.5 0 0 1 3 0V11\"/><path d=\"M12 10V4.5a1.5 1.5 0 0 1 3 0V11\"/><path d=\"M15 10.5V6.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.6-2.2L3.5 15.5a1.5 1.5 0 0 1 2.2-2L9 16V8a1.5 1.5 0 0 1 3 0\"/>",
        title: "50-Point HPIR Touch",
        description: "Palm rejection and 50 touch points let several users write on the screen together.",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"1.5\"/><path d=\"M8 21h8M12 17v4\"/><circle cx=\"9\" cy=\"9\" r=\"1\"/><circle cx=\"14.5\" cy=\"8\" r=\"1\"/><circle cx=\"12\" cy=\"12.5\" r=\"1\"/>",
        title: "Antibacterial Surface",
        description: "The glass and power button are antibacterial, and the 3mm tempered glass has a 0mm air gap.",
      },
      {
        icon: "<rect x=\"4\" y=\"6\" width=\"12\" height=\"14\" rx=\"2\"/><path d=\"M8 11h4M8 15h2\"/><path d=\"M18 7a4 4 0 0 1 0 6M20.5 5a7 7 0 0 1 0 10\"/>",
        title: "NFC Profile Access",
        description: "Users tap a card, fob or device on the NFC reader to load their own profile.",
      },
      {
        icon: "<path d=\"M4 9h4l5-4v14l-5-4H4z\"/><path d=\"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12\"/>",
        title: "2.2 Channel Audio",
        description: "Two 20W front speakers and two 10W subwoofers run from a 95W amplifier.",
      },
      {
        icon: "<rect x=\"5\" y=\"8\" width=\"14\" height=\"8\" rx=\"4\"/><path d=\"M12.5 9.5l-2 2.5h3l-2 2.5\"/>",
        title: "100W USB-C Charging",
        description: "One front USB-C port carries video, audio, touch and network data while charging at up to 100W.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "An Android 13 Display\n for Lessons & Meetings",
    highlightLast: 4,
    paragraphs: [
      "On the IMPACT Lux, presenters can lead sessions, browse the web, and work with files stored in OneDrive, Google Drive, or LYNX Cloud. When someone shares their device screen using CleverShare, the presenter can control that connected device directly from the display via touch-back.",
    ],
    checks: [
      "The display is compatible with Google Classroom and Microsoft 365.",
      "An 8-array noise-cancelling microphone supports calls and lessons with remote participants.",
      "Work can be sent by email directly from the touchscreen.",
      "Firmware updates are delivered to the display over the air.",
    ],
    image: `${IMG}/presenter-using-a-clevertouch-impact-lux-with-a-stylus.webp`,
    alt: "Presenter using a Clevertouch IMPACT Lux with a stylus",
  },
  focusData: {
    tag: "Software",
    heading: "Essential Tools\n Included on IMPACT Lux",
    highlightLast: 4,
    subhead: "IMPACT Lux includes Clevertouch applications at no extra cost while supporting Android downloads directly from Google Play.",
    imageFit: "cover",
    columns: 4,
    data: [
      {
        image: `${IMG}/lynx-whiteboard-content-on-a-clevertouch-display.webp`,
        alt: "LYNX Whiteboard content on a Clevertouch display",
        label: "Create",
        title: "LYNX Whiteboard",
        description: "Lessons and notes can be planned online and shared.",
      },
      {
        image: `${IMG}/clevershare-app-on-a-laptop-and-a-phone-impact-lux.webp`,
        alt: "CleverShare app on a laptop and a phone",
        label: "Share",
        title: "CleverShare",
        description: "Laptops, tablets and phones can mirror to the display.",
      },
      {
        image: `${IMG}/cleverlive-content-editor-on-a-laptop-impact-lux.webp`,
        alt: "CleverLive content editor on a laptop",
        label: "Inform",
        title: "CleverLive",
        description: "Signage content on the display is managed from the cloud.",
      },
      {
        image: `${IMG}/clevermdm-dashboard-on-a-laptop-impact-lux.webp`,
        alt: "CleverMDM dashboard on a laptop",
        label: "Manage",
        title: "CleverMDM",
        description: "A one-year licence covers central display control.",
      },
    ],
    note: {
      title: "Built-In Essential Apps",
      text: "The display includes a whiteboard, annotation, timer, media players, browser, PDF reader, screen recorder, spinner, voting and maths tools.",
    },
  },
  packageData: {
    tag: "Package Content",
    heading: "Inside the\n IMPACT Lux Box",
    highlightLast: 3,
    layout: "two",
    items: [
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"1.5\"/><path d=\"M8 21h8M12 17v4\"/>",
        text: "IMPACT Lux display",
      },
      {
        icon: "<path d=\"M4 20c0-6 4-6 8-8s8-2 8-8\"/><rect x=\"2\" y=\"18\" width=\"4\" height=\"4\" rx=\"1\"/><rect x=\"18\" y=\"2\" width=\"4\" height=\"4\" rx=\"1\"/>",
        text: "1.5 m HDMI cable",
      },
      {
        icon: "<path d=\"M4 20c0-6 4-6 8-8s8-2 8-8\"/><rect x=\"2\" y=\"18\" width=\"4\" height=\"4\" rx=\"1\"/><rect x=\"18\" y=\"2\" width=\"4\" height=\"4\" rx=\"1\"/>",
        text: "3 m USB cable (A-B)",
      },
      {
        icon: "<path d=\"M4 20c0-6 4-6 8-8s8-2 8-8\"/><rect x=\"2\" y=\"18\" width=\"4\" height=\"4\" rx=\"1\"/><rect x=\"18\" y=\"2\" width=\"4\" height=\"4\" rx=\"1\"/>",
        text: "1.5 m USB-C cable",
      },
      {
        icon: "<path d=\"M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0z\"/><path d=\"M12 17v4\"/>",
        text: "3 m regional power cable",
      },
      {
        icon: "<rect x=\"8\" y=\"2\" width=\"8\" height=\"20\" rx=\"3\"/><circle cx=\"12\" cy=\"7\" r=\"1.5\"/><path d=\"M10.5 12h3M10.5 15h3\"/>",
        text: "Remote control & 2 batteries",
      },
      {
        icon: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>",
        text: "2 Super Cool Stylus 2.0 pens",
      },
      {
        icon: "<path d=\"M5 12.5a10 10 0 0 1 14 0\"/><path d=\"M8 15.5a5.5 5.5 0 0 1 8 0\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>",
        text: "Wireless Adapter 2.0 + WAP",
      },
      {
        icon: "<path d=\"M7 3h7l4 4v14H7z\"/><path d=\"M14 3v4h4M9.5 12h6M9.5 16h6\"/>",
        text: "User guide & quick install guide",
      },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Closer Look at the IMPACT Lux",
    highlightLast: 2,
    subhead: "These figures help you match the right size, ports and power to each room.",
    datasheet: { text: "Download datasheet (PDF)", href: `${DS}/clevertouch-impact-lux-datasheet.pdf` },
    columns: [
      [
        {
          title: "Display",
          open: true,
          rows: [
            { label: "Diagonal sizes", value: "65″ 4K, 75″ 4K, 86″ 4K" },
            { label: "Screen type", value: "LCD" },
            { label: "Resolution", value: "4K UHD, 3840 × 2160" },
            { label: "Refresh rate", value: "60Hz" },
            { label: "Aspect ratio", value: "16:9" },
            { label: "Display colours", value: "1.07 billion (10-bit)" },
            { label: "Brightness", value: "500 cd/m²" },
            { label: "Contrast ratio", value: "4000:1 (dynamic 6000:1)" },
            { label: "Response time", value: "5ms" },
            { label: "Viewing angle", value: "178°" },
            { label: "NTSC", value: "72%" },
            { label: "Glass", value: "3mm tempered, anti-glare, Mohs level 7" },
            { label: "Air gap", value: "0mm, low parallax" },
            { label: "Antibacterial", value: "Glass and power button" },
            { label: "Life of screen", value: "50,000 hours" },
          ],
        },
        {
          title: "Touch & Writing",
          rows: [
            { label: "Writing technology", value: "HPIR with material classification sensor" },
            { label: "Continuous touch points", value: "50" },
            { label: "Touch resolution", value: "32768 × 32768" },
            { label: "Response time", value: "≤5ms" },
            { label: "Touch accuracy", value: "±1mm" },
            { label: "Minimum object size", value: "2mm" },
            { label: "Tracking rate", value: "≥1m/s" },
            { label: "Scan rate", value: "≥100Hz" },
            { label: "Touch tools", value: "Finger, passive pen, opaque objects" },
            { label: "Pens included", value: "2 Super Cool Stylus 2.0 dual recognition pens (3mm/7mm tips)" },
            { label: "Pen holder", value: "Magnetic" },
            { label: "Palm rejection", value: "Yes" },
            { label: "Simultaneous writing", value: "Yes, with 2 pen identities" },
            { label: "Touch compatibility", value: "Windows 10, Linux, Mac, Android, Chrome" },
            { label: "Gestures & edge swipes", value: "Windows supported; macOS with an additional driver" },
          ],
        },
        {
          title: "Computing",
          rows: [
            { label: "Operating system", value: "Android 13" },
            { label: "System version", value: "Lux 13, integrated Lux UI" },
            { label: "Main board", value: "RK3588" },
            { label: "CPU", value: "Quad core A76 + quad core A55" },
            { label: "GPU", value: "Mali G610 MC4" },
            { label: "Architecture", value: "64-bit" },
            { label: "RAM", value: "8GB" },
            { label: "Internal storage", value: "128GB" },
            { label: "Google certification", value: "EDLA certified" },
          ],
        },
        {
          title: "Audio",
          rows: [
            { label: "Speakers", value: "2 × 20W front-facing + 2 × 10W subwoofers" },
            { label: "Sound channels", value: "2.2" },
            { label: "Amplifier power", value: "95W" },
            { label: "Microphone", value: "8-array line array, noise cancelling" },
            { label: "Super wide sound", value: "Yes" },
            { label: "Audio in", value: "3.5mm" },
            { label: "Headphone out", value: "3.5mm" },
            { label: "Digital audio out", value: "SPDIF / coax optical" },
          ],
        },
        {
          title: "Power & Environment",
          rows: [
            { label: "Power requirements", value: "100–240V, 50/60Hz, 3.5A" },
            { label: "Normal consumption", value: "120W (65″), 133W (75″), 152W (86″)" },
            { label: "Standby consumption", value: "≤0.5W" },
            { label: "Fanless design", value: "Yes" },
            { label: "Operating temperature", value: "0 to 40 °C" },
            { label: "Storage temperature", value: "−20 to 60 °C" },
            { label: "Humidity", value: "10% to 90% RH (operating and storage)" },
            { label: "Altitude", value: "Below 5000 metres" },
          ],
        },
      ],
      [
        {
          title: "Connectivity",
          open: true,
          rows: [
            { label: "HDMI in / out", value: "3 / 1" },
            { label: "DisplayPort in", value: "1" },
            { label: "USB-C (front)", value: "Video, audio, touch, network and 100W charging" },
            { label: "USB-C (side)", value: "Video, audio, touch and network" },
            { label: "USB-C (top)", value: "Data, for a top-mounted camera" },
            { label: "USB-C out", value: "Video, audio, touch and network" },
            { label: "USB-A 3.0", value: "4 (2 front, 2 side)" },
            { label: "USB-A 2.0", value: "3" },
            { label: "USB touch (type B)", value: "3" },
            { label: "LAN", value: "1 in, 1 out (RJ45)" },
            { label: "RS-232", value: "1" },
            { label: "OPS slot", value: "1 (Intel spec, 80-pin)" },
            { label: "WiFi", value: "IEEE 802.11a/b/g/n/ac/ax, 2 × 2 MIMO, 2.4 and 5 GHz (listed as hotspot only)" },
            { label: "Wireless adapter", value: "Wireless Adapter 2.0 + WAP" },
            { label: "Bluetooth", value: "5.2" },
            { label: "NFC reader / writer", value: "Integrated" },
            { label: "Proximity sensor", value: "Yes" },
            { label: "Wake-on-LAN", value: "Yes" },
            { label: "Camera", value: "Optional extra" },
          ],
        },
        {
          title: "Software & Features",
          rows: [
            { label: "Whiteboard software", value: "LYNX Whiteboard with online lesson planning" },
            {
              label: "Essential apps",
              value: "Whiteboard, Annotate, Timer, Media Players, Browser, PDF Reader, Screen Record, Spinner, Voting, Maths Tools",
            },
            { label: "Screen mirroring", value: "CleverShare, free for the life of the screen, with touch-back" },
            { label: "Digital signage", value: "CleverLive cloud signage" },
            { label: "Remote management", value: "MDM through Radix Technologies, one-year licence" },
            { label: "Other apps", value: "CleverLauncher, LynxShare, LynxCloud" },
            { label: "Platform compatibility", value: "Google Classroom, Microsoft 365" },
            { label: "Cloud storage", value: "OneDrive, Google Drive, LYNX Cloud" },
            {
              label: "Other features",
              value: "Room booking, email from the touchscreen, QR code, alerts and announcements",
            },
            { label: "User profiles", value: "Integrated account profiles with NFC profile loading" },
            { label: "Updates", value: "Over-the-air" },
          ],
        },
        {
          title: "Physical",
          rows: [
            {
              label: "Dimensions (W × H × D)",
              value: "1488 × 908 × 86mm (65″), 1709.06 × 1038.75 × 85.7mm (75″), 1957 × 1178.42 × 85.7mm (86″)",
            },
            {
              label: "Packed dimensions",
              value: "1628 × 208 × 1014mm (65″), 1863 × 225 × 1155mm (75″), 2110 × 225 × 1304mm (86″)",
            },
            { label: "Net weight", value: "37.90kg (65″), 50.25kg (75″), 63.90kg (86″)" },
            { label: "Packed weight", value: "46.45kg (65″), 63.60kg (75″), 80.35kg (86″)" },
            { label: "VESA mount", value: "600 × 400mm (65″), 800 × 400mm (75″), 800 × 600mm (86″)" },
          ],
        },
        {
          title: "Compliance & Warranty",
          rows: [
            { label: "Certifications", value: "CE, FCC, UL, Energy Star, EEC" },
            { label: "Warranty", value: "Terms vary by region; contact GS IT for the UAE term" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "IMPACT Lux: Frequently Asked Questions",
    highlightLast: 3,
    faqData: [
      {
        question: "Is the IMPACT Lux Google certified?",
        answer: "Yes. The IMPACT Lux is Google EDLA certified, which gives access to Google Play, Google Workspace and Microsoft 365 apps on the display itself. It is also compatible with Google Classroom.",
      },
      {
        question: "Which screen sizes are available?",
        answer: "There are three sizes: 65, 75 and 86 inch. Each one has a 4K UHD panel at 3840 × 2160. Net weight ranges from 37.90kg for the 65″ model to 63.90kg for the 86″ model, which is worth noting when planning wall mounting.",
      },
      {
        question: "How many people can write on the screen at once?",
        answer: "The screen supports 50 touch points with simultaneous writing and palm rejection. Two Super Cool Stylus 2.0 pens are included, and they carry separate pen identities with 3mm and 7mm tips.",
      },
      {
        question: "Can users load their own settings on the display?",
        answer: "Yes, through the integrated NFC reader. A user taps a card, fob or device to load their profile. Files stored in OneDrive, Google Drive and LYNX Cloud can also be opened on the display.",
      },
      {
        question: "Does the IMPACT Lux have a camera and microphone?",
        answer: "A microphone is built in, and a camera is an optional extra. The 8-array noise-cancelling microphone suits calls and lessons with remote participants, and the top USB-C port is provided for a top-mounted camera.",
      },
      {
        question: "What ports and wireless options does it have?",
        answer: "Video inputs include three HDMI ports and one DisplayPort, with one HDMI output. There are four USB-C ports, seven USB-A ports, three USB touch ports, LAN in and out, RS-232 and an OPS slot. Bluetooth 5.2, NFC and the Wireless Adapter 2.0 + WAP are also listed.",
      },
      {
        question: "Can a laptop charge from the display?",
        answer: "Yes. The front USB-C port charges a connected device at up to 100W. The same port also carries video, audio, touch and network data.",
      },
      {
        question: "How are the displays managed and updated?",
        answer: "IT teams use MDM remote management, and the datasheet lists a one-year licence through Radix Technologies. Firmware updates arrive over the air. CleverLive is also included for managing digital signage content from the cloud.",
      },
      {
        question: "What is needed to mount the display?",
        answer: "A VESA wall mount is needed, and none is listed in the box. The pattern is 600 × 400mm on the 65″, 800 × 400mm on the 75″ and 800 × 600mm on the 86″ model. GS IT can arrange installation, and warranty terms, which vary by region, can be confirmed at the same time.",
      },
      {
        question: "How does the IMPACT Lux compare with the IMPACT Lux 2?",
        answer: "The IMPACT Lux 2 is the newer model. Clevertouch lists Android 15, WiFi 6E and DC dimming for it. Both models offer Google EDLA certification, 50 touch points and two 20W front speakers with two 10W subwoofers.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Compare With Other\n Clevertouch Displays",
    highlightLast: 2,
    subhead: "Discover other interactive screens in the lineup to suit varying room layouts and presentation needs.",
    linkLabel: "View product",
    columns: 5,
    items: [
      {
        title: "IMPACT Lux 2",
        image: `${IMG}/clevertouch-impact-lux-2-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/impact-lux-2",
      },
      {
        title: "Clevertouch Edge",
        image: `${IMG}/clevertouch-edge-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/edge",
      },
      {
        title: "Pro Series 3",
        image: `${IMG}/clevertouch-pro-series-3-interactive-display-2.webp`,
        href: "/store/interactive-displays/clevertouch/pro-series-3",
      },
      {
        title: "CORE by Clevertouch",
        image: `${IMG}/core-by-clevertouch-interactive-display-4.webp`,
        href: "/store/interactive-displays/clevertouch/core",
      },
      {
        title: "LUX for Enterprise 2",
        image: `${IMG}/clevertouch-lux-for-enterprise-2-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/lux-for-enterprise-2",
      },
    ],
  },
  enquiry: ctEnquiry({
    tag: "Enquiry",
    heading: "Request Details on\n the Clevertouch IMPACT Lux",
    highlightLast: 4,
    text: "Send your details, and GS IT will follow up on sizes, availability and installation for your rooms.",
  }, ["65″", "75″", "86″"]),
};
