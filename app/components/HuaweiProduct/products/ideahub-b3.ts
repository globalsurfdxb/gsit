import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { IH_IMG as IMG, IH_STORE, ihCrumbs, ihHeroButtons, ihQuals, ihIcons, ihEnquiry, ihFootNote } from "./ideahub-shared";

const NAME = "IdeaHub B3";

const DATASHEET = { text: "Download the IdeaHub B3 datasheet (PDF)", href: "/assets/datasheets/huawei/ideahub/huawei-ideahub-b3-datasheet.pdf" };

// Generated from huawei-ideahub-interactive-display-products/ideahub-b3/index.html
export const ideahubB3: LogitechProductData = {
  slug: "ideahub-b3",
  seo: { title: "Huawei IdeaHub B3 in Dubai | Interactive displays | GS IT", description: "IdeaHub B3 from GS IT, a Huawei partner in Dubai. All-in-one meeting board with a 4K camera, cloud meetings, bring-your-own-meeting and Wi-Fi 6 sharing." },
  name: "Huawei IdeaHub B3",
  image: `${IMG}/ideahub-b3.webp`,
  quals: ihQuals,
  heroData: {
    crumbs: ihCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ideahub-b3.webp`, alt: "Huawei IdeaHub B3 product view" },
      { src: `${IMG}/ideahub-b3-in-use.webp`, alt: "Huawei IdeaHub B3 in use" },
    ],
    badge: huaweiBadge,
    tag: "Huawei all-in-one meeting board",
    heading: "IdeaHub\n B3",
    highlightLast: 1,
    description: "All-in-one board for everyday meeting rooms, open areas and training rooms, with a 4K camera, 1080p cloud meetings, bring-your-own-meeting and Wi-Fi 6 sharing.",
    pills: ["Everyday meeting rooms", "4K camera"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "IdeaHub B3" },
      { label: "Models", value: "IHB3-65SA, IHB3-75SA, IHB3-86SA" },
      { label: "Camera", value: "4K, 2x digital zoom" },
      { label: "Microphones", value: "6-mic array, 10 m pickup, 180°" },
      { label: "Speakers", value: "4 speakers, 30 W" },
      { label: "System", value: "HarmonyOS; Windows with OPS" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Bring your own meeting", text: "use Webex, Zoom and other apps on your laptop with the room's camera and mics" },
      { label: "Speaker tracking", text: "Auto-Framing and a two-person conversation mode" },
      { label: "Wi-Fi 6 sharing", text: "direct projection without joining the network" },
      { label: "Smooth writing", text: "16 ms latency with AI handwriting prediction" },
    ],
    buttons: ihHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "One screen runs\n the whole meeting",
    highlightLast: 3,
    subhead: "What the IdeaHub B3 brings to your meeting rooms, and what GS IT adds around it.",
    data: [
      { icon: ihIcons.video, title: "Bring your own meeting", description: "Use Webex, Zoom and other apps on your laptop with the room's camera and mics." },
      { icon: ihIcons.wave, title: "Speaker tracking", description: "Auto-Framing and a two-person conversation mode." },
      { icon: ihIcons.pen, title: "Wi-Fi 6 sharing", description: "Direct projection without joining the network." },
      { icon: ihIcons.segments, title: "Smooth writing", description: "16 ms latency with AI handwriting prediction." },
      { icon: ihIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ihIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the B3\n fits best",
    highlightLast: 2,
    paragraphs: ["The B3 puts video meetings, sharing and a whiteboard in every room without the cost of a flagship board. It suits regular meeting rooms, open discussion areas and training rooms.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "4K", label: "camera" },
      { value: "10 m", label: "sound pickup", dark: true },
      { value: "16 ms", label: "writing latency" },
      { value: "Wi-Fi 6", label: "direct sharing" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "IdeaHub B3\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Camera and audio",
          open: true,
          rows: [
            { label: "Camera", value: "4K, 2x digital zoom" },
            { label: "Microphones", value: "6-mic array, 10 m pickup, 180°" },
            { label: "Speakers", value: "4 speakers, 30 W, 100 Hz to 20 kHz" },
          ],
        },
        {
          title: "System",
          open: true,
          rows: [
            { label: "OS", value: "HarmonyOS; Windows with OPS" },
            { label: "CPU", value: "8 cores" },
            { label: "Memory", value: "8 GB RAM, 64 GB flash" },
            { label: "Wireless", value: "Wi-Fi 6 (2.4 and 5 GHz), NFC" },
            { label: "Writing latency", value: "16 ms" },
          ],
        },
      ],
      [
        {
          title: "Ports",
          open: true,
          rows: [
            { label: "Front and side", value: "1 x Type-C, 3 x USB 3.0" },
            { label: "Video", value: "2 x HDMI in, 1 x HDMI out" },
            { label: "Other", value: "1 x RJ45 (GE), 1 x COM, 3.5 mm line in and out" },
          ],
        },
        {
          title: "Device",
          open: true,
          rows: [
            { label: "Models", value: "IHB3-65SA, IHB3-75SA, IHB3-86SA" },
            { label: "Net weight", value: "65\": 35.5 kg; 75\": 47.8 kg; 86\": 63.0 kg" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "IdeaHub B3\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the IdeaHub B3 for?", answer: "Regular meeting rooms, open areas and training rooms. We confirm the model after reviewing your rooms, seating and meeting platforms." },
      { question: "Is the IdeaHub B3 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing meeting room screens?", answer: "Yes, from Huawei or another brand. We survey the room, remove the old screens and equipment, and install and configure the IdeaHub with minimal disruption." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the IdeaHub B3, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Does it work with Microsoft Teams and Zoom?", answer: "Yes, through bring-your-own-meeting: start the call on your laptop and the IdeaHub camera, microphones and speakers take over. We confirm the setup for your platform before you order." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the B3 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "IdeaHub ES3", text: "On-premises and cloud · 4K dual-lens camera", image: `${IMG}/ideahub-es3.webp`, href: `${IH_STORE}/ideahub-es3` },
      { title: "IdeaHub S3", text: "Cloud meetings · 4K dual-lens camera", image: `${IMG}/ideahub-s3.webp`, href: `${IH_STORE}/ideahub-s3` },
      { title: "IdeaHub Board 3 Pro", text: "Whiteboard and sharing · 4K soft-light screen", image: `${IMG}/ideahub-board-3-pro.webp`, href: `${IH_STORE}/ideahub-board-3-pro` },
      { title: "IdeaHub K3", text: "Education · TÜV eye-comfort certified", image: `${IMG}/ideahub-k3.webp`, href: `${IH_STORE}/ideahub-k3` },
    ],
  },
  enquiryTabs: ihEnquiry({
    page: "/store/interactive-display/huawei/ideahub-b3",
    product: NAME,
    heading: "Get a quote\n for the IdeaHub B3",
    highlightLast: 4,
    models: [],
  }),
  footNote: ihFootNote,
};
