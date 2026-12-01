import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { ST_IMG as IMG, ST_STORE, stCrumbs, huaweiBadge, stHeroButtons, stQuals, stIcons, stEnquiry, stModelLink, stFootNote } from "./storage-shared";

const NAME = "OceanStor Dorado 8000 and 18000";

const DATASHEET = { text: "Download the OceanStor Dorado 3000 to 18000 series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-oceanstor-dorado-5000-18000-datasheet.pdf" };

const model = (name: string, desc: string, points: string[]) => ({
  name,
  desc,
  points,
  enquireLabel: "Enquire about this model",
  href: stModelLink(name),
});

// Generated from huawei-data-storage-solutions/oceanstor-dorado-8000-18000/index.html
export const oceanstorDorado800018000: LogitechProductData = {
  slug: "oceanstor-dorado-8000-18000",
  seo: { title: "Huawei OceanStor Dorado 8000 and 18000 in Dubai | GS IT", description: "OceanStor Dorado 8000 and 18000 from GS IT, a Huawei partner in Dubai. High-end all-flash for mission-critical systems, with 0.03 ms latency." },
  name: "Huawei OceanStor Dorado 8000 and 18000",
  image: `${IMG}/oceanstor-dorado-8000-18000.webp`,
  quals: stQuals,
  heroData: {
    crumbs: stCrumbs(NAME),
    gallery: [{ src: `${IMG}/oceanstor-dorado-8000-18000.webp`, alt: "Huawei OceanStor Dorado 8000 and 18000" }],
    badge: huaweiBadge,
    tag: "Huawei high-end all-flash storage",
    heading: "OceanStor\n Dorado 8000 and 18000",
    highlightLast: 4,
    description: "High-end all-flash storage for mission-critical systems, with over 100 million IOPS, 0.03 ms latency and 99.999999% availability.",
    pills: ["High-end all-flash", "0.03 ms latency"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "OceanStor Dorado" },
      { label: "Type", value: "High-end all-flash" },
      { label: "Performance", value: "Over 100 million IOPS" },
      { label: "Latency", value: "0.03 ms" },
      { label: "Availability", value: "99.999999%" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Built for mission-critical", text: "banking, telecom and government core systems" },
      { label: "SmartMatrix", text: "full-mesh design keeps running through controller failures" },
      { label: "FlashLink 3.0", text: "50% higher performance than the previous generation, per Huawei" },
      { label: "Fast front end", text: "up to 64G FC and 100GE" },
    ],
    buttons: stHeroButtons(NAME),
  },
  modelsData: {
    tag: "Models",
    heading: "OceanStor Dorado 8000 and 18000\n models",
    highlightLast: 1,
    subhead: "Pick the model that matches your site. Not sure? We size it for you.",
    groups: [
      {
        label: "Models",
        columns: 2,
        models: [
          model("OceanStor Dorado 8000", "High-end all-flash for large core systems.", ["Up to 64 controllers", "Cache 1 to 4 TB per enclosure"]),
          model("OceanStor Dorado 18000", "Flagship all-flash for the largest systems.", ["Up to 128 controllers", "Cache 2 to 6 TB per enclosure"]),
        ],
      },
    ],
  },
  featuresData: {
    tag: "Features",
    heading: "Fast data, kept safe,\n at any scale",
    highlightLast: 3,
    subhead: "What the OceanStor Dorado 8000 and 18000 brings to your data, and what GS IT adds around it.",
    data: [
      { icon: stIcons.bolt, title: "Built for mission-critical", description: "Banking, telecom and government core systems." },
      { icon: stIcons.shield, title: "SmartMatrix", description: "Full-mesh design keeps running through controller failures." },
      { icon: stIcons.segments, title: "FlashLink 3.0", description: "50% higher performance than the previous generation, per Huawei." },
      { icon: stIcons.chart, title: "Fast front end", description: "Up to 64G FC and 100GE." },
      { icon: stIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: stIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the Dorado 8000 and 18000\n fit best",
    highlightLast: 2,
    paragraphs: ["The Dorado 8000 and 18000 sit at the top of the range. Their full-mesh design keeps core systems running through hardware failures, which suits banks, telecom operators and government platforms where downtime is not an option.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "100M+", label: "IOPS" },
      { value: "0.03 ms", label: "latency", dark: true },
      { value: "99.999999%", label: "availability" },
      { value: "128", label: "controllers (18000, max)" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "OceanStor Dorado 8000 and 18000\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "IOPS", value: "Over 100 million" },
            { label: "Latency", value: "0.03 ms" },
            { label: "Availability", value: "99.999999%" },
          ],
        },
        {
          title: "System",
          open: true,
          rows: [
            { label: "Controllers", value: "Up to 64 (8000), up to 128 (18000)" },
            { label: "Cache", value: "1 to 4 TB (8000), 2 to 6 TB (18000) per enclosure" },
            { label: "Architecture", value: "SmartMatrix full mesh" },
          ],
        },
      ],
      [
        {
          title: "Connectivity",
          open: true,
          rows: [
            { label: "Front end", value: "16, 32 and 64G FC; 1, 10, 25, 40 and 100GE; 25 and 100G RoCE" },
            { label: "Back end", value: "100G RDMA" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "OceanStor Dorado 8000 and 18000\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the OceanStor Dorado 8000 and 18000 for?", answer: "Large enterprises, banks, telecom operators and government bodies running mission-critical systems. We confirm the model after reviewing your capacity, workloads and growth." },
      { question: "Is the OceanStor Dorado 8000 and 18000 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the OceanStor Dorado 8000 and 18000, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
      { question: "Do you migrate data from our current storage?", answer: "Yes, from Huawei or another brand. We plan the migration around your applications, move the data and cut over outside working hours." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the Dorado 8000 and 18000 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "OceanStor Dorado 3000", text: "SAN and NAS · Entry all-flash", image: `${IMG}/oceanstor-dorado-2100.webp`, href: `${ST_STORE}/oceanstor-dorado-3000` },
      { title: "OceanStor Dorado 5000 and 6000", text: "Midrange all-flash · SAN and NAS active-active", image: `${IMG}/oceanstor-dorado-5000-6000.webp`, href: `${ST_STORE}/oceanstor-dorado-5000-6000` },
      { title: "OceanStor A600", text: "AI storage · KV cache for inference", image: `${IMG}/oceanstor-a600.webp`, href: `${ST_STORE}/oceanstor-a600` },
      { title: "OceanStor A800", text: "AI flagship · 500 GB/s per enclosure", image: `${IMG}/oceanstor-a800.webp`, href: `${ST_STORE}/oceanstor-a800` },
    ],
  },
  enquiryTabs: stEnquiry({
    page: "/store/storage/huawei/oceanstor-dorado-8000-18000",
    product: NAME,
    heading: "Get a quote\n for the OceanStor Dorado 8000 and 18000",
    highlightLast: 7,
    models: ["OceanStor Dorado 8000", "OceanStor Dorado 18000"],
  }),
  footNote: stFootNote,
};
