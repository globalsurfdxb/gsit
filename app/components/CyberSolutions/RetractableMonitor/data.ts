// Generated word for word from the design handoff (gsit-retractable-monitor-pages-handoff/pages/retractable-monitor.html).
import type { CyberSolutionPage } from "../types";
import type { PlanningFactorsData } from "./PlanningFactors";
import { SITE } from "@/app/components/common/site";
import { contactData, portfolioData } from "@/app/components/common/data";
import { CONTACTS, ROBOTS, SITE_NAME } from "../shared/network-security-shared";

const IMG = "/assets/images/retractable-monitor";
const QUOTE = "#rm-quote";
const URL = `${SITE}/retractable-monitor`;

// Icons from the design's sprite (24×24 outline)
const I = {
  gov: '<path d="M3 10l9-6 9 6M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16 13.6c2.8.2 5 2.2 5 5.4"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  monitor: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
  pin: '<path d="M12 21s7-6.2 7-12a7 7 0 00-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  apps: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  sliders: '<path d="M5 4v6M5 14v6M12 4v3M12 11v9M19 4v9M19 17v3"/><path d="M3 10h4M10 7h4M17 13h4"/>',
  table: '<path d="M2 12h20M5 12v7M19 12v7"/><rect x="8" y="4" width="8" height="6" rx="1"/>',
  route: '<circle cx="5" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="12" r="2"/><path d="M7 6c5 0 5 6 10 6M7 18c5 0 5-6 10-6"/>',
  refresh: '<path d="M20 11a8 8 0 00-14.6-4.5M4 13a8 8 0 0014.6 4.5"/><path d="M4 4v4h4M20 20v-4h-4"/>',
  tilt: '<path d="M3 20h18"/><path d="M8 20l3-14 6 1.2-3 12.8"/>',
  touch: '<path d="M9 11V5.5a1.5 1.5 0 013 0V11"/><path d="M12 10.5a1.5 1.5 0 013 0V12M15 11.5a1.5 1.5 0 013 0V15a6 6 0 01-6 6h-.5a6 6 0 01-4.8-2.4L4.5 15.6a1.5 1.5 0 012.3-1.9L9 16"/>',
  layers: '<path d="M12 4l9 5-9 5-9-5z"/><path d="M3 14l9 5 9-5"/>',
  power: '<path d="M12 3v8"/><path d="M6.4 6.6a8 8 0 1011.2 0"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
};

const MOST = { tone: "blue" as const };
const DEPENDS = { tone: "neutral" as const };

export const retractableMonitor: CyberSolutionPage = {
  slug: "retractable-monitor",
  seo: {
    title: "Retractable Monitor Dubai | Pop-Up Monitor Systems | GS IT",
    description: "Retractable monitor systems in Dubai for boardrooms and council chambers. GS IT designs, installs and integrates motorized pop-up monitors. Get a quote.",
    robots: ROBOTS,
    ogSiteName: SITE_NAME,
    ogLocale: "en_AE",
    ogTitle: "Retractable Monitor Systems in Dubai | GS IT",
    ogDescription: "Motorized pop-up and flip-up monitors for boardrooms and council chambers, designed, installed and integrated by GS IT in Dubai.",
    image: `${IMG}/retractable-monitor-hero.jpg`,
    imageWidth: 1774,
    imageHeight: 887,
    imageAlt: "Boardroom table with retractable monitors at each seat",
    imageType: "image/jpeg",
    twitterTitle: "Retractable Monitor Systems in Dubai | GS IT",
    twitterDescription: "Motorized pop-up and flip-up monitors for boardrooms and council chambers, designed, installed and integrated by GS IT in Dubai.",
  },
  hero: {
    crumbs: [{ label: "Home", href: "/" }, { label: "Audio Visual Solutions", href: "/audio-video-solutions" }, { label: "Retractable Monitor Systems" }],
    tag: "Retractable monitors Dubai",
    heading: "Retractable Monitor\nSystems in Dubai",
    highlightLast: 3,
    description:
      "A retractable monitor rises from the table when the meeting starts and sinks back flush when it ends. GS IT designs and installs them for boardrooms and council chambers in Dubai and across the UAE.",
    buttons: [
      { text: "Explore Monitor Types", href: "#monitor-types", outline: false, hideUrl: true },
      { text: `Call ${contactData.phone}`, href: contactData.phoneHref, outline: true, icon: "Phone" },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "Delivering IT and AV in the UAE" },
      { value: "500+", desc: "AV projects delivered" },
      { value: `${portfolioData.av_engineers}+`, desc: "In-house AV engineers" },
      { value: "AVIXA CTS & ANP", desc: "Certified AV engineers" },
    ],
    image: {
      src: `${IMG}/retractable-monitor-hero.jpg`,
      alt: "Boardroom table with retractable monitors at each seat",
      width: 1774,
      height: 887,
    },
  },
  sections: [
    // 0
    {
      id: "monitor-types",
      type: "choices",
      head: {
        tag: "Retractable monitor types",
        heading: "Four Ways to Build a Screen\nInto the Table",
        highlightLast: 3,
        subhead: "The right type depends on your table and on how people will use the screen.",
      },
      columns: 4,
      groups: [
        {
          items: [
            {
              image: { src: `${IMG}/retractable-monitor.jpg`, alt: "Motorized pop-up monitor rising vertically out of a slot in a conference table", width: 649, height: 403 },
              title: "Vertical pop-up monitor",
              text: { text: "The screen rises straight up through a narrow slot and tilts back to a comfortable viewing angle. When it lowers, only a slim strip stays visible on the table." },
              rows: [{ label: "Suits", checks: ["Narrow boardroom tables", "Long rows of seats", "Tables with room underneath"] }],
            },
            {
              image: { src: `${IMG}/foldable.jpg`, alt: "Flip-up retractable monitor hinging up from a flush lid in a desk", width: 695, height: 384 },
              title: "Flip-up (foldable) monitor",
              text: { text: "The screen lies flat under the table surface and hinges up to the angle you set. It needs a wider cut-out but much less depth under the table." },
              rows: [{ label: "Suits", checks: ["Thick tabletops, or tables with frames and drawers below", "Reception and executive desks"] }],
            },
            {
              image: { src: `${IMG}/retractable-monitor-rotatable.jpg`, alt: "Rotatable retractable monitor turning on its lift to face the other side of a conference table", width: 1152, height: 648 },
              title: "Rotatable monitor",
              text: { text: "The screen rises, then turns to face either side of the table or swings towards a presenter. One unit can serve facing seats and change direction when the room layout changes." },
              rows: [{ label: "Suits", checks: ["Tables with seats on both sides", "Training rooms that change layout", "Seats that face a presenter"] }],
            },
            {
              image: { src: `${IMG}/retractable-monitor-all-in-one.jpg`, alt: "All-in-one retractable monitor with a conference microphone and connectivity at a delegate seat", width: 630, height: 354 },
              title: "All-in-one monitor",
              text: { text: "A retractable screen combined with a conference microphone and connectivity at each delegate seat, so people view, speak and connect from one position." },
              rows: [{ label: "Suits", checks: ["Council chambers, parliaments and assembly halls", "Boardrooms with conference microphones"] }],
            },
          ],
        },
      ],
    },
    // 1
    {
      id: "applications",
      type: "grid",
      head: {
        tag: "Where they're used",
        heading: "Built for Rooms Where\nEvery Seat Needs a Screen",
        highlightLast: 5,
        subhead: "A wall display works for presenting. Retractable monitor systems for boardrooms and chambers work when people read, review and decide together.",
      },
      columns: 3,
      items: [
        { icon: I.gov, title: "Boardrooms", description: "Directors read board packs on their own screen while keeping eye contact across the table and a clear view of the video conferencing camera." },
        { icon: I.users, title: "Council and committee chambers", description: "Each delegate sees the agenda and shared content at their seat, alongside the conference microphone system." },
        { icon: I.target, title: "Training and operations rooms", description: "Screens rise for hands-on sessions and drop away when the room switches to briefings or workshops." },
        { icon: I.monitor, title: "Executive offices", description: "A working screen when you need it and a clear desk when guests arrive." },
        { icon: I.pin, title: "Reception and service desks", description: "Staff see their system while the counter stays clear for visitors." },
        { icon: I.apps, title: "Multi-purpose meeting rooms", description: "One table serves screen-based meetings, dining and events, with the technology out of sight." },
      ],
    },
    // 2
    {
      id: "services",
      type: "overview",
      head: {
        tag: "Retractable monitor installation",
        heading: "From Table Cut-Out\nto Final Handover",
        highlightLast: 3,
        subhead: "A retractable monitor is part furniture, part AV system. We manage both sides, from the table cut-out to the maintenance visits.",
      },
      layout: "five",
      tiles: [
        { variant: "photo", image: `${IMG}/retractable-monitor-lowered-tall.jpg`, alt: "Retractable monitor lowered into a conference table, with only a slim strip showing", title: "", dim: "", text: [] },
        {
          variant: "light",
          icon: I.sliders,
          title: "Room design and selection",
          dim: "",
          text: ["We choose the movement, screen size and position for each seat around your table and sightlines."],
          list: ["Seat-by-seat layout and screen sizes", "2D and 3D drawings on request"],
        },
        {
          variant: "light",
          icon: I.table,
          title: "Furniture coordination",
          dim: "",
          text: ["We give your joiner or furniture supplier the cut-out sizes, clearances and cable paths before the table is built or modified."],
          list: ["Cut-out and depth details", "Power and data routes", "Finish matched to the tabletop"],
        },
        {
          variant: "light",
          icon: I.route,
          title: "Installation and integration",
          dim: "",
          text: ["We mount the lifts, run the cabling and connect each screen to your sources, switching and room control."],
          list: ["Mounting and cable management", "Video distribution to each seat", "Control system programming", "Testing of each lift and source"],
        },
        {
          variant: "light",
          icon: I.refresh,
          title: "Support and AV AMC",
          dim: "",
          text: ["Moving parts need care. Our AV maintenance contract keeps lifts, screens and controls checked and working."],
          links: [{ text: "AV maintenance contract", href: "/av-annual-maintenance-contract" }],
          list: ["Preventive visits with mechanism and control checks", "Fault response for AMC clients"],
        },
      ],
    },
    // 3
    {
      id: "process",
      type: "stepTabs",
      head: {
        tag: "How it works",
        heading: "How We Deliver\nYour Retractable Monitors",
        highlightLast: 3,
        subhead: "You approve the layout and the table details before anything is ordered or cut.",
      },
      items: [
        { title: "Site visit and brief", text: "We look at the room, the table (or its design), the seating plan and the AV you already have, and agree how the screens will be used.", receive: { label: "You receive", text: "A short brief covering seats, sources, control and finish" } },
        { title: "Layout and drawings", text: "We select the monitor type and size for each position and check sightlines to each other, the wall display and the camera.", receive: { label: "You receive", text: "Layout, product list and quotation, with 2D or 3D drawings on request" } },
        { title: "Furniture coordination and supply", text: "We share cut-out, clearance and cable details with your furniture maker, then supply the monitors and lifts.", receive: { label: "You receive", text: "Table details your joiner can build to, and the equipment on site" } },
        { title: "Installation and programming", text: "Our installation team mounts and cables the lifts. Our programming team then links them to switching, video conferencing and room control.", receive: { label: "You receive", text: "Screens that rise, show the right source and respond to the room controls" } },
        { title: "Testing and handover", text: "We test every lift, screen and control path, show your team how the room works, and hand over the documentation.", receive: { label: "You receive", text: "A tested room, user walkthrough and as-built documents" } },
      ],
    },
    // 4
    {
      id: "features",
      type: "grid",
      head: {
        tag: "Features",
        heading: "What a Motorized\nPop-Up Monitor Can Do",
        highlightLast: 4,
        subhead: "Motorized pop-up monitors share a few basics. Other features depend on the product and on how the room is designed.",
      },
      columns: 3,
      items: [
        { icon: I.tilt, title: "Quiet motorized lift and tilt", description: "The screen rises and angles itself towards the user as one quiet movement.", badge: { text: "Most motorized models", ...MOST } },
        { icon: I.table, title: "Level with the table when closed", description: "Lowered, the monitor sits level with the tabletop. On vertical models only a slim strip shows, and some lids can be finished to match the table.", badge: { text: "Every motorized model", ...MOST } },
        { icon: I.touch, title: "One-touch, remote or room control", description: "Raise screens one at a time from a sensor, or all together from a remote or the room's control panel.", badge: { text: "Depends on model", ...DEPENDS } },
        { icon: I.layers, title: "Shared or individual content", description: "Show the same presentation at every seat, or let each seat view its own source.", badge: { text: "Depends on room design", ...DEPENDS } },
        { icon: I.power, title: "Power saving when lowered", description: "Many models switch the screen off or to standby when it retracts.", badge: { text: "Depends on model", ...DEPENDS } },
        { icon: I.shield, title: "Touch screens and safety stops", description: "Touch displays, cameras and obstacle detection are available on selected ranges.", badge: { text: "Depends on model", ...DEPENDS } },
      ],
    },
    // 5
    {
      id: "why-gs-it",
      type: "overview",
      head: {
        tag: "Why GS IT",
        heading: "One Partner\nfor the Whole Room",
        highlightLast: 4,
        subhead: "Retractable monitors rarely stand alone. They share a table with microphones, cabling and controls, and a room with cameras and displays.",
      },
      layout: "row",
      tiles: [
        { variant: "dark", icon: I.shield, title: "Certified AV engineers", dim: "", text: ["Our AV team includes AVIXA CTS and ANP holders, Certified Crestron Programmers and AMX Certified Experts."] },
        {
          variant: "light",
          icon: I.route,
          title: "The rest of the room, too",
          dim: "",
          text: ["We also deliver video conferencing, conference audio and complete boardroom AV, so the screens, microphones and camera can run from one control panel, with one team to call for support."],
          links: [
            { text: "video conferencing", href: "/video-conferencing-solutions" },
            { text: "conference audio", href: "/audio-video-solutions" },
            { text: "boardroom AV", href: "/boardroom-av-solutions" },
          ],
        },
        { variant: "light", icon: I.users, title: "Specialists at each stage", dim: "", text: ["Design, installation, programming and support are handled by dedicated teams."] },
        { variant: "light", icon: I.pin, title: "Dubai-based team", dim: "", text: ["Our engineers work from SIT Tower, Dubai Silicon Oasis, and on site across the UAE, with remote support available 24/7."] },
      ],
    },
    // 6
    {
      id: "faq",
      type: "faq",
      head: {
        tag: "FAQs",
        heading: "Frequently Asked\nQuestions",
        highlightLast: 1,
        subhead: "",
      },
      left: 4,
      items: [
        { question: "What is a retractable monitor?", answer: "A retractable monitor is a screen built into a table or desk that rises for use and lowers out of sight when it is not needed. Most are motorized and controlled by a button, a remote or the room control system. GS IT supplies and installs retractable monitor systems for boardrooms and meeting rooms in Dubai." },
        { question: "How does a motorized pop-up monitor work?", answer: "An electric lift under the table raises the screen through a slot, then tilts it to a viewing angle. A second press lowers it until it sits flush with the tabletop. Control can come from a sensor on the unit, a remote or the room control system, and many models switch the screen off when lowered." },
        { question: "Should I choose a pop-up or a flip-up retractable monitor?", answer: "Choose a vertical pop-up when the table has enough depth underneath and you want the slimmest visible strip. Choose a flip-up when the tabletop is thick, or when frames and drawers limit the space below. We confirm which type fits after checking your table on site." },
        { question: "Can retractable monitors be fitted into an existing conference table?", answer: "Often, yes. It depends on the tabletop thickness, the space and frame underneath, and whether power and cables can reach each seat. We check the table first. If it cannot take a lift safely, we recommend a different model or work with your furniture maker on a modified top." },
        { question: "What does a retractable monitor need under the table?", answer: "Each lift needs clear depth for its mechanism, a power supply and a cable path for video and control. Vertical models need the most depth, roughly the height of the screen. We plan these routes with your furniture maker before the table is built or cut." },
        { question: "Can retractable monitors work with video conferencing and room control?", answer: "Yes. Each screen can show a laptop, the meeting room PC or the video call, and the lifts can be raised and lowered from a control panel together with lighting and the camera. How far this goes depends on the monitor models and the control system in the room." },
        { question: "How long does a retractable monitor installation take?", answer: "It depends on the number of seats, whether the table is new or existing, and how much integration the room needs. Table work usually sets the pace. We agree the schedule in the quotation and plan on-site work around your office hours where needed." },
        { question: "Does GS IT maintain retractable monitors after installation?", answer: "Yes. Our AV annual maintenance contract covers preventive visits, checks on lifts, screens and controls, and fault response. Regular inspection catches wear on lifts and hinges early, so we recommend starting the contract at handover, on the day the room goes live. Remote support is available 24/7." },
      ],
      related: {
        label: "Related",
        links: [
          { text: "AV solutions", href: "/audio-video-solutions" },
          { text: "Meeting room solutions", href: "/meeting-room-solutions" },
          { text: "Boardroom AV", href: "/boardroom-av-solutions" },
          { text: "Video conferencing", href: "/video-conferencing-solutions" },
          { text: "AV installation & integration", href: "/av-installation-and-integration" },
          { text: "AV maintenance contract", href: "/av-annual-maintenance-contract" },
        ],
      },
    },
  ],
  contact: {
    tag: "Retractable monitor quote",
    heading: "Planning a Room With\nRetractable Monitors?",
    highlightLast: 2,
    text: "Send us the table size, the number of seats and a photo or drawing of the room. An AV engineer will reply with suitable models and a quotation.",
    steps: [
      { title: "Share your room", text: "Use the form, or send a drawing of the table." },
      { title: "We visit and advise", text: "We check the table, seats and existing AV." },
      { title: "You receive options", text: "Monitor types, layout and an itemised quote." },
    ],
    image: `${IMG}/retractable-monitor.jpg`,
    contacts: CONTACTS,
    formId: QUOTE.slice(1),
    formTitle: "Request a Retractable Monitor Quote",
    formSub: "Fields marked * are required.",
    select: {
      name: "service",
      label: "What do you need?",
      empty: "Select an option",
      options: [
        { label: "Monitors for a new table", value: "Retractable monitors for a new table" },
        { label: "Monitors for an existing table", value: "Retractable monitors for an existing table" },
        { label: "Council or committee chamber", value: "Retractable monitors for a council or committee chamber" },
        { label: "Replace or upgrade existing monitors", value: "Replace or upgrade retractable monitors" },
        { label: "Maintenance or repair", value: "Retractable monitor maintenance or repair" },
        "Other",
      ],
    },
    engineer: "AV engineer",
    messageLabel: "Tell us about your room",
    submit: "Request a Quote",
  },
  jsonLd: [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Audio Visual Solutions", item: `${SITE}/audio-video-solutions` },
        { "@type": "ListItem", position: 3, name: "Retractable Monitor Systems", item: URL },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Retractable Monitor Dubai | Pop-Up Monitor Systems | GS IT",
      description: "Retractable monitor systems in Dubai for boardrooms and council chambers. GS IT designs, installs and integrates motorized pop-up monitors. Get a quote.",
      inLanguage: "en",
      primaryImageOfPage: { "@type": "ImageObject", url: `${SITE}${IMG}/retractable-monitor.jpg` },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
      mainEntity: { "@id": `${URL}#service` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Retractable Monitor Systems in Dubai",
      serviceType: "Retractable monitor design, supply, installation, integration and maintenance",
      description: "Design, furniture coordination, supply, installation, control integration and maintenance of motorized retractable monitors for boardrooms, council chambers and offices in Dubai.",
      url: URL,
      image: `${SITE}${IMG}/retractable-monitor.jpg`,
      provider: {
        "@type": "Organization",
        name: "GS IT",
        legalName: "Global Surf IT Infrastructure",
        url: `${SITE}/`,
        telephone: contactData.phone,
        email: "hello@gs-it.ae",
        address: { "@type": "PostalAddress", streetAddress: "SIT Tower, Dubai Silicon Oasis", postOfficeBoxNumber: "13653", addressLocality: "Dubai", addressCountry: "AE" },
      },
      areaServed: { "@type": "City", name: "Dubai", containedInPlace: { "@type": "Country", name: "United Arab Emirates" } },
      audience: { "@type": "BusinessAudience", name: "Businesses and organisations in Dubai and the UAE" },
      isRelatedTo: [
        { "@type": "Service", name: "Boardroom AV Solutions", url: `${SITE}/boardroom-av-solutions` },
        { "@type": "Service", name: "Meeting Room Solutions", url: `${SITE}/meeting-room-solutions` },
        { "@type": "Service", name: "AV Annual Maintenance Contract", url: `${SITE}/av-annual-maintenance-contract` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [],
    },
  ],
};

// "What decides the right model" (planning factors): a section of its own, rendered by PlanningFactors
export const planningFactors: PlanningFactorsData = {
  id: "planning",
  head: {
    tag: "Planning your retractable monitors",
    heading: "What Decides\nthe Right Model",
    highlightLast: 3,
    subhead: "Six things shape the choice. We check each one on the site visit, so the table and the screens fit first time.",
  },
  items: [
    { title: "Table thickness and depth below", text: "Vertical lifts need space under the table for the full screen height. Flip-up models need far less." },
    { title: "Screen size and viewing distance", text: "Seat depth and reading distance set the screen size, from compact delegate screens to larger desk displays." },
    { title: "Seats per screen", text: "One screen per person, one shared between two, or a rotatable screen that turns towards facing seats." },
    { title: "Power and cable routes", text: "Each lift needs power and video. Paths through table legs, floor boxes or raised floors are planned early." },
    { title: "Control and integration", text: "Stand-alone buttons, a remote, or full control from the room system alongside lighting and video conferencing." },
    { title: "Finish and new or existing table", text: "New tables can be designed around the lifts. Existing tables can often be adapted once we have checked their structure." },
  ],
};
