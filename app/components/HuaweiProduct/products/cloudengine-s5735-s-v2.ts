import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S5735-S-V2";

const DATASHEET = { text: "Download the CloudEngine S5735-S-V2 datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s5735-s-v2-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-s5735-s-v2/index.html
export const cloudengineS5735SV2: LogitechProductData = {
  slug: "cloudengine-s5735-s-v2",
  seo: { title: "Huawei CloudEngine S5735-S-V2 in Dubai | Switches | GS IT", description: "CloudEngine S5735-S-V2 from GS IT, a Huawei partner in Dubai. Enhanced Layer 3 access and aggregation switches with 10GE uplinks and 90 W PoE on U models." },
  name: "Huawei CloudEngine S5735-S-V2",
  image: `${IMG}/access-switch.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/access-switch.webp`, alt: "Huawei CloudEngine S5735-S-V2" },
    ],
    badge: huaweiBadge,
    tag: "Huawei access and aggregation switch",
    heading: "CloudEngine\n S5735-S-V2",
    highlightLast: 1,
    description: "Enhanced Layer 3 switches for access and aggregation, with 10GE uplinks, 90 W PoE on U models and redundant power on selected models.",
    pills: ["Enhanced Layer 3", "90 W PoE on U models"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S5735-S-V2" },
      { label: "Role", value: "Access and aggregation" },
      { label: "Ports (GE)", value: "24 or 48 x GE" },
      { label: "Uplinks", value: "4 x 10GE SFP+" },
      { label: "PoE", value: "PoE+, or 90 W on U models" },
      { label: "Switching", value: "176 to 224 Gbps" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Enhanced Layer 3", text: "for access or small aggregation layers" },
      { label: "High-power PoE", text: "up to 90 W per port on U models" },
      { label: "Redundant power", text: "N+1 power on selected models" },
      { label: "Versions", text: "GE, 2.5GE and optical models" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S5735-S-V2 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "Enhanced Layer 3", description: "For access or small aggregation layers." },
      { icon: swIcons.bolt, title: "High-power PoE", description: "Up to 90 W per port on U models." },
      { icon: swIcons.lock, title: "Redundant power", description: "N+1 power on selected models." },
      { icon: swIcons.chart, title: "Versions", description: "GE, 2.5GE and optical models." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S5735-S-V2\n fits best",
    highlightLast: 2,
    paragraphs: ["The S5735-S-V2 adds enhanced Layer 3 features, higher-power PoE and redundant power to the access layer. It works at the edge of larger floors or as the aggregation layer of a small site.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "90 W", label: "PoE per port on U models" },
      { value: "224 Gbps", label: "switching capacity", dark: true },
      { value: "4 x 10GE", label: "SFP+ uplinks" },
      { value: "N+1", label: "power on selected models" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S5735-S-V2\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports and performance",
          open: true,
          rows: [
            { label: "Downlink ports (GE models)", value: "24 or 48 x GE" },
            { label: "Uplink ports", value: "4 x 10GE SFP+" },
            { label: "Switching capacity", value: "176 to 224 Gbps" },
            { label: "PoE", value: "PoE+, or up to 90 W per port on U models" },
            { label: "Power", value: "N+1 redundancy on selected models" },
          ],
        },
        {
          title: "Models and performance",
          open: true,
          rows: [
            { label: "24-port GE models", value: "132 Mpps, 176 Gbps switching" },
            { label: "48-port GE models", value: "168 Mpps, 224 Gbps switching" },
            { label: "2.5GE models", value: "S5735-S24PN4XE-V2, S5735-S48PN4XE-V2" },
            { label: "Stack ports", value: "2 x 12GE" },
          ],
        },
      ],
      [
        {
          title: "Power",
          open: true,
          rows: [
            { label: "PoE", value: "PoE+, or 90 W PoE++ on U models" },
            { label: "Supply", value: "1+1, or 3 modules with N+1 backup" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S5735-S-V2\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S5735-S-V2 for?", answer: "Larger floors that need high-power PoE, and small sites that need an aggregation layer. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S5735-S-V2 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S5735-S-V2, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S5735-S-V2 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S3710-H", text: "Gigabit access · PoE on P and LP models", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s3710-h") },
      { title: "CloudEngine S5735-L-V2", text: "2.5GE versions · 10GE uplinks", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735-l-v2") },
      { title: "CloudEngine S5732-H-V2", text: "10G multi-GE · 90 W PoE", image: `${IMG}/multi-gig-access-switch.webp`, href: swHref("cloudengine-s5732-h-v2") },
      { title: "CloudEngine S5755-H", text: "MACsec on every port · Wi-Fi 7 ready", image: `${IMG}/multi-gig-access-switch.webp`, href: swHref("cloudengine-s5755-h") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s5735-s-v2"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S5735-S-V2",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
