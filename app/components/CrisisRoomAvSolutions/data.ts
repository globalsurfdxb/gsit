import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { RelatedCardsData } from "@/app/components/common/Sections/RelatedCards";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { fillPortfolio } from "@/app/components/common/fillPortfolio";
import type { ITArchitectureData } from "@/app/components/common/Boxgrid/GridwithImageCard";
import type { RoomSystemsData } from "@/app/components/common/AvSections/RoomSystems";
import type { ComponentTabsData } from "./sections/ComponentTabs";
import type { PartnerGroupsData } from "@/app/components/common/AvSections/PartnerGroups";
import type { CapabilityOutcomesData } from "@/app/components/common/AvSections/CapabilityOutcomes";
import type { ProblemsData } from "./sections/ProblemSolution";
import type { WhyDataType } from "@/app/components/common/AvSections/WhyChooseUs";
import type { DeploymentDataType } from "@/app/components/common/AvSections/DeploymentStages";
import type { AmcData } from "@/app/components/common/AvSections/AmcSection";
import type { FaqGroupsData } from "./sections/FaqGroups";

// Visible content of /crisis-room-av-solutions, from the approved page design (index.html + script.js).
// Head tags and JSON-LD are in ./seo.ts. {years}, {clients_formatted} and the other tokens are filled by fillPortfolio.

// Room types, in the order of the room tabs; also the options of the form's "Room type" field
const ROOM_TYPES = [
  "Emergency Response",
  "Disaster Management",
  "Security Incidents",
  "Business Continuity",
  "Critical Infrastructure",
  "Government & Public Safety",
];

// Outline icons from the page design (inner markup of a 24×24 SVG, drawn by LucideIcon)
const ICON = {
  people: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 4.5a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"/>',
  wall: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4M3 10h18M12 4v12"/>',
  bolt: '<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>',
  panel: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M11 17h2"/>',
  lines: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  award: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L7.5 21l4.5-2.5 4.5 2.5L15 13.5"/>',
  shield: '<path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z"/><path d="M9 12l2 2 4-4"/>',
  doc: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  checkbox: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
  pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  list: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 7h6M9 11h6M9 15h3"/>',
  team: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0M16 4a3.5 3.5 0 0 1 0 7M21 20a6 6 0 0 0-4-5.6"/>',
};

const IMG = "/assets/images/crisis-room-av-solutions";

const bannerData: BannerData = {
  tag: "One Room. One Picture. Every Decision Faster.",
  heading: "Crisis Room AV Solutions \n in Dubai & the UAE",
  highlightLast: 5,
  description:
    "When an incident breaks, your team should not be switching between laptops and phone lines. GS IT builds crisis rooms that put live feeds, data and every stakeholder on one wall, controlled from one panel, and kept ready for the day you need it.",
  backgroundImage: `${IMG}/banner.jpeg`,
  // One alt for every screen size (mob-banner.jpeg is a crop of banner.jpeg); also the share image alt
  backgroundImageAlt: "Crisis team at a meeting table while a presenter points to a live map on a video wall",
  mobbanner: `${IMG}/mob-banner.jpeg`,
  buttons: [
    {
      text: "Book a crisis room assessment",
      shortText: "Book an assessment",
      icon: "ArrowRight",
      bgButton: "bg-primary",
      dark: true,
      href: enquiryHref("new"),
      hideUrl: true,
    },
    {
      text: "Explore room types",
      icon: "ArrowRight",
      hoverScroll: true,
      bgButton: "bg-white",
      dark: false,
      href: "#rooms",
      hideUrl: true,
    },
  ],
  points: [
    { value: "{years}+ years", desc: "Delivering AV & IT in the UAE" },
    { value: "{clients_formatted}+", desc: "UAE businesses supported" },
    { value: "{employees}+", desc: "In-house specialists" },
    { value: "{google_score}/5", desc: "Google rating" },
  ],
};

const overviewData: ITArchitectureData = {
  tag: "Overview",
  heading: "Connect. Monitor. \n Respond.",
  highlightLast: 1,
  subhead: "A crisis room is where scattered information becomes one shared picture, and that picture becomes a decision.",
  // Photo, four cards, photo (common GridwithImageCard)
  items: [
    {
      type: "image",
      image: `${IMG}/overview-video-wall.jpeg`,
      alt: "Curved video wall of live camera feeds and status boards in front of an operator desk",
      title: "Crisis room video wall",
    },
    { type: "card", icon: ICON.people, title: "Connect", description: "Leadership, response teams and remote stakeholders on one call." },
    { type: "card", icon: ICON.wall, title: "Monitor", description: "Your live sources on one wall, in layouts built for each incident type." },
    { type: "card", icon: ICON.bolt, title: "Respond", description: "Decisions made on what is happening now, not minutes ago." },
    { type: "card", icon: ICON.panel, title: "One Panel Runs It All", description: "Trained staff can run the room without an AV technician present." },
    { type: "image", image: `${IMG}/usecase4.jpeg`, alt: "Leadership team reviewing data on a shared screen", title: "Leadership team" },
  ],
};

const roomsData: RoomSystemsData = {
  tag: "Room Systems",
  heading: "Built Around \n the Incidents You Plan For",
  highlightLast: 5,
  subhead:
    "An emergency operations room and a business continuity room need different walls, layouts and people. Pick the one closest to yours.",
  specLabels: { wall: "Video wall", vc: "Conferencing", ctl: "Control", int: "Key integrations" },
  // Opens the enquiry form on its "New crisis room" tab with the room type picked
  button: { text: "Discuss this room type", href: "#contact", enquiry: "new" },
  rooms: [
    {
      tab: ROOM_TYPES[0],
      image: `${IMG}/room-emergency-operations.jpeg`,
      alt: "Emergency operators at their desks in front of a wall of live feeds",
      who: "Emergency operations",
      title: "Emergency Response Room",
      lead: "Coordinate information, people and response teams during emergencies, accidents and major incidents.",
      wall: "LED wall with incident, map and CCTV zones",
      vc: "Multi-party calls with agencies and field teams",
      ctl: "Incident presets on a wall-mounted panel",
      int: "CCTV, alerting and dispatch dashboards",
    },
    {
      tab: ROOM_TYPES[1],
      image: `${IMG}/usecase2.jpeg`,
      alt: "Operators tracking a weather system on a wall of screens",
      who: "Disaster & emergency management",
      title: "Disaster Management Room",
      lead: "Bring live operational information and response teams together to assess the situation and coordinate disaster response.",
      wall: "Large LED wall with GIS and weather layers",
      vc: "Bridged calls across sites and authorities",
      ctl: "Operator desks with KVM and source routing",
      int: "GIS mapping, weather and broadcast feeds",
    },
    {
      tab: ROOM_TYPES[2],
      image: `${IMG}/room-security-incident.jpeg`,
      alt: "Security officers checking a wall of CCTV feeds",
      who: "Security operations",
      title: "Security Incident Room",
      lead: "Give security teams one environment to assess incidents, review footage and coordinate the right action.",
      wall: "24/7-rated LCD wall for continuous monitoring",
      vc: "Secure calls with leadership and responders",
      ctl: "Camera call-up and layout control per operator",
      int: "CCTV / VMS, access control and alarms",
    },
    {
      tab: ROOM_TYPES[3],
      image: `${IMG}/room-business-continuity.jpeg`,
      alt: "Leadership team on a video call shown on a large display",
      who: "Leadership & continuity teams",
      title: "Business Continuity Room",
      lead: "Help leadership monitor major disruptions, brief stakeholders and coordinate continuity decisions.",
      wall: "Boardroom-style wall that doubles for daily use",
      vc: "One-touch Teams, Zoom or Webex for executives",
      ctl: "Simple scenes any manager can run",
      int: "Operations dashboards and news feeds",
    },
    {
      tab: ROOM_TYPES[4],
      image: `${IMG}/usecase5.jpeg`,
      alt: "Utility engineer on the radio beside a live grid diagram",
      who: "Utilities, transport & facilities",
      title: "Critical Infrastructure Room",
      lead: "Support teams that monitor and respond to incidents affecting essential infrastructure and services.",
      wall: "Redundant wall processing for always-on use",
      vc: "Links to field crews and partner control rooms",
      ctl: "Role-based control with failover",
      int: "SCADA, BMS and network monitoring views",
    },
    {
      tab: ROOM_TYPES[5],
      image: `${IMG}/usecase6.jpeg`,
      alt: "Command team briefing in front of integrated data feeds",
      who: "Government & public sector",
      title: "Government & Public Safety Room",
      lead: "Support coordinated decisions during public safety incidents, large events and other critical situations.",
      wall: "Multi-zone wall for city-wide situational views",
      vc: "Inter-agency conferencing with access control",
      ctl: "Separate operator and command positions",
      int: "CCTV, GIS, broadcast and event systems",
    },
  ],
  note: {
    text: "Need a room staffed around the clock? See our",
    link: { text: "Command and Control Center Solutions", href: "/command-and-control-center-solutions" },
  },
};

const componentsData: ComponentTabsData = {
  tag: "Technical Components",
  heading: "See, Talk and Control. \n One Accountable Team.",
  highlightLast: 3,
  subhead:
    "Visualization, communication, control and the infrastructure underneath, delivered end to end. Fewer gaps between an AV vendor, a cabling contractor and your IT team.",
  tabs: [
    {
      title: "Visualization",
      items: [
        { img: `${IMG}/comp-led-wall.jpeg`, alt: "Seamless fine-pitch LED wall in a meeting space", title: "Fine-Pitch LED Walls", text: "Bezel-free, bright and readable at operator distance." },
        { img: `${IMG}/comp-lcd-wall.jpeg`, alt: "Six-panel LCD video wall showing camera feeds", title: "LCD Video Walls", text: "Narrow-bezel tiles for 24/7 monitoring rooms." },
        { img: `${IMG}/comp-wall-processor.jpeg`, alt: "Video wall processor in a rack beside its setup screen", title: "Wall Processors", text: "Connected sources in the windows you choose, saved as layouts." },
        { img: `${IMG}/comp-operator-displays.jpeg`, alt: "Operator desk with two monitors showing camera feeds and a floor plan", title: "Operator Displays", text: "Desk screens and KVM for each response role." },
      ],
    },
    {
      title: "Communication",
      items: [
        { img: `${IMG}/comp-conferencing.jpeg`, alt: "Video call on a room display with a tabletop controller", title: "Conferencing Codecs", text: "Teams, Zoom or Webex joined in one touch." },
        { img: `${IMG}/comp-ptz-camera.jpeg`, alt: "White PTZ conference camera", title: "PTZ Cameras", text: "Speakers framed for remote participants." },
        { img: `${IMG}/comp-table-mics.jpeg`, alt: "Gooseneck microphones on a meeting table", title: "Table & Ceiling Mics", text: "Placed to pick up voices around the table clearly." },
        { img: `${IMG}/comp-audio-dsp.jpeg`, alt: "Rack-mounted audio processor with level meters", title: "Audio & DSP", text: "Echo control for in-room and remote teams." },
      ],
    },
    {
      title: "Control & Distribution",
      items: [
        { img: `${IMG}/comp-touch-panel.jpeg`, alt: "Tabletop touch panel for room control", title: "Touch Panel Control", text: "Wall, sources, audio and calls from one panel." },
        { img: `${IMG}/comp-matrix-switch.jpeg`, alt: "Rack-mounted matrix switcher with video cables connected", title: "Matrix Switching", text: "Route connected sources to the screens you choose." },
        { img: `${IMG}/comp-av-over-ip.jpeg`, alt: "AV over IP receiver mounted behind a display", title: "AV over IP & KVM", text: "Sources shared across rooms and desks." },
        { img: `${IMG}/comp-incident-presets.jpeg`, alt: "Laptop with saved wall layouts in front of a video wall", title: "Incident Presets", text: "One press sets the wall for each scenario." },
      ],
    },
    {
      title: "Infrastructure",
      items: [
        { img: `${IMG}/comp-structured-cabling.jpeg`, alt: "Patch panel with neat cabling and a cable tester", title: "Structured Cabling", text: "TIA/EIA-standard cabling, Fluke tested." },
        { img: `${IMG}/comp-av-network.jpeg`, alt: "Network switch and firewall in an equipment rack", title: "Segmented AV Network", text: "Sensitive feeds kept off shared networks." },
        { img: `${IMG}/comp-ups.jpeg`, alt: "Rack-mounted UPS units", title: "UPS & Redundancy", text: "Backup power for key equipment during an outage." },
        { img: `${IMG}/comp-racks-mounting.jpeg`, alt: "Video wall mounting frame with an equipment rack beside it", title: "Racks & Mounting", text: "Labeled, tidy and easy to service." },
      ],
    },
  ],
  wiring: {
    title: "How a Crisis Room Is Wired",
    text: "We bring CCTV, dashboards, maps, news and field video onto one video wall. Leadership and remote teams join on the same call, and one touch panel runs it all.",
    verbs: [
      { title: "Sources", text: "The feeds and systems you already run." },
      { title: "Control", text: "The wall processor and touch panel that route them." },
      { title: "Outputs", text: "The wall, operator screens and calls your team acts on." },
    ],
    flowLabel: "Signal flow",
  },
};

// Logos: the site's own partner logo files (sharper than the small JPEGs that came with the design)
const partnersData: PartnerGroupsData = {
  tag: "Technology Partners & Certifications",
  heading: "Proven Platforms. \n Certified Hands.",
  highlightLast: 2,
  subhead:
    "We specify from brands built for always-on rooms, chosen for your incidents and your existing systems, and installed by engineers trained on them.",
  groups: [
    {
      title: "Video Walls & Wall Control",
      brands: [
        { name: "Barco", logo: `${IMG}/partner3.svg` },
        { name: "Polywall", logo: `${IMG}/partner1.svg` },
        { name: "VuWall by Panoptec", logo: `${IMG}/partner5.svg` },
        { name: "Samsung", logo: "/assets/images/partners/samsung.webp" },
        { name: "LG", logo: "/assets/images/partners/lg.webp" },
      ],
    },
    {
      title: "Conferencing & Cameras",
      brands: [
        { name: "Logitech", logo: `${IMG}/partner2.svg` },
        { name: "HP Poly", logo: `${IMG}/partner4.svg` },
        { name: "Cisco", logo: "/assets/images/partners/cisco.svg" },
        { name: "Yealink", logo: "/assets/images/partners/yealink.svg" },
        { name: "AVer", logo: "/assets/images/technology-partners/logos/aver.webp" },
      ],
    },
    {
      title: "Control & Signal Distribution",
      brands: [
        { name: "Crestron", logo: "/assets/images/partners/crestron.svg" },
        { name: "Extron", logo: "/assets/images/partners/extron.webp" },
        { name: "Q-SYS", logo: "/assets/images/partners/q-sys.webp" },
        { name: "AMX", logo: "/assets/images/partners/amx.webp" },
        { name: "Kramer", logo: "/assets/images/partners/kramer.webp" },
      ],
    },
    {
      title: "Audio & DSP",
      brands: [
        { name: "Shure", logo: "/assets/images/partners/shure.svg" },
        { name: "Sennheiser", logo: "/assets/images/partners/sennheiser.svg" },
        { name: "Biamp", logo: "/assets/images/partners/biamp.webp" },
        { name: "QSC", logo: "/assets/images/partners/qsc.svg" },
      ],
    },
  ],
  creds: [
    { icon: ICON.lines, title: "TIA/EIA Cabling Standards", text: "Every link Fluke tested and certified at handover." },
    { icon: ICON.award, title: "Certified AV Engineers", text: "AVIXA CTS and ANP, plus AMX, Crestron and Biamp certifications." },
    { icon: ICON.shield, title: "SIRA Requirements", text: "Delivered to SIRA requirements where the facility is regulated." },
    { icon: ICON.doc, title: "Partner Status", text: "Crestron Certified Integrated Partner, Yealink Gold Partner and authorized Biamp dealer." },
  ],
};

const capabilitiesData: CapabilityOutcomesData = {
  tag: "Capabilities & Outcomes",
  heading: "Every Capability \n Tied to a Faster Response",
  highlightLast: 5,
  subhead:
    "What the room can do matters less than what your team can decide with it. Each capability below maps to an outcome you can test in a drill.",
  cards: [
    { cap: "Video wall integration", title: "Faster Decisions", text: "Live feeds, maps and dashboards on one fine-pitch LED or LCD wall.", outcome: "Leaders stop switching between systems to see the facts." },
    { cap: "Real-time information display", title: "Shared Situational Awareness", text: "CCTV, alerts and operational data presented side by side.", outcome: "Everyone in the room works from the same picture." },
    { cap: "Multi-source management", title: "Quicker Incident Response", text: "Compare feeds and track developments from one environment.", outcome: "Teams spot what changed and act on it sooner." },
    { cap: "Video conferencing", title: "Centralized Communication", text: "Executives, field teams and agencies join in one touch.", outcome: "Remote stakeholders join without dial-in codes." },
    { cap: "Integrated communication systems", title: "Better Collaboration", text: "Audio, video and content sharing built to work together.", outcome: "Several teams analyze and decide together, clearly." },
    { cap: "Centralized AV control", title: "Business Continuity", text: "Displays, sources, layouts and audio from one interface.", outcome: "Trained staff can run the room when your AV specialist is off site." },
  ],
  platforms: {
    label: "Works with",
    items: [
      "Microsoft Teams",
      "Zoom",
      "Cisco Webex",
      "CCTV / VMS platforms",
      "GIS & mapping",
      "BMS & SCADA dashboards",
      "News & broadcast feeds",
      "Your existing network",
    ],
  },
};

const problemsData: ProblemsData = {
  tag: "Problem & Our Solution",
  heading: "Where Crisis Rooms \n Can Fall Short",
  highlightLast: 3,
  subhead:
    "A crisis room can look good in a demo and still struggle in a drill. Here is what can go wrong, and how we design for it.",
  problemsLabel: "Common problems",
  solutionsLabel: "How we solve them",
  problemTag: "Problem",
  solutionTag: "Our solution",
  rows: [
    {
      problem: { title: "Information Is Scattered", text: "CCTV on one screen, the dashboard on another, the map on someone’s tablet. Few people get the whole picture." },
      solution: { title: "Your Key Sources, One Wall", text: "A wall processor shows your connected sources side by side, so the room works from the same picture." },
    },
    {
      problem: { title: "Remote Leaders Struggle to Join", text: "The CEO is traveling and the agency liaison is off site. Valuable minutes go on dial-in codes." },
      solution: { title: "One-Touch Conferencing", text: "Teams, Zoom or Webex start from the panel, with cameras and mics already framed for the table." },
    },
    {
      problem: { title: "Too Few People Can Run It", text: "The room may depend on one technician who may not be there at 3 a.m. on the night it matters." },
      solution: { title: "Incident Presets on One Panel", text: "Each scenario has a saved layout. Trained staff can bring the room up quickly." },
    },
    {
      problem: { title: "The Room Can Fail After Months Idle", text: "Crisis rooms can sit unused for months. Firmware falls behind or a source stops working, and it may only show up during an incident." },
      solution: { title: "Scheduled Readiness Checks", text: "An AV AMC tests every source, layout and call path on a set schedule, so problems are found early." },
    },
    {
      problem: { title: "Sensitive Feeds on a Shared Network", text: "Security video and incident data may share a network with guest Wi-Fi and printers." },
      solution: { title: "Segmented, Secured AV Network", text: "AV traffic is isolated and access is controlled, agreed with your IT and security teams." },
    },
    {
      problem: { title: "A Wall Not Everyone Can Read", text: "Small windows on a distant wall are hard to read from some seats, so details can be missed." },
      solution: { title: "Sized to the Viewing Distance", text: "Pixel pitch, wall size and layouts are set from where your team actually sits." },
    },
  ],
};

const reviewsHeader = {
  tag: "Client Reviews",
  heading: "Trusted by \n {clients_formatted}+ UAE Businesses",
  highlightLast: 3,
};

const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "An AV Integrator \n That Also Runs Your IT",
  highlightLast: 5,
  subhead:
    "A crisis room is only as reliable as the network, cabling and security underneath it. When those sit with different vendors, faults can fall between them. We own every layer.",
  feature: {
    title: "One partner. Every layer of the room.",
    text: "A typical crisis room project involves an AV vendor, a cabling contractor, a network team and a security integrator. With GS IT, it is one contract and one point of accountability.",
    layers: [
      { label: "Video walls, conferencing & control", tag: "AV" },
      { label: "Cabling, Fluke tested", tag: "ICT" },
      { label: "Switching & AV over IP", tag: "Network" },
      { label: "CCTV feeds & access", tag: "Security" },
      { label: "AMC & SLA-backed support", tag: "Managed" },
    ],
  },
  items: [
    { title: "Engineered Around Your Protocols", description: "Layouts follow your response plan, not a template." },
    { title: "Existing Systems Integrated", description: "We reuse CCTV and dashboards that still work." },
    { title: "Programming Kept In House", description: "Our engineers write and test your control code." },
    { title: "Drilled Before Sign-Off", description: "Your team runs a live scenario before we close." },
    { title: "Built to Expand", description: "Spare capacity to add screens and sources later." },
    { title: "AVIXA-Certified AV Engineers", description: "CTS and ANP certified specialists on our AV team." },
  ],
};

const deploymentData: DeploymentDataType = {
  tag: "Deployment Procedure",
  heading: "Six Stages. \n Two Approvals. One Team.",
  highlightLast: 4,
  subhead:
    "You approve the design before anything is ordered, and you approve the room after a live drill. One project team is accountable from assessment to handover.",
  labels: { list: "What happens", you: "Your involvement", out: "Output of this stage", time: "Typical duration" },
  nav: { prev: "← Previous", next: "Next stage →" },
  stages: [
    {
      title: "Assess",
      summary: "Room, sources and protocols",
      lead: "We start with how your team responds, not with a product list. Everything that follows is sized to what we find here.",
      list: [
        "Room dimensions, seating and viewing distances measured",
        "Sources that must reach the wall listed and tested",
        "Response protocols and incident types walked through",
        "Existing CCTV, displays, cabling and network reviewed",
        "Operators and remote participants identified",
      ],
      you: "A walkthrough with your security, operations and IT contacts",
      out: "Assessment report and a scoped recommendation",
      time: "Usually one or two site visits",
    },
    {
      title: "Design",
      gate: "Your approval",
      summary: "Wall layouts and signal flow",
      lead: "You see what will be built, and how each incident will look on the wall, before anything is ordered.",
      list: [
        "Wall size and pixel pitch set from the viewing distance",
        "Layouts drafted for each incident type",
        "Signal flow and system schematic issued",
        "Network, security and redundancy agreed with IT",
        "Power and containment needs shared with your fit-out team",
      ],
      you: "Review and approve the design. Nothing is ordered until you approve.",
      out: "Approved design pack and final bill of materials",
      time: "Moves at the pace of design approvals",
    },
    {
      title: "Build & Program",
      summary: "Rack built and tested off site",
      lead: "The rack is built, wired and programmed in our workshop, so faults are found there, not in your room.",
      list: [
        "Equipment ordered against the approved bill of materials",
        "Rack assembled, wired and labeled off site",
        "Devices powered up and firmware updated",
        "Control code and incident presets written",
        "Bench test of every source and output",
      ],
      you: "None needed. We share progress and delivery dates.",
      out: "Tested rack, ready for site",
      time: "Depends on equipment lead times",
    },
    {
      title: "Integrate",
      summary: "Install and connect your systems",
      lead: "We install alongside your fit-out contractors and connect the room to the systems you already run.",
      list: [
        "Cabling run and certified to TIA/EIA standards",
        "Video wall, displays, cameras and audio mounted",
        "Pre-built rack and control positions installed",
        "CCTV, dashboards and other sources connected",
        "AV placed on its own secured network segment",
      ],
      you: "Site access and coordination with your IT team",
      out: "All hardware installed and connected",
      time: "Depends on room size",
    },
    {
      title: "Commission",
      summary: "Presets, calls and failover tested",
      lead: "This is where the room is tuned and proven, source by source and call by call.",
      list: [
        "Every layout checked against the approved design",
        "Audio tuned for clear in-room and remote speech",
        "Conferencing tested on your chosen platforms",
        "Failover and UPS behavior tested",
        "Presets refined with your operators",
      ],
      you: "Operators and IT available for testing",
      out: "A fully working, tuned crisis room",
      time: "Confirmed in your project schedule",
    },
    {
      title: "Drill & Handover",
      gate: "Your sign-off",
      summary: "Live scenario, then sign-off",
      lead: "Your team runs a live scenario in the room before we call the project complete.",
      list: [
        "Scenario drill run with your operators and leadership",
        "Every preset and call path checked on a signed list",
        "Remote participants joined and tested",
        "Snagging items closed out",
        "Full handover pack delivered",
      ],
      you: "Run the drill and sign off the room",
      out: "Signed handover and complete documentation",
      time: "Confirmed in your project schedule",
    },
  ],
};

const amcData: AmcData = {
  tag: "AV AMC",
  heading: "Ready on a Quiet Day. \n Proven Before the Bad One.",
  highlightLast: 5,
  subhead:
    "A crisis room can sit idle for months. An AV AMC keeps it tested, updated and supported, so it is ready when you need it.",
  lead: {
    title: "Readiness you can show to your board.",
    text: "Every visit ends with a written readiness report: what was tested, what was fixed and what needs a decision. Useful evidence for business continuity audits.",
    kpis: [
      { value: "10 min", label: "Remote critical response" },
      { value: "24/7", label: "Remote support" },
    ],
  },
  items: [
    { icon: ICON.checkbox, title: "Readiness Drills", text: "Every source, layout and call path tested on schedule." },
    { icon: ICON.pulse, title: "Remote Monitoring", text: "Device faults flagged early, often before your team notices." },
    { icon: ICON.refresh, title: "Firmware & Updates", text: "Codecs, processors and panels kept current and stable." },
    { icon: ICON.clock, title: "SLA-Backed Response", text: "Engineers on call when the room is live." },
    { icon: ICON.list, title: "Preset Changes", text: "New layouts and sources added as plans change." },
    { icon: ICON.team, title: "Refresher Training", text: "New operators trained as your team changes." },
  ],
  cta: {
    title: "Already have a crisis room?",
    text: "We can take over support of an existing installation, starting with a readiness audit of what is there today.",
    link: { text: "See what AV AMC covers", href: "/av-annual-maintenance-contract" },
    button: "Ask about AV AMC",
    href: enquiryHref("amc"), // opens the enquiry form on its AV AMC tab
    hideUrl: true,
  },
};

const faqData: FaqGroupsData = {
  tag: "FAQs",
  heading: "Common Questions on \n Crisis Room AV Solutions",
  highlightLast: 4,
  // Two columns as in the design: groups 1–5 on the left, 6–10 on the right (a group can carry on into the next column)
  leftCount: 5,
  groups: [
    {
      title: "The Basics",
      items: [
        {
          question: "What is a crisis room solution?",
          answer:
            "It combines video walls, audio, conferencing, control systems and live information in one room, so your team can monitor a situation, communicate clearly and decide quickly during a critical event.",
        },
        {
          question: "What systems are included in a crisis room?",
          answer:
            "Typically a video wall and processor, operator displays, cameras, microphones and speakers, video conferencing, a touch panel control system, and links to your existing monitoring and communication systems.",
        },
        {
          question: "How does a crisis room improve decision-making?",
          answer:
            "Decision makers see live feeds, data and the people they need in one place. That removes the time lost switching between systems and chasing updates by phone.",
        },
        {
          question: "Is a crisis room suitable for our sector?",
          answer:
            "Yes, if you need centralized monitoring and coordinated decisions under pressure. Government, security, healthcare, finance, utilities, transport and large corporates can all benefit.",
        },
      ],
    },
    {
      title: "Integration",
      items: [
        {
          question: "Can you integrate our existing systems?",
          answer:
            "In most cases, yes. We check compatibility during the assessment, then connect your CCTV, monitoring, communication and network systems, so you centralize critical information without replacing everything you already own.",
        },
        {
          question: "Can the wall show many sources at once?",
          answer:
            "Yes. A video wall processor shows CCTV, dashboards, maps, alerts and video calls together, in layouts you save for each type of incident.",
        },
        {
          question: "Can remote teams join the crisis room?",
          answer:
            "Yes. Integrated conferencing lets authorized remote participants join, share content and talk to the room on Teams, Zoom or Webex.",
        },
      ],
    },
    {
      title: "Delivery & Support",
      items: [
        {
          question: "Can the room be expanded later?",
          answer:
            "Yes. We design spare capacity into processing, cabling and control, so you can add displays, sources and features later without starting again.",
        },
        {
          question: "Does GS IT handle installation end to end?",
          answer:
            "Yes. We assess, design, install, integrate, commission and train, then support the room after handover. One team is accountable from the first visit to the AMC.",
        },
        {
          question: "How do we start?",
          answer:
            "Book an assessment. Share your response protocols, the sources you need on the wall and your existing infrastructure, and our engineers will recommend a design sized to your room.",
        },
      ],
    },
  ],
};

// Ticks beside the enquiry form, shown with the "Prefer to talk first?" line (Index.tsx passes both to EnquiryTabs)
const ctaChecks = [
  "On-Site Assessment",
  "Existing CCTV and Systems Reviewed for Reuse",
  "Wall Sized to Your Viewing Distance",
  "One Team from Design Through Support",
];

// Closing CTA and enquiry form (common EnquiryTabs), with the design's form fields and tab names
const ctaData: EnquiryTabsData = {
  tag: "Planning a Crisis Room?",
  heading: "Start With Your Response Plan. \n We’ll Build the Room Around It.",
  highlightLast: 6,
  intro:
    "Tell us the incidents you plan for, the sources you need to see and who needs to be on the call. An engineer will assess your space and come back with a design, not a catalog quote.",
  image: `${IMG}/ctabanner.jpeg`,
  steps: [],
  legend: "What do you need?",
  tabs: [
    { value: "new", label: "New crisis room", title: "Plan a new crisis room", pickName: "New crisis room", doneName: "crisis room", modelField: "room_type" },
    { value: "upgrade", label: "Upgrade existing", title: "Upgrade your crisis room", pickName: "Upgrade existing", doneName: "crisis room upgrade", modelField: "room_type" },
    { value: "amc", label: "AV AMC", title: "Get AV AMC cover", pickName: "AV AMC", doneName: "AV AMC", modelField: "room_type" },
    { value: "expert", label: "Talk to an expert", title: "Talk to an AV specialist", pickName: "Talk to an expert", doneName: "consultation" },
  ],
  fields: [
    { name: "room_type", label: "Room type", type: "select", show: ["new", "upgrade", "amc"], full: true, empty: "Not sure yet", options: ROOM_TYPES },
    { name: "people", label: "People in the room", type: "select", show: ["new", "upgrade"], empty: "Select", options: ["Up to 10", "11 to 20", "21 to 40", "Over 40"] },
    { name: "project_stage", label: "Project stage", type: "select", show: ["new"], empty: "Select", options: ["Early planning", "Interior design underway", "Fit-out underway", "Space ready"] },
    { name: "platform", label: "Meeting platform", type: "select", show: ["new", "upgrade"], empty: "Not sure yet", options: ["Microsoft Teams", "Zoom", "Webex", "More than one"] },
    { name: "timeline", label: "Target completion", type: "select", show: ["new", "upgrade"], empty: "Not fixed yet", options: ["Within 3 months", "3 to 6 months", "6 to 12 months", "Over 12 months"] },
    { name: "existing_system", label: "What is installed today?", type: "textarea", show: ["upgrade", "amc"], full: true, placeholder: "Screens, conferencing, control, and anything not working" },
  ],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Incidents you plan for, sources you need on the wall, location",
  page: "crisis-room-av-solutions",
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/form-submissions",
  submitText: "Send request",
  sendingText: "Sending…",
  smallText: "A GS IT AV specialist will review your request and reply with next steps.",
  errorText: "Your request did not send, and your details are still in the form. Try again in a moment.",
  doneTitle: "Thank You. Your Request Is In.",
  engineer: "AV specialist",
  againText: "Send another request",
};

const relatedData: RelatedCardsData = {
  tag: "Related Services",
  heading: "Every Layer Behind the Room. \n Same Team.",
  highlightLast: 2,
  subhead: "The services that connect to a crisis room, delivered and supported by GS IT.",
  linkLabel: "Explore",
  items: [
    { image: `${IMG}/usecase1.jpeg`, title: "Video Conferencing", text: "Reliable calls in every room, not just the crisis room.", href: "/video-conferencing-solutions" },
    { image: `${IMG}/usecase4.jpeg`, title: "Meeting Room Solutions", text: "The same one-touch control across your meeting rooms.", href: "/meeting-room-solutions" },
    { image: `${IMG}/related-boardroom.jpeg`, title: "Boardroom AV", text: "Executive rooms that double as a fallback crisis space.", href: "/boardroom-av-solutions" },
    { image: `${IMG}/usecase3.jpeg`, title: "CCTV & Surveillance", text: "Camera systems that feed the wall, delivered to SIRA requirements.", href: "/cctv-solutions" },
    { image: `${IMG}/usecase5.jpeg`, title: "Structured Cabling", text: "TIA/EIA-standard, Fluke-tested cabling to the rack.", href: "/structured-cabling-company" },
    { image: `${IMG}/usecase2.jpeg`, title: "IT AMC", text: "SLA-backed support for the network the room depends on.", href: "/it-amc-dubai" },
  ],
};

export const data = fillPortfolio({
  bannerData,
  overviewData,
  roomsData,
  componentsData,
  partnersData,
  capabilitiesData,
  problemsData,
  reviewsHeader,
  whyData,
  deploymentData,
  amcData,
  faqData,
  ctaData,
  ctaChecks,
  relatedData,
});

/** Every FAQ in page order, for the FAQPage schema (built from the visible FAQ). */
export const faqItems = data.faqData.groups.flatMap((g) => g.items);
