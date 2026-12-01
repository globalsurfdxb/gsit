import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S5735-L-V2";

const DATASHEET = { text: "Download the CloudEngine S5735-L-V2 datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s5735-l-v2-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-s5735-l-v2/index.html
export const cloudengineS5735LV2: LogitechProductData = {
  slug: "cloudengine-s5735-l-v2",
  seo: { title: "Huawei CloudEngine S5735-L-V2 in Dubai | Switches | GS IT", description: "CloudEngine S5735-L-V2 from GS IT, a Huawei partner in Dubai. Layer 3 access switches in Gigabit, 2.5GE and all-optical versions, with 10GE uplinks and PoE+." },
  name: "Huawei CloudEngine S5735-L-V2",
  image: `${IMG}/access-switch.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/access-switch.webp`, alt: "Huawei CloudEngine S5735-L-V2" },
    ],
    badge: huaweiBadge,
    tag: "Huawei office access switch",
    heading: "CloudEngine\n S5735-L-V2",
    highlightLast: 1,
    description: "Layer 3 access switches in Gigabit, 2.5GE and all-optical versions, with 10GE uplinks, stacking and PoE+.",
    pills: ["2.5GE versions", "10GE uplinks"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S5735-L-V2" },
      { label: "Role", value: "Access" },
      { label: "Versions", value: "GE, 2.5GE, all-optical" },
      { label: "Ports (2.5GE)", value: "24 or 48 x 2.5GE" },
      { label: "Uplinks", value: "4 x 10GE SFP+" },
      { label: "PoE", value: "PoE+" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Three versions", text: "Gigabit, 2.5GE and all-optical models" },
      { label: "10GE uplinks", text: "4 x 10GE SFP+ on 2.5GE models" },
      { label: "Stacking", text: "2 x 12GE dedicated stack ports" },
      { label: "PoE+", text: "powers phones, cameras and Wi-Fi 6 access points" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S5735-L-V2 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "Three versions", description: "Gigabit, 2.5GE and all-optical models." },
      { icon: swIcons.bolt, title: "10GE uplinks", description: "4 x 10GE SFP+ on 2.5GE models." },
      { icon: swIcons.lock, title: "Stacking", description: "2 x 12GE dedicated stack ports." },
      { icon: swIcons.chart, title: "PoE+", description: "Powers phones, cameras and Wi-Fi 6 access points." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S5735-L-V2\n fits best",
    highlightLast: 2,
    paragraphs: ["The S5735-L-V2 is the everyday access switch for offices. The 2.5GE models give Wi-Fi 6 access points and newer laptops more than a Gigabit, while the GE and all-optical models cover standard desks and fibre-to-the-room designs.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "2.5GE", label: "access ports" },
      { value: "368 Gbps", label: "switching capacity (max)", dark: true },
      { value: "4 x 10GE", label: "SFP+ uplinks" },
      { value: "2 x 12GE", label: "stack ports" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S5735-L-V2\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports and performance",
          open: true,
          rows: [
            { label: "Downlink ports (2.5GE models)", value: "24 or 48 x 2.5GE" },
            { label: "Uplink ports", value: "4 x 10GE SFP+" },
            { label: "Stack ports", value: "2 x 12GE" },
            { label: "Switching capacity", value: "Up to 368 Gbps" },
            { label: "PoE", value: "PoE+" },
          ],
        },
      ],
      [
        {
          title: "Versions",
          open: true,
          rows: [
            { label: "Gigabit", value: "GE access models" },
            { label: "2.5GE", value: "Multi-gigabit access models" },
            { label: "All-optical", value: "Fibre access models" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S5735-L-V2\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S5735-L-V2 for?", answer: "Offices that need Layer 3 access, with 2.5GE where Wi-Fi 6 access points or faster devices connect. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S5735-L-V2 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S5735-L-V2, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S5735-L-V2 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S3710-H", text: "Gigabit access · PoE on P and LP models", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s3710-h") },
      { title: "CloudEngine S5735-S-V2", text: "Enhanced Layer 3 · 90 W PoE on U models", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735-s-v2") },
      { title: "CloudEngine S5732-H-V2", text: "10G multi-GE · 90 W PoE", image: `${IMG}/multi-gig-access-switch.webp`, href: swHref("cloudengine-s5732-h-v2") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s5735-l-v2"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S5735-L-V2",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
