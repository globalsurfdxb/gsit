import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stModelLink, stFootNote } from "./storage-shared";

const NAME = "OceanStor Dorado 5000 and 6000";

const DATASHEET = { text: "Download the OceanStor Dorado 3000 to 18000 series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-oceanstor-dorado-5000-18000-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: stModelLink(name),
});

// Generated from huawei-data-storage-solutions/oceanstor-dorado-5000-6000/index.html
export const oceanstorDorado50006000: LogitechProductData = {
  slug: "oceanstor-dorado-5000-6000",
  seo: { title: "Huawei OceanStor Dorado 5000 and 6000 in Dubai | GS IT", description: "OceanStor Dorado 5000 and 6000 from GS IT, a Huawei partner in Dubai. Midrange all-flash for core databases and virtualisation, SAN and NAS active-active." },
  name: "Huawei OceanStor Dorado 5000 and 6000",
  image: `${IMG}/oceanstor-dorado-5000-6000.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-dorado-5000-6000.webp`, alt: "Huawei OceanStor Dorado 5000 and 6000" }],
    badge: huaweiBadge,
    tag: "Huawei midrange all-flash storage",
    heading: "OceanStor\n Dorado 5000 and 6000",
    highlightLast: 4,
    description: "Midrange all-flash storage for core databases and virtualisation, with SAN and NAS active-active across controllers.",
    pills: ["Midrange all-flash", "SAN and NAS active-active"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor Dorado" },
      { label: "Type", value: "Midrange all-flash" },
      { label: "Controllers", value: "Up to 32" },
      { label: "Cache", value: "256 GB to 2 TB per enclosure" },
      { label: "Front-end ports", value: "Up to 48 per enclosure" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Active-active SAN and NAS", text: "databases, VMs and file shares on one array" },
      { label: "NVMe throughout", text: "NVMe SSDs up to 30.72 TB" },
      { label: "Scale out", text: "up to 32 controllers" },
      { label: "Two-site protection", text: "HyperMetro keeps data live across two sites" },
    ],
    buttons: stHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "OceanStor Dorado 5000 and 6000\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        columns: 2,
        models: [
          model("OceanStor Dorado 5000", "Midrange all-flash for core databases and VMs.", ["Cache 256 to 768 GB per enclosure", "Up to 32 controllers"]),
          model("OceanStor Dorado 6000", "Higher-cache midrange model for heavier workloads.", ["Cache 1 to 2 TB per enclosure", "Up to 32 controllers"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor Dorado 5000 and 6000 brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "Active-active SAN and NAS", description: "Databases, VMs and file shares on one array." },
      { icon: stIcons.shield, title: "NVMe throughout", description: "NVMe SSDs up to 30.72 TB." },
      { icon: stIcons.segments, title: "Scale out", description: "Up to 32 controllers." },
      { icon: stIcons.chart, title: "Two-site protection", description: "HyperMetro keeps data live across two sites." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the Dorado 5000 and 6000\n fit best",
    highlightLast: 2,
    paragraphs: ["The Dorado 5000 and 6000 are the workhorses of the range. They suit ERP, core databases and large VMware or Hyper-V clusters, and HyperMetro can mirror them across two sites so applications keep running if one fails.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "32", label: "controllers (max)" },
      { value: "2 TB", label: "cache per enclosure (max)", dark: true },
      { value: "48", label: "front-end ports per enclosure" },
      { value: "30.72 TB", label: "NVMe SSD (max)" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor Dorado 5000 and 6000\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "System",
          open: true,
          rows: [
            { label: "Controllers", value: "Up to 32" },
            { label: "Cache (Dorado 5000)", value: "256 to 768 GB per enclosure" },
            { label: "Cache (Dorado 6000)", value: "1 to 2 TB per enclosure" },
            { label: "I/O modules", value: "12 per enclosure" },
          ],
        },
        {
          title: "Connectivity",
          open: true,
          rows: [
            { label: "Front-end ports", value: "Up to 48 per enclosure" },
            { label: "Block protocols", value: "FC, FC-NVMe, iSCSI, NVMe over RoCE, NVMe over TCP" },
            { label: "File and object protocols", value: "NFS, SMB, NFS over RDMA, S3" },
            { label: "Back end", value: "SAS 3.0, 100G RDMA" },
          ],
        },
      ],
      [
        {
          title: "Drives",
          open: true,
          rows: [
            { label: "SAS SSDs", value: "960 GB to 7.68 TB" },
            { label: "NVMe SSDs", value: "3.84 to 30.72 TB, SED options" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor Dorado 5000 and 6000\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor Dorado 5000 and 6000 for?", answer: "Mid-size and large businesses running core databases, ERP and virtualisation. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor Dorado 5000 and 6000 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor Dorado 5000 and 6000, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Do you migrate data from our current storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the Dorado 5000 and 6000 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor Dorado 2100", text: "Entry NAS · NFS, SMB, S3", image: `${IMG}/oceanstor-dorado-2100.webp`, href: `${ST_STORE}/oceanstor-dorado-2100` },
      { title: "OceanStor Dorado 3000", text: "SAN and NAS · Entry all-flash", image: `${IMG}/oceanstor-dorado-2100.webp`, href: `${ST_STORE}/oceanstor-dorado-3000` },
      { title: "OceanStor Dorado 8000 and 18000", text: "High-end all-flash · 0.03 ms latency", image: `${IMG}/oceanstor-dorado-8000-18000.webp`, href: `${ST_STORE}/oceanstor-dorado-8000-18000` },
      { title: "OceanStor A600", text: "AI storage · KV cache for inference", image: `${IMG}/oceanstor-a600.webp`, href: `${ST_STORE}/oceanstor-a600` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-dorado-5000-6000",
    product: NAME,
    heading: "Get a quote\n for the OceanStor Dorado 5000 and 6000",
    highlightLast: 7,
    models: ["OceanStor Dorado 5000", "OceanStor Dorado 6000"],
  }),
  footNote: stFootNote,
};
