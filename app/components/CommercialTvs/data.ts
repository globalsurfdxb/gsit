import { portfolioData } from "@/app/components/common/data";
import type { FilterCatalogueData, FilterProduct } from "@/app/components/common/Sections/FilterCatalogue";
import type { TechMediumTableData } from "@/app/components/common/TableComparison/CompareTable";
import { enquiryHref as enq, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";

// Commercial TVs store category page (multi-brand: Samsung, LG, Sony, Panasonic; UAE-listed models only).
// Built from gsit-commercial-tv-pages-handoff/pages/commercial-tvs.html. No product pages exist yet,
// so cards have no product link; "Ask about this model" opens the quote form with the model and brand filled in.

const IMG = "/assets/images/commercial-tvs";
export const PAGE_PATH = "/store/commercial-tvs";
export const HERO = `${IMG}/commercial-tvs-hero.webp`;
export const MOB_BANNER = `${IMG}/commercial-tvs-mob-banner.jpeg`; // phones and the share image

export const seo = {
  title: "Commercial TVs in Dubai: Samsung, LG, Sony & More | GS IT",
  description: `Commercial and hotel TVs in Dubai from Samsung, LG, Sony and Panasonic, supplied, mounted and configured by GS IT. ${portfolioData.years}+ years in the UAE. Get a quote.`,
  ogTitle: "Commercial TVs in Dubai: Samsung, LG, Sony & More | GS IT",
  ogDescription:
    "Hotel and business TVs from Samsung, LG, Sony and Panasonic, supplied, mounted, configured and supported by GS IT across the UAE.",
  image: MOB_BANNER, // share image = mobile banner (was HERO)
  imageAlt: "Large wall-mounted commercial TV above the counter in a bright clothing store",
};

const outline = (text: string, href: string) => ({ text, icon: "", bgButton: "bg-white", dark: false, href });

export const bannerData = {
  // crumbs: [{ label: "GS IT Store", href: "/" }, { label: "Commercial TVs" }],
  tag: "Hotel and Business TVs",
  heading: "Commercial TVs in Dubai.\n Supplied, Mounted, Managed.",
  highlightLast: 3,
  description:
    "Commercial TVs in Dubai only pay off when every room behaves the same way, every day. GS IT supplies hotel and business TVs from Samsung, LG, Sony and Panasonic across the UAE, then mounts, configures and supports them, so your guests get a familiar screen and your team gets one place to manage it.",
  backgroundImage: HERO,
  mobbanner: MOB_BANNER, // own crop for phones (was the desktop hero)
  buttons: [
    {
      text: "Browse the range",
      icon: "ArrowDown",
      bgButton: "bg-primary",
      dark: true,
      href: "#catalogue",
    },
    outline(
      "Request a quote",
      enq("commercial-tv", { src: "Hero: Request a quote" }),
    ),
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "In the UAE" },
    {
      value: `${portfolioData.clients}+`,
      desc: "Clients served",
    },
    { value: "AVIXA CTS, ANP", desc: "AV engineers" },
  ],
};

export const whyData = {
  tag: "Built for business",
  heading: "Why a Commercial TV\n Over a Normal TV?",
  highlightLast: 4,
  subhead:
    "A TV for commercial use is built for longer hours and adds the controls a property needs. A normal home TV has neither.",
  points: [
    {
      title: "Tougher build, longer hours",
      description:
        "Selected models are rated for 18 to 24 hours a day and add protection a home TV lacks, such as conformal-coated boards and dust-resistant chassis.",
    },
    {
      title: "Every screen, one console",
      description:
        "Change welcome pages, channel lists and settings across all rooms from one place, with Samsung LYNK Cloud or LG Pro:Centric.",
    },
    {
      title: "Locked for guest use",
      description:
        "Hotel mode fixes the power-on channel, caps volume and blocks the settings menu, so rooms stay how housekeeping left them.",
    },
    {
      title: "Guests bring their own content",
      description: "Google Cast and AirPlay pair by QR code. No dongles, no HDMI cables left behind in the room.",
    },
    {
      title: "Built for hotel wiring",
      description:
        "RJ12 and LAN-out ports, coaxial RF inputs and USB setup cloning fit the infrastructure most properties already have.",
    },
  ],
};

// Size buckets for the "Screen size" filter: s = up to 50", m = 55" to 65", l = 70" and above
const bucket = (sizes: number[]) =>
  [sizes.some((n) => n <= 50) && "s", sizes.some((n) => n >= 55 && n <= 65) && "m", sizes.some((n) => n >= 70) && "l"].filter(
    Boolean,
  ) as string[];

interface Tv {
  id: string;
  brand: "Samsung" | "LG" | "Sony" | "Panasonic";
  use: "hotel" | "business";
  title: string;
  sizes: number[];
  sizeLabel: string;
  description: string;
  replaces?: string;
  features: string[];
  image: string;
  alt: string;
}

const TVS: Tv[] = [
  {
    id: "samsung-hu8000f",
    brand: "Samsung",
    use: "hotel",
    title: "HU8000F Hotel TV",
    sizes: [43, 50, 55, 65, 75],
    sizeLabel: '43" to 75"',
    description: "Samsung's 2025 4K hotel TV. Guests cast from their own phone, and your team manages every room from LYNK Cloud.",
    replaces: "HBU8000 and HAU8000",
    features: ["4K UHD", "Tizen", "Google Cast", "AirPlay", "LYNK Cloud ready"],
    image: `${IMG}/samsung/samsung-hu8000f-front.webp`,
    alt: "Samsung HU8000F Hotel TV front view",
  },
  {
    id: "samsung-hq60a",
    brand: "Samsung",
    use: "hotel",
    title: "HQ60A QLED Hotel TV",
    sizes: [55, 65, 75],
    sizeLabel: '55" to 75"',
    description: "QLED hotel TV with Quantum Dot colour for suites and premium rooms, managed through LYNK Cloud.",
    features: ["QLED 4K", "Tizen", "LYNK Cloud ready", "Tap View", "USB cloning"],
    image: `${IMG}/samsung/samsung-hq60a-front.webp`,
    alt: "Samsung HQ60A QLED Hotel TV front view",
  },
  {
    id: "lg-uk762h",
    brand: "LG",
    use: "hotel",
    title: "UK762H NanoCell Hotel TV",
    sizes: [50, 55, 65, 75],
    sizeLabel: '50" to 75"',
    description: "NanoCell 4K for suites and premium rooms, where the picture on the wall is part of the brand.",
    features: ["NanoCell 4K", "Pro:Centric", "Google Cast", "AirPlay"],
    image: `${IMG}/lg/lg-uk762h-front.webp`,
    alt: "LG UK762H NanoCell Hotel TV front view",
  },
  {
    id: "lg-uk767h",
    brand: "LG",
    use: "hotel",
    title: "UK767H Hotel TV",
    sizes: [55],
    sizeLabel: '55"',
    description: "4K hotel TV with Pro:Centric and Google Cast, for standard and executive rooms.",
    features: ["4K UHD", "Pro:Centric", "Google Cast"],
    image: `${IMG}/lg/lg-uk767h-front.webp`,
    alt: "LG UK767H Hotel TV front view",
  },
  {
    id: "lg-uk660h",
    brand: "LG",
    use: "hotel",
    title: "UK660H Hotel TV",
    sizes: [43, 50, 55, 65],
    sizeLabel: '43" to 65"',
    description: "A 4K Pro:Centric TV across four sizes, built for property-wide rollouts on one platform.",
    features: ["4K UHD", "HDR10 Pro", "Pro:Centric", "Google Cast", "AirPlay"],
    image: `${IMG}/lg/lg-uk660h-front.webp`,
    alt: "LG UK660H Hotel TV front view",
  },
  {
    id: "lg-um662h",
    brand: "LG",
    use: "hotel",
    title: "UM662H Hotel TV",
    sizes: [43, 50, 55, 65],
    sizeLabel: '43" to 65"',
    description: "4K hotel TV with a conformal-coated power board, suited to humid and coastal properties.",
    features: ["4K UHD", "Pro:Centric Cloud", "Google Cast", "AirPlay"],
    image: `${IMG}/lg/lg-um662h-front.webp`,
    alt: "LG UM662H Hotel TV front view",
  },
  {
    id: "lg-um767h",
    brand: "LG",
    use: "hotel",
    title: "UM767H Hotel TV",
    sizes: [65],
    sizeLabel: '65"',
    description: "65-inch 4K hotel TV with Pro:Centric Cloud and Direct, for suites and larger rooms.",
    features: ["4K UHD", "Pro:Centric Cloud", "Pro:Centric Direct"],
    image: `${IMG}/lg/lg-um767h-front.webp`,
    alt: "LG UM767H Hotel TV front view",
  },
  {
    id: "sony-bz40p",
    brand: "Sony",
    use: "business",
    title: "BRAVIA Pro BZ40P",
    sizes: [55, 65, 75, 85],
    sizeLabel: '55" to 85"',
    description: "Sony's flagship professional display: 700 nits and premium anti-glare for lobbies and sunlit spaces.",
    replaces: "BZ40L",
    features: ["4K", "700 nits", "Premium non-glare", "IP5X dust resistance"],
    image: `${IMG}/sony/sony-bz40p-front.webp`,
    alt: "Sony BRAVIA Pro BZ40P front view",
  },
  {
    id: "sony-bz35p",
    brand: "Sony",
    use: "business",
    title: "BRAVIA Pro BZ35P",
    sizes: [43, 50, 55, 65, 75, 85],
    sizeLabel: '43" to 85"',
    description: "500 nits with IP5X dust resistance, for retail floors, transport hubs and warehouses.",
    replaces: "BZ35L",
    features: ["4K", "500 nits", "Non-glare", "IP5X dust resistance"],
    image: `${IMG}/sony/sony-bz35p-front.webp`,
    alt: "Sony BRAVIA Pro BZ35P front view",
  },
  {
    id: "sony-bz30p",
    brand: "Sony",
    use: "business",
    title: "BRAVIA Pro BZ30P",
    sizes: [43, 50, 55, 65, 75, 85],
    sizeLabel: '43" to 85"',
    description: "Sony's core 4K professional display for meeting rooms, offices and staff areas.",
    replaces: "BZ30L",
    features: ["4K", "400 nits", "Non-glare"],
    image: `${IMG}/sony/sony-bz30p-front.webp`,
    alt: "Sony BRAVIA Pro BZ30P front view",
  },
  {
    id: "panasonic-sq3",
    brand: "Panasonic",
    use: "business",
    title: "SQ3 Professional Display",
    sizes: [43, 55, 65],
    sizeLabel: '43", 55", 65"',
    description: "4K display rated for 24/7 use, for always-on signage, receptions and monitoring.",
    replaces: "SQ2H",
    features: ["4K", "500 nits", "24/7 rated"],
    image: `${IMG}/panasonic/panasonic-sq3-front.webp`,
    alt: "Panasonic SQ3 Professional Display front view",
  },
  {
    id: "panasonic-eq3",
    brand: "Panasonic",
    use: "business",
    title: "EQ3 Professional Display",
    sizes: [43, 50, 55, 65, 75],
    sizeLabel: '43" to 75"',
    description: "Entry 4K display with 18-hour operation and a USB media player built in.",
    features: ["4K", "500 nits", "18 h/day", "USB media player"],
    image: `${IMG}/panasonic/panasonic-eq3-front.webp`,
    alt: "Panasonic EQ3 Professional Display front view",
  },
];

const modelName = (t: Tv) => `${t.brand} ${t.title}`;
export const MODELS = TVS.map(modelName);

const toCard = (t: Tv): FilterProduct => ({
  id: t.id,
  tag: t.brand,
  extraTags: [t.use === "hotel" ? "Hotel rooms" : "Business, retail, signage"],
  title: t.title,
  description: t.description,
  image: t.image,
  enquireHref: enq("commercial-tv", { model: modelName(t), src: `Card: ${modelName(t)}`, fields: { brand: t.brand } }),
  specs: [
    { label: "Sizes", value: t.sizeLabel },
    { label: "Key features", value: t.features.join(" · ") },
    ...(t.replaces ? [{ label: "Replaces", value: t.replaces }] : []),
  ],
  filters: { brand: [t.brand.toLowerCase()], use: [t.use], size: bucket(t.sizes) },
});

export const catalogueData: FilterCatalogueData = {
  tag: "The range",
  heading: "Hotel TVs and Pro Displays,\n UAE Models Only.",
  highlightLast: 3,
  subhead:
    "Hotel TVs from Samsung and LG, and professional displays from Sony and Panasonic. Every model here is listed on the brand's UAE site.",
  sidebarTitle: "Filter TVs",
  noun: "series",
  emptyText: "No series match those filters. Clear one to see more.",
  enquireLabel: "Ask about this model",
  groups: [
    {
      key: "brand",
      title: "Brand",
      options: [
        { value: "samsung", label: "Samsung" },
        { value: "lg", label: "LG" },
        { value: "sony", label: "Sony" },
        { value: "panasonic", label: "Panasonic" },
      ],
    },
    {
      key: "use",
      title: "Use",
      options: [
        { value: "hotel", label: "Hotel rooms" },
        { value: "business", label: "Business, retail, signage" },
      ],
    },
    {
      key: "size",
      title: "Screen size",
      options: [
        { value: "s", label: 'Up to 50"' },
        { value: "m", label: '55" to 65"' },
        { value: "l", label: '70" and above' },
      ],
    },
  ],
  products: TVS.map(toCard),
};

// Used by the page's ItemList structured data
export const itemList = TVS.map((t) => ({ name: modelName(t), anchor: `#${t.id}`, image: t.image }));

export const compareData: TechMediumTableData = {
  tag: "Compare brands",
  heading: "Commercial TV Brands Compared:\n Pick the Platform First.",
  highlightLast: 4,
  subhead:
    "Picture quality is close across brands. What differs is how you control and manage the screens once they are on the wall.",
  columns: [
    { key: "brand", label: "Brand" },
    { key: "platform", label: "Platform" },
    { key: "controls", label: "Property controls" },
    { key: "fit", label: "Best fit" },
  ],
  rows: [
    {
      brand: "Samsung",
      platform: "Tizen, with LYNK Cloud (licensed separately)",
      controls: "Hotel mode, USB cloning, Google Cast and AirPlay (HU8000F)",
      fit: "Guest rooms on LYNK Cloud; QLED for suites (HQ60A)",
    },
    {
      brand: "LG",
      platform: "webOS, with Pro:Centric Cloud and Direct",
      controls: "Hotel mode, Google Cast and AirPlay",
      fit: "Hotels standardised on Pro:Centric; humid or coastal sites (UM662H)",
    },
    {
      brand: "Sony",
      platform: "BRAVIA professional display platform",
      controls: "Non-glare panels, IP5X dust resistance (BZ35P, BZ40P)",
      fit: "Lobbies, meeting rooms, bright retail",
    },
    {
      brand: "Panasonic",
      platform: "Professional display, built-in USB media player (EQ3)",
      controls: "18 h/day (EQ3) or 24/7 (SQ3) rating",
      fit: "Signage, receptions, meeting rooms",
    },
  ],
};

export const procedureData = {
  tag: "What GS IT does",
  heading: "From Survey to Support,\n One Accountable Team.",
  highlightLast: 3,
  subhead: "Separate installation, configuration and support teams, coordinated under one GS IT project.",
  data: [
    {
      title: "Supply",
      text: "Business TVs and hotel TVs from Samsung, LG, Sony and Panasonic, sourced for your property, with model and size matched to each room type.",
    },
    {
      title: "Survey and mounting",
      text: "A site survey, then wall or ceiling mounting and cabling by GS IT's AV installation team.",
    },
    {
      title: "Configuration",
      text: "Hotel mode, channel lists, welcome screens and the management platform set up, then cloned to every room.",
    },
    { title: "IPTV and signal", text: "TVs connected to your IPTV or RF headend so live channels reach every room." },
    {
      title: "Ongoing support",
      text: "An AV AMC with a 10-minute remote critical response for AMC clients, plus firmware and platform updates.",
    },
  ],
};

// Internal links shown under the steps (from the handoff, mapped to this site's routes)
export const serviceLinks = {
  installation: "/av-installation-and-integration",
  amc: "/av-annual-maintenance-contract",
  signage: "/digital-signage-solutions",
  iptv: "/iptv-dubai",
};

export const faqHeaderData = {
  tag: "FAQ",
  heading: "Commercial TV Questions,\n Answered.",
  highlightLast: 1,
  faqData: [
    {
      question: "What is the difference between a commercial TV and a normal TV?",
      answer:
        "A commercial television is built for business use. Selected models are rated for 18 to 24 hours a day, and hotel mode locks settings, sets the power-on channel and volume limits, and clones one TV's setup to the rest. Platforms such as Samsung LYNK Cloud and LG Pro:Centric then manage every screen from one place.",
    },
    {
      question: "Which commercial TV brand should we choose?",
      answer:
        "It depends on the space. For guest rooms, Samsung and LG make hotel TVs with hotel mode and guest casting. Sony and Panasonic professional displays suit lobbies, meeting rooms and retail. If your property already runs one hotel platform, staying on it keeps management simple. GS IT recommends a brand after a site survey.",
    },
    {
      question: "Can guests cast from their phones on these TVs?",
      answer:
        "Yes, on the Samsung and LG hotel models listed here, which support Google Cast and Apple AirPlay. Guests pair by scanning a QR code on the screen, so no dongle is needed, and on LG Pro:Centric models the pairing is cleared at checkout. Casting runs over your guest network, which GS IT can set up alongside the TVs.",
    },
    {
      question: "Does GS IT install and maintain commercial TVs in Dubai?",
      answer:
        "Yes. GS IT supplies the TVs, surveys the rooms, handles mounting and cabling, and configures hotel mode, channel lists and the management platform. Once the TVs are live, an AV AMC keeps them maintained, with a 10-minute remote critical response for AMC clients.",
    },
  ],
};

export const enquiryData: EnquiryTabsData = {
  tag: "Get a quote",
  heading: "Tell Us the Rooms.\n We Will Spec the Screens.",
  highlightLast: 5,
  steps: [
    "Send the form with your rooms and screen count.",
    "GS IT recommends models and surveys the site.",
    "You get one quote covering supply, mounting and setup.",
  ],
  note: "Need a TV for business premises or for every guest room? Share your room count and types, and GS IT will recommend a model per room and send a quote, with mounting and setup included.",
  legend: "What do you need?",
  // One tab only, so the form shows no tab picker; enquiry_type is sent as "commercial-tv"
  tabs: [
    {
      value: "commercial-tv",
      label: "Request a quote",
      title: "Request a quote",
      pickName: "Commercial TV quote",
      doneName: "commercial TV quote",
      modelField: "model",
    },
  ],
  fields: [
    {
      name: "property_type",
      label: "Property type",
      type: "select",
      show: ["commercial-tv"],
      options: ["Hotel or resort", "Serviced apartments", "Hospital or clinic", "Office", "Retail or F&B", "Other"],
    },
    {
      name: "quantity",
      label: "Number of TVs",
      type: "select",
      show: ["commercial-tv"],
      options: ["1 to 10", "11 to 50", "51 to 200", "More than 200"],
    },
    {
      name: "brand",
      label: "Preferred brand",
      type: "select",
      show: ["commercial-tv"],
      empty: "No preference",
      options: ["Samsung", "LG", "Sony", "Panasonic"],
    },
    {
      name: "model",
      label: "Model of interest",
      type: "select",
      show: ["commercial-tv"],
      empty: "Not sure yet",
      options: MODELS,
    },
  ],
  linkFields: ["brand"], // "Ask about this model" fills the brand too
  detailsTitle: "Your details",
  messageLabel: "Project details",
  messagePlaceholder: "Room types, screen sizes, timeline",
  page: "commercial-tvs",
  hidden: { source_page: PAGE_PATH },
  endpoint: "/api/lets-talk", // same handler as the other enquiry forms
  submitText: "Request a quote",
  sendingText: "Sending…",
  smallText: "A GS IT AV specialist will review your rooms and reply with recommended models and a quote.",
  errorText: "Sorry, your request did not send. Please try again, or call us.",
  doneTitle: "Thank you. Your request is in.",
  engineer: "AV specialist",
  againText: "Send another request",
};
