import { portfolioFormatted, contactData, portfolioData } from "@/app/components/common/data";
import {
  Building2,
  Cable,
  CircleArrowUp,
  CodeXml,
  LayoutGrid,
  Network,
  ShieldCheck,
  Signal,
  Warehouse,
  Wifi,
} from "lucide-react";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import { testimonials } from "../CableRearrangement/data";

// Asset paths only — add the exported images at these locations.
const assetRoot = "/assets/images/cabling/wifi";

export const wifiCablingAssets = {
  heroDesktop: `${assetRoot}/hero-desktop.jpg`,
  heroMobile: `${assetRoot}/hero-mobile.jpg`,
  intro: `${assetRoot}/wifi-access-point-ceiling.jpg`,
  introMobile: `${assetRoot}/wifi-access-point-ceiling-mobile.jpg`,
  cables: {
    cat6: `${assetRoot}/cat6-copper.jpg`,
    cat6a: `${assetRoot}/cat6a-copper.jpg`,
    fibre: `${assetRoot}/fiber-optic.jpg`,
  },
  relatedServices: `${assetRoot}/related-services-wifi-cabling.png`,
  contact: `${assetRoot}/wifi-cabling-request.jpg`,
  contactMobile: `${assetRoot}/wifi-cabling-request-mobile.jpg`,
} as const;

const arrowIcon = "/assets/images/icons/fullarrow.svg";

// Confirm these routes before going live.
const links = {
  structuredCabling: "/structured-cabling-company",
  wifiSolutions: "/wifi-solutions",
  officeCabling: "/office-cabling",
  wifiSupport: "/managed-wi-fi-solutions",
};

/* ───────────── Hero ───────────── */
const hero: FeatureItem = {
  tag: "Wi-Fi cabling services · Dubai",
  heading: "Wi-Fi Cabling in Dubai",
  highlightLast: 2,
  subheading: "Strong Wi-Fi starts with a reliable wired foundation.",
  description:
    "GS IT installs the wired connections behind business Wi-Fi: access-point cable routes, copper links, PoE-ready network infrastructure and fiber uplinks where the site design requires them.",
  backgroundImage: wifiCablingAssets.heroDesktop,
  backgroundImageAlt: "Technician connecting an Ethernet cable to a white Wi-Fi router",
  mobbanner: wifiCablingAssets.heroMobile,
  mobbannerAlt: "Technician connecting an Ethernet cable to a white Wi-Fi router",
  buttons: [
    {
      text: "Discuss your floor plan",
      icon: arrowIcon,
      bgButton: "bg-primary",
      dark: true,
      href: "#request",
    },
    {
      text: "See how it works",
      icon: arrowIcon,
      bgButton: "bg-white",
      dark: false,
      href: "#how-it-works",
    },
  ],
};

/* ───────────── The wired side of wireless ───────────── */
const intro = {
  tag: "The wired side of wireless",
  heading: "Wi-Fi Is Wireless.\nThe Network Behind It Isn't.",
  highlightLast: 5,
  aside:
    "Every business access point needs a wired path back to the network. This service plans and installs that physical path.",
  image: wifiCablingAssets.intro,
  imageMobile: wifiCablingAssets.introMobile,
  imageAlt: "Ceiling-mounted business Wi-Fi access point",
  paragraphs: [
    {
      text: "A ceiling-mounted access point is only one part of a business Wi-Fi installation. Behind it are cable pathways, terminations, network-room connections and switching that must work together.",
    },
    {
      text: "GS IT’s Wi-Fi cabling service focuses on the physical network layer: agreed access-point outlets, copper cabling, pathways, network-room terminations and required fiber uplinks. It sits within our structured cabling services in Dubai.",
      link: { text: "structured cabling services", href: links.structuredCabling },
    },
    {
      text: "The cabling plan follows the agreed wireless design. Access-point positions should be coordinated with the floor plan, building materials, expected device density and the intended use of each area.",
      boldLead: "The cabling plan follows the agreed wireless design.",
    },
  ],
  callout:
    "A cabling installation provides the connection path to an access point. On its own it does not guarantee Wi-Fi coverage, remove radio interference or set wireless capacity; those also depend on the RF design, access-point capability, configuration and the environment.",
};

/* ───────────── The physical layer GS IT works on ───────────── */
const scope = {
  header: {
    tag: "The physical layer GS IT works on",
    heading: "From the Access Point\n Back to the Network Room",
    highlightLast: 5,
    subhead:
      "A Wi-Fi cabling project is about the connection path behind each wireless device. The exact work is agreed after reviewing the building, existing infrastructure and wireless layout.",
  } satisfies SectionHeaderData,
  items: [
    {
      number: "01",
      icon: Wifi,
      title: "Access-point outlets",
      description:
        "Coordinate the agreed ceiling or wall positions with the wireless layout and route each required cable to the network room.",
    },
    {
      number: "02",
      icon: CodeXml,
      title: "Copper links & pathways",
      description:
        "Install the specified Ethernet cabling through suitable containment, ceiling routes and building pathways.",
    },
    {
      number: "03",
      icon: Network,
      title: "Network-room terminations",
      description:
        "Terminate and organize the links at the patch panel, with fiber uplinks considered where the network layout requires them.",
    },
    {
      number: "04",
      icon: ShieldCheck,
      title: "Testing & identification",
      description:
        "Complete the agreed link tests, label both ends and provide the handover records included in the project.",
    },
  ],
  covers: {
    title: "What this page covers",
    description: "Physical cabling, pathways, terminations and agreed link testing.",
  },
  related: {
    title: "Related wireless work",
    description:
      "RF surveys, AP supply, wireless configuration and optimization are separately scoped through Wi-Fi Solutions.",
    link: { text: "Wi-Fi Solutions", href: links.wifiSolutions },
  },
};

/* ───────────── Where Wi-Fi cabling is needed (interactive zone diagram) ───────────── */
const zones = {
  header: {
    tag: "Where Wi-Fi cabling is needed",
    heading: "Plan the Wired Connection\n Around Each Wireless Zone",
    highlightLast: 4,
    subhead:
      "Different areas place different demands on the wireless network. The access-point plan and cable routes reflect how each space is used.",
  } satisfies SectionHeaderData,
  diagram: {
    ariaLabel:
      "Isometric cut-away of one office floor. Ceiling access points in the open workspace, meeting room and reception each have two Cat6A cables. The cables run through a ceiling cable tray, through a fire-stopped wall opening into the network room, and end at the rack's patch panel and PoE switch. A fiber uplink rises from the rack to the other floors.",
    figureTitle: "Illustrative floor plan",
    figureSubtitle: "AP locations + cable routes",
    allLabel: "All cabling",
    legend: [
      { key: "ap", label: "Planned access-point position" },
      { key: "route", label: "Illustrative cable route" },
      { key: "rack", label: "Network cabinet" },
      { key: "fibre", label: "Fiber uplink between floors" },
    ],
  },
  areas: [
    {
      id: "1",
      number: "01",
      title: "Workspaces & meeting rooms",
      chip: "Workspaces & meeting rooms",
      description:
        "Access-point connections coordinated with desk layouts, partitions, ceiling access and AV requirements. The wireless design sets the positions, often on a grid of 18.3 m cells (TIA TSB-162) with spare cabled positions; busy meeting rooms get smaller cells.",
    },
    {
      id: "2",
      number: "02",
      title: "Reception & shared spaces",
      chip: "Reception",
      description:
        "Connections for visitor-facing and high-use areas. Guest network separation and wireless capacity are configuration and network-design matters, not outcomes of cabling alone.",
    },
    {
      id: "3",
      number: "03",
      title: "Multi-floor sites & upgrades",
      chip: "Multi-floor",
      description:
        "Risers, network-room locations and uplinks between floors reviewed. Positions more than 90 m of cable from the rack are served from a second rack linked by fiber, and existing routes are extended when access points move.",
    },
  ],
} as const;

/* ───────────── Understand the connection ───────────── */
const situations = {
  header: {
    tag: "Understand the Connection",
    heading: "Every Access Point Needs a\n Route Back to the Network",
    highlightLast: 5,
    subhead:
      "Most Wi-Fi cabling projects start with one of these six situations. If one of them sounds like yours, we can survey the site and give you a plan.",
  } satisfies SectionHeaderData,
  actionLabel: "What we do:",
  items: [
    {
      icon: Building2,
      title: "New office or fit-out",
      description: "The ceiling is open, so access-point cabling goes in once, at the lowest cost.",
      action: "We cable every position from the Wi-Fi design, with a spare run for later.",
    },
    {
      icon: CircleArrowUp,
      title: "Upgrading to Wi-Fi 6E or Wi-Fi 7",
      description:
        "New access points use 2.5 or 5 Gb/s ports and often need more PoE power than the old ones.",
      action:
        "We test the existing links and re-cable only the ones that cannot carry the speed or power.",
    },
    {
      icon: Signal,
      title: "Weak signal or dead zones",
      description:
        "Coverage gaps are usually fixed with extra access points, and each new one needs its own cable.",
      action: "We add runs to the new positions found in the Wi-Fi survey.",
    },
    {
      icon: LayoutGrid,
      title: "Office move, expansion or new layout",
      description: "New partitions and meeting rooms change where access points should sit.",
      action: "We extend or move runs and update the labels and access-point schedule.",
    },
    {
      icon: Warehouse,
      title: "Warehouses, outdoor areas and large sites",
      description:
        "High ceilings, long distances and weather need different cable, mounts and enclosures.",
      action: "We add fiber-linked cabinets wherever a run would pass 90 m.",
    },
    {
      icon: Cable,
      title: "Untidy or undocumented AP cabling",
      description:
        "Nobody knows which cable feeds which access point, so every fault takes hours to trace.",
      action: "We trace, test and label every run, and hand over a complete schedule.",
    },
  ],
};

/* ───────────── Cable selection (shared reference table) ───────────── */
const cables = {
  header: {
    tag: "Cable selection",
    heading: "Choose the Cable for the\n Access Point and the Route",
    highlightLast: 5,
    subhead:
      "For new installations, specify the AP cabling against the applicable standard and project requirements. Assess existing Cat6 links individually rather than assuming they are suitable for every upgrade.",
  } satisfies SectionHeaderData,
  columns: ["Connection type", "Typical role", "What to check"],
  rows: [
    {
      image: wifiCablingAssets.cables.cat6,
      imageAlt: "Gray Cat6 cable with twisted pairs exposed",
      signal: "Cat6 copper",
      cabling:
        "May be present in existing installations; suitability depends on the AP, link performance and project specification.",
      limits: "Required link speed, channel length, PoE load, cable quality and installation conditions.",
    },
    {
      image: wifiCablingAssets.cables.cat6a,
      imageAlt: "Cat6A cable with twisted pairs exposed",
      signal: "Cat6A copper",
      cabling:
        "A common specification for new AP cabling where the project follows current wireless cabling guidance and requires additional bandwidth headroom.",
      limits:
        "Larger cable diameter, bend radius, pathway fill, termination compatibility and project budget.",
    },
    {
      image: wifiCablingAssets.cables.fibre,
      imageAlt: "Fiber optic cable with colored fibers fanned out",
      signal: "Fiber optic",
      cabling:
        "Uplinks between network rooms, floors or buildings, rather than powering a standard access point directly.",
      limits: "Fiber type, optics, connector type, link distance, bandwidth and termination method.",
    },
  ],
  note: {
    title: "What about coaxial cable?",
    description:
      "Coaxial may be present in legacy or specialist systems, but modern enterprise Wi-Fi access points are connected over Ethernet. For modern enterprise access points, balanced twisted-pair Ethernet is the normal wired connection. Fiber is generally used for backbone links rather than directly powering a standard AP.",
  },
};

/* ───────────── PoE & installation planning ───────────── */
const poe = {
  header: {
    tag: "PoE & installation planning",
    heading: "Plan Power and Cable Pathways\n Before Installation",
    highlightLast: 2,
    subhead:
      "Power over Ethernet can carry data and power over one Ethernet link. The AP and switch must support compatible PoE standards and the switch must have sufficient per-port and total power capacity.",
  } satisfies SectionHeaderData,
  steps: [
    {
      chip: "01  End device",
      title: "Access-point demand",
      description:
        "The access-point model, required PoE standard, maximum power draw and any additional powered interfaces.",
    },
    {
      chip: "02  Switching",
      title: "Port & total budget",
      description:
        "Confirm per-port output and total switch power budget against the AP models and planned device count. Switch supply or configuration should be stated as included only when part of the project scope.",
    },
    {
      chip: "03  Cabling",
      title: "Link & pathway",
      description:
        "Cable category, channel length, route conditions, containment and termination compatibility.",
    },
  ],
  before: {
    label: "Before installation :",
    text: "Access-point quantities and models, switch port availability, spare power capacity, cable routes, ceiling access and any fire-stopping or building approvals confirmed.",
  },
  note: {
    title: "One Ethernet link can carry data and power.",
    description:
      "This depends on compatible access-point and PoE equipment. The PoE type and available power are verified from the manufacturers' specifications; no universal power budget is assumed.",
  },
};

/* ───────────── Project delivery ───────────── */
const delivery = {
  header: {
    tag: "Project delivery",
    heading: "From Access-Point Plan\n to Tested Cabling Handover",
    highlightLast: 4,
    subhead:
      "The installation sequence turns the agreed AP layout into labeled, testable physical network links.",
  } satisfies SectionHeaderData,
  steps: [
    {
      number: "01",
      title: "Review the site",
      description:
        "Floor plan, existing network rooms, ceiling access, building constraints and the intended wireless zones.",
    },
    {
      number: "02",
      title: "Coordinate AP locations",
      description:
        "Cable outlets, routes, containment and terminations planned from the wireless design or agreed positions.",
    },
    {
      number: "03",
      title: "Install & terminate",
      description:
        "The specified copper or fiber cabling routed, terminated and organized at the network cabinet.",
    },
    {
      number: "04",
      title: "Test & hand over",
      description:
        "Complete the agreed cable tests and prepare the connection schedule for handover.",
    },
  ],
};

/* ───────────── Testing & documentation ───────────── */
const handover = {
  tag: "Testing & documentation",
  heading: "Know Which Cable Serves\nWhich Access Point",
  highlightLast: 3,
  paragraphs: [
    "At handover, the installed links are identified at the outlet and network-room ends. Testing is carried out using the method agreed for the specified cabling system, with results recorded in the project documentation.",
    "Where included in the project scope, the connection schedule maps each access-point location to its cable ID and patch-panel port. Switch-port details can be added where the active network equipment is also part of the work.",
  ],
  callout: {
    lead: "Two different checks:",
    text: "cable testing verifies the physical link. Wireless validation checks signal, roaming, interference and application performance after the access points are configured.",
  },
  schedule: {
    ariaLabel: "Example access point connection schedule",
    title: "Example · AP connection schedule",
    label: "Handover record",
    columns: ["Location", "Cable ID", "Patch panel", "Switch port", "Status"],
    rows: [
      ["Open office AP", "AP-01", "PP-01 / 01", "SW-01 / 01", "Tested"],
      ["Meeting AP", "AP-02", "PP-01 / 02", "SW-01 / 02", "Tested"],
      ["Reception AP", "AP-03", "PP-01 / 03", "SW-01 / 03", "Tested"],
    ],
    disclaimer:
      "*Illustrative format only, not a GS IT project test report or a record of installed links.",
  },
};

/* ───────────── Related network services ───────────── */
// Order: [left top, left bottom, centre, right top, right bottom]
const relatedServices = {
  header: {
    tag: "Related network services",
    heading: "Connect Wi-Fi Cabling\n to the Wider Network Plan",
    highlightLast: 5,
  },
  intro:
    "Access-point cabling is one part of the infrastructure. These related services may be relevant, depending on the project scope.",
  nodes: [
    {
      category: "Workplace edge",
      title: "Office cabling",
      description: "Network outlets for desks, rooms and shared devices.",
      href: links.officeCabling,
    },
    {
      category: "Workplace edge",
      title: "Structured cabling",
      description: "Wider copper and fiber infrastructure.",
      href: links.structuredCabling,
    },
    {
      category: "Wi-Fi cabling",
      title: "Wi-Fi cabling",
      description: "Wired connections from access-point positions back to the LAN",
      image: wifiCablingAssets.relatedServices,
      href: "/wifi-cabling",
    },
    {
      category: "Wireless layer",
      title: "Wi-Fi solutions",
      description: "Wireless design, deployment and optimization.",
      href: links.wifiSolutions,
    },
    {
      category: "Operations",
      title: "Wi-Fi support & maintenance",
      description: "Support for operational wireless environments.",
      href: links.wifiSupport,
    },
  ],
};

/* ───────────── Client reviews (shared testimonials) ───────────── */
const reviews = {
  header: {
    tag: "Client Reviews",
    heading: `Trusted by\n ${portfolioFormatted.clients}+ Dubai Businesses`,
    highlightLast: 3,
    subhead:
      "Here is how UAE businesses reflect on their experience working with GS IT to equip their corporate boardroom spaces.",
  } satisfies SectionHeaderData,
  metrics: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
    { value: "98%", label: "Client Retention" },
    { value: "15-minute", label: "critical response under AMC" },
  ],
  testimonials,
};

/* ───────────── FAQs ───────────── */
const faq = {
  faqHeaderData: {
    tag: "FAQs",
    heading: "Wi-Fi Cabling Questions",
    highlightLast: 3,
  },
  variant: "default" as const,
  numberOfListLeft: 10,
  faqData: [
    {
      question: "What is Wi-Fi cabling?",
      answer:
        "Wi-Fi cabling is the wired infrastructure that connects wireless access points to network switches and the wider business network. It commonly includes structured copper cabling, suitable pathways, patch panels and, where needed, fiber uplinks between network rooms.",
    },
    {
      question: "Does every Wi-Fi access point need a cable?",
      answer:
        "Most business-grade access points use a wired Ethernet connection for network access and often receive power through Power over Ethernet (PoE). Some mesh or wireless-bridge designs use wireless backhaul, but the right approach depends on the building, performance requirements and network design.",
    },
    {
      question: "When does a business need new Wi-Fi cabling?",
      answer:
        "The most common reasons are a new office fit-out, upgrading to Wi-Fi 6E or Wi-Fi 7, adding access points to fix weak signal, a change in office layout, and large sites such as warehouses. Existing cabling is tested first, so only links that cannot support the new access points are replaced.",
    },
    {
      question: "How many cables does each access point need?",
      answer:
        "Two Cat6A cables per access-point position is the recommended practice in TIA TSB-162-A. Access points with two Ethernet ports can use both, and a spare run lets you move to a newer access point without pulling new cable. Adding the second cable during installation costs far less than adding it later.",
    },
    {
      question: "Which cable is suitable for Wi-Fi access points?",
      answer:
        "Cat6 or Cat6A copper cabling is commonly used for access-point connections. The choice depends on the access point's Ethernet and PoE requirements, cable distance, installation environment, future capacity and project specification. Fiber is used for longer uplinks or connections between network rooms.",
    },
    {
      question: "Is Cat6 enough for Wi-Fi 6E and Wi-Fi 7?",
      answer:
        "Wi-Fi 6E and Wi-Fi 7 access points usually have 2.5 or 5 Gb/s ports, which IEEE 802.3bz supports over Cat5e or better up to 100 m. Tested Cat6 often works for these speeds. For new runs Cat6A is recommended: it supports 10 Gb/s to 100 m and handles the heat from high-power PoE better.",
    },
    {
      question: "What is the maximum cable length to an access point?",
      answer:
        "A twisted-pair channel can be up to 100 m: a fixed run of up to 90 m from patch panel to outlet, plus cords at both ends. If an access point is further than that from the rack, a second rack is added closer to it and linked back by fiber.",
    },
    {
      question: "Can one cable provide both data and power to an access point?",
      answer:
        "Yes. With a compatible access point and PoE switch or injector, one Ethernet cable carries both network data and electrical power. The required PoE standard and the switch's power budget are checked against the access-point specifications.",
    },
    {
      question: "How much PoE power do Wi-Fi 7 access points need?",
      answer:
        "It depends on the model. Some Wi-Fi 7 access points need 802.3bt PoE (up to 60 W at the switch port) for every feature to work, and run with reduced features on 30 W PoE+. We check the datasheet of the chosen model and size the switch's total power budget for every access point at full draw.",
    },
    {
      question: "How are Wi-Fi access point locations decided?",
      answer:
        "Placement is based on the floor plan, building materials, user density, applications, interference sources and the required coverage. A predictive design or on-site wireless survey sets the locations; cabling routes are then planned to reach those positions.",
    },
    {
      question: "Can existing cabling be reused for a Wi-Fi upgrade?",
      answer:
        "Often, yes. Each existing link is tested to see whether it meets the speed and power the new access points need. We also check cable category, run length and how tightly PoE cables are bundled. Links that fail are re-terminated or replaced, and new access-point positions get new runs.",
    },
    {
      question: "Can Wi-Fi cabling be installed in an occupied office?",
      answer:
        "Often, yes. Work can be phased by floor or area and coordinated around business hours. The approach depends on ceiling access, cable routes, building permissions and whether existing network services must stay available.",
    },
    {
      question: "Do you cable outdoor and warehouse access points?",
      answer:
        "Yes. Outdoor positions use cable and enclosures rated for sun and weather, with sealed entries. Warehouses often need high-level mounting and longer distances, so a fiber-linked rack is placed closer to the access points. See our warehouse cabling page for more.",
      link: { text: "warehouse cabling", href: "/warehouse-cabling" },
    },
    {
      question: "Is fire-stopping needed where cables pass through walls?",
      answer:
        "Yes, where cables pass through a fire-rated wall or floor. The opening is sealed with an approved fire-stop product so the wall keeps its fire rating. Building management or authority approvals may also be needed before work starts, and we confirm these during the site review.",
    },
    {
      question: "Will better cabling make my Wi-Fi faster?",
      answer:
        "Cabling removes the wired limit. If an access point's link is slower than its port, or the switch cannot power it fully, the access point cannot deliver its full speed. Coverage, roaming and interference depend on access-point placement and configuration, which is handled by the Wi-Fi design.",
    },
    {
      question: "Do you install or configure Wi-Fi access points as well?",
      answer:
        "Wi-Fi cabling covers the physical infrastructure for the access points. Access-point supply, wireless configuration, RF optimization and managed Wi-Fi support are agreed as part of the project scope, through GS IT's Wi-Fi solutions and support services.",
    },
    {
      question: "What testing and documentation do we receive?",
      answer:
        "Each installed link is tested with a cable certifier and labeled at both ends. The handover pack includes the test results and a schedule that matches each access point to its cable ID and patch-panel port, plus switch ports where the network equipment is in scope.",
    },
    {
      question: "How much does Wi-Fi cabling cost in Dubai?",
      answer:
        "It depends mainly on the number of access-point positions, the cable type, distance to the network room, ceiling conditions and how much network-room work is included. Most projects are priced per access-point position after a site survey, and GS IT provides an itemized quote so each cost is visible.",
    },
    {
      question: "What information is needed for a Wi-Fi cabling estimate?",
      answer:
        "A useful starting point is a floor plan, number of floors, approximate access-point count, preferred access-point locations if known, network-room locations, ceiling access details and the project timeline. A site assessment may be needed to confirm routes and conditions.",
    },
  ],
};

/* ───────────── Plan the wired foundation (CTA) ───────────── */
const contact = {
  image: wifiCablingAssets.contact,
  mobileImage: wifiCablingAssets.contactMobile,
  imageAlt: "Adding Wi-Fi Access Points or Upgrading Your Wireless Network?",
  tag: "Plan the wired foundation",
  heading: "Adding Wi-Fi Access Points\nor Upgrading Your Wireless Network?",
  highlightLast: 9,
  description:
    "Tell us whether this is a new installation, an upgrade or additional AP cabling. If available, have your floor plan, approximate access-point count and project timeline ready for the first discussion.",
  // The list flows column-first (2 rows); this order shows the HTML's row order.
  points: [
    "Floor plan and number of floors",
    "Network-room locations",
    "Approximate access-point count",
    "Ceiling access and project timeline",
  ],
  button: { text: "Explore Wi-Fi solutions", href: links.wifiSolutions },
  phone: contactData.phone,
  phoneHref: contactData.phoneHref,
};

export const wifiCablingData = {
  hero,
  intro,
  scope,
  zones,
  situations,
  cables,
  poe,
  delivery,
  handover,
  relatedServices,
  reviews,
  faq,
  contact,
};

export type WifiCablingData = typeof wifiCablingData;
