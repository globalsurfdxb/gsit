import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { OS_IMG as IMG, OS_DATASHEETS as DS, osLedCrumbs, osSizes, osHeroButtons, osEnquiry } from "./shared";

const SIZES = ["110″", "138″"];
const COLS = ["Specification", "LED Foldable 110″", "LED Foldable 138″"];
const same = (label: string, value: string) => ({ label, values: [value, value] });

// Generated from the OneScreen handoff: store/led-video-walls/onescreen/led-foldable.html
export const ledFoldable: LogitechProductData = {
  slug: "led-foldable",
  seo: {
    title: "OneScreen LED Foldable Video Wall in Dubai | GS IT",
    description: "OneScreen LED Foldable video walls in Dubai from GS IT. A 110 or 138 inch LED wall that folds on its stand, with a built-in Android controller and Cloud Studio.",
  },
  name: "OneScreen LED Foldable",
  image: `${IMG}/led-foldable-video-wall.jpg`,
  heroData: {
    crumbs: osLedCrumbs("LED Foldable"),
    gallery: [
      { src: `${IMG}/led-foldable-video-wall.jpg`, alt: "OneScreen LED Foldable video wall on its stand, front view" },
      {
        src: `${IMG}/led-foldable-video-wall-partly-folded-angled-view.jpg`,
        alt: "OneScreen LED Foldable video wall partly folded, angled view",
      },
      {
        src: `${IMG}/side-angle-of-the-onescreen-led-foldable-video-wall.jpg`,
        alt: "Side angle of the OneScreen LED Foldable video wall",
      },
      { src: `${IMG}/rear-of-the-onescreen-led-foldable-video-wall.jpg`, alt: "Rear of the OneScreen LED Foldable video wall" },
    ],
    tag: "Portable Video Wall",
    heading: "OneScreen {{LED Foldable}}",
    highlightLast: 0,
    description: "LED Foldable is a plug-and-play wall that folds on its own stand, ready to move between classrooms, halls and event venues.",
    keys: [
      { label: "Pixel pitch", value: "1.2 mm (110″), 1.5 mm (138″)" },
      { label: "Resolution", value: "1920 × 1080" },
      { label: "Brightness", value: "550 nits" },
      { label: "Platform", value: "Android 9.0 controller" },
    ],
    models: osSizes(SIZES),
    buttons: osHeroButtons,
  },
  featuresData: {
    tag: "Features",
    heading: "Fold, Roll\n & Plug In to Present",
    highlightLast: 4,
    subhead: "The built-in controller keeps setup quick, and presenters can connect a laptop or share wirelessly once the wall is unfolded.",
    data: [
      {
        icon: "<rect x=\"2\" y=\"5\" width=\"9\" height=\"11\" rx=\"1\"/><rect x=\"13\" y=\"5\" width=\"9\" height=\"11\" rx=\"1\"/><path d=\"M6 20h12M12 16v4\"/>",
        title: "Foldable Frame",
        description: "The wall folds on its stand for transport between rooms, campuses or event sites.",
        highlight: true,
      },
      {
        icon: "<path d=\"M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z\"/><path d=\"M8.5 12l2.5 2.5 4.5-5\"/>",
        title: "GOB Protection",
        description: "Glue-on-Board coating shields the LEDs against knocks and dust.",
      },
      {
        icon: "<rect x=\"5\" y=\"9\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 9a4 4 0 0 1 8 0M8 6 7 4M16 6l1-2\"/>",
        title: "Built-In Controller",
        description: "An Android 9.0 controller ships with a signage application preinstalled.",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
        title: "Wireless Mirroring",
        description: "Up to 4 devices can share their screens at the same time for group sessions.",
      },
      {
        icon: "<path d=\"M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0\"/><circle cx=\"12\" cy=\"19\" r=\"1\"/>",
        title: "Dual-Band Wi-Fi",
        description: "Wi-Fi on 2.4 GHz and 5 GHz plus Bluetooth handle wireless links.",
      },
      {
        icon: "<path d=\"M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z\"/>",
        title: "Front Access",
        description: "Maintenance is carried out from the front, which keeps servicing simple on site.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "A Wall\n That Travels",
    highlightLast: 2,
    paragraphs: [
      "LED Foldable combines an LED wall, a stand and a controller in one plug-and-play unit. Teams can fold it, roll it to the next room and connect it again to wired or wireless sources.",
      "The 110″ model uses a 1.2 mm pitch, and the 138″ model uses 1.5 mm.",
    ],
    checks: [
      "Inputs cover HDMI 2.0, USB 2.0, USB 3.0 and USB Type-C, with a 3.5 mm audio output.",
      "Media plays from 32 GB of storage with 4 GB of RAM.",
      "The display carries an IP30 rating.",
      "Supported files include MPEG, WMV, MKV, TS and FLV video, MP3 audio and common image formats.",
    ],
    image: `${IMG}/led-foldable-video-wall-partly-folded-angled-view.jpg`,
    imageMaxHeight: 514,
    alt: "OneScreen LED Foldable video wall partly folded",
  },
  focusData: {
    tag: "Software",
    heading: "Content Planning\n & Scheduling Included",
    highlightLast: 3,
    subhead: "Preloaded signage software and a year of Cloud Studio let teams schedule content as needed.",
    imageFit: "cover",
    data: [
      {
        image: `${IMG}/cloud-studio-creatives-library.jpg`,
        alt: "OneScreen Cloud Studio creatives library",
        title: "OneScreen Cloud Studio",
        description: "Teams manage content and schedules for the wall from a browser, wherever they are.",
      },
      {
        image: `${IMG}/cloud-studio-template-gallery.jpg`,
        alt: "OneScreen Cloud Studio template gallery",
        title: "200+ Templates",
        description: "Ready layouts for retail, healthcare, hospitality, sports and more give teams a quick start.",
      },
      {
        image: `${IMG}/social-and-design-apps-that-link-with-onescreen-cloud-studio.jpg`,
        alt: "Social and design apps that link with OneScreen Cloud Studio",
        title: "Social & Design Apps",
        description: "Content links in from Facebook, YouTube, Twitter, Instagram and Canva.",
      },
      {
        image: `${IMG}/exposure-analytics-chart.jpg`,
        alt: "Exposure analytics chart",
        title: "Exposure Dashboard",
        description: "Device health and exposure time appear in one dashboard, so teams see what is playing and for how long.",
      },
      {
        image: `${IMG}/cloud-studio-schedule-settings.jpg`,
        alt: "OneScreen Cloud Studio schedule settings",
        title: "Content Scheduling",
        description: "Slides and playlists play for set durations on a schedule of your choosing.",
      },
      {
        image: `${IMG}/laptop-mirroring-to-a-onescreen-led-foldable-wall.jpg`,
        alt: "Laptop mirroring to a OneScreen LED Foldable wall",
        title: "Screen Mirroring",
        description: "Presenters share a phone or laptop screen wirelessly, with up to 4 devices connected at once.",
      },
    ],
  },
  packageData: {
    tag: "Package Content",
    heading: "Foldable\n Delivery Checklist",
    highlightLast: 2,
    layout: "two",
    items: [
      {
        icon: "<rect x=\"2\" y=\"5\" width=\"9\" height=\"11\" rx=\"1\"/><rect x=\"13\" y=\"5\" width=\"9\" height=\"11\" rx=\"1\"/><path d=\"M6 20h12M12 16v4\"/>",
        text: "LED wall with foldable stand",
      },
      {
        icon: "<rect x=\"5\" y=\"9\" width=\"14\" height=\"10\" rx=\"2\"/><path d=\"M8 9a4 4 0 0 1 8 0M8 6 7 4M16 6l1-2\"/>",
        text: "Built-in Android controller",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M8 20h8M12 16v4\"/>",
        text: "Screen mirroring software",
      },
      { icon: "<path d=\"M7 18a4.5 4.5 0 1 1 .9-8.9A6 6 0 0 1 19 11a3.5 3.5 0 0 1-.5 7z\"/>", text: "Cloud Studio, first year" },
      { icon: "<path d=\"M12 3 2 8l10 5 10-5z\"/><path d=\"m2 13 10 5 10-5\"/>", text: "200+ content templates" },
      {
        icon: "<path d=\"M21 12a9 9 0 1 1-3-6.7\"/><path d=\"M21 4v5h-5\"/>",
        text: "Subscription purchase (optional)",
      },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "110″ & 138″\n Side by Side",
    highlightLast: 3,
    subhead: "Compare the two sizes side by side to see how screen area, weight and power change on the larger model.",
    datasheet: { text: "Download Datasheet", href: `${DS}/OneScreen_LED_Foldable_Data_Sheet.pdf` },
    tables: [
      {
        title: "Display",
        columns: COLS,
        rows: [
          { label: "Diagonal length", values: ["110″", "138″"] },
          { label: "Pixel pitch", values: ["1.2 mm", "1.5 mm"] },
          { label: "Display size", values: ["96″ x 54″", "120″ x 67.5″"] },
          same("Resolution", "1920 x 1080"),
          same("LED type", "SMD with GOB coating"),
          same("Brightness", "550 nits"),
          same("Refresh rate", "3840 Hz"),
          same("Gray scale", "13–16 bit"),
          same("Display ratio", "16:9"),
          same("Viewing angle (horizontal / vertical)", "170 / 170"),
        ],
      },
      {
        title: "Physical",
        columns: COLS,
        rows: [
          same("Module size (W x H)", "6″ x 13.5″"),
          same("Cabinet size (W x H)", "24″ x 13.5″"),
          { label: "Overall size with stand (W x H)", values: ["96.5″ x 91″", "120.6″ x 99.7″"] },
          { label: "Weight", values: ["463 lbs", "584 lbs"] },
          same("IP rating", "IP30"),
          same("Installation type", "Stand"),
          same("Maintenance type", "Front access"),
          same("Operating temperature / humidity", "50 – 104 °F / 10% – 90%"),
        ],
      },
      {
        title: "Power",
        columns: COLS,
        rows: [
          same("Input voltage", "100–240VAC 50/60Hz"),
          { label: "Power consumption (max / average)", values: ["1310W / 440W", "1870W / 640W"] },
        ],
      },
      {
        title: "Controller",
        columns: COLS,
        rows: [
          same("Operating system", "Android 9.0"),
          same("CPU", "Dual Cortex-A72 large core + four Cortex-A53 small core, 2.0 GHz"),
          same("RAM", "4 GB"),
          same("Storage", "32 GB"),
          same("Connectivity", "Dual-frequency Wi-Fi (2.4 GHz & 5 GHz), Bluetooth"),
          same("Input ports", "1x HDMI 2.0 input, 1x USB 2.0, 1x USB 3.0, 1x Type-C"),
          same("Output ports", "1x 3.5mm (audio)"),
          same("Supported media", "MPEG1, MPEG2, MPEG4, WMV, MKV, TS and FLV video; MP3 audio; JPG, JPEG, BMP, PNG and GIF images"),
        ],
      },
      {
        title: "Software & Support",
        columns: COLS,
        rows: [
          same("Screen mirroring software", "Wireless sharing from up to 4 simultaneous connected devices"),
          same("Content management software", "OneScreen Cloud Studio (first year subscription included)"),
          same("Pre-made templates", "200+ templates including retail, healthcare, hospitality, sports and more"),
          same("Integrations", "Facebook, YouTube, Twitter, Instagram, Canva and more"),
          same("Analytics", "Dashboard with device health and exposure time"),
        ],
      },
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common Questions on\n OneScreen LED Foldable",
    highlightLast: 3,
    faqData: [
      {
        question: "How portable is the LED Foldable?",
        answer: "It folds on its own stand for transport between rooms or sites. The 110″ weighs 463 lbs and the 138″ weighs 584 lbs, so GS IT can advise on routes and access before delivery.",
      },
      {
        question: "What pixel pitch do the models use?",
        answer: "The 110″ uses 1.2 mm and the 138″ uses 1.5 mm, and both run at 1920 × 1080. The larger model spreads the same resolution across a 120″ × 67.5″ image for bigger audiences.",
      },
      {
        question: "Can presenters share wirelessly?",
        answer: "Yes. Screen mirroring software connects up to 4 devices at once over dual-band Wi-Fi. A presenter can also plug in through HDMI 2.0 or USB Type-C when a wired link is preferred.",
      },
      {
        question: "Is content management included?",
        answer: "A first-year OneScreen Cloud Studio subscription comes with the wall, and its 200+ pre-built templates let teams prepare their own content while the subscription is active. After the first year, the subscription can be continued for ongoing scheduling and analytics. For events where slides are still missing, GS IT can create playlists sized for the wall.",
      },
      {
        question: "How is the LED Foldable serviced?",
        answer: "Technicians reach the components through front access, and the GOB coating protects the LEDs against knocks and dust. GS IT handles warranty claims with OneScreen while the wall is covered.",
      },
      {
        question: "Does the LED Foldable need a separate media player?",
        answer: "No. An Android 9.0 controller with 4 GB of RAM and 32 GB of storage is built in, and a signage application comes preinstalled. Video, images and audio play directly from the wall.",
      },
      {
        question: "How much power does the LED Foldable use?",
        answer: "At full load, the 110″ draws up to 1310 W, with a 440 W average. The 138″ draws up to 1870 W, averaging 640 W, and both run on 100–240 VAC.",
      },
      {
        question: "Can the LED Foldable be used outdoors?",
        answer: "An IP30 rating makes it an indoor display for halls, classrooms and event spaces. The operating range is 50–104°F at 10%–90% humidity.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Other LED Displays\n From the OneScreen Range",
    highlightLast: 3,
    subhead: "Fixed, modular and poster formats suit permanent spaces.",
    linkLabel: "View product",
    columns: 3,
    items: [
      {
        title: "LED All-in-One",
        image: `${IMG}/led-all-in-one-video-wall.jpg`,
        href: "/store/led-video-walls/onescreen/led-all-in-one",
        text: "COB walls come in 136″, 163″ and 217″.",
      },
      {
        title: "LED Digital Poster",
        image: `${IMG}/led-digital-poster.jpg`,
        href: "/store/led-video-walls/onescreen/led-digital-poster",
        text: "Portrait signage cascades into a wall.",
      },
      {
        title: "LED Modular",
        image: `${IMG}/led-modular-video-wall-module.jpg`,
        href: "/store/led-video-walls/onescreen/led-modular",
        text: "Pitches go down to 0.94 mm.",
      },
    ],
  },
  enquiry: osEnquiry({
    tag: "Enquiry",
    heading: "Get a Foldable Quote",
    highlightLast: 1,
    text: "Share your venues and event schedule, and our team will recommend the right size and send a custom proposal.",
  }, SIZES),
};
