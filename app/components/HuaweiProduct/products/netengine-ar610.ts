import type { LogitechProductData } from "@/app/components/CiscoProduct/Index";
import { huaweiBadge } from "./storage-shared";
import { RT_IMG as IMG, rtHref, rtCrumbs, rtHeroButtons, rtQuals, rtIcons, rtEnquiry, rtFootNote } from "./routers-shared";

const NAME = "NetEngine AR610 series";

const DATASHEET = { text: "Download the NetEngine AR610 series datasheet (PDF)", href: "/assets/datasheets/huawei/huawei-network-routers/huawei-netengine-ar610-datasheet.pdf" };

// Generated from huawei-network-routers/netengine-ar610/index.html
export const netengineAr610: LogitechProductData = {
  slug: "netengine-ar610",
  seo: { title: "Huawei NetEngine AR610 series in Dubai | Routers | GS IT", description: "NetEngine AR610 series from GS IT, a Huawei partner in Dubai. Small-office gateways with routing, switching, voice, security, LTE and Wi-Fi in one box." },
  name: "Huawei NetEngine AR610 series",
  image: `${IMG}/small-office-router.webp`,
  quals: rtQuals,
  heroData: {
    crumbs: rtCrumbs(NAME),
    gallery: [
      { src: `${IMG}/small-office-router.webp`, alt: "Huawei NetEngine AR610 series" },
    ],
    badge: huaweiBadge,
    tag: "Huawei small office gateway",
    heading: "NetEngine\n AR610 series",
    highlightLast: 2,
    description: "Gateways for small offices that combine routing, switching, voice, security, LTE and Wi-Fi in one fan-free box.",
    pills: ["Fan-free", "LTE and Wi-Fi models"],
    meta: [
      { label: "Brand", value: "Huawei" },
      { label: "Series", value: "NetEngine AR610" },
      { label: "Role", value: "Small office gateway" },
      { label: "Forwarding", value: "300 Mbps (NAT, ACL, QoS, IMIX)" },
      { label: "IPsec", value: "200 Mbps (IMIX)" },
      { label: "LAN", value: "4 x GE" },
    ],
    aboutTitle: "About this series",
    about: [
      { label: "All in one", text: "routing, switching, voice, security, LTE and Wi-Fi" },
      { label: "Quiet", text: "dual-core, fan-free design" },
      { label: "Options", text: "Wi-Fi (AR611W), LTE CAT4/CAT6, 2 x FXS voice" },
      { label: "5G ready", text: "5G uplink through the RU-201" },
    ],
    buttons: rtHeroButtons(NAME),
  },
  featuresData: {
    tag: "Features",
    heading: "Routing, VPN and more\n in one box",
    highlightLast: 3,
    subhead: "What the NetEngine AR610 series brings to your network, and what GS IT adds around it.",
    data: [
      { icon: rtIcons.link, title: "All in one", description: "Routing, switching, voice, security, LTE and Wi-Fi." },
      { icon: rtIcons.bolt, title: "Quiet", description: "Dual-core, fan-free design." },
      { icon: rtIcons.wave, title: "Options", description: "Wi-Fi (AR611W), LTE CAT4/CAT6, 2 x FXS voice." },
      { icon: rtIcons.lock, title: "5G ready", description: "5G uplink through the RU-201." },
      { icon: rtIcons.wrench, title: "Sized and installed by GS IT", description: "We survey your site, size the model and install it to a documented design." },
      { icon: rtIcons.headset, title: "Support after go-live", description: "Monitoring, firmware updates and on-site help. Critical issues get a 15-minute response under a GS IT AMC contract." },
    ],
  },
  overviewData: {
    tag: "Overview",
    heading: "Where the AR610 series\n fits best",
    highlightLast: 2,
    paragraphs: ["The AR610 gives a small office everything it needs in one quiet box: internet routing, VPN back to head office, a few LAN ports and optional Wi-Fi, LTE and voice.", "GS IT sizes the right model, installs and configures it, then supports it after go-live."],
    facts: [
      { value: "300 Mbps", label: "forwarding" },
      { value: "200 Mbps", label: "IPsec VPN", dark: true },
      { value: "4 x GE", label: "LAN ports" },
      { value: "Fan-free", label: "design" },
    ],
  },
  specsData: {
    tag: "Specifications",
    heading: "NetEngine AR610 series\n key specifications",
    highlightLast: 2,
    subhead: "Key figures from Huawei's published specifications. Ask us for the full datasheet.",
    note: "Need a side-by-side with another model? Ask us.",
    columns: [
      [
        {
          title: "Performance",
          open: true,
          rows: [
            { label: "Forwarding (NAT + ACL + QoS, IMIX)", value: "300 Mbps" },
            { label: "IPsec (IMIX)", value: "200 Mbps" },
          ],
        },
      ],
      [
        {
          title: "Ports and options",
          open: true,
          rows: [
            { label: "LAN", value: "4 x GE (all switchable to WAN)" },
            { label: "Wi-Fi", value: "Dual-band 802.11a/b/g/n/ac on Wi-Fi models" },
            { label: "Mobile", value: "LTE CAT4 or CAT6 on LTE models; 5G via RU-201" },
            { label: "Voice", value: "2 x FXS on voice models" },
          ],
        },
      ],
    ],
    datasheet: DATASHEET,
    source: "Source: Huawei published specifications. Figures vary by model and configuration.",
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "NetEngine AR610 series\n questions answered",
    highlightLast: 2,
    faqData: [
      { question: "Who is the NetEngine AR610 series for?", answer: "Small offices, shops and SOHO sites. We confirm the model after reviewing your site, users and requirements." },
      { question: "Is the NetEngine AR610 series a current Huawei model?", answer: "Yes. It is in Huawei's current product range. We don't list end-of-sale models, and we can recommend the replacement for older equipment you run today." },
      { question: "Can you replace our existing routers?", answer: "Yes, from Huawei or another brand. We map your routing, NAT and VPN settings to the new router and cut over outside working hours." },
      { question: "Do you install and support it?", answer: "Yes. GS IT is a Huawei partner in Dubai. We configure and install the NetEngine AR610 series, then support it after go-live. Under a GS IT AMC contract, critical issues get a 15-minute response." },
    ],
  },
  relatedData: {
    tag: "Related products",
    heading: "Compare with\n nearby Huawei models",
    highlightLast: 3,
    subhead: "The models either side of the AR610 series in Huawei's range.",
    linkLabel: "View product",
    columns: 4,
    items: [
      { title: "NetEngine AR650 series", text: "Up to 2 Gbps with Boost · Fan-free", image: `${IMG}/desktop-router.webp`, href: rtHref("netengine-ar650") },
      { title: "NetEngine AR5710-S", text: "10GE WAN · Wi-Fi 7 models", image: `${IMG}/desktop-router.webp`, href: rtHref("netengine-ar5710-s") },
    ],
  },
  enquiryTabs: rtEnquiry({
    page: rtHref("netengine-ar610"),
    product: NAME,
    heading: "Get a quote\n for the NetEngine AR610 series",
    highlightLast: 5,
    models: [],
  }),
  footNote: rtFootNote,
};
