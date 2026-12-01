import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine AR180 series";

const DATASHEET = { text: "Download the eKitEngine AR180 series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-ekitengine-ar180-datasheet.pdf" };

// Generated from huawei-ekit/ekitengine-ar180/index.html
export const ekitengineAr180: LogitechProductData = {
  slug: "ekitengine-ar180",
  seo: { title: "Huawei eKitEngine AR180 series in Dubai | GS IT", description: "eKitEngine AR180 series from GS IT, a Huawei partner in Dubai. Fanless all-in-one Wi-Fi 7 router for startups and small shops: routing, switching and Wi-Fi." },
  name: "Huawei eKitEngine AR180 series",
  image: `${IMG}/ekitengine-ar180.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-ar180.webp`, alt: "Huawei eKitEngine AR180 series" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit Wi-Fi 7 router",
    heading: "eKitEngine\n AR180 series",
    highlightLast: 2,
    description: "Fanless all-in-one Wi-Fi 7 router for startups and small shops: routing, switching, Wi-Fi and internet management in one box.",
    pills: ["Wi-Fi 7 router", "Fanless"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Models", value: "eKitEngine AR180, AR180 Plus" },
      { label: "Wi-Fi", value: "Wi-Fi 7" },
      { label: "Ports", value: "1 x 2.5GE WAN, 4 x GE" },
      { label: "Users", value: "Up to 100 devices" },
      { label: "Wi-Fi control", value: "Up to 8 access points" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "All in one", text: "router, switch, Wi-Fi 7 and internet management" },
      { label: "2.5GE WAN", text: "ready for faster internet plans" },
      { label: "Grows with you", text: "manages up to 8 eKit access points" },
      { label: "Silent", text: "fanless, 7 W typical power" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine AR180 series brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "All in one", description: "Router, switch, Wi-Fi 7 and internet management." },
      { icon: ekIcons.bolt, title: "2.5GE WAN", description: "Ready for faster internet plans." },
      { icon: ekIcons.link, title: "Grows with you", description: "Manages up to 8 eKit access points." },
      { icon: ekIcons.segments, title: "Silent", description: "Fanless, 7 W typical power." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AR180 series\n fits best",
    highlightLast: 2,
    paragraphs: ["The AR180 gives a startup, shop or small office everything it needs in one quiet box: internet, Wi-Fi 7, wired ports and VPN. Add eKit access points later and it manages them too.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "2 Gbps", label: "egress bandwidth" },
      { value: "100", label: "connected devices", dark: true },
      { value: "8", label: "access points managed" },
      { value: "7 W", label: "typical power" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine AR180 series\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Egress bandwidth", value: "2 Gbps" },
            { label: "VPN forwarding", value: "200 Mbps" },
            { label: "IPsec tunnels", value: "8" },
            { label: "Connected devices", value: "Up to 100" },
          ],
        },
        {
          title: "Ports and Wi-Fi",
          open: true,
          rows: [
            { label: "WAN", value: "1 x 2.5GE" },
            { label: "LAN", value: "4 x GE" },
            { label: "Wi-Fi", value: "Wi-Fi 7" },
            { label: "Wi-Fi control", value: "Up to 8 APs, 9 devices" },
          ],
        },
      ],
      [
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "CPU", value: "1.3 GHz dual-core" },
            { label: "Power", value: "13 W max, 7 W typical; AC adapter" },
            { label: "Dimensions", value: "35 x 195 x 130 mm; 0.63 kg" },
            { label: "Cooling", value: "Fanless" },
            { label: "Mounting", value: "Desk or wall" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine AR180 series\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine AR180 series for?", answer: "Startups, small shops and small offices with up to around 100 devices. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine AR180 series a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine AR180 series, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AR180 series in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine S310 series", text: "2.5GE PoE+ · 10GE uplinks", image: `${IMG}/ekitengine-s310.webp`, href: ekHref("ekitengine-s310") },
      { title: "eKitEngine S620 series", text: "10GE core · 25GE and 100GE", image: `${IMG}/ekitengine-s620.webp`, href: ekHref("ekitengine-s620") },
      { title: "eKitEngine AR280", text: "2.5GE router · PoE+ ports", image: `${IMG}/ekitengine-ar280.webp`, href: ekHref("ekitengine-ar280") },
      { title: "eKitEngine USG6000F-S series", text: "SME firewall · IPS and antivirus", image: `${IMG}/ekitengine-usg6000f-s.webp`, href: ekHref("ekitengine-usg6000f-s") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-ar180"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine AR180 series",
    highlightLast: 5,
    models: [],
  }),
  footNote: ekFootNote,
};
