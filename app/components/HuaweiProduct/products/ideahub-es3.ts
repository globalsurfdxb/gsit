import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { IH_IMG as IMG, IH_STORE, ihCrumbs, ihHeroButtons, ihQuals, ihIcons, ihEnquiry, ihFootNote } from "./ideahub-shared";

const NAME = "IdeaHub ES3";

const DATASHEET = { text: "Download the IdeaHub ES3 datasheet (PDF)", href: "/assets/datasheets/huawei/ideahub/huawei-ideahub-es3-datasheet.pdf" };

// Generated from huawei-ideahub-interactive-display-products/ideahub-es3/index.html
export const ideahubEs3: LogitechProductData = {
  slug: "ideahub-es3",
  seo: { title: "Huawei IdeaHub ES3 in Dubai | Interactive displays | GS IT", description: "IdeaHub ES3 from GS IT, a Huawei partner in Dubai. Flagship meeting board with on-premises 4K video conferencing, a 4K dual-lens camera and 24 mics." },
  name: "Huawei IdeaHub ES3",
  image: `${IMG}/ideahub-es3.webp`,
  quals: ihQuals,
  heroData: {
    crumbs: ihCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ideahub-es3.webp`, alt: "Huawei IdeaHub ES3 product view" },
      { src: `${IMG}/ideahub-es3-in-use.webp`, alt: "Huawei IdeaHub ES3 in use" },
    ],
    badge: huaweiBadge,
    tag: "Huawei flagship meeting board",
    heading: "IdeaHub\n ES3",
    highlightLast: 1,
    description: "Flagship meeting board with on-premises 4K video conferencing, cloud meetings and bring-your-own-meeting, a 4K dual-lens camera and a 24-mic array.",
    pills: ["On-premises and cloud", "4K dual-lens camera"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "IdeaHub ES3" },
      { label: "Sizes", value: "65, 75 and 86 inch" },
      { label: "Camera", value: "4K 30 fps, dual-lens, 5x zoom" },
      { label: "Microphones", value: "24-mic array, 15 m pickup" },
      { label: "Speakers", value: "70 W, 5 drivers" },
      { label: "System", value: "HarmonyOS; Windows with OPS" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Three meeting modes", text: "on-premises video, cloud meetings and bring-your-own-meeting" },
      { label: "Dual-lens camera", text: "wide-angle and telephoto lenses with 5x zoom and speaker tracking" },
      { label: "Room-filling audio", text: "24 mics pick up voices 15 m away, and AI filters out over 300 noise types" },
      { label: "Up to 9 shared screens", text: "content from phones, laptops and tablets side by side" },
    ],
    buttons: ihHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "One screen runs\n the whole meeting",
    highlightLast: 3,
    subhead: "What the IdeaHub ES3 brings to your meeting rooms, and what GS IT adds around it.",
    data: [
      { icon: ihIcons.video, title: "Three meeting modes", description: "On-premises video, cloud meetings and bring-your-own-meeting." },
      { icon: ihIcons.wave, title: "Dual-lens camera", description: "Wide-angle and telephoto lenses with 5x zoom and speaker tracking." },
      { icon: ihIcons.pen, title: "Room-filling audio", description: "24 mics pick up voices 15 m away, and AI filters out over 300 noise types." },
      { icon: ihIcons.segments, title: "Up to 9 shared screens", description: "Content from phones, laptops and tablets side by side." },
      { icon: ihIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ihIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the ES3\n fits best",
    highlightLast: 2,
    paragraphs: ["The ES3 is for boardrooms and large meeting rooms that use an on-premises video conferencing system as well as cloud meetings. It keeps internal meetings on your own network at up to full 4K, joins Huawei Cloud, Zoom and Teams meetings, and frames and tracks speakers automatically.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "24", label: "microphones" },
      { value: "15 m", label: "sound pickup", dark: true },
      { value: "5x", label: "camera zoom" },
      { value: "16 ms", label: "writing latency" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "IdeaHub ES3\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Camera",
          open: true,
          rows: [
            { label: "Resolution", value: "4K at 30 fps" },
            { label: "Lenses", value: "1 x wide-angle, 1 x telephoto" },
            { label: "Zoom", value: "5x" },
            { label: "Distortion", value: "Under 2%" },
            { label: "Tracking", value: "Speaker tracking, Auto-Framing, 6-pane Auto-Crop View" },
          ],
        },
        {
          title: "Audio",
          open: true,
          rows: [
            { label: "Microphones", value: "24-mic array, 100 Hz to 20 kHz" },
            { label: "Pickup distance", value: "15 m" },
            { label: "Noise reduction", value: "AI filters over 300 noise types" },
            { label: "Speakers", value: "2 tweeters, 2 full-range, 1 woofer; 60 Hz to 20 kHz; 70 W" },
          ],
        },
      ],
      [
        {
          title: "Meetings",
          open: true,
          rows: [
            { label: "On-premises", value: "1080p 30 fps video; 4K 30 fps with license upgrade" },
            { label: "Huawei Cloud Meeting SmartRooms", value: "1080p 30 fps video" },
            { label: "Other cloud platforms", value: "Zoom, Microsoft Teams" },
            { label: "BYOM", value: "Supported" },
          ],
        },
        {
          title: "System",
          open: true,
          rows: [
            { label: "OS", value: "HarmonyOS built in; Windows with OPS" },
            { label: "CPU", value: "8 cores" },
            { label: "Memory", value: "12 GB RAM, 128 GB flash" },
            { label: "Writing latency", value: "16 ms" },
            { label: "Sizes", value: "65, 75 and 86 inch" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "IdeaHub ES3\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the IdeaHub ES3 for?", answer: "Boardrooms and large meeting rooms that need on-premises video conferencing alongside cloud meetings. We confirm the model after reviewing your rooms, seating and meeting platforms." },
      { question: "Is the IdeaHub ES3 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing meeting room screens?", answer: "Yes, from Huawei or another brand. We survey the room, remove the old screens and equipment, and install and configure the IdeaHub with minimal disruption." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the IdeaHub ES3, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the ES3 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "IdeaHub S3", text: "Cloud meetings · 4K dual-lens camera", image: `${IMG}/ideahub-s3.webp`, href: `${IH_STORE}/ideahub-s3` },
      { title: "IdeaHub B3", text: "Everyday meeting rooms · 4K camera", image: `${IMG}/ideahub-b3.webp`, href: `${IH_STORE}/ideahub-b3` },
    ],
  },
  enquiryTabs: ihEnquiry({
    page: "/store/interactive-display/huawei/ideahub-es3",
    product: NAME,
    heading: "Get a quote\n for the IdeaHub ES3",
    highlightLast: 4,
    models: [],
  }),
  footNote: ihFootNote,
};
