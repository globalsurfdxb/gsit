import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stFootNote } from "./storage-shared";

const NAME = "OceanStor Dorado 2100";

const DATASHEET = { text: "Download the OceanStor Dorado 2100 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-oceanstor-dorado-2100-datasheet.pdf" };

// Generated from huawei-data-storage-solutions/oceanstor-dorado-2100/index.html
export const oceanstorDorado2100: LogitechProductData = {
  slug: "oceanstor-dorado-2100",
  seo: { title: "Huawei OceanStor Dorado 2100 in Dubai | Data storage | GS IT", description: "OceanStor Dorado 2100 from GS IT, a Huawei partner in Dubai. Entry all-flash file storage with NAS and S3 in one system, for file sharing and backup." },
  name: "Huawei OceanStor Dorado 2100",
  image: `${IMG}/oceanstor-dorado-2100.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-dorado-2100.webp`, alt: "Huawei OceanStor Dorado 2100" }],
    badge: huaweiBadge,
    tag: "Huawei entry all-flash NAS",
    heading: "OceanStor\n Dorado 2100",
    highlightLast: 2,
    description: "Entry all-flash file storage with NAS and S3 in one system, for file sharing, remote offices and backup targets.",
    pills: ["Entry NAS", "NFS, SMB, S3"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor Dorado" },
      { label: "Type", value: "All-flash file storage" },
      { label: "Protocols", value: "NFS, SMB/CIFS, NDMP, S3" },
      { label: "Controllers", value: "Up to 8" },
      { label: "Max SSDs", value: "400" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "All-flash NAS", text: "file shares on SSD, not spinning disk" },
      { label: "S3 built in", text: "object storage for backup and apps on the same system" },
      { label: "Active-active NAS", text: "both controllers serve files at once" },
      { label: "Room to grow", text: "up to 8 controllers and 400 SSDs" },
    ],
    buttons: stHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor Dorado 2100 brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "All-flash NAS", description: "File shares on SSD, not spinning disk." },
      { icon: stIcons.shield, title: "S3 built in", description: "Object storage for backup and apps on the same system." },
      { icon: stIcons.segments, title: "Active-active NAS", description: "Both controllers serve files at once." },
      { icon: stIcons.chart, title: "Room to grow", description: "Up to 8 controllers and 400 SSDs." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the Dorado 2100\n fits best",
    highlightLast: 2,
    paragraphs: ["The Dorado 2100 replaces slow file servers and ageing NAS boxes with all-flash file storage. Shared folders open fast, branch offices get a local copy, and backup software can write to its S3 storage.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "8", label: "controllers (max)" },
      { value: "64 GB", label: "cache per controller", dark: true },
      { value: "28", label: "front-end ports" },
      { value: "400", label: "SSDs (max)" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor Dorado 2100\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "System",
          open: true,
          rows: [
            { label: "Controllers", value: "Up to 8" },
            { label: "Cache", value: "64 GB per controller" },
            { label: "Max SSDs", value: "400" },
            { label: "RAID", value: "RAID 5, RAID 6, RAID-TP" },
          ],
        },
        {
          title: "Connectivity",
          open: true,
          rows: [
            { label: "File and object protocols", value: "NFS, CIFS/SMB, NDMP, S3" },
            { label: "Front-end ports", value: "Up to 28, 1, 10 and 25GE" },
            { label: "Back end", value: "SAS 3.0" },
          ],
        },
      ],
      [
        {
          title: "Use cases",
          open: true,
          rows: [
            { label: "Suited to", value: "File sharing, remote offices, backup targets" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor Dorado 2100\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor Dorado 2100 for?", answer: "SMEs, branches and remote offices that need fast file sharing or a flash backup target. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor Dorado 2100 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor Dorado 2100, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Do you migrate data from our current storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the Dorado 2100 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor Dorado 3000", text: "SAN and NAS · Entry all-flash", image: `${IMG}/oceanstor-dorado-2100.webp`, href: `${ST_STORE}/oceanstor-dorado-3000` },
      { title: "OceanStor Dorado 5000 and 6000", text: "Midrange all-flash · SAN and NAS active-active", image: `${IMG}/oceanstor-dorado-5000-6000.webp`, href: `${ST_STORE}/oceanstor-dorado-5000-6000` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-dorado-2100",
    product: NAME,
    heading: "Get a quote\n for the OceanStor Dorado 2100",
    highlightLast: 5,
    models: [],
  }),
  footNote: stFootNote,
};
