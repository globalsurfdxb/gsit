import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S5732-H-V2";

const DATASHEET = { text: "Download the CloudEngine S5732-H-V2 datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s5732-h-v2-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-s5732-h-v2/index.html
export const cloudengineS5732HV2: LogitechProductData = {
  slug: "cloudengine-s5732-h-v2",
  seo: { title: "Huawei CloudEngine S5732-H-V2 in Dubai | Switches | GS IT", description: "CloudEngine S5732-H-V2 from GS IT, a Huawei partner in Dubai. Multi-GE access switches with 10G ports and 90 W PoE for Wi-Fi 7, plus 25GE and 100GE uplinks." },
  name: "Huawei CloudEngine S5732-H-V2",
  image: `${IMG}/multi-gig-access-switch.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/multi-gig-access-switch.webp`, alt: "Huawei CloudEngine S5732-H-V2" },
    ],
    badge: huaweiBadge,
    tag: "Huawei multi-GE access switch",
    heading: "CloudEngine\n S5732-H-V2",
    highlightLast: 1,
    description: "Multi-GE access switches with 10G ports and 90 W PoE for Wi-Fi 6 and Wi-Fi 7 access points, plus 25GE and 100GE uplinks.",
    pills: ["10G multi-GE", "90 W PoE"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S5732-H-V2" },
      { label: "Role", value: "Multi-GE access" },
      { label: "Ports", value: "24 or 48 x 100M to 10G" },
      { label: "Uplinks", value: "4 x 25GE, 2 x 100GE" },
      { label: "PoE", value: "90 W per port" },
      { label: "Switching", value: "1.24 to 1.72 Tbps" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "10GE access", text: "24 or 48 multi-rate ports from 100M to 10G" },
      { label: "90 W PoE", text: "enough power for high-end Wi-Fi access points" },
      { label: "Fast uplinks", text: "4 x 25GE and 2 x 100GE" },
      { label: "VXLAN", text: "virtual networks for several services on one switch" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S5732-H-V2 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "10GE access", description: "24 or 48 multi-rate ports from 100M to 10G." },
      { icon: swIcons.bolt, title: "90 W PoE", description: "Enough power for high-end Wi-Fi access points." },
      { icon: swIcons.lock, title: "Fast uplinks", description: "4 x 25GE and 2 x 100GE." },
      { icon: swIcons.chart, title: "VXLAN", description: "Virtual networks for several services on one switch." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S5732-H-V2\n fits best",
    highlightLast: 2,
    paragraphs: ["The S5732-H-V2 removes the uplink bottleneck between fast access points and the network. Each port runs from 100M up to 10G and delivers up to 90 W, so one cable carries both data and power to a Wi-Fi 7 access point.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "10G", label: "multi-rate ports" },
      { value: "90 W", label: "PoE per port", dark: true },
      { value: "1.72 Tbps", label: "switching capacity" },
      { value: "100GE", label: "uplinks" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S5732-H-V2\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports and performance",
          open: true,
          rows: [
            { label: "Access ports", value: "24 or 48 x 100M/1G/2.5G/5G/10G" },
            { label: "Uplink ports", value: "4 x 25GE, 2 x 100GE" },
            { label: "Switching capacity", value: "1.24 to 1.72 Tbps" },
            { label: "PoE", value: "Up to 90 W per port" },
            { label: "Expansion", value: "Extension slot on selected models" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Virtualisation", value: "VXLAN" },
            { label: "Management", value: "iMaster NCE-Campus, web, CLI" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S5732-H-V2\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S5732-H-V2 for?", answer: "Wi-Fi 6 and Wi-Fi 7 deployments, and floors where devices need more than a Gigabit. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S5732-H-V2 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S5732-H-V2, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S5732-H-V2 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S5735-L-V2", text: "2.5GE versions · 10GE uplinks", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735-l-v2") },
      { title: "CloudEngine S5735-S-V2", text: "Enhanced Layer 3 · 90 W PoE on U models", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735-s-v2") },
      { title: "CloudEngine S5755-H", text: "MACsec on every port · Wi-Fi 7 ready", image: `${IMG}/multi-gig-access-switch.webp`, href: swHref("cloudengine-s5755-h") },
      { title: "CloudEngine S6730-H-V2", text: "48 x 25GE · 6 x 100GE", image: `${IMG}/aggregation-switch.webp`, href: swHref("cloudengine-s6730-h-v2") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s5732-h-v2"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S5732-H-V2",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
