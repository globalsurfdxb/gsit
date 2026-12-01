import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { IH_IMG as IMG, IH_STORE, ihCrumbs, ihHeroButtons, ihQuals, ihIcons, ihEnquiry, ihFootNote } from "./ideahub-shared";

const NAME = "IdeaHub S3";

const DATASHEET = { text: "Download the IdeaHub S3 datasheet (PDF)", href: "/assets/datasheets/huawei/ideahub/huawei-ideahub-s3-datasheet.pdf" };

// Generated from huawei-ideahub-interactive-display-products/ideahub-s3/index.html
export const ideahubS3: LogitechProductData = {
  slug: "ideahub-s3",
  seo: { title: "Huawei IdeaHub S3 in Dubai | Interactive displays | GS IT", description: "IdeaHub S3 from GS IT, a Huawei partner in Dubai. Flagship board for cloud meetings and bring-your-own-meeting, with a 4K dual-lens camera and 24 mics." },
  name: "Huawei IdeaHub S3",
  image: `${IMG}/ideahub-s3.webp`,
  quals: ihQuals,
  heroData: {
    crumbs: ihCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ideahub-s3.webp`, alt: "Huawei IdeaHub S3 product view" },
      { src: `${IMG}/ideahub-s3-in-use.webp`, alt: "Huawei IdeaHub S3 in use" },
    ],
    badge: huaweiBadge,
    tag: "Huawei flagship meeting board",
    heading: "IdeaHub\n S3",
    highlightLast: 1,
    description: "Flagship meeting board for cloud meetings and bring-your-own-meeting, with a 4K dual-lens camera, 24-mic array and 66 W Type-C charging.",
    pills: ["Cloud meetings", "4K dual-lens camera"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "IdeaHub S3" },
      { label: "Models", value: "IHS3-65SA, IHS3-75SA, IHS3-86SA" },
      { label: "Camera", value: "4K dual-lens, 5x zoom" },
      { label: "Microphones", value: "24-mic array, 15 m pickup" },
      { label: "Speakers", value: "70 W, 5 drivers" },
      { label: "System", value: "HarmonyOS and Windows, one-tap switching" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Dual-lens camera", text: "4K with 5x zoom, stable lens switching and speaker tracking" },
      { label: "Clear audio", text: "24 mics with 15 m pickup and AI noise reduction" },
      { label: "Bring your own meeting", text: "move a laptop or phone call onto the room's camera, mics and speakers" },
      { label: "Security", text: "CC EAL6+ certified, with an electronic privacy shield" },
    ],
    buttons: ihHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "One screen runs\n the whole meeting",
    highlightLast: 3,
    subhead: "What the IdeaHub S3 brings to your meeting rooms, and what GS IT adds around it.",
    data: [
      { icon: ihIcons.video, title: "Dual-lens camera", description: "4K with 5x zoom, stable lens switching and speaker tracking." },
      { icon: ihIcons.wave, title: "Clear audio", description: "24 mics with 15 m pickup and AI noise reduction." },
      { icon: ihIcons.pen, title: "Bring your own meeting", description: "Move a laptop or phone call onto the room's camera, mics and speakers." },
      { icon: ihIcons.segments, title: "Security", description: "CC EAL6+ certified, with an electronic privacy shield." },
      { icon: ihIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ihIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S3\n fits best",
    highlightLast: 2,
    paragraphs: ["The S3 is Huawei's flagship board for cloud meetings, unveiled at MWC 2025 and launched in the UAE in August 2025. It suits executive offices and meeting rooms that run Huawei Cloud Meeting natively, or Teams, Zoom and Webex through bring-your-own-meeting.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "24", label: "microphones" },
      { value: "15 m", label: "sound pickup", dark: true },
      { value: "66 W", label: "Type-C charging" },
      { value: "100,000 h", label: "MTBF (over)" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "IdeaHub S3\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Camera and audio",
          open: true,
          rows: [
            { label: "Camera", value: "4K dual-lens, 5x zoom, speaker tracking" },
            { label: "Microphones", value: "24-mic array, 15 m pickup" },
            { label: "Speakers", value: "2 tweeters, 2 full-range, 1 woofer; 60 Hz to 20 kHz; 70 W" },
          ],
        },
        {
          title: "Meetings and sharing",
          open: true,
          rows: [
            { label: "Cloud meetings", value: "Huawei Cloud Meeting native at 1080p; other apps in OPS mode" },
            { label: "BYOM", value: "Supported" },
            { label: "Projection", value: "Up to 9 screens at once" },
            { label: "Type-C", value: "66 W charging" },
          ],
        },
      ],
      [
        {
          title: "Device",
          open: true,
          rows: [
            { label: "Models", value: "IHS3-65SA, IHS3-75SA, IHS3-86SA" },
            { label: "Dimensions (H x W x D)", value: "65\": 935.5 x 1484.5 x 91.6 mm; 75\": 1059.9 x 1705.7 x 91.8 mm; 86\": 1200.0 x 1953.0 x 91.8 mm" },
            { label: "Net weight", value: "65\": 37.0 kg; 75\": 49.5 kg; 86\": 64.4 kg" },
            { label: "MTBF", value: "Over 100,000 hours" },
            { label: "Security", value: "CC EAL6+" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "IdeaHub S3\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the IdeaHub S3 for?", answer: "Executive offices and meeting rooms that run cloud meetings. We confirm the model after reviewing your rooms, seating and meeting platforms." },
      { question: "Is the IdeaHub S3 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing meeting room screens?", answer: "Yes, from Huawei or another brand. We survey the room, remove the old screens and equipment, and install and configure the IdeaHub with minimal disruption." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the IdeaHub S3, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Does it work with Microsoft Teams and Zoom?", answer: "Yes, through bring-your-own-meeting: start the call on your laptop and the IdeaHub camera, microphones and speakers take over. We confirm the setup for your platform before you order." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S3 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "IdeaHub ES3", text: "On-premises and cloud · 4K dual-lens camera", image: `${IMG}/ideahub-es3.webp`, href: `${IH_STORE}/ideahub-es3` },
      { title: "IdeaHub B3", text: "Everyday meeting rooms · 4K camera", image: `${IMG}/ideahub-b3.webp`, href: `${IH_STORE}/ideahub-b3` },
      { title: "IdeaHub Board 3 Pro", text: "Whiteboard and sharing · 4K soft-light screen", image: `${IMG}/ideahub-board-3-pro.webp`, href: `${IH_STORE}/ideahub-board-3-pro` },
    ],
  },
  enquiryTabs: ihEnquiry({
    page: "/store/interactive-display/huawei/ideahub-s3",
    product: NAME,
    heading: "Get a quote\n for the IdeaHub S3",
    highlightLast: 4,
    models: [],
  }),
  footNote: ihFootNote,
};
