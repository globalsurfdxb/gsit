import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stModelLink, stFootNote } from "./storage-shared";

const NAME = "OceanStor hybrid flash storage";

const DATASHEET = { text: "Download the OceanStor 5120 and 5220 datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-oceanstor-5120-5220-hybrid-flash-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: stModelLink(name),
});

// Generated from huawei-data-storage-solutions/oceanstor-hybrid-flash/index.html
export const oceanstorHybridFlash: LogitechProductData = {
  slug: "oceanstor-hybrid-flash",
  seo: { title: "Huawei OceanStor hybrid flash storage in Dubai | GS IT", description: "OceanStor hybrid flash from GS IT, a Huawei partner in Dubai. SSD and HDD in one system, from the entry 5120 and 5220 to high-end models." },
  name: "Huawei OceanStor hybrid flash storage",
  image: `${IMG}/oceanstor-hybrid-flash.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-hybrid-flash.webp`, alt: "Huawei OceanStor hybrid flash storage" }],
    badge: huaweiBadge,
    tag: "Huawei hybrid flash storage",
    heading: "OceanStor\n hybrid flash storage",
    highlightLast: 3,
    description: "Current OceanStor hybrid flash that mixes SSDs and HDDs in one system, from the entry 5120 and 5220 for SMEs to high-end models, replacing the OceanStor V5 series.",
    pills: ["Hybrid flash", "Replaces OceanStor V5"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor hybrid flash" },
      { label: "Type", value: "Hybrid flash, SAN and NAS" },
      { label: "Entry", value: "5120, 5220" },
      { label: "Midrange", value: "5310, 5510, 5610" },
      { label: "High-end", value: "6810, 18510, 18810" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "SSD and HDD together", text: "fast data on flash, bulk data on disk" },
      { label: "SmartAcceleration", text: "AI-based hot-data placement, 100% faster than conventional hybrid storage per Huawei" },
      { label: "SAN and NAS active-active", text: "gateway-free, with non-disruptive failover between sites" },
      { label: "Takes over old arrays", text: "built-in virtualisation pools storage from other vendors" },
    ],
    buttons: stHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "OceanStor hybrid flash storage\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        models: [
          model("OceanStor 5120", "Entry hybrid flash for SMEs.", ["32 to 256 GB cache (dual to max controllers)", "Up to 8 controllers"]),
          model("OceanStor 5220", "Entry hybrid flash with more cache.", ["64 to 384 GB cache", "Up to 8 controllers"]),
          model("OceanStor 5310", "Midrange hybrid flash; a Capacity Flash all-flash variant is also available.", ["Up to 16 controllers", "Cache 128 GB to 2 TB"]),
          model("OceanStor 5510 and 5610", "Midrange hybrid flash for larger workloads.", ["Cache 768 GB to 8 TB"]),
          model("OceanStor 6810, 18510 and 18810", "High-end hybrid flash for the largest general-purpose systems.", ["Sized to your capacity and performance"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor hybrid flash storage brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "SSD and HDD together", description: "Fast data on flash, bulk data on disk." },
      { icon: stIcons.shield, title: "SmartAcceleration", description: "AI-based hot-data placement, 100% faster than conventional hybrid storage per Huawei." },
      { icon: stIcons.segments, title: "SAN and NAS active-active", description: "Gateway-free, with non-disruptive failover between sites." },
      { icon: stIcons.chart, title: "Takes over old arrays", description: "Built-in virtualisation pools storage from other vendors." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the hybrid flash storage\n fits best",
    highlightLast: 2,
    paragraphs: ["Hybrid flash suits businesses with a lot of general data, such as file shares, test systems and archives, where all-flash would cost more than the workload needs. It is also the natural upgrade for OceanStor V5.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "9", label: "current models" },
      { value: "99.9999%", label: "availability", dark: true },
      { value: "100%", label: "faster with SmartAcceleration" },
      { value: "3 steps", label: "to deploy a new service" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor hybrid flash storage\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Entry: OceanStor 5120 / 5220",
          open: true,
          rows: [
            { label: "Controllers", value: "Up to 8" },
            { label: "System cache (dual controller)", value: "32 or 64 GB / 64 or 96 GB" },
            { label: "Maximum cache", value: "256 GB / 384 GB" },
            { label: "Protocols", value: "FC, iSCSI, NFS, CIFS" },
            { label: "Front end", value: "8/16/32 Gbps FC; 1/10/25 Gbps Ethernet" },
            { label: "Front-end ports", value: "Up to 28 per controller enclosure" },
            { label: "Back end", value: "SAS 3.0" },
            { label: "Drives", value: "SAS SSD, SAS, NL-SAS; high-density enclosures" },
            { label: "RAID", value: "RAID 10, 5, 6 and RAID-TP" },
          ],
        },
        {
          title: "Entry software",
          open: true,
          rows: [
            { label: "Features", value: "SmartAcceleration, HyperSnap, HyperMetro, HyperReplication, HyperClone, HyperCDP, HyperLock, HyperEncryption, SmartCompression, SmartVirtualization" },
            { label: "Management", value: "DeviceManager, UltraPath, BCManager, iMasterCloud DME IQ" },
            { label: "Upgrades", value: "Most upgrades complete in about 1 second without controller restarts" },
          ],
        },
      ],
      [
        {
          title: "Midrange and high-end",
          open: true,
          rows: [
            { label: "Midrange", value: "OceanStor 5310, 5510, 5610" },
            { label: "High-end", value: "OceanStor 6810, 18510, 18810" },
            { label: "OceanStor 5310", value: "Up to 16 controllers, 128 GB to 2 TB cache" },
            { label: "OceanStor 5510 and 5610", value: "768 GB to 8 TB cache" },
            { label: "Replaces", value: "OceanStor V5 series" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor hybrid flash storage\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor hybrid flash storage for?", answer: "Businesses with large general-purpose data, and OceanStor V5 users planning an upgrade. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor hybrid flash storage a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor hybrid flash storage, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "We run OceanStor V5. What should we move to?", answer: "The current OceanStor hybrid flash models replace V5. We review your capacity and performance and recommend the model, or all-flash Dorado if your workloads need it." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the hybrid flash storage in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor Pacific 9926", text: "High-density flash · 0.25 W per TB", image: `${IMG}/oceanstor-pacific-9900.webp`, href: `${ST_STORE}/oceanstor-pacific-9926` },
      { title: "OceanStor Pacific 9540", text: "Scale-out hybrid · Up to 864 TB per node", image: `${IMG}/oceanstor-pacific-9540.webp`, href: `${ST_STORE}/oceanstor-pacific-9540` },
      { title: "OceanProtect X series", text: "Backup appliance · Ransomware protection", image: `${IMG}/oceanprotect-x-series.webp`, href: `${ST_STORE}/oceanprotect-x-series` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-hybrid-flash",
    product: NAME,
    heading: "Get a quote\n for the OceanStor hybrid flash storage",
    highlightLast: 6,
    models: ["OceanStor 5120", "OceanStor 5220", "OceanStor 5310", "OceanStor 5510 and 5610", "OceanStor 6810, 18510 and 18810"],
  }),
  footNote: stFootNote,
};
