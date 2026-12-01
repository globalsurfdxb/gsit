import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine AR280";

const DATASHEET = { text: "Download the eKitEngine AR280 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-ekitengine-ar280-datasheet.pdf" };

// Generated from huawei-ekit/ekitengine-ar280/index.html
export const ekitengineAr280: LogitechProductData = {
  slug: "ekitengine-ar280",
  seo: { title: "Huawei eKitEngine AR280 in Dubai | SME networking | GS IT", description: "eKitEngine AR280 from GS IT, a Huawei partner in Dubai. 2.5GE router for small offices with PoE+, application control, VPN and control of up to 16 APs." },
  name: "Huawei eKitEngine AR280",
  image: `${IMG}/ekitengine-ar280.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-ar280.webp`, alt: "Huawei eKitEngine AR280" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit 2.5GE router",
    heading: "eKitEngine\n AR280",
    highlightLast: 1,
    description: "2.5GE multi-service router for small offices, with PoE+ ports, application control, VPN and control of up to 16 access points.",
    pills: ["2.5GE router", "PoE+ ports"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Model", value: "eKitEngine AR280" },
      { label: "Ports", value: "1 x 2.5GE PoE+, 4 x GE PoE+" },
      { label: "Users", value: "Up to 150 devices" },
      { label: "Wi-Fi control", value: "Up to 16 access points" },
      { label: "IPsec", value: "16 tunnels" },
    ],
    aboutTitle: "About this product",
    about: [
      { label: "PoE+ built in", text: "powers access points and phones directly" },
      { label: "Application control", text: "identifies 500+ applications" },
      { label: "Site-to-site VPN", text: "16 IPsec tunnels" },
      { label: "Wi-Fi control", text: "manages up to 16 eKit access points" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine AR280 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "PoE+ built in", description: "Powers access points and phones directly." },
      { icon: ekIcons.bolt, title: "Application control", description: "Identifies 500+ applications." },
      { icon: ekIcons.link, title: "Site-to-site VPN", description: "16 IPsec tunnels." },
      { icon: ekIcons.segments, title: "Wi-Fi control", description: "Manages up to 16 eKit access points." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AR280\n fits best",
    highlightLast: 2,
    paragraphs: ["The AR280 is the gateway for a small office on eKit: internet, VPN, application control and PoE+ in one device, with built-in control of the access points.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "2 Gbps", label: "egress bandwidth" },
      { value: "150", label: "connected devices", dark: true },
      { value: "16", label: "access points managed" },
      { value: "500+", label: "applications identified" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine AR280\n key specifications",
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
            { label: "IPsec tunnels", value: "16" },
            { label: "Connected devices", value: "Up to 150" },
          ],
        },
        {
          title: "Ports",
          open: true,
          rows: [
            { label: "2.5GE", value: "1 x 2.5GE PoE+ (WAN)" },
            { label: "GE", value: "4 x GE PoE+" },
            { label: "Cooling", value: "Fanless" },
          ],
        },
      ],
      [
        {
          title: "Management",
          open: true,
          rows: [
            { label: "Wi-Fi control", value: "Up to 16 APs, 32 devices" },
            { label: "Application control", value: "500+ applications" },
            { label: "Platforms", value: "HUAWEI eKit app, SNC cloud, web" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine AR280\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine AR280 for?", answer: "Small offices and branches with up to around 150 devices and a handful of access points. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine AR280 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine AR280, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AR280 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine S620 series", text: "10GE core · 25GE and 100GE", image: `${IMG}/ekitengine-s620.webp`, href: ekHref("ekitengine-s620") },
      { title: "eKitEngine AR180 series", text: "Wi-Fi 7 router · Fanless", image: `${IMG}/ekitengine-ar180.webp`, href: ekHref("ekitengine-ar180") },
      { title: "eKitEngine USG6000F-S series", text: "SME firewall · IPS and antivirus", image: `${IMG}/ekitengine-usg6000f-s.webp`, href: ekHref("ekitengine-usg6000f-s") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-ar280"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine AR280",
    highlightLast: 4,
    models: [],
  }),
  footNote: ekFootNote,
};
