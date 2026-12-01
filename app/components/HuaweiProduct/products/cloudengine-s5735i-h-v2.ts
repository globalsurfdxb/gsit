import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { SW_IMG as IMG, swHref, swCrumbs, swHeroButtons, swQuals, swIcons, swEnquiry, swFootNote } from "./switches-shared";

const NAME = "CloudEngine S5735I-H-V2";

const DATASHEET = { text: "Download the CloudEngine S5735I-H-V2 DIN-rail datasheet (PDF)", href: "/assets/datasheets/huawei/network-switches/huawei-cloudengine-s5735i-h-v2-din-rail-datasheet.pdf" };

// Generated from huawei-network-switches/cloudengine-s5735i-h-v2/index.html
export const cloudengineS5735iHV2: LogitechProductData = {
  slug: "cloudengine-s5735i-h-v2",
  seo: { title: "Huawei CloudEngine S5735I-H-V2 in Dubai | Switches | GS IT", description: "CloudEngine S5735I-H-V2 from GS IT, a Huawei partner in Dubai. Fanless industrial switches for outdoor cabinets, plants and transport sites, -40°C to +75°C." },
  name: "Huawei CloudEngine S5735I-H-V2",
  image: `${IMG}/access-switch.webp`,
  quals: swQuals,
  heroData: {
    crumbs: swCrumbs(NAME),
    gallery: [
      { src: `${IMG}/access-switch.webp`, alt: "Huawei CloudEngine S5735I-H-V2" },
    ],
    badge: huaweiBadge,
    tag: "Huawei industrial switch",
    heading: "CloudEngine\n S5735I-H-V2",
    highlightLast: 1,
    description: "Fanless industrial switches for outdoor cabinets, plants and transport sites, rated from -40°C to +75°C.",
    pills: ["DIN rail mount", "-40°C to +75°C"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "CloudEngine S5735I-H-V2" },
      { label: "Role", value: "Industrial access" },
      { label: "Ports (DIN rail)", value: "8 x GE, 4 x GE SFP, 2 x 10GE SFP+" },
      { label: "Temperature", value: "-40°C to +75°C" },
      { label: "Rating", value: "IP40" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "Built for harsh sites", text: "IP40, -40°C to +75°C, fanless" },
      { label: "Flexible ports", text: "8 x GE, 4 x GE SFP and 2 x 10GE SFP+" },
      { label: "Industrial I/O", text: "1 x DI/DO and 1 x RS485 port" },
      { label: "Deterministic latency", text: "1588v2 and TSN for time-sensitive traffic" },
    ],
    buttons: swHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Built for\n a faster campus",
    highlightLast: 3,
    subhead: "What the CloudEngine S5735I-H-V2 brings to your network, and what GS IT adds around it.",
    data: [
      { icon: swIcons.segments, title: "Built for harsh sites", description: "IP40, -40°C to +75°C, fanless." },
      { icon: swIcons.bolt, title: "Flexible ports", description: "8 x GE, 4 x GE SFP and 2 x 10GE SFP+." },
      { icon: swIcons.lock, title: "Industrial I/O", description: "1 x DI/DO and 1 x RS485 port." },
      { icon: swIcons.chart, title: "Deterministic latency", description: "1588v2 and TSN for time-sensitive traffic." },
      { icon: swIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: swIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the S5735I-H-V2\n fits best",
    highlightLast: 2,
    paragraphs: ["The S5735I-H-V2 brings Gigabit access and 10GE uplinks to places an office switch cannot go: roadside cabinets, plant floors and utility sites. It mounts on a DIN rail and runs without fans.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "-40 to +75°C", label: "operating range" },
      { value: "IP40", label: "protection rating", dark: true },
      { value: "10GE", label: "SFP+ uplinks" },
      { value: "Fanless", label: "design" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "CloudEngine S5735I-H-V2\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Ports",
          open: true,
          rows: [
            { label: "Downlink", value: "8 x 10/100/1000BASE-T" },
            { label: "Fibre", value: "4 x GE SFP" },
            { label: "Uplink", value: "2 x 10GE SFP+" },
            { label: "Industrial I/O", value: "1 x DI/DO, 1 x RS485" },
          ],
        },
      ],
      [
        {
          title: "Environment",
          open: true,
          rows: [
            { label: "Operating temperature", value: "-40°C to +75°C" },
            { label: "Protection", value: "IP40" },
            { label: "Mounting", value: "DIN rail" },
            { label: "Cooling", value: "Fanless" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "CloudEngine S5735I-H-V2\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the CloudEngine S5735I-H-V2 for?", answer: "Utilities, factories, transport and outdoor cabinets. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the CloudEngine S5735I-H-V2 a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing switches?", answer: "Yes, from Huawei or another brand. We map every port and VLAN to the new switches and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the CloudEngine S5735I-H-V2, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the S5735I-H-V2 in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "CloudEngine S12700H", text: "4 or 8 slots · GE to 100GE", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s12700h") },
      { title: "CloudEngine S16700", text: "14.4 Tbps per slot · M-LAG", image: `${IMG}/campus-core-switches.webp`, href: swHref("cloudengine-s16700") },
      { title: "CloudEngine 8800", text: "Up to 400GE · VXLAN and BGP EVPN", image: `${IMG}/data-centre-switches.webp`, href: swHref("cloudengine-8800") },
    ],
  },
  enquiryTabs: swEnquiry({
    page: swHref("cloudengine-s5735i-h-v2"),
    product: NAME,
    heading: "Get a quote\n for the CloudEngine S5735I-H-V2",
    highlightLast: 4,
    models: [],
  }),
  footNote: swFootNote,
};
