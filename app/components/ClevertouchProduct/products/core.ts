import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { CT_IMG as IMG, CT_DATASHEETS as DS, ctCrumbs, ctSizes, ctHeroButtons, ctEnquiry } from "./shared";

// Generated from the Clevertouch handoff: pages/store/interactive-displays/clevertouch/core/index.html
export const core: LogitechProductData = {
  slug: "core",
  seo: {
    title: "CORE by Clevertouch Interactive Display in Dubai | GS IT",
    description: "CORE by Clevertouch interactive display from GS IT in Dubai. Google EDLA certified, Android 16, 4K UHD and 50 touch points in 65, 75 and 86 inch sizes.",
  },
  name: "CORE by Clevertouch",
  image: `${IMG}/front-view-of-the-core-by-clevertouch-interactive-display.webp`,
  heroData: {
    crumbs: ctCrumbs("CORE by Clevertouch"),
    gallery: [
      {
        src: `${IMG}/front-view-of-the-core-by-clevertouch-interactive-display.webp`,
        alt: "Front view of the CORE by Clevertouch interactive display",
      },
      {
        src: `${IMG}/core-by-clevertouch-in-65-75-and-86-inch-sizes.webp`,
        alt: "CORE by Clevertouch in 65, 75 and 86 inch sizes",
      },
      {
        src: `${IMG}/google-edla-certified-clevertouch-display-showing-google.webp`,
        alt: "Google EDLA certified Clevertouch display showing Google Classroom",
      },
    ],
    tag: "Interactive Display for Classrooms & Meeting Rooms",
    heading: "{{CORE}} by Clevertouch",
    highlightLast: 0,
    description: "CORE is the affordable 4K model in the Clevertouch range, bringing digital whiteboarding, wireless casting and device management together on one screen.",
    keys: [
      { label: "Platform", value: "Android 16, Google EDLA" },
      { label: "Touch", value: "50 touch points" },
      { label: "Memory", value: "8GB RAM, 64GB storage" },
      { label: "Wireless", value: "WiFi 6, Bluetooth 5.4" },
    ],
    models: ctSizes(["65″", "75″", "86″"]),
    buttons: ctHeroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Smooth Touch &\n Steady Performance",
    highlightLast: 2,
    subhead: "CORE pairs everyday performance with a precise writing surface. Familiar Google and Microsoft apps open directly on the screen.",
    data: [
      {
        icon: "<path d=\"M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
        title: "Google EDLA Certified",
        description: "Google Play and Microsoft 365 apps run directly on the display without a connected computer.",
        highlight: true,
      },
      {
        icon: "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.5\" y=\"9.5\" width=\"5\" height=\"5\" rx=\".5\"/><path d=\"M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3\"/>",
        title: "8-Core Processing",
        description: "An RK3576 processor with triple-core graphics handles floating windows and split-screen work.",
      },
      {
        icon: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>",
        title: "Super Glide Surface",
        description: "Tempered glass with a low-parallax 1mm air gap gives accurate writing and resists glare and smudges.",
      },
      {
        icon: "<path d=\"M9 11V5.5a1.5 1.5 0 0 1 3 0V11\"/><path d=\"M12 10V8.5a1.5 1.5 0 0 1 3 0V11\"/><path d=\"M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L4.5 15.8a1.5 1.5 0 0 1 2.2-2L9 16\"/>",
        title: "50-Point Touch",
        description: "Up to 50 touch points let several people write, draw and interact on the screen together.",
      },
      {
        icon: "<path d=\"M4 9h4l5-4v14l-5-4H4z\"/><path d=\"M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12\"/>",
        title: "Front-Facing Sound",
        description: "Two 20W bass-enhanced speakers face forward, so audio carries clearly across the room.",
      },
      {
        icon: "<path d=\"M2.5 9a14 14 0 0 1 19 0\"/><path d=\"M5.5 12.5a9.5 9.5 0 0 1 13 0\"/><path d=\"M8.7 15.8a5 5 0 0 1 6.6 0\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>",
        title: "WiFi 6 & Bluetooth 5.4",
        description: "Onboard WiFi 6 provides wireless access, and Bluetooth 5.4 pairs compatible devices.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Your Collaborative Sessions\n on a Simple Interface",
    highlightLast: 4,
    paragraphs: [
      "CORE by Clevertouch runs Android 16 with the Clevertouch LUX interface. Presenters can open cloud files, write on a digital whiteboard and cast from a phone or laptop without connecting a computer, which makes it a practical choice for classrooms, lecture halls, meeting rooms and training spaces.",
    ],
    checks: [
      "Google EDLA certification gives direct access to the Google Play Store and certified apps.",
      "Video conferencing apps such as Microsoft Teams, Google Meet and Zoom are supported.",
      "Floating windows and split-screen let users work across several apps at once.",
      "Standby power use stays at 0.5W or less, and the fanless design runs quietly.",
    ],
    image: `${IMG}/presenter-sharing-slides-on-a-core-by-clevertouch-display.webp`,
    alt: "Presenter sharing slides on a CORE by Clevertouch display in a meeting room",
  },
  focusData: {
    tag: "Software",
    heading: "Four Clevertouch Apps,\n Included at No Extra Cost",
    highlightLast: 5,
    subhead: "CORE arrives ready with integrated Clevertouch applications and Google Play support to simplify daily presenting and management.",
    imageFit: "cover",
    columns: 4,
    data: [
      {
        image: `${IMG}/lynx-whiteboard-activity-on-a-clevertouch-display.webp`,
        alt: "LYNX Whiteboard activity on a Clevertouch display",
        label: "Create",
        title: "LYNX Whiteboard",
        description: "Users create and share sessions in real time.",
      },
      {
        image: `${IMG}/clevershare-app-on-a-laptop-and-a-phone.webp`,
        alt: "CleverShare app on a laptop and a phone",
        label: "Share",
        title: "CleverShare",
        description: "Devices connect by entering the code shown on the screen.",
      },
      {
        image: `${IMG}/cleverlive-content-editor-on-a-laptop.webp`,
        alt: "CleverLive content editor on a laptop",
        label: "Communicate",
        title: "CleverLive",
        description: "Messages and alerts reach connected screens.",
      },
      {
        image: `${IMG}/clevermdm-dashboard-on-a-laptop.webp`,
        alt: "CleverMDM dashboard on a laptop",
        label: "Manage",
        title: "CleverMDM",
        description: "IT teams control, update and troubleshoot displays remotely.",
      },
    ],
    note: {
      title: "Touch Control for Connected Devices",
      text: "With a USB-C or USB touch connection, the screen can control a connected computer running Windows, Android, Linux, Mac OS X or Chrome.",
    },
  },
  packageData: {
    tag: "Package Content",
    heading: "What Comes in the Box",
    highlightLast: 3,
    layout: "two",
    items: [
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"1.5\"/><path d=\"M8 21h8M12 17v4\"/>",
        text: "CORE by Clevertouch display",
      },
      {
        icon: "<path d=\"M4 20c0-6 4-6 8-8s8-2 8-8\"/><rect x=\"2\" y=\"18\" width=\"4\" height=\"4\" rx=\"1\"/><rect x=\"18\" y=\"2\" width=\"4\" height=\"4\" rx=\"1\"/>",
        text: "3m HDMI cable",
      },
      {
        icon: "<path d=\"M4 20c0-6 4-6 8-8s8-2 8-8\"/><rect x=\"2\" y=\"18\" width=\"4\" height=\"4\" rx=\"1\"/><rect x=\"18\" y=\"2\" width=\"4\" height=\"4\" rx=\"1\"/>",
        text: "3m USB cable (A-B)",
      },
      {
        icon: "<path d=\"M4 20c0-6 4-6 8-8s8-2 8-8\"/><rect x=\"2\" y=\"18\" width=\"4\" height=\"4\" rx=\"1\"/><rect x=\"18\" y=\"2\" width=\"4\" height=\"4\" rx=\"1\"/>",
        text: "1.5m USB-C cable",
      },
      {
        icon: "<path d=\"M9 3v5M15 3v5M7 8h10v4a5 5 0 0 1-10 0z\"/><path d=\"M12 17v4\"/>",
        text: "3m regional power cable",
      },
      {
        icon: "<rect x=\"8\" y=\"2\" width=\"8\" height=\"20\" rx=\"3\"/><circle cx=\"12\" cy=\"7\" r=\"1.5\"/><path d=\"M10.5 12h3M10.5 15h3\"/>",
        text: "Remote control & 2 batteries",
      },
      { icon: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/>", text: "2 dual recognition styluses" },
      {
        icon: "<path d=\"M7 3h7l4 4v14H7z\"/><path d=\"M14 3v4h4M9.5 12h6M9.5 16h6\"/>",
        text: "User guide & quick install guide",
      },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Measurements, Ports\n & Performance in Detail",
    highlightLast: 4,
    subhead: "Use these figures to check wall space, mounting, connections and power needs before you order.",
    datasheet: { text: "Download datasheet (PDF)", href: `${DS}/core-by-clevertouch-datasheet.pdf` },
    columns: [
      [
        {
          title: "Display",
          open: true,
          rows: [
            { label: "Diagonal sizes", value: "65″ 4K, 75″ 4K, 86″ 4K" },
            { label: "Screen type", value: "TFT LCD with direct LED backlight" },
            { label: "Resolution", value: "3840 × 2160" },
            { label: "Refresh rate", value: "60Hz" },
            { label: "Aspect ratio", value: "16:9" },
            { label: "Display colours", value: "1.07 billion (8-bit + FRC)" },
            { label: "Response time", value: "6.5ms" },
            { label: "Viewing angle", value: "178°" },
            { label: "Brightness with glass", value: "400 cd/m² typical, 350 cd/m² minimum" },
            { label: "NTSC", value: "72%" },
            { label: "Glass", value: "Heat-tempered, Mohs level 7, 3.2mm thick" },
            { label: "Surface", value: "Low parallax 1mm air gap, anti-glare and anti-smudge Super Glide Surface" },
            { label: "Life of screen", value: "50,000 hours" },
          ],
        },
        {
          title: "Touch & Writing",
          rows: [
            { label: "Writing technology", value: "High precision IR" },
            { label: "Continuous touch points", value: "50" },
            { label: "Touch accuracy", value: "±2mm" },
            { label: "Minimum object size", value: "2mm" },
            { label: "Touch tools", value: "Finger, passive pen, opaque objects" },
            { label: "Pens included", value: "2 dual recognition styluses" },
            { label: "Pen holder", value: "Integrated magnetic pen holders" },
            { label: "Touch compatibility", value: "Windows, Android, Linux, Mac OS X, Chrome" },
          ],
        },
        {
          title: "Computing",
          rows: [
            { label: "Operating system", value: "Android 16" },
            { label: "Google certification", value: "EDLA (Enterprise Device Licence Agreement)" },
            { label: "Google Play Store", value: "Yes, certified access" },
            { label: "Video conferencing apps", value: "Supported, for example Microsoft Teams, Google Meet and Zoom" },
            { label: "Interface", value: "Integrated LUX UI" },
            { label: "Main board", value: "Rockchip RK3576 (SoC)" },
            { label: "CPU", value: "8-core (4 × A72 + 4 × A53)" },
            { label: "GPU", value: "Mali-G52 MC3" },
            { label: "RAM", value: "8GB" },
            { label: "Internal storage", value: "64GB" },
            { label: "Expandable storage", value: "Yes" },
            { label: "Android resolution", value: "4K" },
            { label: "System architecture", value: "64-bit" },
          ],
        },
        {
          title: "Audio",
          rows: [
            { label: "Speakers", value: "2 × 20W dual front-facing, bass-enhanced" },
            { label: "Sound channels", value: "2" },
            { label: "Audio out", value: "Yes" },
            { label: "S/PDIF / fibre", value: "Yes" },
          ],
        },
        {
          title: "Power & Environment",
          rows: [
            { label: "Power requirements", value: "100–240V, 50/60Hz" },
            { label: "Standby consumption", value: "≤0.5W" },
            { label: "Fanless design", value: "Yes, ultra quiet" },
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
            { label: "HDMI in", value: "3 (HDMI 2.0; ARC on HDMI 1; CEC on HDMI 2 and HDMI 3)" },
            { label: "HDMI out", value: "1" },
            { label: "USB-C", value: "1 front (video, audio, touch and data); 65W charging without OPS, 5W with OPS" },
            {
              label: "USB-A 3.0",
              value: "3 (2 front on the OPS channel with channel switching; 1 rear on the Android channel)",
            },
            { label: "USB 2.0", value: "1 rear" },
            { label: "USB touch (type B)", value: "2 (1 front, 1 rear)" },
            { label: "LAN in (RJ45)", value: "1 (1000Mbps on Android, 100Mbps on OPS)" },
            { label: "RS-232", value: "1" },
            { label: "Audio in", value: "1 (3.5mm jack)" },
            { label: "OPS slot", value: "1 (Intel spec, 80-pin)" },
            { label: "WiFi", value: "Onboard WiFi 6" },
            { label: "Bluetooth", value: "5.4" },
            { label: "Wake-on-LAN", value: "Yes" },
          ],
        },
        {
          title: "Built-In Apps & Features",
          rows: [
            { label: "Clevertouch apps", value: "LYNX Whiteboard, CleverShare, CleverLive, CleverMDM" },
            { label: "Lesson planning", value: "LYNX app with online lesson planning" },
            { label: "Handwriting recognition", value: "Yes, with LYNX Pro" },
            { label: "Google apps", value: "Google Drive, Docs, Sheets, Slides, Google Classroom" },
            { label: "Microsoft apps", value: "Teams, Word, PowerPoint" },
            { label: "App store", value: "Google Play Store" },
            { label: "Floating windows", value: "Unlimited, resizable" },
            { label: "Split screen", value: "Yes" },
            { label: "Screen sharing", value: "CleverShare app for Android, Windows, iOS and Chrome devices" },
          ],
        },
        {
          title: "Physical",
          rows: [
            { label: "VESA mount", value: "600 × 400mm (65″), 800 × 400mm (75″), 800 × 600mm (86″)" },
            {
              label: "Panel dimensions",
              value: "1491 × 898.5 × 99.1mm (65″), 1712 × 1022 × 99.6mm (75″), 1957 × 1159.9 × 98.6mm (86″)",
            },
            { label: "Net weight", value: "28.51kg (65″), 40.3kg (75″), 50.42kg (86″)" },
            {
              label: "Packed dimensions",
              value: "1628 × 185 × 1014mm (65″), 1863 × 185 × 1155mm (75″), 2110 × 185 × 1291mm (86″)",
            },
            { label: "Packed weight", value: "38.2kg (65″), 53.9kg (75″), 66.3kg (86″)" },
          ],
        },
        {
          title: "Compliance & Warranty",
          rows: [
            { label: "Regulatory certifications", value: "CE, FCC, UL, Energy Star, EEC" },
            { label: "Clevertouch certifications", value: "Cyber Essentials; BSI ISO 9001, ISO 14001 and ISO 27001" },
            { label: "Warranty", value: "Term and upgrade options vary by region; contact GS IT for UAE cover" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Choosing CORE: Your Questions Answered",
    highlightLast: 3,
    faqData: [
      {
        question: "Who is CORE by Clevertouch designed for?",
        answer: "CORE suits schools, universities, businesses and hospitality venues. Clevertouch lists education, higher education, enterprise and hospitality as its target environments, with uses that range across teaching, presentations, staff training and internal communication.",
      },
      {
        question: "Is CORE by Clevertouch Google certified?",
        answer: "Yes, CORE is Google EDLA certified. This gives direct access to the Google Play Store and certified apps. According to Clevertouch, EDLA devices also offer security features such as password protection, data encryption and the option to remotely wipe or lock a lost device.",
      },
      {
        question: "Can Microsoft 365 and Google Workspace run on the display?",
        answer: "Yes. Word, PowerPoint, Teams, Google Drive, Docs, Sheets and Slides can all be used directly on the screen. Users can open and edit their work without connecting a laptop or PC.",
      },
      {
        question: "Does CORE have a built-in camera?",
        answer: "No camera is listed in the CORE datasheet or included in the box. The display supports video conferencing apps such as Microsoft Teams, Google Meet and Zoom, so an external camera is needed for video calls. GS IT can recommend a compatible option.",
      },
      {
        question: "How many people can use the screen at the same time?",
        answer: "Up to 50 touch points are supported, so several people can write or interact at once. Two dual recognition styluses come in the box, and the IR touch frame also responds to fingers, passive pens and other opaque objects.",
      },
      {
        question: "Which ports and wireless options does CORE have?",
        answer: "CORE has three HDMI inputs, one HDMI output and a front USB-C port. It adds three USB-A 3.0 ports, one USB 2.0 port, two USB touch ports, LAN, RS-232, audio in and S/PDIF out. Wireless connections use onboard WiFi 6 and Bluetooth 5.4.",
      },
      {
        question: "Can a slot-in PC be added to CORE?",
        answer: "Yes, through the Intel-spec 80-pin OPS slot. The OPS module is not part of the package. With a module fitted, USB-C charging drops from 65W to 5W, and the LAN port runs at 100Mbps on the OPS channel.",
      },
      {
        question: "How do IT teams manage several CORE displays?",
        answer: "They use CleverMDM, which is included at no extra cost. It lets IT staff control, update and troubleshoot Clevertouch screens remotely, so apps and settings can be kept current without visiting each room.",
      },
      {
        question: "What mounting and weight details should installers plan for?",
        answer: "CORE uses VESA 600 × 400mm on the 65″ model, 800 × 400mm on the 75″ and 800 × 600mm on the 86″. Net weights are 28.51kg, 40.3kg and 50.42kg. A wall mount is not in the box, and GS IT can arrange installation.",
      },
      {
        question: "What warranty comes with CORE by Clevertouch?",
        answer: "CORE is covered by a Clevertouch warranty whose term and upgrade options vary by region. Contact GS IT to confirm the cover that applies to orders in the UAE.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Explore Other Displays\n in the Clevertouch Range",
    highlightLast: 4,
    subhead: "Each model in the Clevertouch portfolio brings a distinct set of capabilities suited to your specific technical priorities.",
    linkLabel: "View product",
    columns: 5,
    items: [
      {
        title: "Pro Series 3",
        image: `${IMG}/clevertouch-pro-series-3-interactive-display-2.webp`,
        href: "/store/interactive-displays/clevertouch/pro-series-3",
      },
      {
        title: "IMPACT Lux 2",
        image: `${IMG}/clevertouch-impact-lux-2-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/impact-lux-2",
      },
      {
        title: "LUX for Enterprise 2",
        image: `${IMG}/clevertouch-lux-for-enterprise-2-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/lux-for-enterprise-2",
      },
      {
        title: "Clevertouch Edge",
        image: `${IMG}/clevertouch-edge-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/edge",
      },
      {
        title: "Clevertouch SECURE",
        image: `${IMG}/clevertouch-secure-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/secure",
      },
    ],
  },
  enquiry: ctEnquiry({
    tag: "Enquiry",
    heading: "Start Your CORE Project\n With Guidance From GS IT",
    highlightLast: 5,
    text: "Tell us about your rooms, and GS IT will follow up on size options, availability, installation and training.",
  }, ["65″", "75″", "86″"]),
};
