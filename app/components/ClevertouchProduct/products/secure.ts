import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { CT_IMG as IMG, CT_DATASHEETS as DS, ctCrumbs, ctSizes, ctHeroButtons, ctEnquiry } from "./shared";

// Generated from the Clevertouch handoff: pages/store/interactive-displays/clevertouch/secure/index.html
export const secure: LogitechProductData = {
  slug: "secure",
  seo: {
    title: "Clevertouch SECURE Interactive Display in Dubai | GS IT",
    description: "Clevertouch SECURE interactive display from GS IT in Dubai. A locked-down 4K touchscreen with WiFi and Bluetooth disabled, in 65, 75, 86 and 98 inch sizes.",
  },
  name: "Clevertouch SECURE",
  image: `${IMG}/front-view-of-the-clevertouch-secure-interactive-display.webp`,
  heroData: {
    crumbs: ctCrumbs("Clevertouch SECURE"),
    gallery: [
      {
        src: `${IMG}/front-view-of-the-clevertouch-secure-interactive-display.webp`,
        alt: "Front view of the Clevertouch SECURE interactive display",
      },
      {
        src: `${IMG}/angled-view-of-the-clevertouch-secure-interactive-display.webp`,
        alt: "Angled view of the Clevertouch SECURE interactive display",
      },
      {
        src: `${IMG}/clevertouch-secure-in-65-75-86-and-98-inch-sizes.webp`,
        alt: "Clevertouch SECURE in 65, 75, 86 and 98 inch sizes",
      },
    ],
    tag: "Interactive Display for Protected Environments",
    heading: "Clevertouch\n SECURE",
    highlightLast: 1,
    description: "Clevertouch SECURE is a 4K interactive display for government, defence, finance and emergency service environments, offered in four screen sizes.",
    keys: [
      { label: "Platform", value: "Android 14, LUX 14" },
      { label: "Memory", value: "16GB RAM, 128GB storage" },
      { label: "Touch", value: "50 points, ±1mm accuracy" },
      { label: "Sound", value: "2 × 25W + 20W subwoofer" },
    ],
    models: ctSizes(["65″", "75″", "86″", "98″"]),
    buttons: ctHeroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Locked Down by Design,\n Ready for Hands-On Teamwork",
    highlightLast: 4,
    subhead: "Clevertouch SECURE equips high-security workspaces for productive group sessions without compromising strict data protection.",
    data: [
      {
        icon: "<rect x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 10.5V7.5a4 4 0 0 1 8 0v3\"/><circle cx=\"12\" cy=\"15.5\" r=\"1.3\"/>",
        title: "Restricted Data Paths",
        description: "USB ports stay locked, files cannot be stored on the device, and its WiFi and Bluetooth radios remain off.",
        highlight: true,
      },
      {
        icon: "<rect x=\"3\" y=\"7\" width=\"18\" height=\"10\" rx=\"2\"/><path d=\"M7 12h.01M10 12h.01M13 12h.01M16.5 12h1\"/>",
        title: "20-Character Engineering PIN",
        description: "A 20-character PIN is required to open the engineering menu.",
      },
      {
        icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"11\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/><path d=\"M14 8.5h4M14 11h4\"/><rect x=\"6\" y=\"8\" width=\"5\" height=\"5\" rx=\".6\"/>",
        title: "Optional Windows OPS PC",
        description: "The 80-pin OPS slot accepts an optional Windows PC loaded with your own build and image.",
      },
      {
        icon: "<path d=\"M9 11V5.5a1.5 1.5 0 0 1 3 0V11\"/><path d=\"M12 10V8.5a1.5 1.5 0 0 1 3 0V11\"/><path d=\"M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L4.5 15.8a1.5 1.5 0 0 1 2.2-2L9 16\"/>",
        title: "50-Point Touch",
        description: "Fifty points register at once with ±1mm accuracy, and two styluses are included.",
      },
      {
        icon: "<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"2\"/><circle cx=\"12\" cy=\"14\" r=\"3.2\"/><circle cx=\"12\" cy=\"7.3\" r=\"1.3\"/>",
        title: "2.1 Channel Sound",
        description: "Two front-facing 25W bass-enhanced speakers pair with a 20W subwoofer.",
      },
      {
        icon: "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 3.5v17M3.5 12h17\"/><path d=\"M12 7.5l1.3 3.2 3.2 1.3-3.2 1.3L12 16.5l-1.3-3.2L7.5 12l3.2-1.3z\"/>",
        title: "NATO Codification",
        description: "NATO stock numbers on the 65″, 75″ and 86″ models simplify ordering through defence supply systems.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Focused Discussions,\n With Content Kept On Site",
    highlightLast: 5,
    paragraphs: [
      "Developed with high-security professionals, Clevertouch SECURE serves meeting rooms, training centres and shared workspaces. Presenters connect laptops by HDMI or USB-C and talk through plans on a 4K screen. The display also works with existing infrastructure and supports multi-site connectivity.",
    ],
    checks: [
      "An 8-microphone array picks up voices across a 180° angle at distances of up to 8m.",
      "The Super Glide glass has a 0mm air gap with anti-glare and anti-smudge treatment.",
      "Penetration testing by the Royal Air Force confirmed a highly secure design with strong configuration practices.",
      "A fanless design keeps operation quiet, and standby power stays below 0.5W.",
    ],
    image: `${IMG}/presenter-annotating-aerial-site-images-on-a-clevertouch.webp`,
    alt: "Presenter annotating aerial site images on a Clevertouch SECURE display during a briefing",
  },
  focusData: {
    tag: "Security",
    heading: "Backed by Certified Standards",
    highlightLast: 2,
    subhead: "Built for strict compliance, Clevertouch SECURE keeps your in-room collaboration isolated from external networks.",
    imageFit: "cover",
    data: [
      {
        image: `${IMG}/secure-whiteboard-annotations-over-aerial-site-images-on-a.webp`,
        alt: "SECURE Whiteboard annotations over aerial site images on a Clevertouch display",
        label: "Annotate",
        title: "SECURE Whiteboard",
        description: "The app and annotation overlay keep notes on screen, with no local saving or sharing.",
      },
      {
        image: `${IMG}/cyber-essentials-and-bsi-iso-9001-iso-14001-and-iso-iec.webp`,
        alt: "Cyber Essentials and BSI ISO 9001, ISO 14001 and ISO/IEC 27001 certification seals",
        label: "Certified",
        title: "ISO 27001 & Cyber Essentials",
        description: "Clevertouch holds ISO/IEC 27001 and Cyber Essentials, plus ISO 9001 and ISO 14001.",
      },
      {
        image: `${IMG}/a-laptop-screen-mirrored-on-a-clevertouch-display.webp`,
        alt: "A laptop screen mirrored on a Clevertouch display",
        label: "Share",
        title: "Local-Only Screen Sharing",
        description: "An optional hotspot module shares screens locally, with no internet pass-through.",
      },
    ],
    note: {
      title: "Trusted in High-Security Sites",
      text: "The UK Ministry of Defence, the NHS, the US Air Force and the Prison Service are among the organisations that have deployed Clevertouch SECURE.",
    },
  },
  packageData: {
    tag: "Package Content",
    heading: "What You Receive",
    highlightLast: 1,
    layout: "two",
    items: [
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"1.5\"/><path d=\"M8 21h8M12 17v4\"/>",
        text: "Clevertouch SECURE display",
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
        icon: "<rect x=\"4\" y=\"9\" width=\"10\" height=\"6\" rx=\"3\"/><path d=\"M14 12h3c2 0 3-1 3-3V5\"/><path d=\"M7 12h4\"/>",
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
      {
        icon: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>",
        text: "2 dual recognition styluses",
      },
      {
        icon: "<path d=\"M7 3h7l4 4v14H7z\"/><path d=\"M14 3v4h4M9.5 12h6M9.5 16h6\"/>",
        text: "User guide & quick install guide",
      },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Check the Numbers\n Before You Plan the Install",
    highlightLast: 5,
    subhead: "Mounting, power and port details help your installer confirm the right size and setup for each space.",
    datasheet: { text: "Download datasheet (PDF)", href: `${DS}/clevertouch-secure-datasheet.pdf` },
    columns: [
      [
        {
          title: "Display",
          open: true,
          rows: [
            { label: "Diagonal sizes", value: "65″, 75″, 86″ and 98″, all 4K" },
            { label: "Panel type", value: "VA (65″, 75″), IPS (86″), ADS LCD (98″); direct LED backlight on all sizes" },
            { label: "Resolution", value: "4K UHD, 3840 × 2160 at 60Hz" },
            { label: "Aspect ratio", value: "16:9" },
            { label: "Display colours", value: "1.07 billion (10-bit)" },
            { label: "Response time", value: "6.5ms" },
            { label: "Viewing angle", value: "178°" },
            { label: "Brightness", value: "450 cd/m²" },
            { label: "Contrast ratio", value: "5000:1 (65″), 5500:1 (75″), 1200:1 (86″, 98″)" },
            { label: "Dynamic contrast ratio", value: "6000:1" },
            { label: "NTSC", value: "72%" },
            { label: "DC dimming", value: "Yes, flicker-free" },
            { label: "Glass", value: "Heat-tempered, Mohs level 7; 3.2mm (65″, 75″, 86″), 4mm (98″)" },
            { label: "Surface", value: "Low parallax 0mm air gap, anti-glare and anti-smudge Super Glide Surface" },
            { label: "Life of screen", value: "50,000 hours minimum" },
            { label: "Anti-bacterial power button", value: "Yes" },
          ],
        },
        {
          title: "Touch & Writing",
          rows: [
            { label: "Writing technology", value: "High precision IR" },
            { label: "Continuous touch points", value: "50" },
            { label: "Touch resolution", value: "32768 × 32768px" },
            { label: "Touch response time", value: "≤2.5ms" },
            { label: "Touch accuracy", value: "±1mm" },
            { label: "Minimum object size", value: "2mm" },
            { label: "Touch tools", value: "Finger, passive pen, opaque objects" },
            { label: "Simultaneous writing", value: "Yes" },
            { label: "Pens included", value: "2 dual recognition styluses" },
            { label: "Pen identities", value: "2" },
            { label: "Pen tip diameter", value: "3mm / 7mm" },
            { label: "Pen & touch differentiation", value: "Yes" },
            { label: "Palm rejection", value: "Yes" },
            { label: "Annotation over any source", value: "Yes" },
            { label: "Pen holder", value: "Integrated magnetic pen holders" },
            { label: "Tracking rate", value: "≥1m/s" },
            { label: "Scan rate", value: "400Hz" },
            { label: "Touch compatibility", value: "Windows 10, Linux, Mac, Android, Chrome" },
            { label: "Gestures & edge swipes", value: "Supported on Windows; macOS (OSX) with an additional driver" },
          ],
        },
        {
          title: "Computing",
          rows: [
            { label: "Operating system", value: "Android 14" },
            { label: "System version", value: "LUX 14" },
            { label: "Interface", value: "Integrated LUX UI" },
            { label: "Main board", value: "RK3576" },
            { label: "CPU", value: "Quad-core A72 + quad-core A53" },
            { label: "GPU", value: "Mali-G52 MC3" },
            { label: "RAM", value: "16GB" },
            { label: "Internal storage", value: "128GB" },
            { label: "Expandable storage", value: "640GB" },
            { label: "Android resolution", value: "4K" },
            { label: "System architecture", value: "64-bit" },
          ],
        },
        {
          title: "Audio",
          rows: [
            { label: "Speakers", value: "2 × 25W dual front-facing, bass-enhanced, plus a 20W subwoofer" },
            { label: "Sound channel", value: "2.1" },
            { label: "Super wide sound", value: "Yes" },
            { label: "Microphone", value: "8-microphone line array" },
            { label: "Sound pickup", value: "180° angle, up to 8m" },
            { label: "Frequency domain", value: "32kHz" },
            { label: "Audio out", value: "Yes" },
            { label: "S/PDIF / fibre", value: "Yes" },
          ],
        },
        {
          title: "Power & Environment",
          rows: [
            { label: "Power requirements", value: "100–240V, 50/60Hz; 4.0A (65″, 75″), 5.0A (86″, 98″)" },
            { label: "Typical consumption", value: "73.88W (65″), 72.86W (75″), 91.89W (86″), 136.73W (98″)" },
            { label: "Standby consumption", value: "<0.5W" },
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
            { label: "HDMI in", value: "3 (HDMI 2.1)" },
            { label: "HDMI out", value: "1 (clones content to another display)" },
            {
              label: "USB-C",
              value: "2: 1 front (video, audio, touch, network and 65W charging), 1 side (video, audio, touch and network)",
            },
            { label: "USB-A 3.2", value: "4 (2 front, 2 side)" },
            { label: "USB-A 2.0", value: "1 (system upgrade)" },
            { label: "USB touch (type B)", value: "2 (USB 3.2)" },
            { label: "DisplayPort", value: "1" },
            { label: "VGA in", value: "1" },
            { label: "Audio in", value: "1" },
            { label: "Optical out", value: "1" },
            { label: "Headphone", value: "1 (3.5mm)" },
            { label: "RS-232", value: "1" },
            { label: "OPS slot", value: "1 (Intel spec, 80-pin)" },
            { label: "NFC reader / writer", value: "Integrated" },
            { label: "Hotspot module", value: "Optional" },
            { label: "Camera", value: "Optional extra" },
            { label: "Proximity sensor", value: "No" },
          ],
        },
        {
          title: "Security & Features",
          rows: [
            { label: "USB ports", value: "Locked out" },
            { label: "Local saving", value: "Disabled" },
            { label: "WiFi & Bluetooth", value: "Disabled" },
            { label: "Engineering menu", value: "20-character PIN" },
            {
              label: "Whiteboard",
              value: "SECURE Whiteboard app and annotation overlay tool, with no local saving or off-screen sharing",
            },
            {
              label: "Wireless sharing",
              value: "Local sharing through the optional hotspot module, with no internet pass-through",
            },
            { label: "Windows option", value: "Optional Windows OPS PC for your own build and image" },
            {
              label: "Penetration testing",
              value: "Tested by a high-security technical team within the Royal Air Force",
            },
            { label: "BYOM", value: "Yes" },
            { label: "H.264 + H.265", value: "Yes" },
            { label: "HD hardware encoding & decoding", value: "Yes" },
            { label: "Whiteboard annotation", value: "Yes" },
          ],
        },
        {
          title: "Physical",
          rows: [
            { label: "VESA mount", value: "600 × 400mm (65″), 800 × 400mm (75″), 800 × 600mm (86″, 98″)" },
            { label: "VESA screws", value: "M8 × 25mm" },
            {
              label: "Panel dimensions",
              value: "1488 × 908 × 86mm (65″), 1709.4 × 1031 × 85.5mm (75″), 1957 × 1171 × 97mm (86″), 2219.6 × 1318.4 × 89mm (98″)",
            },
            {
              label: "Packed dimensions",
              value: "1628 × 1014 × 185mm (65″), 1863 × 1155 × 225mm (75″), 2110 × 1304 × 225mm (86″), 2406 × 1485 × 280mm (98″)",
            },
            { label: "Net weight", value: "35.05kg (65″), 46.75kg (75″), 55.00kg (86″), 84.35kg (98″)" },
            { label: "Gross weight", value: "41.85kg (65″), 56.55kg (75″), 70.15kg (86″), 108.48kg (98″)" },
          ],
        },
        {
          title: "Compliance & Warranty",
          rows: [
            { label: "Regulatory certifications", value: "CE, FCC, UL, Energy Star, EEC" },
            { label: "Clevertouch certifications", value: "Cyber Essentials; BSI ISO 9001, ISO 14001 and ISO/IEC 27001" },
            { label: "NATO codification, 65″", value: "Product code 1541350, NSN 7025-991886639" },
            { label: "NATO codification, 75″", value: "Product code 1541351, NSN 7025-997074257" },
            { label: "NATO codification, 86″", value: "Product code 1541352, NSN 7025-999292338" },
            { label: "Warranty", value: "Up to 7 years onsite; term and upgrade options vary by region" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common Questions on SECURE",
    highlightLast: 2,
    faqData: [
      {
        question: "Where is Clevertouch SECURE typically used?",
        answer: "In environments where on-screen information must stay protected. Clevertouch names defence, finance, government and emergency services as its main sectors, with meeting rooms, training centres and secure workspaces as typical settings.",
      },
      {
        question: "Which sizes are available, and do they differ?",
        answer: "There are four 4K sizes: 65″, 75″, 86″ and 98″. The 65″ and 75″ use VA panels, the 86″ uses IPS and the 98″ uses ADS, so contrast ratios vary by size. Brightness is 450 cd/m² on all four.",
      },
      {
        question: "How do people present without WiFi on the display?",
        answer: "They connect by cable. SECURE has three HDMI 2.1 inputs, two USB-C ports that carry video, audio and touch, a DisplayPort and a VGA input. The front USB-C port can also charge a laptop at 65W.",
      },
      {
        question: "Can whiteboard notes be saved or exported?",
        answer: "No. The SECURE Whiteboard app and its annotation overlay are for writing and brainstorming on the screen only, and Clevertouch removes the ability to save notes locally or share them off the display.",
      },
      {
        question: "Can we install our own Windows build?",
        answer: "Yes, with the optional Windows OPS PC. It fits the Intel-spec 80-pin OPS slot, and your IT team can load its own build and image onto it. The OPS PC is purchased separately and is not part of the package.",
      },
      {
        question: "Which models have NATO stock numbers?",
        answer: "The 65″, 75″ and 86″ models do. Their NSNs are 7025-991886639, 7025-997074257 and 7025-999292338. Clevertouch does not list a NATO stock number for the 98″ model.",
      },
      {
        question: "Is a camera included?",
        answer: "No, Clevertouch lists the camera as an optional extra. The display does include an 8-microphone array, and GS IT can advise on a camera that suits your room.",
      },
      {
        question: "What operating system does SECURE run?",
        answer: "It runs Android 14 with the LUX 14 interface on an RK3576 board, with 16GB of RAM and 128GB of internal storage. Clevertouch also lists BYOM support and hardware video encoding and decoding.",
      },
      {
        question: "What should installers know about mounting?",
        answer: "Plan for VESA 600 × 400mm on the 65″, 800 × 400mm on the 75″ and 800 × 600mm on the 86″ and 98″, using M8 × 25mm screws. Net weight is 35.05kg for the 65″ and 84.35kg for the 98″.",
      },
      {
        question: "What warranty comes with Clevertouch SECURE?",
        answer: "Clevertouch offers up to seven years of onsite warranty. The exact term and upgrade options depend on the region, so GS IT will confirm the cover that applies to your order.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Explore Other Clevertouch Displays",
    highlightLast: 2,
    subhead: "Check out other Clevertouch models so you can select the best display for each room in your building.",
    linkLabel: "View product",
    columns: 5,
    items: [
      {
        title: "Pro Series 3",
        image: `${IMG}/pro-series-3-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/pro-series-3",
      },
      {
        title: "CORE by Clevertouch",
        image: `${IMG}/core-by-clevertouch-interactive-display-2.webp`,
        href: "/store/interactive-displays/clevertouch/core",
      },
      {
        title: "IMPACT Lux 2",
        image: `${IMG}/impact-lux-2-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/impact-lux-2",
      },
      {
        title: "LUX for Enterprise 2",
        image: `${IMG}/lux-for-enterprise-2-interactive-display.webp`,
        href: "/store/interactive-displays/clevertouch/lux-for-enterprise-2",
      },
      {
        title: "Clevertouch Edge",
        image: `${IMG}/clevertouch-edge-interactive-display-3.webp`,
        href: "/store/interactive-displays/clevertouch/edge",
      },
    ],
  },
  enquiry: ctEnquiry({
    tag: "Enquiry",
    heading: "Planning a Secure Setup?",
    highlightLast: 2,
    text: "Share a few details, and GS IT will get in touch to discuss sizes, configuration options and delivery for your site.",
  }, ["65″", "75″", "86″", "98″"]),
};
