import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { OS_IMG as IMG, OS_DATASHEETS as DS, osLedCrumbs, osHeroButtons, osEnquiry } from "./shared";

// Generated from the OneScreen handoff: store/led-video-walls/onescreen/led-digital-poster.html
export const ledDigitalPoster: LogitechProductData = {
  slug: "led-digital-poster",
  seo: {
    title: "OneScreen LED Digital Poster in Dubai, 70.5″ COB | GS IT",
    description: "OneScreen LED Digital Poster from GS IT in Dubai. A 70.5 inch COB LED poster on wheels with 1000 nits, Wi-Fi and LAN content, cascading up to six units.",
  },
  name: "OneScreen LED Digital Poster",
  image: `${IMG}/led-digital-poster.jpg`,
  heroData: {
    crumbs: osLedCrumbs("LED Digital Poster"),
    gallery: [
      { src: `${IMG}/led-digital-poster.jpg`, alt: "OneScreen LED Digital Poster on its wheeled base, front view" },
      { src: `${IMG}/angled-view-of-the-onescreen-led-digital-poster.jpg`, alt: "Angled view of the OneScreen LED Digital Poster" },
      { src: `${IMG}/rear-of-the-onescreen-led-digital-poster.jpg`, alt: "Rear of the OneScreen LED Digital Poster" },
    ],
    tag: "Mobile Signage Display",
    heading: "OneScreen LED Digital Poster",
    highlightLast: 3,
    description: "Bright, portable and easy to update, the Digital Poster brings signage to entrances, corridors and retail floors.",
    keys: [
      { label: "Size", value: "70.5″" },
      { label: "Pixel pitch", value: "1.875 mm" },
      { label: "Brightness", value: "1000 nits" },
      { label: "Resolution", value: "320 × 900" },
      { label: "Display depth", value: "30 mm (1.2″)" },
      { label: "Weight", value: "99.2 lbs" },
    ],
    buttons: osHeroButtons,
    datasheet: { text: "Download datasheet, Business (PDF)", href: `${DS}/OneScreen_LED_Digital_Poster_Business_Data_Sheet.pdf` },
  },
  featuresData: {
    tag: "Features",
    heading: "Slim, Bright\n & Easy to Reposition",
    highlightLast: 3,
    subhead: "Each poster stands alone at a doorway or joins neighboring units to create a larger display.",
    data: [
      {
        icon: "<rect x=\"4\" y=\"3\" width=\"16\" height=\"5\" rx=\"1\"/><rect x=\"4\" y=\"10\" width=\"16\" height=\"5\" rx=\"1\"/><rect x=\"4\" y=\"17\" width=\"16\" height=\"4\" rx=\"1\"/>",
        title: "Cascade Into a Wall",
        description: "Up to six adjacent Posters connect to form one larger video wall display.",
      },
      {
        icon: "<path d=\"M3 17 17 3l4 4L7 21z\"/><path d=\"m7 13 2 2M10 10l2 2M13 7l2 2\"/>",
        title: "Ultra-Thin Display",
        description: "The 30 mm display area rides on a wheeled base for quick repositioning.",
      },
      {
        icon: "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z\"/>",
        title: "Front Maintenance",
        description: "Key components can be replaced from the front of the poster.",
      },
      {
        icon: "<path d=\"M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
        title: "Sealed COB Surface",
        description: "Epoxy-sealed COB resists dust, damp, abrasion, collision, static and oxidation.",
      },
      {
        icon: "<path d=\"M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
        title: "Wide Viewing Angle",
        description: "Flip-chip COB gives a 170° viewing angle horizontally and vertically.",
      },
      {
        icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>",
        title: "Wi-Fi, LAN or USB Setup",
        description: "Configuration runs over Wi-Fi, a LAN cable or USB, and cables can be connected while the poster is running.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Delivered Pre-Assembled",
    highlightLast: 1,
    paragraphs: [
      "The LED Digital Poster arrives pre-assembled and suits commercial and public spaces. A built-in quad-core controller plays the content, and staff push updates wirelessly from a PC or the mobile app.",
    ],
    checks: [
      "Inputs include one RJ45, one USB 3.0, two USB OTG and two HDMI ports.",
      "4K video decoding handles MPEG, WMV, MKV, TS and FLV files.",
      "Widgets cover weather, timers, RSS feeds, webpages, clocks and streaming media.",
      "Power draw peaks at 550 W, with an average of 183 W or less.",
    ],
    image: `${IMG}/angled-view-of-the-onescreen-led-digital-poster.jpg`,
    imageMaxHeight: 514,
    alt: "OneScreen LED Digital Poster, angled view",
  },
  focusData: {
    tag: "Software",
    heading: "Manage Content\n on a Phone, PC or Cloud",
    highlightLast: 5,
    subhead: "Signage and device management software comes with the poster, so teams can update screens from a PC, a phone or the cloud.",
    imageFit: "cover",
    data: [
      {
        image: `${IMG}/signage-content-being-edited-on-a-laptop-beside-a-onescreen-led.jpg`,
        alt: "Signage content being edited on a laptop beside a OneScreen LED Digital Poster",
        title: "Content Management",
        description: "Staff build content, set up playlists and schedules, then push updates wirelessly from a PC or the mobile app.",
      },
      {
        image: `${IMG}/led-wall-android-home-screen-with-eshare-cloud-studio.jpg`,
        alt: "OneScreen LED onboard Android controller home screen",
        title: "Device Management",
        description: "Power on, reboot and software updates run remotely, without a visit to the poster.",
      },
      {
        image: `${IMG}/phone-streaming-an-image-to-a-onescreen-led-digital-poster.jpg`,
        alt: "Phone streaming an image to a OneScreen LED Digital Poster",
        title: "Wired or Wireless Streaming",
        description: "Content streams to the poster from your input devices over a wired or wireless connection.",
      },
    ],
  },
  packageData: {
    tag: "Package Content",
    heading: "Inside the\n Poster Delivery",
    highlightLast: 2,
    items: [
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
        text: "Pre-assembled LED poster",
      },
      {
        icon: "<rect x=\"4\" y=\"5\" width=\"16\" height=\"16\" rx=\"2\"/><path d=\"M4 10h16M9 3v4M15 3v4\"/>",
        text: "Content management software",
      },
      {
        icon: "<path d=\"M21 12a9 9 0 1 1-3-6.7\"/><path d=\"M21 4v5h-5\"/>",
        text: "Subscription purchase (optional)",
      },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Display, Power\n & Setup Details",
    highlightLast: 3,
    subhead: "The education and business versions share the specifications shown here.",
    // The handoff offers both datasheets from one menu; this field takes one, the Business sheet sits in the hero
    datasheet: { text: "Download datasheet, Education (PDF)", href: `${DS}/OneScreen_LED_Digital_Poster_Education_Data_Sheet.pdf` },
    columns: [
      [
        {
          title: "Display",
          open: true,
          rows: [
            { label: "Model", value: "LED Digital Poster 1.87 mm" },
            { label: "Diagonal length", value: "70.5″" },
            { label: "Pixel pitch", value: "1.875 mm" },
            { label: "Display size", value: "23.6″ x 66.4″" },
            { label: "Resolution", value: "320 x 900" },
            { label: "LED type", value: "COB (Chip-on-Board, flip-chip)" },
            { label: "Brightness", value: "1000 nits" },
            { label: "Refresh rate", value: "3840–7680 Hz" },
            { label: "Grayscale", value: "14–16 bit" },
            { label: "Viewing angle", value: "170°/170° (horizontal / vertical)" },
          ],
        },
        {
          title: "Physical",
          rows: [
            { label: "Overall size (W x H x D)", value: "24.0″ x 71.1″ x 19.7″" },
            { label: "Weight", value: "99.2 lbs" },
            { label: "Installation type", value: "Base stand, bracket stand, hanging or wall mounting" },
            { label: "Maintenance type", value: "Front access" },
            { label: "Operating temperature / humidity", value: "14°F – 104°F / 10% – 80% RH, non-condensing" },
          ],
        },
        {
          title: "Power",
          rows: [
            { label: "Input voltage", value: "100–240 VAC 50/60 Hz" },
            { label: "Power consumption (max / average)", value: "≤550 W / ≤183 W" },
          ],
        },
      ],
      [
        {
          title: "Controller",
          open: true,
          rows: [
            { label: "CPU", value: "Quad-core ARM A55 processor @ 1.8 GHz" },
            { label: "Storage", value: "32 GB" },
            { label: "RAM", value: "1 GB" },
            { label: "Video decoding", value: "Supports 4K video decoding" },
            { label: "Connectivity", value: "LAN, Wi-Fi" },
            { label: "Input ports", value: "1x RJ45, 1x USB 3.0 OTG, 2x HDMI" },
            {
              label: "Supported media",
              value: "MPEG-1, MPEG-2, MPEG-4, WMV, MKV, TS and FLV video; MP3 audio; JPG, JPEG, BMP, PNG and GIF images",
            },
          ],
        },
        {
          title: "Software & Support",
          rows: [
            { label: "Device management", value: "Manage and configure through a PC, smartphone or cloud-based software" },
            {
              label: "Content management",
              value: "Create content, set up playlists, schedule and wirelessly push content from a PC or the mobile app",
            },
            {
              label: "Widgets and content types",
              value: "Weather, timer, RSS feeds, webpage, video, image, text, digital clock and streaming media",
            },
            { label: "Device control", value: "Power on, reboot and update through the provided software" },
            { label: "Cascading", value: "Connect up to six adjacent Posters into a larger video wall display" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common Questions on\n OneScreen LED Digital Poster",
    highlightLast: 4,
    faqData: [
      {
        question: "How many Posters can be linked together?",
        answer: "Up to six adjacent Posters cascade into a larger video wall display. A single unit can serve a doorway, and the same posters can later be grouped for an event or a launch.",
      },
      {
        question: "Is the LED Digital Poster easy to move?",
        answer: "Yes. The poster rolls on a wheeled base, weighs 99.2 lbs and has a display area only 30 mm deep. Staff can move it between an entrance, a corridor and an event space as the day changes.",
      },
      {
        question: "How is content updated on the Poster?",
        answer: "Staff create content, set schedules and push it wirelessly through a PC or the mobile app. Cloud control lets updates go out from any location, and widgets add weather, clocks and RSS feeds to a layout. Should you need artwork for the screen, the GS IT team can prepare it in your brand style.",
      },
      {
        question: "What media formats does it play?",
        answer: "MPEG-1, MPEG-2, MPEG-4, WMV, MKV, TS and FLV video play on it, along with MP3 audio and JPG, JPEG, BMP, PNG and GIF images. The controller also decodes 4K video.",
      },
      {
        question: "Can the Poster be wall-mounted?",
        answer: "Base stand, bracket stand, hanging and wall mounting are all supported. GS IT can advise which type suits the site and handle the installation, including fixings for wall or ceiling mounting.",
      },
      {
        question: "How bright is the LED Digital Poster?",
        answer: "1000 nits, with a 3840–7680 Hz refresh rate and 14–16 bit grayscale. The flip-chip COB surface also gives a 170° viewing angle, so passers-by see the content clearly from the side.",
      },
      {
        question: "How much power does the Poster use?",
        answer: "Maximum draw is 550 W or less, and average draw is 183 W or less, on a 100–240 VAC supply.",
      },
      {
        question: "What ports does the Poster have?",
        answer: "Two HDMI inputs, one USB 3.0 port, two USB OTG ports and one RJ45 port are built in. Wi-Fi and LAN carry networked content, and setup also works over USB.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Pair It With\n Other OneScreen Displays",
    highlightLast: 3,
    subhead: "Larger LED walls and portable touchscreens extend signage across a building.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "LED All-in-One",
        text: "Fixed or mobile COB walls reach 217″.",
        image: `${IMG}/led-all-in-one-video-wall.jpg`,
        href: "/store/led-video-walls/onescreen/led-all-in-one",
      },
      {
        title: "LED Foldable",
        text: "A 110″ or 138″ wall folds away.",
        image: `${IMG}/led-foldable-video-wall.jpg`,
        href: "/store/led-video-walls/onescreen/led-foldable",
      },
      {
        title: "LED Modular",
        text: "Walls are sized to the site.",
        image: `${IMG}/led-modular-video-wall-module.jpg`,
        href: "/store/led-video-walls/onescreen/led-modular",
      },
      {
        title: "Wandr",
        text: "A 32″ touchscreen rolls on wheels.",
        image: `${IMG}/wandr-portable-touchscreen-on-its-stand.jpg`,
        href: "/store/interactive-displays/onescreen/wandr",
      },
    ],
  },
  enquiry: osEnquiry({
    tag: "Enquiry",
    heading: "Bring Posters to Your Venue",
    highlightLast: 3,
    text: "Share your entrances and walkways, and our team will suggest the number of posters and how to arrange them.",
  }),
};
