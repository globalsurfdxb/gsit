import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stFootNote } from "./storage-shared";

const NAME = "OceanStor A600";

const DATASHEET = { text: "Download the OceanStor A600 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-oceanstor-a600-datasheet.pdf" };

// Generated from huawei-data-storage-solutions/oceanstor-a600/index.html
export const oceanstorA600: LogitechProductData = {
  slug: "oceanstor-a600",
  seo: { title: "Huawei OceanStor A600 in Dubai | Data storage | GS IT", description: "OceanStor A600 from GS IT, a Huawei partner in Dubai. All-flash AI storage for training and inference: 160 GB/s and 3.6 million IOPS per 2U enclosure." },
  name: "Huawei OceanStor A600",
  image: `${IMG}/oceanstor-a600.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-a600.webp`, alt: "Huawei OceanStor A600" }],
    badge: huaweiBadge,
    tag: "Huawei AI storage",
    heading: "OceanStor\n A600",
    highlightLast: 1,
    description: "All-flash AI storage for model training and inference: 160 GB/s and 3.6 million IOPS per 2U controller enclosure, with a KV cache layer that cuts time to first token by up to 78%.",
    pills: ["AI storage", "KV cache for inference"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor A" },
      { label: "Type", value: "AI storage, all-flash" },
      { label: "Enclosure", value: "2U, 36 NVMe SSDs, 1,105.92 TB raw" },
      { label: "Performance", value: "160 GB/s, 3.6 million IOPS per enclosure" },
      { label: "Scale", value: "2 to 32 controllers, 10 PB level" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Built for AI", text: "feeds training data to GPUs and NPUs without stalls" },
      { label: "Faster inference", text: "Unified Cache cuts time to first token by up to 78% and lifts throughput 60%, per Huawei" },
      { label: "NPU Direct Storage", text: "a direct path from NPUs to storage, 30% faster per Huawei" },
      { label: "AI data paradigms", text: "NAS, object, vectors and a built-in vector retrieval engine for RAG" },
    ],
    buttons: stHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor A600 brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "Built for AI", description: "Feeds training data to GPUs and NPUs without stalls." },
      { icon: stIcons.shield, title: "Faster inference", description: "Unified Cache cuts time to first token by up to 78% and lifts throughput 60%, per Huawei." },
      { icon: stIcons.segments, title: "NPU Direct Storage", description: "A direct path from NPUs to storage, 30% faster per Huawei." },
      { icon: stIcons.chart, title: "AI data paradigms", description: "NAS, object, vectors and a built-in vector retrieval engine for RAG." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the A600\n fits best",
    highlightLast: 2,
    paragraphs: ["The A600 is for businesses putting AI into production. It keeps training data flowing to compute, and its KV cache layer stores inference context so models answer faster.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "160 GB/s", label: "per controller enclosure" },
      { value: "3.6M", label: "IOPS per enclosure", dark: true },
      { value: "1.1 PB", label: "raw per 2U enclosure" },
      { value: "78%", label: "lower time to first token" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor A600\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Bandwidth", value: "160 GB/s per controller enclosure; TB/s level per cluster" },
            { label: "IOPS", value: "3.6 million per controller enclosure" },
            { label: "Inference", value: "Up to 78% lower time to first token, 60% higher throughput (Unified Cache)" },
          ],
        },
        {
          title: "Hardware",
          open: true,
          rows: [
            { label: "Architecture", value: "Disks and controllers integrated" },
            { label: "Enclosure", value: "2U, 2 controllers" },
            { label: "Drives", value: "36 palm-sized NVMe SSDs" },
            { label: "Raw capacity", value: "1,105.92 TB per enclosure" },
            { label: "Processors", value: "2 x Kunpeng per controller" },
            { label: "Memory", value: "Up to 512 GB per controller" },
            { label: "Dimensions", value: "86.1 x 447 x 950 mm" },
          ],
        },
      ],
      [
        {
          title: "Scale and network",
          open: true,
          rows: [
            { label: "Controllers", value: "2 minimum, up to 32 per cluster" },
            { label: "Capacity", value: "10 PB level per cluster" },
            { label: "Network", value: "25/100 Gbit/s TCP/IP; 25/100 Gbit/s RoCE" },
          ],
        },
        {
          title: "Software",
          open: true,
          rows: [
            { label: "Features", value: "SmartQuota, SmartQoS, Unified Cache, end-to-end DIF" },
            { label: "Data paradigms", value: "NAS, object, vectors, KV cache" },
            { label: "Acceleration", value: "DataTurbo kernel-mode client; NPU Direct Storage" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor A600\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor A600 for?", answer: "Businesses running AI training or inference on their own infrastructure. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor A600 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor A600, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the A600 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor Dorado 5000 and 6000", text: "Midrange all-flash · SAN and NAS active-active", image: `${IMG}/oceanstor-dorado-5000-6000.webp`, href: `${ST_STORE}/oceanstor-dorado-5000-6000` },
      { title: "OceanStor Dorado 8000 and 18000", text: "High-end all-flash · 0.03 ms latency", image: `${IMG}/oceanstor-dorado-8000-18000.webp`, href: `${ST_STORE}/oceanstor-dorado-8000-18000` },
      { title: "OceanStor A800", text: "AI flagship · 500 GB/s per enclosure", image: `${IMG}/oceanstor-a800.webp`, href: `${ST_STORE}/oceanstor-a800` },
      { title: "OceanStor Pacific 9928", text: "Scale-out all-flash · 150 GB/s per node", image: `${IMG}/oceanstor-pacific-9900.webp`, href: `${ST_STORE}/oceanstor-pacific-9928` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-a600",
    product: NAME,
    heading: "Get a quote\n for the OceanStor A600",
    highlightLast: 4,
    models: [],
  }),
  footNote: stFootNote,
};
