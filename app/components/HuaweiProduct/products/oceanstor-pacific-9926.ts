import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stFootNote } from "./storage-shared";

const NAME = "OceanStor Pacific 9926";

const DATASHEET = { text: "Download the OceanStor Pacific series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-oceanstor-pacific-series-datasheet.pdf" };

// Generated from huawei-data-storage-solutions/oceanstor-pacific-9926/index.html
export const oceanstorPacific9926: LogitechProductData = {
  slug: "oceanstor-pacific-9926",
  seo: { title: "Huawei OceanStor Pacific 9926 in Dubai | GS IT", description: "OceanStor Pacific 9926 from GS IT, a Huawei partner in Dubai. Dense scale-out all-flash for data lakes, archives and backup, up to 2.2 PB per 2U node." },
  name: "Huawei OceanStor Pacific 9926",
  image: `${IMG}/oceanstor-pacific-9900.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-pacific-9900.webp`, alt: "Huawei OceanStor Pacific 9926" }],
    badge: huaweiBadge,
    tag: "Huawei high-density all-flash storage",
    heading: "OceanStor\n Pacific 9926",
    highlightLast: 2,
    description: "High-density scale-out all-flash storage for data lakes, archives and backup, with up to 2.2 PB raw per 2U node at 0.25 W per TB.",
    pills: ["High-density flash", "0.25 W per TB"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor Pacific" },
      { label: "Type", value: "Scale-out all-flash" },
      { label: "Node", value: "2U, 36 SSD slots" },
      { label: "Raw capacity", value: "552.96 to 2,211.84 TB per node" },
      { label: "Power", value: "0.25 W per TB" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Petabytes in 2U", text: "up to 2,211.84 TB raw per node" },
      { label: "Low power", text: "0.25 W per TB" },
      { label: "Fast rebuild", text: "1 TB rebuilt in 10 minutes" },
      { label: "More with compression", text: "about 4 PB per node at 2:1, per Huawei" },
    ],
    buttons: stHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor Pacific 9926 brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "Petabytes in 2U", description: "Up to 2,211.84 TB raw per node." },
      { icon: stIcons.shield, title: "Low power", description: "0.25 W per TB." },
      { icon: stIcons.segments, title: "Fast rebuild", description: "1 TB rebuilt in 10 minutes." },
      { icon: stIcons.chart, title: "More with compression", description: "About 4 PB per node at 2:1, per Huawei." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the Pacific 9926\n fits best",
    highlightLast: 2,
    paragraphs: ["The Pacific 9926 puts flash where businesses used to put disk: data lakes, archives and backup copies. It packs petabytes into 2U at low power, which saves rack space and running costs in UAE data centres.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "2.2 PB", label: "raw per 2U node" },
      { value: "0.25 W", label: "per TB", dark: true },
      { value: "10 min", label: "to rebuild 1 TB" },
      { value: "36", label: "SSD slots" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor Pacific 9926\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Node",
          open: true,
          rows: [
            { label: "Form factor", value: "2U" },
            { label: "Drive slots", value: "36" },
            { label: "Raw capacity", value: "552.96 to 2,211.84 TB" },
            { label: "Effective capacity", value: "About 4 PB at 2:1 compression, per Huawei" },
          ],
        },
      ],
      [
        {
          title: "Efficiency",
          open: true,
          rows: [
            { label: "Power", value: "0.25 W per TB" },
            { label: "Rebuild", value: "1 TB in 10 minutes" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor Pacific 9926\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor Pacific 9926 for?", answer: "Businesses with large data lakes, archives or backup copies that want flash density at low power. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor Pacific 9926 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor Pacific 9926, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the Pacific 9926 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor A800", text: "AI flagship · 500 GB/s per enclosure", image: `${IMG}/oceanstor-a800.webp`, href: `${ST_STORE}/oceanstor-a800` },
      { title: "OceanStor Pacific 9928", text: "Scale-out all-flash · 150 GB/s per node", image: `${IMG}/oceanstor-pacific-9900.webp`, href: `${ST_STORE}/oceanstor-pacific-9928` },
      { title: "OceanStor Pacific 9540", text: "Scale-out hybrid · Up to 864 TB per node", image: `${IMG}/oceanstor-pacific-9540.webp`, href: `${ST_STORE}/oceanstor-pacific-9540` },
      { title: "OceanStor hybrid flash storage", text: "Hybrid flash · Replaces OceanStor V5", image: `${IMG}/oceanstor-hybrid-flash.webp`, href: `${ST_STORE}/oceanstor-hybrid-flash` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-pacific-9926",
    product: NAME,
    heading: "Get a quote\n for the OceanStor Pacific 9926",
    highlightLast: 5,
    models: [],
  }),
  footNote: stFootNote,
};
