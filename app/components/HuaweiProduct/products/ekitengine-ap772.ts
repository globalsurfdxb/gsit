import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { EK_IMG as IMG, ekHref, ekCrumbs, ekHeroButtons, ekQuals, ekIcons, ekEnquiry, ekModelLink, ekFootNote } from "./ekit-shared";

const NAME = "eKitEngine AP772 and AP772E";

const DATASHEET = { text: "Download the eKitEngine AP772 and AP772E datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-ekitengine-ap772-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: ekModelLink(name),
});

// Generated from huawei-ekit/ekitengine-ap772/index.html
export const ekitengineAp772: LogitechProductData = {
  slug: "ekitengine-ap772",
  seo: { title: "Huawei eKitEngine AP772 and AP772E in Dubai | GS IT", description: "eKitEngine AP772 and AP772E from GS IT, a Huawei partner in Dubai. Outdoor Wi-Fi 7 for large open areas, with up to 1,024 users and 250 m coverage." },
  name: "Huawei eKitEngine AP772 and AP772E",
  image: `${IMG}/ekitengine-ap772.webp`,
  quals: ekQuals,
  heroData: {
    crumbs: ekCrumbs(NAME),
    gallery: [
      { src: `${IMG}/ekitengine-ap772.webp`, alt: "Huawei eKitEngine AP772 and AP772E" },
    ],
    badge: huaweiBadge,
    tag: "Huawei eKit outdoor Wi-Fi 7 access point",
    heading: "eKitEngine\n AP772 and AP772E",
    highlightLast: 3,
    description: "Higher-speed outdoor Wi-Fi 7 for large open areas: 6.45 Gbps, up to 1,024 users and up to 250 m optimal coverage on the AP772E.",
    pills: ["Outdoor Wi-Fi 7", "Up to 250 m"],
    meta: [
      { label: "Brand", value: "Huawei eKit" },
      { label: "Models", value: "eKitEngine AP772, AP772E" },
      { label: "Standard", value: "Wi-Fi 7, outdoor" },
      { label: "Device rate", value: "6.45 Gbps" },
      { label: "Users", value: "130 recommended, 1,024 max" },
      { label: "Coverage", value: "140 m (AP772), 250 m (AP772E)" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "6.45 Gbps outdoors", text: "4x4 on 5 GHz for busy open areas" },
      { label: "Long range", text: "up to 250 m optimal coverage on the AP772E" },
      { label: "Fibre uplink", text: "10GE SFP+ on the AP772E for long runs" },
      { label: "High power", text: "30 dBm transmit power" },
    ],
    buttons: ekHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "eKitEngine AP772 and AP772E\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        columns: 2,
        models: [
          model("eKitEngine AP772", "Outdoor Wi-Fi 7 with omnidirectional antenna.", ["140 m optimal coverage", "2.5GE uplink"]),
          model("eKitEngine AP772E", "Long-range outdoor Wi-Fi 7.", ["250 m optimal coverage", "2.5GE + 10GE SFP+ uplinks"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Enterprise-grade networking,\n sized for smaller sites",
    highlightLast: 4,
    subhead: "What the eKitEngine AP772 and AP772E brings to your network, and what GS IT adds around it.",
    data: [
      { icon: ekIcons.wave, title: "6.45 Gbps outdoors", description: "4x4 on 5 GHz for busy open areas." },
      { icon: ekIcons.bolt, title: "Long range", description: "Up to 250 m optimal coverage on the AP772E." },
      { icon: ekIcons.link, title: "Fibre uplink", description: "10GE SFP+ on the AP772E for long runs." },
      { icon: ekIcons.segments, title: "High power", description: "30 dBm transmit power." },
      { icon: ekIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: ekIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AP772 and AP772E\n fit best",
    highlightLast: 2,
    paragraphs: ["The AP772 and AP772E cover large outdoor areas where many people gather: school grounds, plazas, resorts and sports areas. The AP772E adds a 10GE fibre uplink for runs too long for copper.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "6.45 Gbps", label: "device rate" },
      { value: "250 m", label: "coverage (AP772E)", dark: true },
      { value: "1,024", label: "max users" },
      { value: "30 dBm", label: "transmit power" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "eKitEngine AP772 and AP772E\n key specifications",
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
            { label: "Spatial streams", value: "2.4 GHz 2x2, 5 GHz 4x4" },
            { label: "Channel width", value: "40 MHz (2.4), 160 MHz (5 GHz)" },
            { label: "Device rate", value: "6.45 Gbps" },
            { label: "Transmit power", value: "28 dBm (2.4 GHz), 30 dBm (5 GHz)" },
          ],
        },
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "AP772 ports", value: "2.5GE" },
            { label: "AP772E ports", value: "2.5GE + 10GE SFP+" },
            { label: "Power", value: "PoE 802.3bt/at/af or 48 V DC" },
            { label: "AP772E max power", value: "20.4 W" },
            { label: "Mounting", value: "Wall or pole" },
          ],
        },
      ],
      [
        {
          title: "Capacity",
          open: true,
          rows: [
            { label: "Recommended users", value: "130" },
            { label: "Maximum users", value: "1,024" },
            { label: "Optimal coverage", value: "140 m / 250 m" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "eKitEngine AP772 and AP772E\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the eKitEngine AP772 and AP772E for?", answer: "Large outdoor areas such as school grounds, resorts, plazas and sports facilities. We confirm the model after reviewing your site, users and current equipment." },
      { question: "Is the eKitEngine AP772 and AP772E a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing network equipment?", answer: "Yes, from Huawei or another brand. We survey the site, plan the replacement and swap the equipment over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the eKitEngine AP772 and AP772E, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Can I manage it from my phone?", answer: "Yes. eKit devices are added and managed through the HUAWEI eKit app, with health checks and alerts. The eKit SNC cloud platform gives the same view in a browser." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AP772 and AP772E in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "eKitEngine AP673", text: "Tri-radio Wi-Fi 7 · 5GE uplink", image: `${IMG}/ekitengine-ap673.webp`, href: ekHref("ekitengine-ap673") },
      { title: "eKitEngine AP771", text: "Outdoor Wi-Fi 7 · 130 m coverage", image: `${IMG}/ekitengine-ap771.webp`, href: ekHref("ekitengine-ap771") },
      { title: "eKitEngine S310S series", text: "PoE+ · Fanless models", image: `${IMG}/ekitengine-s310s.webp`, href: ekHref("ekitengine-s310s") },
      { title: "eKitEngine S310 series", text: "2.5GE PoE+ · 10GE uplinks", image: `${IMG}/ekitengine-s310.webp`, href: ekHref("ekitengine-s310") },
    ],
  },
  enquiryTabs: ekEnquiry({
    page: ekHref("ekitengine-ap772"),
    product: NAME,
    heading: "Get a quote\n for the eKitEngine AP772 and AP772E",
    highlightLast: 6,
    models: ["eKitEngine AP772", "eKitEngine AP772E"],
  }),
  footNote: ekFootNote,
};
