import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S3710-H";

const DATASHEET = { text: "Download the CloudEngine S3710-H brochure (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s3710-h-brochure.pdf" };

// Generated from huawei-network-switches/cloudengine-s3710-h/index.html
export const cloudengineS3710H: LogitechProductData = {
  slug: "cloudengine-s3710-h",
  seo: { title: "Huawei CloudEngine S3710-H in Dubai | Switches | GS IT", description: "CloudEngine S3710-H from GS IT, a Huawei partner in Dubai. Gigabit access switches for offices, with port-level authentication and PoE on selected models." },
  name: "Huawei CloudEngine S3710-H",
  image: `${IMG}/access-switch.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/access-switch.webp`, alt: "Huawei CloudEngine S3710-H" },
    ],
    badge: huaweiBadge,
    tag: "Huawei Gigabit access switch",
    heading: "CloudEngine\n S3710-H",
    highlightLast: 1,
    description: "Gigabit-to-the-desktop access switches for offices, with port-level authentication and PoE on selected models.",
    pills: ["Gigabit access", "PoE on P and LP models"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S3710-H" },
      { label: "Role", value: "Access" },
      { label: "Ports", value: "24 or 48 x GE, 4 x GE SFP" },
      { label: "PoE", value: "P and LP models" },
      { label: "Switching", value: "56 to 104 Gbps" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Gigabit to every desk", text: "24 or 48 GE ports with 4 GE SFP uplinks" },
      { label: "PoE options", text: "P and LP models power phones, cameras and access points" },
      { label: "Access control", text: "802.1X and MAC authentication on every port" },
      { label: "Central management", text: "managed from iMaster NCE-Campus or on its own" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S3710-H brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "Gigabit to every desk", description: "24 or 48 GE ports with 4 GE SFP uplinks." },
      { icon: swIcons.bolt, title: "PoE options", description: "P and LP models power phones, cameras and access points." },
      { icon: swIcons.lock, title: "Access control", description: "802.1X and MAC authentication on every port." },
      { icon: swIcons.chart, title: "Central management", description: "Managed from iMaster NCE-Campus or on its own." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S3710-H\n fits best",
    highlightLast: 2,
    paragraphs: ["The S3710-H connects desks, printers and phones at Gigabit speed. It suits offices that need dependable wired access and port-level security without paying for multi-GE ports they will not use.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "48", label: "GE ports (max)" },
      { value: "104 Gbps", label: "switching capacity", dark: true },
      { value: "4", label: "GE SFP uplinks" },
      { value: "PoE", label: "on P and LP models" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S3710-H\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports and performance",
          open: true,
          rows: [
            { label: "Downlink ports", value: "24 or 48 x 10/100/1000BASE-T" },
            { label: "Uplink ports", value: "4 x GE SFP" },
            { label: "Switching capacity", value: "56 to 104 Gbps (by model)" },
            { label: "PoE", value: "Available on P and LP models" },
          ],
        },
      ],
      [
        {
          title: "Features",
          open: true,
          rows: [
            { label: "Authentication", value: "802.1X, MAC address authentication" },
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
    heading: "CloudEngine S3710-H\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S3710-H for?", answer: "Offices and branches that need Gigabit access for desks, printers, phones and cameras. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S3710-H a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S3710-H, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S3710-H in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S5735-L-V2", text: "2.5GE versions · 10GE uplinks", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735-l-v2") },
      { title: "CloudEngine S5735-S-V2", text: "Enhanced Layer 3 · 90 W PoE on U models", image: `${IMG}/access-switch.webp`, href: swHref("cloudengine-s5735-s-v2") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s3710-h"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S3710-H",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
