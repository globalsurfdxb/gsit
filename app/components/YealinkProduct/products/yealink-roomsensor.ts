import type { YealinkProductData } from "../Index";
import { STORE, heroButtons, roomSchedulingCrumbs } from "../shared";

const IMG = "/assets/images/yealink/products/yealink-roomsensor";
const DATASHEET = "https://support.yealink.com/document-detail/4d2f11c9ee6a449fbc153ea0f3aa9203";

// Generated from yealink-roomsensor.html
export const roomsensor: YealinkProductData = {
  slug: "yealink-roomsensor",
  seo: {
    title: "Yealink RoomSensor Occupancy Sensor Dubai | GS IT",
    description: "A battery-powered sensor that detects occupancy, temperature, humidity and light, and links to Yealink RoomPanel over Bluetooth for automatic check-in and rel",
  },
  name: "Yealink RoomSensor",
  image: `${IMG}/gallery-1.webp`,
  listing: { disable: false, order: 420, tag: "Room scheduling", text: "Wireless occupancy sensor for automatic check-in and release.", platforms: [], rooms: [] },
  phoneListing: { disable: false, order: 30, series: "sensor", features: ["battery"], tag: "Bluetooth 5.2", text: "Battery-powered PIR occupancy sensor with temperature, humidity and light detection.", pills: ["4-year battery", "PIR"], bestFor: "automatic check-in and release" },
  heroData: {
    crumbs: [...roomSchedulingCrumbs, { label: "RoomSensor" }],
    gallery: [1, 2, 3].map((n) => ({ src: `${IMG}/gallery-${n}.webp`, alt: `Yealink RoomSensor, image ${n}` })),
    tag: "Room occupancy sensor",
    heading: "Yealink RoomSensor\n wireless occupancy sensor",
    highlightLast: 3,
    description: "A battery-powered sensor that detects occupancy, temperature, humidity and light, and links to Yealink RoomPanel over Bluetooth for automatic check-in and release.",
    pills: ["In stock", "Bluetooth 5.2", "Up to 4-year battery"],
    meta: [{ label: "Brand", value: "Yealink" }, { label: "Model", value: "RoomSensor" }, { label: "Warranty", value: "Standard 2-year warranty" }],
    aboutTitle: "About this item",
    about: [
      { label: "Occupancy", text: "passive infrared, 120° detection angle." },
      { label: "Environment", text: "temperature, humidity and light." },
      { label: "Wireless", text: "no cables; magnetic mount on wall or ceiling." },
      { label: "Battery", text: "CR123A lithium, up to 4 years." },
    ],
    buttons: heroButtons,
    datasheet: { text: "View the Yealink datasheet", href: DATASHEET },
  },
  featuresData: {
    tag: "Features",
    heading: "Key features of the\n RoomSensor",
    highlightLast: 1,
    subhead: "What the RoomSensor does in the room.",
    data: [
      { icon: "ScanEye", title: "Passive infrared occupancy", description: "Detects whether the room is in use, with a 120° detection angle." },
      { icon: "Thermometer", title: "Temperature, humidity and light", description: "Measures the room environment automatically." },
      {
        icon: "Bluetooth",
        title: "Links to RoomPanel",
        description: "Bluetooth BLE connects directly to Yealink RoomPanel without an extra gateway.",
      },
      {
        icon: "CalendarCheck",
        title: "Automatic check-in and release",
        description: "Booking apps can reserve or release the room based on occupancy.",
      },
      {
        icon: "Magnet",
        title: "Wireless and magnetic",
        description: "No cabling; mounts on walls or ceilings with a magnetic bracket and ±20° adjustable angle.",
      },
      { icon: "BatteryFull", title: "Up to 4-year battery", description: "A user-replaceable CR123A lithium battery, with low-battery alarms." },
    ],
  },
  storyData: {
    tag: "Overview",
    heading: "Release rooms\n nobody is using",
    highlightLast: 3,
    paragraphs: [
      "The RoomSensor tells the booking system whether anyone is in the room. Paired with a Yealink RoomPanel, it lets the app check meetings in automatically and release rooms that were booked but not used, so they go back on the schedule.",
      "GS IT demos it in your own room first, then installs, configures and supports it after go-live.",
    ],
    image: `${IMG}/overview.webp`,
    alt: "Yealink RoomSensor",
  },
  specsData: {
    tag: "Specifications",
    heading: "RoomSensor\n technical specifications",
    highlightLast: 2,
    subhead: "Open a group to see the details.",
    columns: [
      [
        { title: "Detection", rows: [{ value: "Occupancy, temperature, humidity, light" }] },
        {
          title: "Sensor",
          rows: [
            { label: "Occupancy type", value: "passive infrared" },
            { label: "PIR detection angle", value: "120°" },
            { label: "Adjustable angle", value: "±20°" },
            { label: "PIR coverage at 3 m mounting height", value: "6 m radius major motion, 3 m radius minor motion" },
            { label: "Temperature range", value: "-10 to 70°C" },
            { label: "Humidity range", value: "0 to 80% RH" },
          ],
        },
        {
          title: "Communication",
          rows: [
            { label: "Protocol", value: "Bluetooth BLE 5.2" },
            { label: "Frequency band", value: "2.4 GHz" },
            { label: "Reach", value: "30 m (100 ft)" },
            { label: "Multi-connectivity", value: "up to 4 simultaneously, BLE mesh" },
          ],
        },
        {
          title: "Power",
          rows: [
            { label: "Power supply", value: "3 V, 1 × CR123A lithium battery" },
            { label: "Battery life", value: "up to 4 years" },
          ],
        },
      ],
      [
        {
          title: "Mounting",
          rows: [
            { label: "Bracket", value: "circular, magnetic" },
            { label: "Mounting", value: "ceiling or wall" },
          ],
        },
        {
          title: "Management",
          rows: [{ value: "Yealink Management Cloud Service" }, { value: "Yealink Device Management Platform" }],
        },
        {
          title: "Physical",
          rows: [
            { label: "Dimensions", value: "Ø95.3 × 36 mm" },
            { label: "Weight", value: "92 g" },
            { label: "Housing", value: "PC, white" },
            { label: "IP rating", value: "IP20" },
            { label: "Operating temperature", value: "0 to 40°C" },
          ],
        },
      ],
    ],
    datasheet: { text: "View the Yealink datasheet", href: DATASHEET },
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "RoomSensor\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "What does the RoomSensor detect?",
        answer: "Occupancy, using passive infrared, plus room temperature, humidity and light.",
      },
      {
        question: "How does it connect to the booking panel?",
        answer: "Over Bluetooth BLE 5.2, directly to a Yealink RoomPanel without an extra gateway. Its reach is 30 m.",
      },
      {
        question: "How long does the battery last?",
        answer: "Up to 4 years on one CR123A lithium battery, which the user can replace.",
      },
      {
        question: "How large an area does it cover?",
        answer: "Mounted at 3 m, it covers a 6 m radius for major motion and a 3 m radius for minor motion.",
      },
      {
        question: "What happens when a booked room is empty?",
        answer: "The booking app can release it automatically. Exact behaviour depends on the app you use.",
      },
      {
        question: "Can I see the RoomSensor before buying?",
        answer: "Yes. GS IT is a Yealink Gold Video Conferencing Partner and demos it in your own room. We order only after you approve the proposal.",
      },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n other Yealink room scheduling devices",
    highlightLast: 5,
    subhead: "Other Yealink room booking panels and sensors.",
    linkLabel: "View product",
    items: [
      {
        title: "RoomSensor Pro",
        image: "/assets/images/yealink/products/yealink-roomsensor-pro/gallery-1.webp",
        href: `${STORE}/yealink-roomsensor-pro`,
      },
      {
        title: "RoomPanel Plus E2",
        image: "/assets/images/yealink/products/yealink-roompanel-plus-e2/gallery-1.webp",
        href: `${STORE}/yealink-roompanel-plus-e2`,
      },
      {
        title: "RoomPanel E2",
        image: "/assets/images/yealink/products/yealink-roompanel-e2/gallery-1.webp",
        href: `${STORE}/yealink-roompanel-e2`,
      },
    ],
  },
  enquiry: { text: "Share your details and a GS IT specialist will contact you about the RoomSensor, availability and an on-site demo." },
};
