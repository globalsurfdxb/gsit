import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekModelLink, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine S620 series";

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: ekModelLink(name),
});

// Generated from huawei-ekit/ekitengine-s620/index.html
export const ekitengineS620: LogitechProductData = {
  slug: "ekitengine-s620",
  seo: { title: "Huawei eKitEngine S620 series in Dubai | GS IT", description: "eKitEngine S620 series from GS IT, a Huawei partner in Dubai. 10GE core switches for SME networks, with 25GE and 100GE ports and up to 1,568 Gbps switching." },
  name: "Huawei eKitEngine S620 series",
  image: `${IMG}/ekitengine-s620.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-s620.webp`, alt: "Huawei eKitEngine S620 series" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit 10GE core switch",
    heading: "eKitEngine\n S620 series",
    highlightLast: 2,
    description: "10GE core switches for the centre of an SME network, with 25GE and 100GE ports and up to 1,568 Gbps switching.",
    pills: ["10GE core", "25GE and 100GE"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Series", value: "eKitEngine S620" },
      { label: "Role", value: "Core and aggregation" },
      { label: "Top model", value: "S620-24T16X8Y2CZ" },
      { label: "Switching", value: "Up to 1,568 Gbps" },
      { label: "Redundancy", value: "VRRP, Smart Link" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "10GE core", text: "16 x 10GE SFP+ for access switch uplinks" },
      { label: "25GE and 100GE", text: "for servers, storage and future growth" },
      { label: "High availability", text: "VRRP and Smart Link" },
      { label: "App managed", text: "monitored from the HUAWEI eKit app" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "eKitEngine S620 series\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        columns: 2,
        models: [
          model("S620-24T16X8Y2CZ", "Hybrid optical-electrical core switch.", ["24 x GE, 16 x 10GE, 8 x 25GE, 2 x 40/100GE", "1,568 Gbps switching, 1,167 Mpps"]),
          model("S620-16X8YZ", "All-optical core switch.", ["16 x 10GE SFP+, 8 x 25GE SFP28", "1,120 Gbps switching, expansion slot"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine S620 series brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "10GE core", description: "16 x 10GE SFP+ for access switch uplinks." },
      { icon: ekIcons.bolt, title: "25GE and 100GE", description: "For servers, storage and future growth." },
      { icon: ekIcons.link, title: "High availability", description: "VRRP and Smart Link." },
      { icon: ekIcons.segments, title: "App managed", description: "Monitored from the HUAWEI eKit app." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S620 series\n fits best",
    highlightLast: 2,
    paragraphs: ["The S620 sits at the centre of an eKit network, connecting the access switches on each floor to servers, storage and the internet router at 10GE and above.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "1,568 Gbps", label: "switching capacity" },
      { value: "1,167 Mpps", label: "forwarding", dark: true },
      { value: "8 x 25GE", label: "SFP28 ports" },
      { value: "2 x 100GE", label: "QSFP28 ports" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine S620 series\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "S620-24T16X8Y2CZ",
          open: true,
          rows: [
            { label: "Ports", value: "24 x GE, 16 x 10GE SFP+, 8 x 25GE SFP28, 2 x 40/100GE QSFP28" },
            { label: "Switching capacity", value: "1,568 Gbps" },
            { label: "Forwarding", value: "1,167 Mpps" },
          ],
        },
        {
          title: "S620-16X8YZ",
          open: true,
          rows: [
            { label: "Ports", value: "16 x GE/2.5GE/10GE SFP+, 8 x up to 25GE SFP28" },
            { label: "Switching capacity", value: "1,120 Gbps" },
            { label: "Forwarding", value: "833 Mpps" },
            { label: "Expansion", value: "1 card slot" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Redundancy", value: "Smart Link, VRRP" },
            { label: "Upgrades", value: "HOUP smart upgrade" },
            { label: "Management", value: "HUAWEI eKit app, web, CLI" },
          ],
        },
      ],
    ],
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine S620 series\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine S620 series for?", answer: "SMEs that need a 10GE core for several floors, a server room or a small data room. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine S620 series a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine S620 series, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S620 series in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine S310S series", text: "PoE+ · Fanless models", image: `${IMG}/ekitengine-s310s.webp`, href: ekHref("ekitengine-s310s") },
      { title: "eKitEngine S310 series", text: "2.5GE PoE+ · 10GE uplinks", image: `${IMG}/ekitengine-s310.webp`, href: ekHref("ekitengine-s310") },
      { title: "eKitEngine AR180 series", text: "Wi-Fi 7 router · Fanless", image: `${IMG}/ekitengine-ar180.webp`, href: ekHref("ekitengine-ar180") },
      { title: "eKitEngine AR280", text: "2.5GE router · PoE+ ports", image: `${IMG}/ekitengine-ar280.webp`, href: ekHref("ekitengine-ar280") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-s620"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine S620 series",
    highlightLast: 5,
    models: ["S620-24T16X8Y2CZ", "S620-16X8YZ"],
  }),
  footNote: ekFootNote,
};
