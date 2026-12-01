import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stFootNote } from "./storage-shared";

const NAME = "OceanStor Pacific 9928";

const DATASHEET = { text: "Download the OceanStor Pacific 9928 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-oceanstor-pacific-9928-datasheet.pdf" };

// Generated from huawei-data-storage-solutions/oceanstor-pacific-9928/index.html
export const oceanstorPacific9928: LogitechProductData = {
  slug: "oceanstor-pacific-9928",
  seo: { title: "Huawei OceanStor Pacific 9928 in Dubai | GS IT", description: "OceanStor Pacific 9928 from GS IT, a Huawei partner in Dubai. Flagship scale-out all-flash for HPC, AI data lakes and file workloads, up to 4,096 nodes." },
  name: "Huawei OceanStor Pacific 9928",
  image: `${IMG}/oceanstor-pacific-9900.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-pacific-9900.webp`, alt: "Huawei OceanStor Pacific 9928" }],
    badge: huaweiBadge,
    tag: "Huawei scale-out all-flash storage",
    heading: "OceanStor\n Pacific 9928",
    highlightLast: 2,
    description: "Flagship scale-out all-flash storage for HPC, AI data lakes and high-throughput file workloads, scaling to 4,096 nodes.",
    pills: ["Scale-out all-flash", "150 GB/s per node"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor Pacific" },
      { label: "Type", value: "Scale-out all-flash" },
      { label: "Node", value: "2U, 36 SSD slots" },
      { label: "Per node", value: "150 GB/s, 3 million IOPS" },
      { label: "Nodes", value: "Up to 4,096" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Scale-out design", text: "add nodes as data grows, up to 4,096" },
      { label: "High throughput", text: "150 GB/s and 3 million IOPS per node" },
      { label: "Multi-protocol", text: "file, object, big data and HPC access to the same data" },
      { label: "Erasure coding", text: "N+M protection uses less capacity than mirroring" },
    ],
    buttons: stHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor Pacific 9928 brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "Scale-out design", description: "Add nodes as data grows, up to 4,096." },
      { icon: stIcons.shield, title: "High throughput", description: "150 GB/s and 3 million IOPS per node." },
      { icon: stIcons.segments, title: "Multi-protocol", description: "File, object, big data and HPC access to the same data." },
      { icon: stIcons.chart, title: "Erasure coding", description: "N+M protection uses less capacity than mirroring." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the Pacific 9928\n fits best",
    highlightLast: 2,
    paragraphs: ["The Pacific 9928 is built for data sets too big for a single array. Research, media, AI and analytics teams can read the same data over file, object and big data protocols, and capacity grows one node at a time.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "150 GB/s", label: "per node" },
      { value: "3M", label: "IOPS per node", dark: true },
      { value: "4,096", label: "nodes (max)" },
      { value: "61.44 TB", label: "SSDs" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor Pacific 9928\n key specifications",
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
            { label: "SSDs", value: "Up to 61.44 TB" },
            { label: "Processors", value: "2 x Kunpeng 920" },
            { label: "Memory", value: "1,024 GB DDR5" },
          ],
        },
      ],
      [
        {
          title: "Performance and scale",
          open: true,
          rows: [
            { label: "Bandwidth", value: "150 GB/s per node" },
            { label: "IOPS", value: "3 million per node" },
            { label: "Cluster", value: "Up to 4,096 nodes" },
            { label: "Protection", value: "Erasure coding N+M" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor Pacific 9928\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor Pacific 9928 for?", answer: "HPC, AI and analytics platforms that need very high throughput across large data sets. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor Pacific 9928 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor Pacific 9928, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the Pacific 9928 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor A600", text: "AI storage · KV cache for inference", image: `${IMG}/oceanstor-a600.webp`, href: `${ST_STORE}/oceanstor-a600` },
      { title: "OceanStor A800", text: "AI flagship · 500 GB/s per enclosure", image: `${IMG}/oceanstor-a800.webp`, href: `${ST_STORE}/oceanstor-a800` },
      { title: "OceanStor Pacific 9926", text: "High-density flash · 0.25 W per TB", image: `${IMG}/oceanstor-pacific-9900.webp`, href: `${ST_STORE}/oceanstor-pacific-9926` },
      { title: "OceanStor Pacific 9540", text: "Scale-out hybrid · Up to 864 TB per node", image: `${IMG}/oceanstor-pacific-9540.webp`, href: `${ST_STORE}/oceanstor-pacific-9540` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-pacific-9928",
    product: NAME,
    heading: "Get a quote\n for the OceanStor Pacific 9928",
    highlightLast: 5,
    models: [],
  }),
  footNote: stFootNote,
};
