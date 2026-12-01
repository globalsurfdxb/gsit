import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stFootNote } from "./storage-shared";

const NAME = "OceanStor A800";

const DATASHEET = { text: "Download the OceanStor A800 datasheet (PDF, Huawei)", href: "https://e.huawei.com/en/documents/products/storage/7752bc4e5c7447278f8a2af9a825c596" };

// Generated from huawei-data-storage-solutions/oceanstor-a800/index.html
export const oceanstorA800: LogitechProductData = {
  slug: "oceanstor-a800",
  seo: { title: "Huawei OceanStor A800 in Dubai | Data storage | GS IT", description: "OceanStor A800 from GS IT, a Huawei partner in Dubai. AI storage for large training clusters, with 500 GB/s per enclosure and scale to exabytes." },
  name: "Huawei OceanStor A800",
  image: `${IMG}/oceanstor-a800.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-a800.webp`, alt: "Huawei OceanStor A800" }],
    badge: huaweiBadge,
    tag: "Huawei high-performance AI storage",
    heading: "OceanStor\n A800",
    highlightLast: 1,
    description: "High-performance AI storage for large training clusters, with 500 GB/s per enclosure and scale to exabytes.",
    pills: ["AI flagship", "500 GB/s per enclosure"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor A" },
      { label: "Type", value: "AI storage" },
      { label: "Bandwidth", value: "500 GB/s per enclosure" },
      { label: "Enclosure", value: "8U, 64 NVMe SSDs" },
      { label: "Controllers", value: "Up to 512" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Feeds large clusters", text: "bandwidth that keeps many GPUs busy" },
      { label: "Dense enclosure", text: "64 NVMe SSDs in 8U" },
      { label: "Exabyte scale", text: "up to 512 controllers" },
      { label: "High capacity", text: "245.76 to 983.04 TB raw per enclosure" },
    ],
    buttons: stHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor A800 brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "Feeds large clusters", description: "Bandwidth that keeps many GPUs busy." },
      { icon: stIcons.shield, title: "Dense enclosure", description: "64 NVMe SSDs in 8U." },
      { icon: stIcons.segments, title: "Exabyte scale", description: "Up to 512 controllers." },
      { icon: stIcons.chart, title: "High capacity", description: "245.76 to 983.04 TB raw per enclosure." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the A800\n fits best",
    highlightLast: 2,
    paragraphs: ["The A800 is for large AI training clusters, where storage that cannot keep up leaves expensive compute idle. It scales from one enclosure to exabytes as the cluster grows.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "500 GB/s", label: "bandwidth per enclosure" },
      { value: "64", label: "NVMe SSDs per 8U", dark: true },
      { value: "512", label: "controllers (max)" },
      { value: "EB", label: "scale" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor A800\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Bandwidth", value: "500 GB/s per enclosure" },
          ],
        },
      ],
      [
        {
          title: "System",
          open: true,
          rows: [
            { label: "Enclosure", value: "8U" },
            { label: "Drives", value: "64 NVMe SSDs per enclosure" },
            { label: "Raw capacity", value: "245.76 to 983.04 TB per enclosure" },
            { label: "Controllers", value: "Up to 512" },
            { label: "Scale", value: "Exabyte level" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor A800\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor A800 for?", answer: "Organisations building large AI training clusters or AI data centres. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor A800 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor A800, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the A800 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor Dorado 8000 and 18000", text: "High-end all-flash · 0.03 ms latency", image: `${IMG}/oceanstor-dorado-8000-18000.webp`, href: `${ST_STORE}/oceanstor-dorado-8000-18000` },
      { title: "OceanStor A600", text: "AI storage · KV cache for inference", image: `${IMG}/oceanstor-a600.webp`, href: `${ST_STORE}/oceanstor-a600` },
      { title: "OceanStor Pacific 9928", text: "Scale-out all-flash · 150 GB/s per node", image: `${IMG}/oceanstor-pacific-9900.webp`, href: `${ST_STORE}/oceanstor-pacific-9928` },
      { title: "OceanStor Pacific 9926", text: "High-density flash · 0.25 W per TB", image: `${IMG}/oceanstor-pacific-9900.webp`, href: `${ST_STORE}/oceanstor-pacific-9926` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-a800",
    product: NAME,
    heading: "Get a quote\n for the OceanStor A800",
    highlightLast: 4,
    models: [],
  }),
  footNote: stFootNote,
};
