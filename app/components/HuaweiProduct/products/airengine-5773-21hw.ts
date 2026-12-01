import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { WL_IMG as IMG, wlHref, wlCrumbs, wlHeroButtons, wlQuals, wlIcons, wlEnquiry, wlFootNote } from "./wlan-shared";

const NAME = "AirEngine 5773-21HW";

const DATASHEET = { text: "Download the AirEngine 5773-21HW datasheet (PDF)", href: "/assets/datasheets/huawei/wlan-solutions/huawei-airengine-5773-21hw-datasheet.pdf" };

// Generated from huawei-wlan-solutions/airengine-5773-21hw/index.html
export const airengine577321hw: LogitechProductData = {
  slug: "airengine-5773-21hw",
  seo: { title: "Huawei AirEngine 5773-21HW in Dubai | Wireless | GS IT", description: "AirEngine 5773-21HW from GS IT, a Huawei partner in Dubai. Dual-radio Wi-Fi 7 with four wired ports, for rooms that need Wi-Fi and wired links from one device." },
  name: "Huawei AirEngine 5773-21HW",
  image: `${IMG}/ap-wallplate.webp`,
  quals: wlQuals,
  heroData: {
    crumbs: wlCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ap-wallplate.webp`, alt: "Huawei AirEngine 5773-21HW" },
    ],
    badge: huaweiBadge,
    tag: "Huawei in-room Wi-Fi 7 access point",
    heading: "AirEngine\n 5773-21HW",
    highlightLast: 1,
    description: "Dual-radio Wi-Fi 7 with four wired ports, for rooms that need Wi-Fi and wired connections from one device.",
    pills: ["Wi-Fi 7", "4 x GE wired ports"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Model", value: "AirEngine 5773-21HW" },
      { label: "Standard", value: "Wi-Fi 7" },
      { label: "Max rate", value: "3.57 Gbps" },
      { label: "Spatial streams", value: "2 + 2" },
      { label: "Uplink", value: "1 x 2.5GE optical" },
      { label: "Wired ports", value: "4 x GE" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "Wi-Fi and wired in one", text: "4 GE ports for TVs, phones and desks" },
      { label: "Optical uplink", text: "1 x 2.5GE optical port" },
      { label: "Wi-Fi 7", text: "dual-radio, 3.57 Gbps" },
      { label: "Central control", text: "managed with the rest of your AirEngine network" },
    ],
    buttons: wlHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Wi-Fi that keeps up\n when every seat is taken",
    highlightLast: 5,
    subhead: "What the AirEngine 5773-21HW brings to your network, and what GS IT adds around it.",
    data: [
      { icon: wlIcons.wave, title: "Wi-Fi and wired in one", description: "4 GE ports for TVs, phones and desks." },
      { icon: wlIcons.bolt, title: "Optical uplink", description: "1 x 2.5GE optical port." },
      { icon: wlIcons.link, title: "Wi-Fi 7", description: "Dual-radio, 3.57 Gbps." },
      { icon: wlIcons.segments, title: "Central control", description: "Managed with the rest of your AirEngine network." },
      { icon: wlIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: wlIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the 5773-21HW\n fits best",
    highlightLast: 2,
    paragraphs: ["The 5773-21HW puts Wi-Fi 7 and wired ports in the room itself. It suits hotels, dormitories and offices where each room needs Wi-Fi plus a few wired connections.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "3.57 Gbps", label: "max rate" },
      { value: "4 x GE", label: "wired ports", dark: true },
      { value: "2.5GE", label: "optical uplink" },
      { value: "Wi-Fi 7", label: "dual-radio" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AirEngine 5773-21HW\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Radio",
          open: true,
          rows: [
            { label: "Standard", value: "Wi-Fi 7" },
            { label: "Spatial streams", value: "2 + 2" },
            { label: "Max rate", value: "3.57 Gbps" },
          ],
        },
        {
          title: "Ports",
          open: true,
          rows: [
            { label: "Uplink", value: "1 x 2.5GE optical" },
            { label: "Wired ports", value: "4 x GE electrical" },
          ],
        },
      ],
      [
        {
          title: "Physical",
          open: true,
          rows: [
            { label: "Dimensions", value: "185 x 185 x 42 mm" },
            { label: "Power input", value: "DC 12 V ±10%" },
            { label: "Max power", value: "12.6 W" },
            { label: "Operating temperature", value: "0°C to +40°C" },
            { label: "PEN", value: "Optical uplink works with Huawei PEN" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "AirEngine 5773-21HW\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the AirEngine 5773-21HW for?", answer: "Hotel rooms, dormitories and offices that need Wi-Fi and wired ports in each room. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the AirEngine 5773-21HW a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing Wi-Fi?", answer: "Yes, from Huawei or another brand. We survey the site, plan coverage for the new access points and swap them over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the AirEngine 5773-21HW, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the 5773-21HW in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "AirEngine 5773-21", text: "Wi-Fi 7 · 3.57 Gbps", image: `${IMG}/ap-square.webp`, href: wlHref("airengine-5773-21") },
      { title: "AirEngine 5776-26", text: "6.45 Gbps · 1,200 users", image: `${IMG}/ap-round.webp`, href: wlHref("airengine-5776-26") },
      { title: "AirEngine 6776-57T", text: "Tri-band with 6 GHz · 1,800 users", image: `${IMG}/ap-round.webp`, href: wlHref("airengine-6776-57t") },
    ],
  },
  enquiryTabs: wlEnquiry({
    page: wlHref("airengine-5773-21hw"),
    product: NAME,
    heading: "Get a quote\n for the AirEngine 5773-21HW",
    highlightLast: 4,
    models: [],
  }),
  footNote: wlFootNote,
};
