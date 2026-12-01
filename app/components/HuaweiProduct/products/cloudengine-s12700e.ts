import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swModelLink, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S12700E";

const DATASHEET = { text: "Download the CloudEngine S12700E datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s12700e-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: swModelLink(name),
});

// Generated from huawei-network-switches/cloudengine-s12700e/index.html
export const cloudengineS12700e: LogitechProductData = {
  slug: "cloudengine-s12700e",
  seo: { title: "Huawei CloudEngine S12700E in Dubai | Switches | GS IT", description: "CloudEngine S12700E from GS IT, a Huawei partner in Dubai. Modular campus core that manages up to 10,240 access points and 50,000+ wireless users." },
  name: "Huawei CloudEngine S12700E",
  image: `${IMG}/campus-core-switches.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/campus-core-switches.webp`, alt: "Huawei CloudEngine S12700E" },
    ],
    badge: huaweiBadge,
    tag: "Huawei modular campus core",
    heading: "CloudEngine\n S12700E",
    highlightLast: 1,
    description: "Modular campus core with wired and wireless convergence: one switch manages up to 10,240 access points and 50,000+ wireless users.",
    pills: ["Built-in Wi-Fi control", "Modular chassis"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S12700E" },
      { label: "Models", value: "S12700E-4, S12700E-8, S12700E-12" },
      { label: "Role", value: "Campus core" },
      { label: "Switching", value: "Up to 57.6 / 86.4 Tbps" },
      { label: "Wi-Fi control", value: "10,240 APs, 50,000+ users" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Wired and wireless together", text: "one policy for wired and Wi-Fi users" },
      { label: "No separate controller", text: "manages up to 10,240 access points" },
      { label: "Programmable chipset", text: "Solar chipset takes new services without new hardware" },
      { label: "Three chassis sizes", text: "4, 8 and 12 slot models" },
    ],
    buttons: swHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "CloudEngine S12700E\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("S12700E-4", "4-slot chassis", ["Smallest S12700E chassis", "Campus core for mid-size sites"]),
          model("S12700E-8", "8-slot chassis", ["More line cards for larger campuses"]),
          model("S12700E-12", "12-slot chassis", ["Highest port density in the series"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S12700E brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "Wired and wireless together", description: "One policy for wired and Wi-Fi users." },
      { icon: swIcons.bolt, title: "No separate controller", description: "Manages up to 10,240 access points." },
      { icon: swIcons.lock, title: "Programmable chipset", description: "Solar chipset takes new services without new hardware." },
      { icon: swIcons.chart, title: "Three chassis sizes", description: "4, 8 and 12 slot models." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S12700E\n fits best",
    highlightLast: 2,
    paragraphs: ["The S12700E brings the wireless controller into the core switch. Wired and wireless users share one set of policies, and large campuses run thousands of access points without a separate controller.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "10,240", label: "access points managed" },
      { value: "50,000+", label: "wireless users", dark: true },
      { value: "86.4 Tbps", label: "switching capacity (max)" },
      { value: "3", label: "chassis sizes" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S12700E\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Platform",
          open: true,
          rows: [
            { label: "Models", value: "S12700E-4, S12700E-8, S12700E-12" },
            { label: "Switching capacity", value: "Up to 57.6 / 86.4 Tbps" },
            { label: "Chipset", value: "Programmable Solar chipset" },
          ],
        },
        {
          title: "Wireless",
          open: true,
          rows: [
            { label: "Access points managed", value: "Up to 10,240" },
            { label: "Wireless users", value: "50,000+" },
          ],
        },
      ],
      [
        {
          title: "Chassis (S12700E-4 / -8 / -12)",
          open: true,
          rows: [
            { label: "Forwarding performance", value: "14,400 / 28,800 / 43,200 Mpps" },
            { label: "Switching capacity", value: "19.2 / 38.4 / 57.6 Tbps today" },
            { label: "Service card slots", value: "4 / 8 / 12" },
            { label: "SFU slots", value: "2 / 4 / 4" },
            { label: "Fan slots", value: "2 / 4 / 5" },
          ],
        },
        {
          title: "Port density (S12700E-12)",
          open: true,
          rows: [
            { label: "100GE", value: "Up to 288 ports" },
            { label: "25GE", value: "Up to 480 ports" },
            { label: "10GE", value: "Up to 576 ports" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S12700E\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S12700E for?", answer: "Large campuses that want one core for wired and wireless users. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S12700E a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S12700E, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S12700E in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S6750-H", text: "8 x 100GE uplinks · Redundant fans", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6750-h") },
      { title: "CloudEngine S6780-H", text: "Up to 16 x 400GE · MACsec on all ports", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6780-h") },
      { title: "CloudEngine S12700H", text: "4 or 8 slots · GE to 100GE", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s12700h") },
      { title: "CloudEngine S16700", text: "14.4 Tbps per slot · M-LAG", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s16700") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s12700e"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S12700E",
    highlightLast: 4,
    models: ["S12700E-4", "S12700E-8", "S12700E-12"],
  }),
  footNote: swFootNote,
};
