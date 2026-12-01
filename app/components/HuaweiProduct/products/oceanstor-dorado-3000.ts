import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stFootNote } from "./storage-shared";

const NAME = "OceanStor Dorado 3000";

const DATASHEET = { text: "Download the OceanStor Dorado 3000 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-oceanstor-dorado-3000-datasheet.pdf" };

// Generated from huawei-data-storage-solutions/oceanstor-dorado-3000/index.html
export const oceanstorDorado3000: LogitechProductData = {
  slug: "oceanstor-dorado-3000",
  seo: { title: "Huawei OceanStor Dorado 3000 in Dubai | Data storage | GS IT", description: "OceanStor Dorado 3000 from GS IT, a Huawei partner in Dubai. Entry all-flash storage for databases, VMs and file shares, with ransomware protection." },
  name: "Huawei OceanStor Dorado 3000",
  image: `${IMG}/oceanstor-dorado-2100.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-dorado-2100.webp`, alt: "Huawei OceanStor Dorado 3000" }],
    badge: huaweiBadge,
    tag: "Huawei entry all-flash storage",
    heading: "OceanStor\n Dorado 3000",
    highlightLast: 2,
    description: "Entry converged all-flash storage that runs databases, VMs and file shares on one system, with snapshots, replication and ransomware protection.",
    pills: ["SAN and NAS", "Entry all-flash"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor Dorado" },
      { label: "Type", value: "Converged all-flash" },
      { label: "Controllers", value: "Up to 16" },
      { label: "Cache", value: "128 to 256 GB per enclosure" },
      { label: "RAID", value: "5, 6, 10, RAID-TP" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Block and file in one", text: "FC, iSCSI, NVMe and NAS from the same array" },
      { label: "Data reduction", text: "deduplication and compression save capacity" },
      { label: "Data protection", text: "snapshots, clones, CDP, replication and metro" },
      { label: "File locking", text: "HyperLock WORM keeps protected copies unchanged" },
    ],
    buttons: stHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor Dorado 3000 brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "Block and file in one", description: "FC, iSCSI, NVMe and NAS from the same array." },
      { icon: stIcons.shield, title: "Data reduction", description: "Deduplication and compression save capacity." },
      { icon: stIcons.segments, title: "Data protection", description: "Snapshots, clones, CDP, replication and metro." },
      { icon: stIcons.chart, title: "File locking", description: "HyperLock WORM keeps protected copies unchanged." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the Dorado 3000\n fits best",
    highlightLast: 2,
    paragraphs: ["The Dorado 3000 gives smaller businesses the same all-flash design as larger Dorado models. One array runs your databases, virtual machines and file shares, with snapshots and replication to protect them.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "16", label: "controllers (max)" },
      { value: "256 GB", label: "cache per enclosure (max)", dark: true },
      { value: "NVMe", label: "over RoCE and TCP" },
      { value: "RAID-TP", label: "survives three drive failures" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor Dorado 3000\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "System",
          open: true,
          rows: [
            { label: "Controllers", value: "Up to 16" },
            { label: "Cache", value: "128 to 256 GB per enclosure" },
            { label: "RAID", value: "RAID 5, 6, 10 and RAID-TP" },
          ],
        },
        {
          title: "Connectivity",
          open: true,
          rows: [
            { label: "Block protocols", value: "FC, FC-NVMe, iSCSI, NVMe over RoCE, NVMe over TCP" },
            { label: "File and object protocols", value: "NFS, SMB, NFS over RDMA, S3" },
          ],
        },
      ],
      [
        {
          title: "Software",
          open: true,
          rows: [
            { label: "Efficiency", value: "SmartDedupe, SmartCompression" },
            { label: "Protection", value: "HyperSnap, HyperClone, HyperCDP, HyperReplication, HyperMetro, HyperLock" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor Dorado 3000\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor Dorado 3000 for?", answer: "SMEs and branch data centres that want one all-flash system for databases, VMs and files. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor Dorado 3000 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor Dorado 3000, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Do you migrate data from our current storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the Dorado 3000 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor Dorado 2100", text: "Entry NAS · NFS, SMB, S3", image: `${IMG}/oceanstor-dorado-2100.webp`, href: `${ST_STORE}/oceanstor-dorado-2100` },
      { title: "OceanStor Dorado 5000 and 6000", text: "Midrange all-flash · SAN and NAS active-active", image: `${IMG}/oceanstor-dorado-5000-6000.webp`, href: `${ST_STORE}/oceanstor-dorado-5000-6000` },
      { title: "OceanStor Dorado 8000 and 18000", text: "High-end all-flash · 0.03 ms latency", image: `${IMG}/oceanstor-dorado-8000-18000.webp`, href: `${ST_STORE}/oceanstor-dorado-8000-18000` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-dorado-3000",
    product: NAME,
    heading: "Get a quote\n for the OceanStor Dorado 3000",
    highlightLast: 5,
    models: [],
  }),
  footNote: stFootNote,
};
