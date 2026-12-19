import { portfolioFormatted, contactData, portfolioData } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import type { PricingSectionData } from "@/app/components/CablingServicePage/types";
import { testimonials } from "../CableRearrangement/data";

// Asset paths only — add the exported Figma images at these locations.
const assetRoot = "/assets/images/cabling/cctv";

export const cctvCablingAssets = {
  heroDesktop: `${assetRoot}/hero-desktop.jpg`,
  heroMobile: `${assetRoot}/hero-mobile.jpg`,
  explainer: `${assetRoot}/cctv-cabling-explained.jpg`,
  explainerMobile: `${assetRoot}/cctv-cabling-explained-mobile.jpg`,
  services: {
    indoorCamera: `${assetRoot}/indoor-camera-cabling.jpg`,
    outdoorCamera: `${assetRoot}/outdoor-camera-cabling.jpg`,
    fibreDistantCameras: `${assetRoot}/fibre-cabling-distant-cameras.jpg`,
    rackTermination: `${assetRoot}/rack-termination-poe-ups.jpg`,
    recablingExisting: `${assetRoot}/recabling-existing-cctv.jpg`,
    hardToReach: `${assetRoot}/cabling-hard-to-reach-areas.jpg`,
  },
  // Placeholder until the interactive CCTV diagram (HTML/SVG) is provided.
  cableBySystem: {
    ipCameras: `${assetRoot}/ip-cameras.jpg`,
    fibreLinks: `${assetRoot}/fibre-links.jpg`,
    analogueCoax: `${assetRoot}/analogue-hd-over-coax.jpg`,
  },
  relatedServices: `${assetRoot}/related-services-cctv-cabling-clean.png`,
  contact: `${assetRoot}/cctv-cabling-request.jpg`,
} as const;

const arrowIcon = "/assets/images/icons/fullarrow.svg";

// Placeholder links — update when the pages are live.
const links = {
  cctvInstallation: "/cctv-installation-and-maintenance",
  siraApproval: "#",
  cctvAmc: "/cctv-amc-services-dubai",
  structuredCabling: "/structured-cabling-company",
};

/* ───────────── Hero ───────────── */
const hero: FeatureItem = {
  tag: "CCTV cabling services · Dubai",
  heading: "CCTV Cabling in Dubai",
  highlightLast: 2,
  subheading: "Every camera on a cable that passes SIRA inspection.",
  description:
    "GS IT plans, installs and tests the cabling behind business CCTV: solid-copper runs to every camera, concealed and labelled routes, PoE and UPS at the recorder, and fibre for cameras beyond copper distance.",
  backgroundImage: cctvCablingAssets.heroDesktop,
  backgroundImageAlt:
    "Security camera mounted in front of a network rack with yellow fibre patch cords",
  mobbanner: cctvCablingAssets.heroMobile,
  mobbannerAlt:
    "Security camera mounted in front of a network rack with yellow fibre patch cords",
  buttons: [
    {
      text: "Send your camera layout",
      icon: arrowIcon,
      bgButton: "bg-primary",
      dark: true,
      href: "#request",
    },
    {
      text: "See the SIRA cabling rules",
      icon: arrowIcon,
      bgButton: "bg-white",
      dark: false,
      href: "#sira-rules",
    },
  ],
  points: [
    { value: "Cat6+", desc: "solid copper per camera" },
    { value: "30 min", desc: "UPS on recorder & PoE" },
    { value: "2 ends", desc: "labelled on every run" },
  ],
};

/* ───────────── CCTV cabling explained ───────────── */
const explainer = {
  header: {
    tag: "CCTV cabling explained",
    heading: "Cameras Get the Attention.\nCables Get Inspected.",
    highlightLast: 3,
    subhead:
      "A camera is only as reliable as the cable behind it. That cable is what this service plans, installs and proves.",
  } satisfies SectionHeaderData,
  image: cctvCablingAssets.explainer,
  imageMobile: cctvCablingAssets.explainerMobile,
  imageAlt: "CCTV camera beside network switches with blue and yellow patch cables",
  paragraphs: [
    "CCTV cabling is the cable network that carries video, power and control between each camera and the recorder. On an IP system that means one solid-copper Cat6 or better run per camera, terminated at a patch panel and PoE switch, with fibre for cameras too far away for copper.",
    "In Dubai, the cabling is part of what SIRA audits before a security system is certified. Under-spec cable, visible wiring or missing labels can hold up certification even when the cameras themselves are approved models.",
    "GS IT cables new fit-outs to the approved camera layout, re-cables existing systems that fail inspection or keep dropping cameras, and hands over records your installer and the auditor can check. It sits within our structured cabling services.",
  ],
  boldLead:
    "CCTV cabling is the cable network that carries video, power and control between each camera and the recorder.",
  links: {
    structuredCabling: {
      text: "structured cabling services",
      href: links.structuredCabling,
    },
  },
  callout: {
    text: "Cameras, recorders and the SIRA approval process are handled through our CCTV installation and SIRA CCTV approval services. This page covers the cabling they depend on.",
    links: [
      { text: "CCTV installation", href: links.cctvInstallation },
      { text: "SIRA CCTV approval", href: links.siraApproval },
    ],
  },
};

/* ───────────── What we provide ───────────── */
const services = {
  header: {
    tag: "What we provide",
    heading: "CCTV Cabling Services\n From Camera to Recorder",
    highlightLast: 4,
    subhead:
      "Six cabling services that cover every camera run on site, from the cable at the camera to its termination at the rack, quoted as one itemised scope.",
  } satisfies SectionHeaderData,
  services: [
    {
      image: cctvCablingAssets.services.indoorCamera,
      imageAlt: "Indoor CCTV camera cabling",
      kind: "Indoor",
      title: "Indoor camera cabling",
      description:
        "One dedicated solid-copper Cat6 run from each indoor camera back to the CCTV rack, concealed above the ceiling or in plastic conduit.",
      includes: "Back boxes, cable pulling, patch-panel termination.",
    },
    {
      image: cctvCablingAssets.services.outdoorCamera,
      imageAlt: "Outdoor CCTV camera cabling",
      kind: "Outdoor",
      title: "Outdoor camera cabling",
      description:
        "Weatherproof cable runs to cameras on facades, entrances, gates and loading bays, protected from sun, water and tampering.",
      includes: "Metal conduit, sealed junction boxes, surge protection.",
    },
    {
      image: cctvCablingAssets.services.fibreDistantCameras,
      imageAlt: "Fibre cabling for distant CCTV cameras",
      kind: "Fibre",
      title: "Fibre cabling for distant cameras",
      description:
        "Fibre links to cameras beyond the 100 m copper limit, such as car parks, perimeter poles or a second building.",
      includes: "Fibre run, field cabinet, local PoE switch and power.",
    },
    {
      image: cctvCablingAssets.services.rackTermination,
      imageAlt: "CCTV rack termination with PoE switch and UPS",
      kind: "Rack",
      title: "Rack termination, PoE & UPS",
      description:
        "Every camera cable terminated, labelled and patched at the CCTV rack, with power planned so recording continues in a power cut.",
      includes: "Rack, patch panel, PoE switch, UPS sized to the load.",
    },
    {
      image: cctvCablingAssets.services.recablingExisting,
      imageAlt: "Re-cabling an existing CCTV system",
      kind: "Re-cabling",
      title: "Re-cabling existing CCTV",
      description:
        "Testing and replacing cabling on existing systems: CCA or Cat5e runs, coax from old DVRs, or cables nobody can trace.",
      includes: "Link tests, reuse of runs that pass, replacement and labels.",
    },
    {
      image: cctvCablingAssets.services.hardToReach,
      imageAlt: "CCTV cabling in hard-to-reach areas",
      kind: "Access",
      title: "Cabling in hard-to-reach areas",
      description:
        "Cable routes to cameras in lifts, basement car decks, warehouses and atriums, planned with the lift contractor and site team.",
      includes:
        "Lift travelling-cable coordination, access lifts, method statements.",
    },
  ],
};

/* ───────────── SIRA cabling rules (CCTV-specific section) ───────────── */
const siraRules = {
  header: {
    tag: "SIRA cabling rules",
    heading: "Cabled the Way\n SIRA Inspects It",
    highlightLast: 3,
    subhead:
      "SIRA’s Preventive Systems Manual sets rules for the cable, the route, the labels and the power behind every camera. This is how we apply them on site.",
  } satisfies SectionHeaderData,
  diagram: {
    ariaLabel:
      "Isometric cut-away of a small commercial ground floor. Ceiling dome cameras in reception, the office and the stock room each have their own copper cable run through the ceiling tray to the CCTV room. A wall camera on the outside corner is fed through metal conduit. A pole-mounted PTZ camera in the car park is reached by fibre in an underground duct to a field cabinet. In the CCTV room, the rack holds the patch panel, PoE switch, recorder and UPS, and each cable carries a label at both ends.",
    figureTitle: "Illustrative site",
    figureSubtitle: "Camera runs + CCTV rack",
    allLabel: "All cabling",
    legend: [
      { key: "camera", label: "Camera" },
      { key: "route", label: "Copper camera run" },
      { key: "conduit", label: "Metal conduit" },
      { key: "fibre", label: "Fibre to field cabinet" },
      { key: "label", label: "Cable label" },
    ],
  },
  areas: [
    {
      id: "1",
      number: "01",
      title: "Indoor cameras",
      chip: "Indoor",
      description:
        "Each camera gets its own solid-copper Cat6 or better run, concealed above the ceiling, in the wall or in plastic conduit. SIRA does not accept copper-clad aluminium or copper-coated steel, and visible wiring is avoided.",
    },
    {
      id: "2",
      number: "02",
      title: "Outdoor & car-park cameras",
      chip: "Outdoor & car park",
      description:
        "Exterior runs go in metal conduit to a weather-sealed junction box, with surge protection on exposed lines. Cameras beyond 100 m of copper are fed by fibre to a field cabinet with its own switch and power.",
    },
    {
      id: "3",
      number: "03",
      title: "CCTV rack & power",
      chip: "Rack & power",
      description:
        "Every cable is labelled at both ends with its camera ID. The recorder, PoE switch and cameras run on a UPS that keeps the system recording for at least 30 minutes in a power cut.",
    },
  ],
  rules: {
    title: "The rules at a glance",
    source:
      "Source: SIRA Preventive Systems Manual, Administrative Resolution No. 13 of 2025",
    items: [
      { label: "Cable", value: "Cat6 minimum, solid copper" },
      { label: "Not accepted", value: "CCA or copper-coated steel" },
      {
        label: "Route",
        value: "Hidden; plastic conduit indoors, metal outdoors",
      },
      { label: "Labels", value: "At every end of every cable" },
      { label: "Wireless", value: "Only with prior SIRA approval" },
      { label: "Power", value: "UPS for at least 30 minutes" },
    ],
  },
} as const;

/* ───────────── Cable by camera system ───────────── */
const cableBySystem = {
  header: {
    tag: "Cable by camera system",
    heading: "Which Cable for\n Which Camera System?",
    highlightLast: 3,
    subhead:
      "Most new systems are IP. Fibre covers distance, and existing coax is tested before anyone decides to keep or replace it.",
  } satisfies SectionHeaderData,
  columns: ["Camera system", "Cable we install", "Limits & SIRA points"],
  rows: [
    {
      image: cctvCablingAssets.cableBySystem.ipCameras,
      imageAlt: "IP camera pigtail with RJ45 network and DC power connectors",
      signal: "IP cameras",
      cabling:
        "Cat6 or Cat6A solid copper, one run per camera, PoE from the switch. Cat6A for PTZ and high-power cameras or long runs near the limit.",
      limits:
        "100 m channel limit including patch cords. Cat6 is SIRA’s minimum.",
    },
    {
      image: cctvCablingAssets.cableBySystem.fibreLinks,
      imageAlt: "Armoured fibre optic cable with coloured fibres",
      signal: "Fibre links",
      cabling:
        "Single-mode or multimode fibre from the CCTV rack to field cabinets in car parks, perimeters and other buildings.",
      limits:
        "Needs a local switch, power and UPS at the far end. Underground runs go in ducts.",
    },
    {
      image: cctvCablingAssets.cableBySystem.analogueCoax,
      imageAlt: "Coaxial cables with copper cores and braided shields",
      signal: "Existing analogue / HD-over-coax",
      cabling:
        "75-ohm all-copper coax with crimp BNC connectors, kept where it tests well and reused with HD-over-coax or Ethernet-over-coax.",
      limits:
        "Copper-clad or damaged coax is replaced. Mixed systems are mapped before upgrade.",
    },
  ],
  note: {
    title: "Night-time power is the one most often missed.",
    description:
      "Infrared, heaters and PTZ motors can push a camera from standard PoE to PoE+ or PoE++, at 25 to 60 W. We size cable and switch from each model’s datasheet, so cameras do not drop out after dark when every IR lamp switches on.",
  },
};

/* ───────────── Existing cameras ───────────── */
const existingIssues = {
  header: {
    tag: "Existing cameras",
    heading: "Already Have Cameras?\n Signs the Cabling Needs Work",
    highlightLast: 5,
    subhead:
      "Most camera faults we are called for trace back to the cable, not the camera. A cabling check tests each run, reads the PoE load and lists what can stay.",
  } satisfies SectionHeaderData,
  items: [
    {
      number: "01",
      title: "Cameras drop out at night",
      description:
        "IR lamps raise the power draw. Long, thin or CCA runs and full PoE budgets show up first after dark.",
    },
    {
      number: "02",
      title: "CCA or Cat5e on the jacket",
      description:
        "Both fall short of SIRA’s solid-copper Cat6 minimum and are flagged at audit.",
    },
    {
      number: "03",
      title: "Cable visible on walls",
      description:
        "Exposed or loose runs invite tampering and are a common inspection observation.",
    },
    {
      number: "04",
      title: "Nobody knows which cable is which",
      description:
        "No labels means every fault starts with tracing cable in the ceiling.",
    },
    {
      number: "05",
      title: "Moving from DVR to IP cameras",
      description:
        "Old coax may be reusable, but it has to be tested and mapped first.",
    },
    {
      number: "06",
      title: "Audit report mentions cabling",
      description:
        "We fix the listed runs and document them for the re-inspection.",
    },
  ],
  buttons: [
    {
      text: "Book a cabling check",
      href: "#request",
      style: "primary" as const,
    },
  ],
};

/* ───────────── How it is delivered ───────────── */
const delivery = {
  header: {
    tag: "How it is delivered",
    heading: "From Camera Layout\n to SIRA Inspection",
    highlightLast: 3,
    subhead:
      "Cabling sits between the approved drawing and the audit. Getting the order right saves opening finished ceilings later.",
  } satisfies SectionHeaderData,
  steps: [
    {
      label: "Input",
      title: "Approved camera layout",
      description:
        "The security plan drawing sets camera positions and types. We cable to it, or help your consultant fix routes.",
    },
    {
      label: "GS IT",
      title: "Survey & route plan",
      description:
        "Ceiling access, conduit routes, outdoor runs, distances to the rack and fibre needs, priced in one itemised quote.",
    },
    {
      label: "GS IT",
      title: "Containment & cable pull",
      description:
        "Back boxes, conduit and cable installed before ceilings close, with outdoor runs in metal conduit.",
    },
    {
      label: "GS IT",
      title: "Terminate, label & test",
      description:
        "Each run terminated, labelled at both ends with the camera ID and tested; PoE and UPS loads checked.",
    },
    {
      label: "Handover",
      title: "Cameras & SIRA audit",
      description:
        "Cameras are commissioned and the system is audited, with our cable records ready for the inspector.",
    },
  ],
};

/* ───────────── Testing & inspection pack ───────────── */
const handover = {
  header: {
    tag: "Testing & inspection pack",
    heading: "Tested, Labelled and\nReady for Inspection",
    highlightLast: 3,
    subhead:
      "Before cameras are commissioned, every run is tested and matched to its camera. You receive one pack that your installer, facility team and the SIRA auditor can all work from.",
  } satisfies SectionHeaderData,
  checklist: [
    "Every camera link tested and recorded",
    "PoE load checked against the switch budget",
    "Routes marked on the drawings, with photos of concealed runs",
    "Camera ID on the cable at both ends",
    "UPS runtime checked for 30 minutes or more",
  ],
  schedule: {
    title: "Example · Camera cable schedule",
    label: "Inspection pack",
    columns: ["Camera", "Location", "Panel port", "Switch port", "PoE", "Link"],
    rows: [
      ["CAM-01", "Reception", "PP-1 / 01", "SW-1 / 01", "12.9 W", "Pass"],
      ["CAM-02", "Office", "PP-1 / 02", "SW-1 / 02", "12.9 W", "Pass"],
      ["CAM-05", "Car park PTZ", "FO-1 / 02", "FS-1 / 01", "51 W", "Pass"],
      ["CAM-06", "Entrance", "PP-1 / 06", "SW-1 / 06", "25.5 W", "Pass"],
    ],
    disclaimer:
      "*Illustrative format only, not a GS IT test report or a record of an installed system.",
  },
};

/* ───────────── Cost & quotation ───────────── */
const pricing: PricingSectionData = {
  header: {
    tag: "Cost & quotation",
    heading: "What Affects CCTV\n Cabling Cost in Dubai?",
    highlightLast: 4,
    subhead:
      "We price after a survey or from your camera layout, and the quotation lists each of these four items separately, so you can compare like for like.",
  },
  factors: [
    [
      "01",
      "Cameras & run lengths",
      "The number of cameras and the distance from each to the rack set most of the cable and labour.",
    ],
    [
      "02",
      "How the cable is contained",
      "Open ceilings are quickest. Plastic or metal conduit, surface runs and core drilling add time and material.",
    ],
    [
      "03",
      "Height & access",
      "Car decks, atriums, poles, lifts and warehouses can need access lifts, night work or another contractor.",
    ],
    [
      "04",
      "What is at the rack",
      "Fibre links, field cabinets, PoE switches and the UPS are priced separately when they are part of the scope.",
    ],
  ],
  button: { text: "Request an itemised quote", href: "#request" },
};

/* ───────────── Related services ───────────── */
// Order: [left top, left bottom, centre, right top, right bottom]
const relatedServices = {
  header: {
    tag: "Related services",
    heading: "Cabling Is One Part\n of a Certified CCTV System",
    highlightLast: 5,
  },
  intro:
    "Cameras, approval and maintenance are separate services. Use them together, or bring us in for the cabling only.",
  nodes: [
    {
      category: "Approval",
      title: "SIRA CCTV approval",
      description: "Security plan drawing, audit and certification support.",
      href: links.siraApproval,
    },
    {
      category: "Cameras",
      title: "CCTV installation",
      description: "Camera, recorder and software supply and set-up.",
      href: links.cctvInstallation,
    },
    {
      category: "CCTV cabling",
      title: "CCTV cabling",
      description: "Every camera run, from the camera back to the recorder",
      image: cctvCablingAssets.relatedServices,
      href: "/cctv-cabling",
    },
    {
      category: "Aftercare",
      title: "CCTV AMC",
      description: "Preventive visits and repairs through the year.",
      href: links.cctvAmc,
    },
    {
      category: "Infrastructure",
      title: "Structured cabling",
      description: "Data, voice and fibre for the whole building.",
      href: links.structuredCabling,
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
      "Here is how UAE businesses describe working with GS IT on their IT, cabling and security projects.",
  } satisfies SectionHeaderData,
  metrics: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating" },
    { value: "98%", label: "Client Retention" },
    { value: "15-minute", label: "critical response under AMC" },
  ],
  testimonials,
};

/* ───────────── FAQs (answers to be added) ───────────── */
const faq = {
  faqHeaderData: {
    tag: "FAQs",
    heading: "CCTV Cabling Questions",
    highlightLast: 2,
  },
  variant: "default" as const,
  numberOfListLeft: 9,
  faqData: [
    {
      question: "What is CCTV cabling?",
      answer:
        "CCTV cabling is the cable network that carries video, power and control signals between each security camera and the recorder. For IP cameras it is usually one solid-copper Cat6 or better run per camera, terminated at a patch panel and PoE switch in the CCTV or network room, with fibre for distant cameras.",
    },
    {
      question: "What cable does SIRA require for CCTV cameras in Dubai?",
      answer:
        "SIRA's Preventive Systems Manual sets Cat6 as the minimum for IP camera links, made of solid copper. Copper-clad aluminium (CCA) and copper-coated steel are not accepted. Older analogue cameras need 75-ohm all-copper coaxial cable with crimp-type BNC connectors. Cables should be concealed, protected in conduit and labelled at every end.",
    },
    {
      question:
        "Is Cat5e or CCA cable acceptable for a SIRA-compliant CCTV system?",
      answer:
        "No. Cat5e is below the Cat6 minimum, and copper-clad aluminium (CCA) is specifically excluded because it carries PoE poorly and degrades over time. Runs found with either during a SIRA audit can be raised as observations that must be fixed, so we check the cable jacket markings on existing sites before reusing anything.",
    },
    {
      question: "Do CCTV cables have to run in conduit?",
      answer:
        "SIRA asks for camera wiring to be hidden and protected against tampering. In practice, indoor runs go above ceilings, inside walls or in plastic conduit, and outdoor or exposed runs go in metal conduit up to a sealed junction box at the camera. Visible, unprotected cable is a common audit observation.",
    },
    {
      question: "How far can an IP camera be from the PoE switch?",
      answer:
        "A copper Ethernet channel is limited to 100 metres, including patch cords. For cameras further away, such as car parks, perimeters or a second building, we run fibre to a local field cabinet with its own switch and power. SIRA allows range extenders only where they do not affect image quality or signal.",
    },
    {
      question:
        "Can existing coaxial cable be reused when upgrading to IP cameras?",
      answer:
        "Sometimes. If the coax is in good condition, Ethernet-over-coax adapters or HD-over-coax cameras can reuse it and avoid opening ceilings. It must still be 75-ohm all-copper cable with proper connectors. We test each run first; damaged, unlabelled or copper-clad runs are usually cheaper to replace with Cat6.",
    },
    {
      question: "What cabling do outdoor CCTV cameras need?",
      answer:
        "Outdoor cameras need outdoor-rated, UV-resistant cable in metal conduit, a weather-sealed junction box at the camera and a drip loop so water cannot run into the connector. Long exposed runs and pole cameras should also have surge protection and proper earthing, as lightning and induced surges are a common cause of failed PoE ports.",
    },
    {
      question: "Should CCTV share the office network cabling?",
      answer:
        "Each camera should have its own dedicated cable back to a CCTV switch or a separated part of the network. SIRA requires any connection between the security system and other networks to pass through a firewall, with its approval. Separate cabling keeps camera traffic and faults off the office network and simplifies the audit.",
    },
    {
      question: "How much power do PTZ and infrared cameras need?",
      answer:
        "Fixed dome cameras often need standard PoE, but cameras with strong infrared, heaters or motorised PTZ heads can need PoE+ or PoE++ and draw 25 to 60 watts. We check each model's datasheet, choose cable and switch to match, and make sure the total PoE budget still has headroom at night, when infrared is on.",
    },
    {
      question: "Does a CCTV system in Dubai need a UPS?",
      answer:
        "Yes. SIRA requires security systems to keep running for at least 30 minutes during a power cut, and recorders must be connected to a UPS. Because PoE cameras draw power from the switch, the switch also needs to be on the UPS. We size the UPS for the recorder, switches and cameras together.",
    },
    {
      question: "Can wireless links be used for CCTV cameras in Dubai?",
      answer:
        "Wireless transmission for security systems is not permitted unless SIRA approves it in advance. Cabled links are the default for SIRA-regulated sites. Where a cable is truly impractical, such as across a road or to a gate, the wireless link has to be justified in the approved design before it is installed.",
    },
    {
      question: "When should CCTV cabling be installed during a fit-out?",
      answer:
        "Once the camera layout is agreed, ideally after the security plan drawing is approved, and before ceilings and wall boards close. Pulling cable through an open ceiling is faster and cheaper, and back boxes and conduit can be fixed in the right places. Late cabling usually means surface conduit and extra cost.",
    },
    {
      question: "What do we receive at handover?",
      answer:
        "You receive a test result for every camera link, a cable schedule linking each camera ID to its cable, patch-panel port and switch port, marked-up drawings of the routes, and photos of concealed runs where agreed. Your CCTV installer and the SIRA auditor can use these records during commissioning and inspection.",
    },
    {
      question: "How long does CCTV cabling take?",
      answer:
        "A small office or shop with eight to sixteen cameras is usually cabled in one to three days. Larger sites, outdoor runs with conduit, car parks and fibre links take longer and are planned in phases. We confirm the programme after the survey, including any night or weekend work for occupied premises.",
    },
    {
      question: "How much does CCTV cabling cost in Dubai?",
      answer:
        "It depends mainly on the number of cameras, cable length per run, how the cable must be contained (ceiling, plastic or metal conduit), access height, and whether fibre, PoE switches or a UPS are included. We price after a survey and send an itemised quotation that shows each of these separately.",
    },
    {
      question: "Can you cable cameras inside lifts?",
      answer:
        "Yes, in coordination with the lift contractor. The camera signal reaches the lift car through a spare pair in the travelling cable or a dedicated lift-camera transmission kit, then runs to the CCTV room in the shaft or riser. Lift work is scheduled with the lift company, as they control access to the car and shaft.",
    },
    {
      question: "Do you also supply cameras and handle SIRA approval?",
      answer:
        "This page covers the cabling. GS IT's CCTV team also supplies and installs cameras and recorders, and supports the SIRA approval process from the security plan drawing to inspection. We can deliver all three together, or cable to another installer's approved layout.",
    },
    {
      question: "Does CCTV cabling need maintenance?",
      answer:
        "The cabling itself needs little, but SIRA requires an annual maintenance contract with a SIRA-registered company, with preventive visits through the year. During those visits connectors, outdoor junction boxes, conduit seals and PoE loads are checked, which is where most cable-related camera faults are caught early.",
    },
  ],
};

/* ───────────── Start with the layout (CTA) ───────────── */
const contact = {
  image: cctvCablingAssets.contact,
  imageAlt: "CCTV camera cabling planning",
  tag: "Start with the layout",
  heading: "Send Us Your Camera Layout.\nWe Will Plan Every Run to SIRA Rules.",
  highlightLast: 13,
  description:
    "New fit-out, extra cameras or a system that failed inspection: share what you have and we will come back with a route plan and an itemised quote.",
  points: [
    "Camera count and types",
    "Recorder or CCTV room location",
    "Security plan drawing, if approved",
    "Outdoor, car-park or lift cameras",
  ],
  button: {
    text: "Send your layout",
    href: "mailto:hello@gs-it.ae?subject=CCTV%20cabling%20-%20camera%20layout",
  },
  phone: contactData.phone,
  phoneHref: contactData.phoneHref,
};

export const cctvCablingData = {
  hero,
  explainer,
  services,
  siraRules,
  cableBySystem,
  existingIssues,
  delivery,
  handover,
  pricing,
  relatedServices,
  reviews,
  faq,
  contact,
};

export type CctvCablingData = typeof cctvCablingData;
