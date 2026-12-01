import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { IH_IMG as IMG, IH_STORE, ihCrumbs, ihHeroButtons, ihQuals, ihIcons, ihEnquiry, ihFootNote } from "./ideahub-shared";

const NAME = "IdeaHub Board 3 Pro";

const DATASHEET = { text: "Download the IdeaHub Board 3 Pro datasheet (PDF, Huawei)", href: "https://e.huawei.com/en/documents/products/enterprise-collaboration/7df382a5e9c54f3fbb1cd71808c001f8" };

// Generated from huawei-ideahub-interactive-display-products/ideahub-board-3-pro/index.html
export const ideahubBoard3Pro: LogitechProductData = {
  slug: "ideahub-board-3-pro",
  seo: { title: "Huawei IdeaHub Board 3 Pro in Dubai | GS IT", description: "IdeaHub Board 3 Pro from GS IT, a Huawei partner in Dubai. Interactive whiteboard with a 4K soft-light screen, 16 ms writing and wireless 4K sharing." },
  name: "Huawei IdeaHub Board 3 Pro",
  image: `${IMG}/ideahub-board-3-pro.webp`,
  quals: ihQuals,
  heroData: {
    crumbs: ihCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ideahub-board-3-pro.webp`, alt: "Huawei IdeaHub Board 3 Pro product view" },
      { src: `${IMG}/ideahub-board-3-pro-in-use.webp`, alt: "Huawei IdeaHub Board 3 Pro in use" },
    ],
    badge: huaweiBadge,
    tag: "Huawei interactive whiteboard",
    heading: "IdeaHub\n Board 3 Pro",
    highlightLast: 3,
    description: "Interactive whiteboard with a 4K soft-light screen, 16 ms writing and wireless 4K sharing, for discussion areas, training rooms, stores and hotels.",
    pills: ["Whiteboard and sharing", "4K soft-light screen"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "IdeaHub Board 3 Pro" },
      { label: "Models", value: "IHB2-65PB, IHB2-75PB, IHB2-86PB" },
      { label: "Screen", value: "4K soft light, optical anti-blue light" },
      { label: "Writing", value: "16 ms latency" },
      { label: "System", value: "HarmonyOS and Windows" },
      { label: "Camera", value: "None built in" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Eye-friendly screen", text: "4K soft light with optical anti-blue light" },
      { label: "Smart writing", text: "handwriting to text in 10 languages, and 11 shape types" },
      { label: "Wireless 4K sharing", text: "Wi-Fi Direct, with no network or password needed" },
      { label: "Notes to go", text: "scan a QR code to take the content away" },
    ],
    buttons: ihHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "One screen runs\n the whole meeting",
    highlightLast: 3,
    subhead: "What the IdeaHub Board 3 Pro brings to your meeting rooms, and what GS IT adds around it.",
    data: [
      { icon: ihIcons.video, title: "Eye-friendly screen", description: "4K soft light with optical anti-blue light." },
      { icon: ihIcons.wave, title: "Smart writing", description: "Handwriting to text in 10 languages, and 11 shape types." },
      { icon: ihIcons.pen, title: "Wireless 4K sharing", description: "Wi-Fi Direct, with no network or password needed." },
      { icon: ihIcons.segments, title: "Notes to go", description: "Scan a QR code to take the content away." },
      { icon: ihIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ihIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the Board 3 Pro\n fits best",
    highlightLast: 2,
    paragraphs: ["The Board 3 Pro is for spaces that need a shared screen and a whiteboard more than a video camera: open discussion areas, training rooms, stores and hotel lobbies. Anyone can share from a phone or laptop in a tap and write over the content.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "16 ms", label: "writing latency" },
      { value: "4K", label: "soft-light screen", dark: true },
      { value: "11", label: "shape types recognised" },
      { value: "50", label: "images in bulletin mode" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "IdeaHub Board 3 Pro\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Screen and writing",
          open: true,
          rows: [
            { label: "Screen", value: "4K soft light, optical anti-blue light" },
            { label: "Writing latency", value: "16 ms" },
            { label: "Recognition", value: "Handwriting to text in 10 languages; 11 shapes" },
          ],
        },
        {
          title: "System and sharing",
          open: true,
          rows: [
            { label: "OS", value: "HarmonyOS and Windows, one-tap switching" },
            { label: "OPS", value: "Optional" },
            { label: "Camera", value: "None built in; add a USB camera or video bar for video meetings" },
            { label: "Projection", value: "Wi-Fi Direct 4K; NFC from Huawei phones" },
            { label: "Bulletin board", value: "Up to 50 images in a loop" },
          ],
        },
      ],
      [
        {
          title: "Device",
          open: true,
          rows: [
            { label: "Models", value: "IHB2-65PB, IHB2-75PB, IHB2-86PB" },
            { label: "Dimensions (H x W x D)", value: "65\": 892.5 x 1484.5 x 91.6 mm; 75\": 1016.9 x 1705.7 x 91.8 mm; 86\": 1157.0 x 1953.0 x 91.8 mm" },
            { label: "Net weight", value: "65\": 35.2 kg; 75\": 46.7 kg; 86\": 61.6 kg" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "IdeaHub Board 3 Pro\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the IdeaHub Board 3 Pro for?", answer: "Discussion areas, training rooms, stores and hotels that need a whiteboard and wireless sharing. We confirm the model after reviewing your rooms, seating and meeting platforms." },
      { question: "Is the IdeaHub Board 3 Pro a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing meeting room screens?", answer: "Yes, from Huawei or another brand. We survey the room, remove the old screens and equipment, and install and configure the IdeaHub with minimal disruption." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the IdeaHub Board 3 Pro, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Does the Board 3 Pro have a camera?", answer: "No. The Board 3 Pro has no built-in camera; it is built for whiteboarding and wireless sharing. For video meetings, add a USB camera or video bar, or choose the IdeaHub B3, S3 or ES3, which have cameras built in." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the Board 3 Pro in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "IdeaHub S3", text: "Cloud meetings · 4K dual-lens camera", image: `${IMG}/ideahub-s3.webp`, href: `${IH_STORE}/ideahub-s3` },
      { title: "IdeaHub B3", text: "Everyday meeting rooms · 4K camera", image: `${IMG}/ideahub-b3.webp`, href: `${IH_STORE}/ideahub-b3` },
      { title: "IdeaHub K3", text: "Education · TÜV eye-comfort certified", image: `${IMG}/ideahub-k3.webp`, href: `${IH_STORE}/ideahub-k3` },
    ],
  },
  enquiryTabs: ihEnquiry({
    page: "/store/interactive-display/huawei/ideahub-board-3-pro",
    product: NAME,
    heading: "Get a quote\n for the IdeaHub Board 3 Pro",
    highlightLast: 6,
    models: [],
  }),
  footNote: ihFootNote,
};
