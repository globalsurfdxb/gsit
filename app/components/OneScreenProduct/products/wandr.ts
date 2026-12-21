import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { OS_IMG as IMG, OS_DATASHEETS as DS, osCrumbs, osHeroButtons, osEnquiry } from "./shared";

// Generated from the OneScreen handoff: OneScreen_Production/store/interactive-displays/onescreen/wandr.html
export const wandr: LogitechProductData = {
  slug: "wandr",
  seo: {
    title: "OneScreen Wandr 32″ Portable Touchscreen in Dubai | GS IT",
    description: "OneScreen Wandr in Dubai from GS IT: a 32 inch 4K touchscreen on a rolling stand with a 9500 mAh battery, built-in webcam and Android 13 with EDLA.",
  },
  name: "OneScreen Wandr",
  image: `${IMG}/wandr-portable-touchscreen-on-its-stand.jpg`,
  heroData: {
    crumbs: osCrumbs("Wandr"),
    gallery: [
      {
        src: `${IMG}/wandr-portable-touchscreen-on-its-stand.jpg`,
        alt: "OneScreen Wandr 32 inch portable touchscreen on its stand, front view",
      },
      { src: `${IMG}/wandr-seen-from-the-side.jpg`, alt: "OneScreen Wandr seen from the side" },
      {
        src: `${IMG}/rear-three-quarter-view-of-the-onescreen-wandr.jpg`,
        alt: "Rear three-quarter view of the OneScreen Wandr",
      },
      { src: `${IMG}/rear-view-of-the-onescreen-wandr.jpg`, alt: "Rear view of the OneScreen Wandr" },
    ],
    tag: "Battery-Powered Smart Display",
    heading: "OneScreen {{Wandr}}",
    highlightLast: 0,
    description: "With its own battery and a rolling stand, Wandr brings a touchscreen to wherever people gather, with no wall mount needed.",
    keys: [
      { label: "Battery", value: "9500 mAh, 4–6 hrs" },
      { label: "Platform", value: "Android 13 with EDLA" },
      { label: "Display", value: "4K UHD, 320 cd/m²" },
      { label: "Camera", value: "12M USB Type-C webcam" },
    ],
    buttons: [osHeroButtons[0], { ...osHeroButtons[1], text: "See Full Specifications" }],
  },
  featuresData: {
    tag: "Features",
    heading: "Move, Tilt\n & Turn on a Rolling Stand",
    highlightLast: 5,
    subhead: "Staff can use Wandr as a tablet, a TV-style screen or a second monitor, depending on what the moment needs.",
    data: [
      {
        icon: "<rect x=\"2\" y=\"7\" width=\"17\" height=\"10\" rx=\"2\"/><path d=\"M22 10v4\"/><path d=\"M6 10v4M10 10v4\"/>",
        title: "Battery Power",
        description: "A 9500 mAh battery gives 4 to 6 hours of use, and a full recharge takes 3 hours.",
        highlight: true,
      },
      {
        icon: "<path d=\"M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4\"/>",
        title: "Height Adjustment",
        description: "The pole raises the screen anywhere between 43.5″ and 52.4″ for seated or standing viewers.",
      },
      {
        icon: "<path d=\"M21 12a9 9 0 1 1-3-6.7\"/><path d=\"M21 4v5h-5\"/>",
        title: "Forward & Back Tilt",
        description: "Tilting 15° forward or 25° back angles the display to match where the viewer is.",
      },
      {
        icon: "<path d=\"M9 11V5a2 2 0 0 1 4 0v6\"/><path d=\"M13 10a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-2a6 6 0 0 1-5-2.7L5 15a2 2 0 0 1 3-2.6l1 1\"/>",
        title: "Capacitive Touch",
        description: "Ten-point capacitive touch responds like a tablet for tapping, swiping and writing.",
      },
      {
        icon: "<rect x=\"3\" y=\"6.5\" width=\"12.5\" height=\"11\" rx=\"2\"/><path d=\"m15.5 10.5 5.5-3v9l-5.5-3\"/>",
        title: "Camera & Microphones",
        description: "Video calls use a 12M USB Type-C webcam, built-in microphones and two 5W speakers.",
      },
      {
        icon: "<path d=\"M5 9l-3 3 3 3M9 5l3-3 3 3M15 19l-3 3-3-3M19 9l3 3-3 3M2 12h20M12 2v20\"/>",
        title: "Portrait or Landscape",
        description: "Users switch the screen between vertical and horizontal on the stand.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Wandr in Daily Use",
    highlightLast: 3,
    paragraphs: [
      "Wandr combines a 4K display, an Android 13 computer and a battery on one wheeled base. Staff can roll it to a meeting point, a hotel lobby or a classroom corner and use it as a screen, a tablet or a second workscreen.",
      "Its aluminum body keeps the whole unit at 39.5 lbs.",
    ],
    checks: [
      "One HDMI 2.0 input accepts 4K at 60 Hz from a laptop or media player.",
      "USB 2.0, USB 3.0 and USB Type-C input ports take accessories and sources.",
      "Dual-band Wi-Fi and Bluetooth 5.1 handle wireless connections.",
      "An octa-core processor runs with 8 GB of RAM and 64 GB of storage.",
    ],
    image: `${IMG}/team-in-lab-coats-reviewing-charts-on-a-onescreen-wandr.jpg`,
    imageMaxHeight: 514,
    imagePhoto: true,
    alt: "Team in lab coats reviewing charts on a OneScreen Wandr",
  },
  focusData: {
    tag: "Use Cases",
    heading: "One Screen, Many Roles",
    highlightLast: 2,
    subhead: "Wandr comes preloaded with Android 13 and EDLA. It works as a TV, a tablet or a second screen, depending on the app or input in use.",
    imageFit: "cover",
    columns: 4,
    data: [
      {
        image: `${IMG}/wandr-showing-video-on-a-patio.jpg`,
        alt: "OneScreen Wandr showing video on a patio",
        title: "TV-Style Screen",
        description: "Guests and families watch 4K content streamed over Wi-Fi or played from a connected source.",
      },
      {
        image: `${IMG}/person-using-onescreen-wandr-as-a-large-touch-tablet.jpg`,
        alt: "Person using OneScreen Wandr as a large touch tablet",
        title: "Large Tablet",
        description: "Apps, browsing and video calls run on the screen itself, with ten-point touch and a built-in webcam.",
      },
      {
        image: `${IMG}/person-at-a-desk-with-onescreen-wandr-as-a-second-screen.jpg`,
        alt: "Person at a desk with OneScreen Wandr as a second screen",
        title: "Second Workscreen",
        description: "A laptop connects over HDMI 2.0 or USB Type-C to give staff extra screen space at a desk.",
      },
      {
        image: `${IMG}/family-at-home-with-onescreen-wandr-in-the-kitchen.jpg`,
        alt: "Family at home with OneScreen Wandr in the kitchen",
        title: "Home Companion",
        description: "At home, Wandr rolls between rooms, so the family can stream, browse or join a video call wherever they gather.",
      },
    ],
  },
  packageData: {
    tag: "Package Content",
    heading: "Wandr,\n Out of the Box",
    highlightLast: 4,
    layout: "two",
    items: [
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
        text: "Wandr display on rolling stand",
      },
      {
        icon: "<rect x=\"3\" y=\"6.5\" width=\"12.5\" height=\"11\" rx=\"2\"/><path d=\"m15.5 10.5 5.5-3v9l-5.5-3\"/>",
        text: "12M USB Type-C webcam",
      },
      {
        icon: "<rect x=\"8\" y=\"2\" width=\"8\" height=\"20\" rx=\"3\"/><circle cx=\"12\" cy=\"7\" r=\"1.5\"/><path d=\"M10.5 12h3M10.5 15h3\"/>",
        text: "Remote control (Wandr Medical)",
      },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "Wandr Hardware\n at a Glance",
    highlightLast: 3,
    subhead: "These values cover the standard, education and medical versions.",
    datasheet: { text: "Download Datasheet", href: `${DS}/OneScreen_Wandr_Data_Sheet.pdf` },
    columns: [
      [
        {
          title: "Display",
          open: true,
          rows: [
            { label: "Display size", value: "32″" },
            { label: "Brightness", value: "320 cd/m²" },
            { label: "Resolution (pixels)", value: "4K UHD (3840 x 2160)" },
            { label: "Refresh rate", value: "60 Hz" },
            { label: "Contrast ratio", value: "3000:1" },
            { label: "Display colors", value: "1.07 billion" },
          ],
        },
        {
          title: "Computing",
          rows: [
            { label: "Operating system", value: "Android 13 with EDLA" },
            { label: "Processor", value: "Octa-core up to 2.4 GHz (A76 x 4 + A55 x 4)" },
            { label: "GPU", value: "Mali 610 MP4 (quad-core)" },
            { label: "RAM", value: "8 GB" },
            { label: "Storage", value: "64 GB" },
          ],
        },
        {
          title: "Touch",
          rows: [
            { label: "Touch technology", value: "Capacitive touch" },
            { label: "Maximum number of touchpoints", value: "10" },
          ],
        },
        {
          title: "Power",
          rows: [
            { label: "Power supply", value: "90 W" },
            { label: "Battery", value: "9500 mAh (136.8 Wh)" },
            { label: "Charging time", value: "3 hrs" },
            { label: "Battery life", value: "4–6 hrs" },
          ],
        },
      ],
      [
        {
          title: "Camera",
          open: true,
          rows: [{ label: "Camera", value: "12M Type-C USB webcam" }],
        },
        {
          title: "Audio",
          rows: [
            { label: "Microphones", value: "Yes" },
            { label: "Speakers", value: "2x 5W (L & R)" },
          ],
        },
        {
          title: "Connectivity",
          rows: [
            { label: "HDMI inputs", value: "1x HDMI 2.0 (supports 4K @ 60 Hz)" },
            { label: "USB ports", value: "1x USB 2.0, 1x USB 3.0, 1x USB Type-C in" },
            { label: "Wi-Fi", value: "802.11 a/b/g/n/ac (2.4 GHz + 5 GHz)" },
            { label: "Bluetooth", value: "5.1" },
          ],
        },
        {
          title: "Physical",
          rows: [
            { label: "Color", value: "Champagne" },
            { label: "Product dimensions (display)", value: "28.0″ x 16.7″ x 1.4″" },
            { label: "Base diameter", value: "16.75″" },
            { label: "Base thickness", value: "1.92″" },
            { label: "Product height (with pole)", value: "43.5″ – 52.4″" },
            { label: "Product weight", value: "39.5 lbs" },
            { label: "Display rotation", value: "180°" },
            { label: "Display tilt (vertical)", value: "15° (forward), 25° (backward)" },
            { label: "Shipping weight", value: "52.7 lbs" },
            { label: "Shipping dimensions", value: "55.5″ x 20.9″ x 7.8″" },
          ],
        },
      ],
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common Questions on\n OneScreen Wandr",
    highlightLast: 2,
    faqData: [
      {
        question: "How long does the Wandr battery last?",
        answer: "The 9500 mAh battery lasts 4 to 6 hours between charges, depending on use, and a full charge takes 3 hours.",
      },
      {
        question: "Can Wandr be used in a hotel or reception area?",
        answer: "Yes. It rolls on wheels, runs on battery while in use, and adjusts in height, tilt and orientation, so staff can place it beside a desk or in a lounge. Guests can browse, watch content or join a video call on the touchscreen.",
      },
      {
        question: "Is Wandr suitable for classrooms?",
        answer: "An education version presents Wandr as a mini smartboard on wheels for lessons, announcements and presentations. Ten-point capacitive touch handles writing and tapping, and the unit rolls between classrooms on battery.",
      },
      {
        question: "Does Wandr support video calls?",
        answer: "It has a 12M webcam connected over USB Type-C, built-in microphones and two 5W speakers, so a video call can run on the screen with nothing extra to set up. Android 13 with EDLA gives access to the calling apps installed on the unit.",
      },
      {
        question: "What operating system does Wandr run?",
        answer: "Android 13 with EDLA runs on an octa-core processor with 8 GB of RAM and 64 GB of storage. Apps, browsing and streaming work on the unit, with no separate computer needed.",
      },
      {
        question: "Can a laptop connect to Wandr?",
        answer: "Through the HDMI 2.0 input, which supports 4K at 60 Hz, or the USB Type-C input. Either option turns Wandr into a second screen for presentations or desk work.",
      },
      {
        question: "How heavy is Wandr to move?",
        answer: "At 39.5 lbs, the unit has an aluminum body on a 16.75″ wheeled base. It rolls between rooms, and the pole height adjusts between 43.5″ and 52.4″ once it is in place.",
      },
      {
        question: "Which Wandr version suits our space?",
        answer: "Three versions share the same 32″ 4K hardware. The standard model suits guest areas and homes, the education model works as a mini smartboard for lessons, and the medical model shows announcements and schedules with a remote included.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Other Ways\n to Bring OneScreen Into a Room",
    highlightLast: 5,
    subhead: "Wall-mounted touchscreens and mobile LED displays serve larger groups.",
    linkLabel: "View product",
    columns: 4,
    items: [
      {
        title: "Touchscreen TL7",
        text: "Sizes reach 105″ for classrooms and offices.",
        image: `${IMG}/touchscreen-tl7-interactive-touchscreen.jpg`,
        href: "/store/interactive-displays/onescreen/touchscreen-tl7",
      },
      {
        title: "Touchscreen Core",
        text: "A wall-mounted classroom board runs Android 14.",
        image: `${IMG}/touchscreen-core-interactive-touchscreen.jpg`,
        href: "/store/interactive-displays/onescreen/touchscreen-core",
      },
      {
        title: "LED Digital Poster",
        text: "A 70.5″ LED poster suits corridors.",
        image: `${IMG}/led-digital-poster.jpg`,
        href: "/store/led-video-walls/onescreen/led-digital-poster",
      },
      {
        title: "LED Foldable",
        text: "An LED wall folds for transport.",
        image: `${IMG}/led-foldable-video-wall.jpg`,
        href: "/store/led-video-walls/onescreen/led-foldable",
      },
    ],
  },
  enquiry: osEnquiry({
    tag: "Enquiry",
    heading: "Bring Wandr\n Into Your Space",
    highlightLast: 3,
    text: "Let us know where the units will go and how many you need, and we will send a quote with delivery and setup.",
    product: "Wandr",
  }),
};
