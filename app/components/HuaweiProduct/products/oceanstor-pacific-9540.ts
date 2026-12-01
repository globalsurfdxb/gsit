import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stFootNote } from "./storage-shared";

const NAME = "OceanStor Pacific 9540";

const DATASHEET = { text: "Download the OceanStor Pacific series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-oceanstor-pacific-series-datasheet.pdf" };

// Generated from huawei-data-storage-solutions/oceanstor-pacific-9540/index.html
export const oceanstorPacific9540: LogitechProductData = {
  slug: "oceanstor-pacific-9540",
  seo: { title: "Huawei OceanStor Pacific 9540 in Dubai | GS IT", description: "OceanStor Pacific 9540 from GS IT, a Huawei partner in Dubai. Scale-out hybrid storage for video, archives and large file sets, up to 864 TB per 4U node." },
  name: "Huawei OceanStor Pacific 9540",
  image: `${IMG}/oceanstor-pacific-9540.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-pacific-9540.webp`, alt: "Huawei OceanStor Pacific 9540" }],
    badge: huaweiBadge,
    tag: "Huawei scale-out hybrid storage",
    heading: "OceanStor\n Pacific 9540",
    highlightLast: 2,
    description: "Scale-out hybrid storage for video, archives and large file sets, with up to 864 TB per 4U node and 91.6% capacity utilisation.",
    pills: ["Scale-out hybrid", "Up to 864 TB per node"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor Pacific" },
      { label: "Type", value: "Scale-out hybrid" },
      { label: "Node", value: "4U" },
      { label: "Capacity", value: "216 to 864 TB per node" },
      { label: "Erasure coding", value: "Up to 22+2" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Capacity first", text: "216 to 864 TB per 4U node" },
      { label: "Efficient protection", text: "22+2 erasure coding uses up to 91.6% of raw capacity" },
      { label: "Scale-out", text: "add nodes as video and archives grow" },
      { label: "Large data sets", text: "video, archives and research data that keep growing" },
    ],
    buttons: stHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor Pacific 9540 brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "Capacity first", description: "216 to 864 TB per 4U node." },
      { icon: stIcons.shield, title: "Efficient protection", description: "22+2 erasure coding uses up to 91.6% of raw capacity." },
      { icon: stIcons.segments, title: "Scale-out", description: "Add nodes as video and archives grow." },
      { icon: stIcons.chart, title: "Large data sets", description: "Video, archives and research data that keep growing." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the Pacific 9540\n fits best",
    highlightLast: 2,
    paragraphs: ["The Pacific 9540 suits data that is large and keeps growing but does not need all-flash speed: CCTV and media footage, archives and research data. Capacity grows node by node.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "864 TB", label: "per 4U node (max)" },
      { value: "22+2", label: "erasure coding", dark: true },
      { value: "91.6%", label: "capacity utilisation" },
      { value: "4U", label: "node" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor Pacific 9540\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Node",
          open: true,
          rows: [
            { label: "Form factor", value: "4U" },
            { label: "Capacity", value: "216 to 864 TB per node" },
            { label: "Drives", value: "Up to 36 x 3.5-inch HDD per node" },
            { label: "Processors", value: "2 x Kunpeng 920" },
            { label: "Cache", value: "4 x NVMe SSD" },
            { label: "Memory", value: "Up to 512 GB (file) or 1 TB (block)" },
          ],
        },
        {
          title: "Protection",
          open: true,
          rows: [
            { label: "Erasure coding", value: "Up to 22+2" },
            { label: "Capacity utilisation", value: "Up to 91.6%" },
          ],
        },
      ],
      [
        {
          title: "Access and features",
          open: true,
          rows: [
            { label: "File and object", value: "NFS, SMB, POSIX, MPI-IO, HDFS, S3" },
            { label: "Block", value: "SCSI, iSCSI, OpenStack Cinder" },
            { label: "Front-end network", value: "10, 25 or 100GE TCP/IP; 25 or 100GE RoCE" },
            { label: "Tiering", value: "Pairs with Pacific 9920 for tiered storage" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor Pacific 9540\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor Pacific 9540 for?", answer: "Video surveillance, media, archive and research teams storing large and growing data sets. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor Pacific 9540 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor Pacific 9540, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the Pacific 9540 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor Pacific 9928", text: "Scale-out all-flash · 150 GB/s per node", image: `${IMG}/oceanstor-pacific-9900.webp`, href: `${ST_STORE}/oceanstor-pacific-9928` },
      { title: "OceanStor Pacific 9926", text: "High-density flash · 0.25 W per TB", image: `${IMG}/oceanstor-pacific-9900.webp`, href: `${ST_STORE}/oceanstor-pacific-9926` },
      { title: "OceanStor hybrid flash storage", text: "Hybrid flash · Replaces OceanStor V5", image: `${IMG}/oceanstor-hybrid-flash.webp`, href: `${ST_STORE}/oceanstor-hybrid-flash` },
      { title: "OceanProtect X series", text: "Backup appliance · Ransomware protection", image: `${IMG}/oceanprotect-x-series.webp`, href: `${ST_STORE}/oceanprotect-x-series` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-pacific-9540",
    product: NAME,
    heading: "Get a quote\n for the OceanStor Pacific 9540",
    highlightLast: 5,
    models: [],
  }),
  footNote: stFootNote,
};
