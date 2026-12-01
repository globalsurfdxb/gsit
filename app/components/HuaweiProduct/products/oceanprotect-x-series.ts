import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stModelLink, stFootNote } from "./storage-shared";

const NAME = "OceanProtect X series";

const DATASHEET = { text: "Download the OceanProtect X series datasheet (PDF, Huawei)", href: "https://e.huawei.com/en/documents/products/storage/1ef0b88cd40040ca9a04f8d4fbc4ce34" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: stModelLink(name),
});

// Generated from huawei-data-storage-solutions/oceanprotect-x-series/index.html
export const oceanprotectXSeries: LogitechProductData = {
  slug: "oceanprotect-x-series",
  seo: { title: "Huawei OceanProtect X series in Dubai | Data storage | GS IT", description: "OceanProtect X series from GS IT, a Huawei partner in Dubai. All-flash backup with built-in ransomware detection and up to 90:1 data reduction on X8100/X9100." },
  name: "Huawei OceanProtect X series",
  image: `${IMG}/oceanprotect-x-series.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanprotect-x-series.webp`, alt: "Huawei OceanProtect X series" }],
    badge: huaweiBadge,
    tag: "Huawei backup appliance",
    heading: "OceanProtect\n X series",
    highlightLast: 2,
    description: "All-flash backup appliances with ransomware detection built in, including the new X8100 and X9100 with up to 90:1 data reduction and restore at up to 198 TB per hour.",
    pills: ["Backup appliance", "Ransomware protection"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanProtect X" },
      { label: "Type", value: "Backup appliance" },
      { label: "Models", value: "X8100, X9100 (new); X3000, X6000, X8000, X9000" },
      { label: "Backup", value: "Up to 218 TB per hour (X9100)" },
      { label: "Data reduction", value: "Up to 90:1 (X8100, X9100); 72:1 (earlier models)" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Fast restore", text: "up to 198 TB per hour on the X8100 and X9100, so recovery takes hours, not days" },
      { label: "Ransomware protection", text: "detection with 99.9% accuracy, per Huawei" },
      { label: "Immutable copies", text: "WORM and air gap keep backups out of reach" },
      { label: "Data reduction", text: "up to 72:1 cuts the capacity you buy" },
    ],
    buttons: stHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "OceanProtect X series\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("OceanProtect X8100", "New 2026 backup storage, up to 4 controllers.", ["Physical backup up to 129 TB/h (system)", "Up to 90:1 data reduction"]),
          model("OceanProtect X9100", "New 2026 flagship, up to 8 controllers.", ["Physical backup up to 218 TB/h (system)", "Restore up to 198 TB/h"]),
          model("OceanProtect X3000", "Entry backup appliance.", ["Backup 6.2 TB/h physical, 18.5 TB/h logical", "1 node"]),
          model("OceanProtect X6000", "Midrange backup appliance.", ["Backup 19 TB/h physical, 45 TB/h logical", "1 node"]),
          model("OceanProtect X8000", "High-end backup appliance.", ["Backup 55 TB/h physical, 117 TB/h logical", "2 nodes"]),
          model("OceanProtect X9000", "Flagship backup appliance.", ["Backup 155 TB/h physical, 310 TB/h logical", "2 nodes"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanProtect X series brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "Fast restore", description: "Up to 198 TB per hour on the X8100 and X9100, so recovery takes hours, not days." },
      { icon: stIcons.shield, title: "Ransomware protection", description: "Detection with 99.9% accuracy, per Huawei." },
      { icon: stIcons.segments, title: "Immutable copies", description: "WORM and air gap keep backups out of reach." },
      { icon: stIcons.chart, title: "Data reduction", description: "Up to 72:1 cuts the capacity you buy." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the X series\n fits best",
    highlightLast: 2,
    paragraphs: ["Most businesses test backup but not recovery. The OceanProtect X series is built for the restore: it brings data back fast after a failure or a ransomware attack, and keeps protected copies that attackers cannot change.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "218 TB/h", label: "backup (X9100)" },
      { value: "198 TB/h", label: "restore (max)", dark: true },
      { value: "90:1", label: "data reduction (X8100, X9100)" },
      { value: "99.9%", label: "ransomware detection" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanProtect X series\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "X8100 / X9100 (2026)",
          open: true,
          rows: [
            { label: "Controllers per system", value: "Up to 4 / up to 8" },
            { label: "Physical backup (system)", value: "Up to 129 / 218 TB/h" },
            { label: "Logical backup (system)", value: "Up to 349 / 532 TB/h" },
            { label: "Restore", value: "Up to 198 TB/h" },
            { label: "Data reduction", value: "Up to 90:1" },
            { label: "SSDs", value: "Up to 122 TB" },
            { label: "Front end", value: "16/32/64G FC; 10/25/40/100GE" },
            { label: "Protocols", value: "NFS, SMB/CIFS, FC, iSCSI, S3, FTP" },
          ],
        },
        {
          title: "X3000 to X9000",
          open: true,
          rows: [
            { label: "Physical backup", value: "6.2, 19, 55 and 155 TB/h" },
            { label: "Logical backup", value: "18.5, 45, 117 and 310 TB/h" },
            { label: "Restore", value: "Up to 172 TB/h" },
            { label: "Data reduction", value: "Up to 72:1" },
          ],
        },
      ],
      [
        {
          title: "Connectivity",
          open: true,
          rows: [
            { label: "Ports", value: "8, 16 and 32G FC; 10, 25, 40 and 100GE" },
            { label: "Protocols", value: "NFS, SMB, FC, iSCSI" },
          ],
        },
        {
          title: "Protection",
          open: true,
          rows: [
            { label: "RAID", value: "RAID 5, RAID 6, RAID-TP" },
            { label: "Ransomware", value: "Detection, WORM, air gap" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanProtect X series\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanProtect X series for?", answer: "Businesses that need fast recovery and ransomware-safe backup copies for their core systems. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanProtect X series a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanProtect X series, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Does it work with our backup software?", answer: "OceanProtect works with common enterprise backup software over NFS, SMB, FC and iSCSI. We confirm compatibility with your software and version before you order." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the X series in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor Pacific 9540", text: "Scale-out hybrid · Up to 864 TB per node", image: `${IMG}/oceanstor-pacific-9540.webp`, href: `${ST_STORE}/oceanstor-pacific-9540` },
      { title: "OceanStor hybrid flash storage", text: "Hybrid flash · Replaces OceanStor V5", image: `${IMG}/oceanstor-hybrid-flash.webp`, href: `${ST_STORE}/oceanstor-hybrid-flash` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanprotect-x-series",
    product: NAME,
    heading: "Get a quote\n for the OceanProtect X series",
    highlightLast: 5,
    models: ["OceanProtect X8100", "OceanProtect X9100", "OceanProtect X3000", "OceanProtect X6000", "OceanProtect X8000", "OceanProtect X9000"],
  }),
  footNote: stFootNote,
};
