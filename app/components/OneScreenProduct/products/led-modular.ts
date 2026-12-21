import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { OS_IMG as IMG, OS_DATASHEETS as DS, OS_LED_STORE, osLedCrumbs, osSizes, osHeroButtons, osEnquiry } from "./shared";

// Generated from the OneScreen handoff: store/led-video-walls/onescreen/led-modular.html

const PITCHES = ["P0.9", "P1.2", "P1.5", "P1.8"];
// Per-pitch figures in one row: "a (P0.9), b (P1.2), …"
const perPitch = (values: string[]) => values.map((v, i) => `${v} (${PITCHES[i]})`).join(", ");

const cabinetSpecs = (c: {
  diagonal: string;
  dimensions: string;
  modules?: string;
  weight: string;
  resolution: string[];
  powerMax: string;
  powerTypical: string;
}) => [
  [
    {
      title: "Physical",
      open: true,
      rows: [
        { label: "Pixel pitch", value: "0.94 mm (P0.9), 1.25 mm (P1.2), 1.56 mm (P1.5), 1.88 mm (P1.8)" },
        { label: "Technology", value: "COB flip-chip" },
        { label: "Cabinet diagonal", value: c.diagonal },
        { label: "Cabinet dimensions", value: c.dimensions },
        { label: "Material", value: "Die-cast aluminum" },
        ...(c.modules ? [{ label: "Modules per cabinet", value: c.modules }] : []),
        { label: "Module dimensions", value: "11.8″ x 6.65″" },
        { label: "Weight", value: c.weight },
      ],
    },
    {
      title: "Display",
      rows: [
        { label: "Cabinet resolution", value: perPitch(c.resolution) },
        { label: "Refresh rate", value: "3840 Hz" },
        { label: "Viewing angle", value: "170°" },
        { label: "Screen brightness", value: "750 cd/m²" },
        { label: "Brightness uniformity", value: "≥ 98%" },
        { label: "Contrast ratio", value: "10,000:1" },
        { label: "Grayscale", value: "14 bit" },
      ],
    },
  ],
  [
    {
      title: "Power",
      open: true,
      rows: [
        { label: "Operating voltage", value: "100–240 V" },
        { label: "Cabinet power consumption (max)", value: c.powerMax },
        { label: "Cabinet power consumption (typical)", value: c.powerTypical },
      ],
    },
    {
      title: "Environmental & Other Features",
      rows: [
        { label: "Environmental temperature", value: "50 – 104°F" },
        { label: "Environmental humidity", value: "10% – 90%" },
        { label: "Lifespan", value: "100,000 hrs" },
        { label: "Certifications", value: "CE, FCC, CB, ETL" },
      ],
    },
  ],
];

const CABINETS = ["27″", "54″"];

export const ledModular: LogitechProductData = {
  slug: "led-modular",
  seo: {
    title: "OneScreen LED Modular Video Wall in Dubai & UAE | GS IT",
    description: "OneScreen LED Modular video walls in Dubai from GS IT. COB flip-chip cabinets in 27 and 54 inch sizes with 0.94–1.88 mm pitch, sized to your space.",
  },
  name: "OneScreen LED Modular",
  image: `${IMG}/led-modular-video-wall-module.jpg`,
  heroData: {
    crumbs: osLedCrumbs("LED Modular"),
    gallery: [
      { src: `${IMG}/led-modular-video-wall-module.jpg`, alt: "OneScreen LED Modular video wall cabinet, front angle" },
      { src: `${IMG}/led-modular-cabinet-face-angled-view.jpg`, alt: "OneScreen LED Modular cabinet face, angled view" },
      { src: `${IMG}/back-of-a-onescreen-led-modular-cabinet.jpg`, alt: "Back of a OneScreen LED Modular cabinet" },
    ],
    tag: "Made-to-Size Video Wall",
    heading: "OneScreen {{LED Modular}}",
    highlightLast: 0,
    description: "Designed for spaces where standard sizes fall short, Modular combines 27″ or 54″ cabinets into a wall that fits the room.",
    keys: [
      { label: "Pitch", value: "0.94, 1.25, 1.56, 1.88 mm" },
      { label: "Brightness", value: "750 cd/m²" },
      { label: "Contrast", value: "10,000:1" },
      { label: "Grayscale", value: "14 bit" },
      { label: "Lifespan", value: "100,000 hrs" },
    ],
    models: { ...osSizes(CABINETS), label: "Cabinets", aria: "Choose a cabinet size" },
    buttons: [osHeroButtons[0], { ...osHeroButtons[1], text: "See Full Specifications" }],
  },
  featuresData: {
    tag: "Features",
    heading: "Sized to Fit\n the Space You Have",
    highlightLast: 3,
    subhead: "Each cabinet shares the same protected COB surface, contrast and lifespan, so the finished wall looks consistent.",
    data: [
      {
        icon: "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"1.5\"/><path d=\"M3 9h18M3 15h18M9 3v18M15 3v18\"/>",
        title: "Choice of Pitch",
        description: "Pixel pitches of 0.94, 1.25, 1.56 and 1.88 mm are offered on both cabinet sizes.",
        highlight: true,
      },
      {
        icon: "<rect x=\"6\" y=\"6\" width=\"12\" height=\"12\" rx=\"1.5\"/><rect x=\"9.5\" y=\"9.5\" width=\"5\" height=\"5\" rx=\".5\"/><path d=\"M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3\"/>",
        title: "COB Flip-Chip",
        description: "Chip-on-board flip-chip LEDs form a durable display surface with a 170° viewing angle.",
      },
      {
        icon: "<path d=\"M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z\"/><path d=\"M12 8c-2 2.5-3 4-3 5.5a3 3 0 0 0 6 0c0-1.5-1-3-3-5.5z\"/>",
        title: "Moisture & Dust Guard",
        description: "The surface holds up against moisture, dust, static and collision.",
      },
      {
        icon: "<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 3v18\"/><path d=\"M12 3a9 9 0 0 1 0 18z\" fill=\"currentColor\"/>",
        title: "High Contrast",
        description: "A 10,000:1 contrast ratio and 14-bit grayscale come standard on each cabinet.",
      },
      {
        icon: "<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"2\"/><path d=\"M10 18h4\"/>",
        title: "Android Controller",
        description: "An Android-based controller manages content on board, without a separate player.",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"11\" rx=\"1.5\"/><path d=\"M8 15v4M16 15v4\"/><circle cx=\"8\" cy=\"20\" r=\"1\"/><circle cx=\"16\" cy=\"20\" r=\"1\"/>",
        title: "Wall or Cart Mounted",
        description: "Installations can be fixed to a wall or set on a cart for a movable wall.",
      },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Planned Cabinet\n by Cabinet",
    highlightLast: 2,
    paragraphs: [
      "LED Modular is assembled to the dimensions of your site. The 27″ size measures 23.6″ × 13.3″, and the 54″ size measures 47.2″ × 26.6″.",
      "GS IT works out the cabinet count and pitch for the wall size and viewing distance you need.",
    ],
    checks: [
      "Each unit is die-cast aluminum and 1.6″ deep.",
      "Brightness uniformity is 98% or higher.",
      "A 3840 Hz refresh rate drives the display.",
      "Operation is rated for 50–104°F at 10%–90% humidity.",
    ],
    image: `${IMG}/led-modular-cabinet-face-angled-view.jpg`,
    imageMaxHeight: 514,
    alt: "OneScreen LED Modular cabinet, angled front view",
  },
  focusData: {
    tag: "Software",
    heading: "Content Tools\n & Custom Builds",
    highlightLast: 3,
    subhead: "Content can be managed through the onboard controller and a year of Cloud Studio.",
    imageFit: "cover",
    data: [
      {
        image: `${IMG}/cloud-studio-template-gallery.jpg`,
        alt: "OneScreen Cloud Studio template gallery",
        title: "OneScreen Cloud Studio",
        description: "Content, scheduling, devices and notifications are managed from the cloud, with 200+ templates to start from.",
      },
      {
        image: `${IMG}/led-wall-android-home-screen-with-eshare-cloud-studio.jpg`,
        alt: "OneScreen LED wall Android home screen",
        title: "Android Controller",
        description: "Scheduled content plays straight from the built-in controller, without an external media player.",
      },
      {
        image: `${IMG}/large-custom-onescreen-led-modular-wall-in-a-lobby.jpg`,
        alt: "Large custom OneScreen LED Modular wall in a lobby",
        title: "Custom Video Walls",
        description: "As an option, OneScreen offers standard or custom-built designs in indoor and outdoor models for unusual spaces.",
      },
    ],
  },
  packageData: {
    tag: "Package Content",
    heading: "Modular\n Wall Components",
    highlightLast: 2,
    layout: "two",
    items: [
      { icon: "<rect x=\"3\" y=\"5\" width=\"18\" height=\"12\" rx=\"1.5\"/><path d=\"M12 5v12M3 11h18\"/>", text: "27″ or 54″ LED cabinets (option)" },
      { icon: "<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"2\"/><path d=\"M10 18h4\"/>", text: "Android-based controller" },
      { icon: "<path d=\"M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9.5a4 4 0 0 1-1 8.5z\"/>", text: "Cloud Studio, first year" },
      { icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"11\" rx=\"1.5\"/><path d=\"M8 15v4M16 15v4\"/>", text: "Wall or cart mounting (option)" },
      { icon: "<path d=\"M4 20l4-1 11-11-3-3L5 16z\"/><path d=\"M14 6l3 3\"/>", text: "Custom indoor or outdoor design (optional)" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "27″ & 54″\n Cabinets in Detail",
    highlightLast: 3,
    subhead: "Figures shown are for a single cabinet at each pixel pitch.",
    panes: [
      {
        label: "27″ cabinet",
        model: "27″",
        datasheet: { text: "Download Datasheet", href: `${DS}/OneScreen_LED_Modular_27in_Data_Sheet.pdf` },
        columns: cabinetSpecs({
          diagonal: "27″",
          dimensions: "23.6″ x 13.3″ x 1.6″",
          modules: "4",
          weight: "8.6 lbs",
          resolution: ["640 x 360", "480 x 270", "384 x 216", "320 x 180"],
          powerMax: "81 W (P0.9), 71 W (P1.2, P1.5, P1.8)",
          powerTypical: "27 W (P0.9), 24 W (P1.2, P1.5, P1.8)",
        }),
      },
      {
        label: "54″ cabinet",
        model: "54″",
        datasheet: { text: "Download Datasheet", href: `${DS}/OneScreen_LED_Modular_54in_Data_Sheet.pdf` },
        columns: cabinetSpecs({
          diagonal: "54″",
          dimensions: "47.2″ x 26.6″ x 1.6″",
          weight: "34.4 lbs",
          resolution: ["1280 x 720", "960 x 540", "768 x 432", "640 x 360"],
          powerMax: "324 W (P0.9), 285 W (P1.2, P1.5, P1.8)",
          powerTypical: "108 W (P0.9), 96 W (P1.2, P1.5, P1.8)",
        }),
      },
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common Questions on\n OneScreen LED Modular",
    highlightLast: 3,
    faqData: [
      {
        question: "What cabinet sizes are available for LED Modular?",
        answer: "27″ and 54″ cabinets are available, and each comes in pixel pitches of 0.94, 1.25, 1.56 and 1.88 mm. Cabinets combine into a wall sized to your space, and GS IT plans the layout to match the opening you have.",
      },
      {
        question: "Which pixel pitch should we choose?",
        answer: "It depends on how close viewers stand and what the wall will show. GS IT reviews viewing distance and content on site before recommending a pitch. Our team then confirms the cabinet count and layout in a written proposal.",
      },
      {
        question: "How bright is the LED Modular wall?",
        answer: "Brightness is 750 cd/m², with a 10,000:1 contrast ratio, 14-bit grayscale and a 3840 Hz refresh rate. Uniformity across the wall is 98% or higher.",
      },
      {
        question: "Can the wall be mounted on a cart?",
        answer: "Yes. Wall-mounted and cart-mounted options are both available. The cart option suits a wall that needs to move between rooms, and GS IT can advise on the size that remains practical to move.",
      },
      {
        question: "How is content managed on LED Modular?",
        answer: "An Android-based controller handles content on board, and OneScreen Cloud Studio is free for the first year with OneScreen LED walls. Teams schedule content, track devices and get notifications from one dashboard. With an active subscription, staff can also build their own screens from 200+ pre-built templates. A custom wall may need visuals at its exact resolution, and GS IT can design content to match.",
      },
      {
        question: "How much power does each cabinet draw?",
        answer: "A 27″ cabinet draws up to 81 W at P0.9 and 71 W at the other pitches. A 54″ cabinet draws up to 324 W at P0.9 and 285 W at the other pitches. Typical draw is 27 W or 24 W per 27″ cabinet and 108 W or 96 W per 54″ cabinet.",
      },
      {
        question: "Does OneScreen build custom walls?",
        answer: "Custom designs are available in standard or bespoke sizes, with indoor and outdoor models. GS IT gathers the site details and coordinates the design with OneScreen.",
      },
      {
        question: "How much does each cabinet weigh?",
        answer: "Each 27″ cabinet weighs 8.6 lbs, and each 54″ cabinet weighs 34.4 lbs. Both use die-cast aluminum frames 1.6″ deep, which helps GS IT plan the wall fixings.",
      },
    ],
  },
  relatedData: {
    tag: "Related Products",
    heading: "Fixed-Size &\n Portable Options",
    highlightLast: 2,
    subhead: "Fixed-size and portable formats need less planning on site and suit shorter lead times.",
    linkLabel: "View product",
    columns: 3,
    items: [
      { title: "LED All-in-One", text: "Fixed sizes ship with a controller.", image: `${IMG}/led-all-in-one-video-wall.jpg`, href: `${OS_LED_STORE}/led-all-in-one` },
      { title: "LED Foldable", text: "It folds for moves between venues.", image: `${IMG}/led-foldable-video-wall.jpg`, href: `${OS_LED_STORE}/led-foldable` },
      { title: "LED Digital Poster", text: "A wheeled 70.5″ screen stands upright.", image: `${IMG}/led-digital-poster.jpg`, href: `${OS_LED_STORE}/led-digital-poster` },
    ],
  },
  enquiry: {
    ...osEnquiry({
      tag: "Enquiry",
      heading: "Plan Your Wall\n With GS IT",
      highlightLast: 3,
      text: "Share the wall size and closest viewing point to receive a proposed cabinet layout and pixel pitch.",
    }),
    select: { name: "Cabinet", label: "Cabinet size", options: CABINETS },
  },
};
