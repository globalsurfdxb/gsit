import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { WL_IMG as IMG, wlHref, wlCrumbs, wlHeroButtons, wlQuals, wlIcons, wlEnquiry, wlModelLink, wlFootNote } from "./wlan-shared";

const NAME = "AirEngine access controllers";

const DATASHEET = { text: "Download the AirEngine 9700-M1 datasheet (PDF)", href: "/assets/datasheets/huawei/wlan-solutions/huawei-airengine-9700-m1-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: wlModelLink(name),
});

// Generated from huawei-wlan-solutions/airengine-access-controllers/index.html
export const airengineAccessControllers: LogitechProductData = {
  slug: "airengine-access-controllers",
  seo: { title: "Huawei AirEngine access controllers in Dubai | GS IT", description: "AirEngine access controllers from GS IT, a Huawei partner in Dubai. Central control for large Wi-Fi networks: access point management, roaming and user policy." },
  name: "Huawei AirEngine access controllers",
  image: `${IMG}/access-controller.webp`,
  quals: wlQuals,
  heroData: {
    crumbs: wlCrumbs(NAME),
    gallery: [
      { src: `${IMG}/access-controller.webp`, alt: "Huawei AirEngine access controllers" },
    ],
    badge: huaweiBadge,
    tag: "Huawei WLAN controllers",
    heading: "AirEngine\n access controllers",
    highlightLast: 2,
    description: "Central control for large Wi-Fi networks: access point management, roaming and user policy in one place.",
    pills: ["Central Wi-Fi control", "Four models"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "AirEngine access controllers" },
      { label: "Models", value: "9700-M1, 9701-L, 9703-S, 9703-H" },
      { label: "Role", value: "WLAN control" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "One place for Wi-Fi", text: "access points, roaming and user policy" },
      { label: "Four models", text: "sized from mid-size to large networks" },
      { label: "Alternatives", text: "core switches and routers can also control APs" },
      { label: "Fits AirEngine", text: "controls Huawei Wi-Fi 7 access points" },
    ],
    buttons: wlHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "AirEngine access controllers\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("AirEngine 9700-M1", "Access controller", ["Ask us for sizing"]),
          model("AirEngine 9701-L", "Access controller", ["Ask us for sizing"]),
          model("AirEngine 9703-S", "Access controller", ["Ask us for sizing"]),
          model("AirEngine 9703-H", "Access controller", ["Ask us for sizing"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Wi-Fi that keeps up\n when every seat is taken",
    highlightLast: 5,
    subhead: "What the AirEngine access controllers brings to your network, and what GS IT adds around it.",
    data: [
      { icon: wlIcons.wave, title: "One place for Wi-Fi", description: "Access points, roaming and user policy." },
      { icon: wlIcons.bolt, title: "Four models", description: "Sized from mid-size to large networks." },
      { icon: wlIcons.link, title: "Alternatives", description: "Core switches and routers can also control APs." },
      { icon: wlIcons.segments, title: "Fits AirEngine", description: "Controls Huawei Wi-Fi 7 access points." },
      { icon: wlIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: wlIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the access controllers\n fits best",
    highlightLast: 2,
    paragraphs: ["A dedicated controller keeps large Wi-Fi networks consistent. Every access point gets the same settings and users roam between them without dropping calls. For smaller sites we often use a router or core switch as the controller instead.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "4", label: "controller models" },
      { value: "1", label: "policy for all APs", dark: true },
      { value: "Roaming", label: "across the site" },
      { value: "AirEngine", label: "Wi-Fi 7 support" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "AirEngine access controllers\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Series",
          open: true,
          rows: [
            { label: "Models", value: "AirEngine 9700-M1, 9701-L, 9703-S, 9703-H" },
            { label: "Role", value: "Wi-Fi control and policy" },
            { label: "Alternatives", value: "CloudEngine S12700E core switch; NetEngine AR routers" },
          ],
        },
        {
          title: "Capacity by model",
          open: true,
          rows: [
            { label: "AirEngine 9701-L", value: "512 APs, 10,240 users, 12 Gbps, 10 x GE + 2 x 10GE SFP+" },
            { label: "AirEngine 9700-M1", value: "3,072 APs, 120 Gbps" },
            { label: "AirEngine 9703-S", value: "4,096 APs, 51,200 users, 120 Gbps" },
            { label: "AirEngine 9703-H", value: "20,480 APs, 160 Gbps" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Forwarding modes", value: "Direct or tunnel forwarding" },
            { label: "Redundancy", value: "1+1 hot standby" },
            { label: "Wi-Fi standards", value: "802.11a/b/g/n/ac/ax/be" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "AirEngine access controllers\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the AirEngine access controllers for?", answer: "Large buildings and campuses with many access points. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the AirEngine access controllers a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing Wi-Fi?", answer: "Yes, from Huawei or another brand. We survey the site, plan coverage for the new access points and swap them over with minimal downtime." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the AirEngine access controllers, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the access controllers in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "AirEngine 8771-X1T", text: "18.67 Gbps · 12 spatial streams", image: `${IMG}/ap-square.webp`, href: wlHref("airengine-8771-x1t") },
      { title: "AirEngine 5776I outdoor series", text: "Outdoor Wi-Fi 7 · Mesh backhaul", image: `${IMG}/ap-outdoor.webp`, href: wlHref("airengine-5776i-outdoor") },
    ],
  },
  enquiryTabs: wlEnquiry({
    page: wlHref("airengine-access-controllers"),
    product: NAME,
    heading: "Get a quote\n for the AirEngine access controllers",
    highlightLast: 5,
    models: ["AirEngine 9700-M1", "AirEngine 9701-L", "AirEngine 9703-S", "AirEngine 9703-H"],
  }),
  footNote: wlFootNote,
};
