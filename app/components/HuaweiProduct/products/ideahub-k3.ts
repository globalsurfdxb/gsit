import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { IH_IMG as IMG, IH_STORE, ihCrumbs, ihHeroButtons, ihQuals, ihIcons, ihEnquiry, ihFootNote } from "./ideahub-shared";

const NAME = "IdeaHub K3";

const DATASHEET = { text: "Download the IdeaHub K3 datasheet (PDF)", href: "/assets/datasheets/huawei/ideahub/huawei-ideahub-k3-datasheet.pdf" };

// Generated from huawei-ideahub-interactive-display-products/ideahub-k3/index.html
export const ideahubK3: LogitechProductData = {
  slug: "ideahub-k3",
  seo: { title: "Huawei IdeaHub K3 in Dubai | Interactive displays | GS IT", description: "IdeaHub K3 from GS IT, a Huawei partner in Dubai. Classroom display with a 4K eye-care screen, HD camera and 16 ms writing, for AI classrooms." },
  name: "Huawei IdeaHub K3",
  image: `${IMG}/ideahub-k3.webp`,
  quals: ihQuals,
  heroData: {
    crumbs: ihCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ideahub-k3.webp`, alt: "Huawei IdeaHub K3 product view" },
      { src: `${IMG}/ideahub-k3-in-use.webp`, alt: "Huawei IdeaHub K3 in use" },
    ],
    badge: huaweiBadge,
    tag: "Huawei smart classroom display",
    heading: "IdeaHub\n K3",
    highlightLast: 1,
    description: "Classroom display with a 4K eye-care screen, HD camera and 16 ms writing, at the centre of Huawei's AI classroom solution launched in 2026.",
    pills: ["Education", "TÜV eye-comfort certified"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "IdeaHub K3" },
      { label: "Models", value: "IHK3-65SA, IHK3-75SA, IHK3-86SA" },
      { label: "Screen", value: "4K soft light, optical anti-blue light" },
      { label: "Camera", value: "HD, ultra-wide" },
      { label: "Writing", value: "16 ms latency" },
      { label: "System", value: "HarmonyOS; Windows with OPS" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Eye care", text: "TÜV Rheinland Low Blue Light (hardware) and Eye Comfort certified" },
      { label: "Ultra-wide camera", text: "covers the whole classroom for remote and recorded lessons" },
      { label: "Wireless sharing", text: "Wi-Fi Direct from PC, phone or tablet, no network needed" },
      { label: "Classroom ports", text: "Type-C and USB 3.0 on the front; HDMI, Type-B and 3.5 mm on the side" },
    ],
    buttons: ihHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "One screen runs\n the whole meeting",
    highlightLast: 3,
    subhead: "What the IdeaHub K3 brings to your meeting rooms, and what GS IT adds around it.",
    data: [
      { icon: ihIcons.video, title: "Eye care", description: "TÜV Rheinland Low Blue Light (hardware) and Eye Comfort certified." },
      { icon: ihIcons.wave, title: "Ultra-wide camera", description: "Covers the whole classroom for remote and recorded lessons." },
      { icon: ihIcons.pen, title: "Wireless sharing", description: "Wi-Fi Direct from PC, phone or tablet, no network needed." },
      { icon: ihIcons.segments, title: "Classroom ports", description: "Type-C and USB 3.0 on the front; HDMI, Type-B and 3.5 mm on the side." },
      { icon: ihIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ihIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the K3\n fits best",
    highlightLast: 2,
    paragraphs: ["The K3 is built for teaching: a screen that is easy on students' eyes through a full school day, smooth writing, and a camera that covers the classroom for remote and hybrid lessons. Teachers can control it from a phone or tablet.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "4K", label: "eye-care screen" },
      { value: "16 ms", label: "writing latency", dark: true },
      { value: "3", label: "sizes" },
      { value: "2026", label: "AI classroom launch" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "IdeaHub K3\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Screen and writing",
          open: true,
          rows: [
            { label: "Screen", value: "4K (3840 x 2160) soft light, optical anti-blue light" },
            { label: "Certification", value: "TÜV Rheinland Low Blue Light (hardware), Eye Comfort" },
            { label: "Writing latency", value: "16 ms" },
          ],
        },
        {
          title: "Camera and sharing",
          open: true,
          rows: [
            { label: "Camera", value: "HD, ultra-wide angle" },
            { label: "Projection", value: "Wi-Fi Direct, dual mirroring and control" },
          ],
        },
      ],
      [
        {
          title: "Device",
          open: true,
          rows: [
            { label: "Models", value: "IHK3-65SA, IHK3-75SA, IHK3-86SA" },
            { label: "OS", value: "HarmonyOS; Windows with OPS" },
            { label: "Front ports", value: "Type-C, USB 3.0" },
            { label: "Side ports", value: "Type-B, HDMI, 3.5 mm" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "IdeaHub K3\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the IdeaHub K3 for?", answer: "Schools, universities and training centres building digital or hybrid classrooms. We confirm the model after reviewing your rooms, seating and meeting platforms." },
      { question: "Is the IdeaHub K3 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing meeting room screens?", answer: "Yes, from Huawei or another brand. We survey the room, remove the old screens and equipment, and install and configure the IdeaHub with minimal disruption." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the IdeaHub K3, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Does it work with our teaching software?", answer: "The K3 runs a range of teaching apps and supports Windows through an OPS module. We check your learning platform and software before you order." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the K3 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "IdeaHub B3", text: "Everyday meeting rooms · 4K camera", image: `${IMG}/ideahub-b3.webp`, href: `${IH_STORE}/ideahub-b3` },
      { title: "IdeaHub Board 3 Pro", text: "Whiteboard and sharing · 4K soft-light screen", image: `${IMG}/ideahub-board-3-pro.webp`, href: `${IH_STORE}/ideahub-board-3-pro` },
    ],
  },
  enquiryTabs: ihEnquiry({
    page: "/store/interactive-display/huawei/ideahub-k3",
    product: NAME,
    heading: "Get a quote\n for the IdeaHub K3",
    highlightLast: 4,
    models: [],
  }),
  footNote: ihFootNote,
};
