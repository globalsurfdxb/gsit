import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { BrandPartnerPageData } from "@/app/components/common/BrandPartner/BrandPartnerPage";
import type { BrandPartnerSeo } from "@/app/components/common/BrandPartner/seo";

// Shure partner page (/shure-partner-dubai), from the Shure and Sennheiser handoff
// (ai47-gsit-shure-sennheiser-pages-handoff/pages/shure-partner-dubai.html). Same layout as the QSC partner page.
// No partner status is claimed: "Shure partner in Dubai" only.
const IMG = "/assets/images/shure-partner-dubai";
const CONTACT_URL = "/contact-it-services-dubai";

export const seo: BrandPartnerSeo = {
  url: "/shure-partner-dubai",
  title: "Shure Partner Dubai | Conferencing Microphones | GS IT",
  description:
    "GS IT is a Shure partner in Dubai. We supply, install and support Shure ceiling arrays, room kits and wireless mics across the UAE. Talk to an AV engineer.",
  image: `${IMG}/shure-meeting-room-hero.webp`,
  imageAlt: "Large meeting room with a Shure MXA920 ceiling array microphone and video conferencing displays",
  brand: "Shure",
  breadcrumb: "Shure Partner Dubai",
};

export const pageData: BrandPartnerPageData = {
  bannerData: {
    tag: "Shure partner in Dubai",
    heading: "Shure Partner Dubai\n for meetings where every voice is heard",
    highlightLast: 7,
    description:
      "GS IT is a Shure partner in Dubai for meeting rooms, boardrooms, training rooms and council chambers. We supply, design, install and support Shure conferencing audio across the UAE, from one huddle room to a full campus, and one team stays accountable after go-live.",
    backgroundImage: seo.image,
    mobbanner: `${IMG}/mob-shure-meeting-room-hero.webp`,
    buttons: [
      { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
      { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
    ],
    points: [
      { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
      { value: `${portfolioFormatted.clients}+`, desc: "clients served" },
      { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
      { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
    ],
  },

  overviewData: {
    tag: "Why Shure",
    heading: "Clear speech in every meeting,\n from the ceiling up",
    highlightLast: 4,
    subhead:
      "Remote attendees judge a meeting by what they hear. Shure array microphones pick up every talker in the room without a mic on the table, and keep out noise and echo.",
    data: [
      {
        variant: "photo",
        image: `${IMG}/shure-intellimix-room-kit.webp`,
        alt: "Small meeting room fitted with a Shure IntelliMix Room Kit",
        title: "Rooms ready on day one",
        dim: "Complete Teams and Zoom room kits",
        text: ["IntelliMix Room Kits bundle the ceiling array, processing, touch panel and camera, so a room is ready quickly and set up the same way every time."],
      },
      {
        variant: "light",
        big: "1925",
        title: "Founded in Chicago",
        dim: "100 years in professional audio",
        text: ["The same engineering behind Shure stage microphones now sits in its conferencing arrays, processors and wireless systems."],
      },
      {
        variant: "dark",
        title: "Certified for your meeting platform",
        dim: "Microsoft Teams, Zoom and Cisco",
        text: [
          "Microflex Advance array microphones are certified for use with Microsoft Teams, Zoom, Cisco and other leading platforms.",
          "Your rooms run on the platform your people already use.",
        ],
      },
    ],
  },

  rangeData: {
    tag: "Shure products we supply and install",
    heading: "Shure conferencing audio,\n matched to each room",
    highlightLast: 4,
    subhead: "From a four-seat huddle room to a council chamber. The current Shure range, grouped by the job each product does.",
    imageFit: "contain",
    data: [
      {
        image: `${IMG}/shure-microflex-advance-array-microphones.webp`,
        alt: "Shure Microflex Advance MXA710, MXA310, MXA920, MXA902 and MXA901 array microphones",
        tag: "Microflex Advance",
        title: "Ceiling and table array microphones",
        lead: "Beamforming microphones that cover the whole room from the ceiling, wall or table.",
        categories: [
          { title: "MXA920", text: "Ceiling array that tracks talkers in up to 8 areas and feeds camera tracking." },
          { title: "MXA902", text: "Microphone, loudspeaker and processing in one ceiling unit for small to mid-sized rooms." },
          { title: "MXA901", text: "Conferencing ceiling array for smaller meeting spaces." },
          { title: "MXA710 and MXA310", text: "Linear array for walls and tables, and a compact table array." },
        ],
      },
      {
        image: `${IMG}/shure-intellimix-p300-processor.webp`,
        alt: "Shure IntelliMix P300 audio conferencing processor",
        tag: "IntelliMix",
        title: "Room kits and processing",
        lead: "The processing that removes echo and noise, plus complete kits for Teams and Zoom rooms.",
        categories: [
          { title: "IntelliMix Room Kits", text: "Teams and Zoom room kits with compute, touch panel, MXA902 and camera." },
          { title: "IntelliMix P300", text: "Conferencing processor with echo cancellation and noise reduction for 8 channels." },
          { title: "ANIUSB-MATRIX", text: "Connects networked Shure microphones to the room PC over USB." },
          { title: "MXN5-C Loudspeaker", text: "Networked ceiling loudspeaker powered over the network." },
        ],
      },
      {
        image: `${IMG}/shure-microflex-wireless-next.webp`,
        alt: "Shure Microflex Wireless neXt handheld and bodypack transmitters on a networked charging station",
        tag: "Microflex Wireless",
        title: "Wireless meeting microphones",
        lead: "Wireless boundary, gooseneck and handheld mics for rooms that change layout.",
        categories: [
          { title: "MXW neXt 2", text: "Wireless boundary, gooseneck, handheld and bodypack mics with one access point." },
          { title: "Charging stations", text: "Networked docks keep every transmitter charged and ready for the next meeting." },
        ],
      },
      {
        image: `${IMG}/shure-microflex-complete-wireless.webp`,
        alt: "Shure Microflex Complete Wireless access point, delegate unit and charging station",
        tag: "Discussion and presentation",
        title: "Conference and lecture systems",
        lead: "Delegate and presenter microphones for chambers, auditoriums and training rooms.",
        categories: [
          { title: "Microflex Complete Wireless", text: "Wireless discussion system with delegate and chair units for council chambers." },
          { title: "ULX-D Digital Wireless", text: "Handheld, bodypack and boundary mics for presenters and lecture halls." },
          { title: "Microflex wired mics", text: "Gooseneck and boundary microphones for lecterns and fixed seats." },
        ],
      },
    ],
    platforms: {
      strong: "Works with",
      text: "the meeting platforms, networks and control systems you already run.",
      chips: ["Microsoft Teams Rooms", "Zoom Rooms", "Cisco", "Dante networked audio", "Crestron, Extron and Q-SYS control"],
    },
  },

  servicesData: {
    tag: "What GS IT delivers",
    heading: "Shure integration in Dubai,\n from survey to support",
    highlightLast: 4,
    subhead:
      "Shure conferencing audio runs on your network, so an AV project is also an IT project. One partner handles the supply, the install, the network and the support.",
    data: [
      {
        icon: "ClipboardList",
        title: "Room survey",
        description: "We assess each room's size, ceiling, acoustics, seating and network before choosing a microphone.",
      },
      {
        icon: "PencilRuler",
        title: "Supply and design",
        description:
          "We size arrays, processing and loudspeakers per room and supply current Shure models. 2D and 3D drawings are available on request.",
      },
      {
        icon: "Wrench",
        title: "Installation and tuning",
        description:
          "Dedicated AV installers mount and cable the system. Specialist engineers set coverage zones, echo cancellation and camera tracking. See our AV installation service.",
        links: [{ text: "AV installation service", href: "/av-installation-and-integration" }],
      },
      {
        icon: "Headphones",
        title: "Support after go-live",
        description: "Firmware updates, user handover and a 10-minute remote response on critical issues for clients on our AV maintenance contract.",
        links: [{ text: "AV maintenance contract", href: "/av-annual-maintenance-contract" }],
      },
    ],
    related: {
      text: "Planning a wider AV project? See our audio video solutions in Dubai.",
      links: [{ text: "audio video solutions in Dubai", href: "/audio-video-solutions" }],
    },
  },

  traitsData: {
    tag: "Shure characteristics",
    heading: "Conferencing audio\n built for IT teams",
    highlightLast: 4,
    subhead: "What the Microflex range has in common, from one huddle room to hundreds of rooms across a campus.",
    data: [
      { icon: "Crosshair", title: "Coverage you can steer", description: "Array microphones cover the whole room or specific areas, so you choose where speech is picked up." },
      { icon: "Video", title: "Cameras that follow the talker", description: "Arrays send talker position data to camera control, so remote attendees see who is speaking." },
      {
        icon: "AudioLines",
        title: "No echo, less noise",
        description: "IntelliMix processing, including AI noise reduction, removes echo, noise and room reverb before audio leaves the room.",
      },
      { icon: "Lock", title: "Encrypted audio", description: "AES-256 encryption between Shure devices in the room protects confidential discussions." },
      { icon: "Network", title: "Runs on your network", description: "Dante audio and network power mean fewer cables and a system your IT team can manage." },
      { icon: "MonitorCheck", title: "Remote management", description: "ShureCloud and Shure Designer let you configure, monitor and update rooms remotely." },
    ],
  },

  whyData: {
    tag: "Why GS IT",
    heading: "One partner.\n Every layer of your IT.",
    highlightLast: 5,
    subhead:
      "A Shure room depends on the network, the display, the meeting platform and the room acoustics. We look after all four, so a fault has one owner.",
    data: [
      { value: "98%", title: "Client retention", text: "Most clients stay with us after the first project." },
      {
        value: "AVIXA",
        title: "Certified AV engineers",
        text: "Industry-certified AV engineers design and commission your system, with AVIXA CTS and ANP credentials.",
      },
      { value: `${portfolioData.employees}+`, title: "Specialists in-house", text: "Separate teams for AV installation, programming and network." },
    ],
  },

  faqHeaderData: {
    tag: "FAQs",
    heading: "Shure conferencing\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is GS IT a Shure partner in Dubai?",
        answer:
          "Yes. GS IT is a Shure partner in Dubai. We supply, design, install and support Shure conferencing microphones, processors and wireless systems across the UAE, from a single huddle room to a full campus, and one team stays accountable after go-live.",
      },
      {
        question: "Can I buy Shure products from GS IT?",
        answer:
          "Yes. We supply current Shure conferencing products on their own or as part of a full room installation. We recommend a quick room survey first, so the microphone, processing and loudspeakers match the room size and the meeting platform you use.",
      },
      {
        question: "Which Shure ceiling microphone suits my room?",
        answer:
          "It depends on room size and layout. The MXA902 combines microphone, loudspeaker and processing for small to mid-sized rooms. The MXA920 covers larger rooms and boardrooms with up to 8 talker areas. We confirm coverage during the site survey.",
      },
      {
        question: "Do Shure microphones work with Microsoft Teams and Zoom?",
        answer:
          "Yes. Microflex Advance array microphones are certified for Microsoft Teams, Zoom, Cisco and other leading platforms, and IntelliMix Room Kits are complete Teams and Zoom rooms. Audio connects to the room PC over USB through a processor or network interface.",
      },
      {
        question: "Can Shure microphones control camera tracking?",
        answer:
          "Yes. Shure arrays such as the MXA920 send talker position data to camera control systems, so the camera can switch to whoever is speaking. We set up the coverage areas and camera presets together during commissioning.",
      },
      {
        question: "We have older Shure MXA910 microphones. Can you upgrade them?",
        answer:
          "Yes. The MXA910 is discontinued, and the MXA920 is its current replacement. Many rooms can reuse the existing mounting, network and processing. We audit the room, confirm what can stay and plan the change around your working hours.",
      },
      {
        question: "Do you support Shure systems after installation?",
        answer:
          "Yes. We provide user handover, documentation, firmware updates and ongoing maintenance. Clients on a GS IT AMC get a 10-minute remote response on critical issues, so a fault in a boardroom or training room is picked up quickly by the team that knows the system.",
      },
    ],
  },

  ctaData: {
    tag: "Get started",
    heading: "Plan your Shure meeting rooms\n with an AV engineer",
    highlightLast: 4,
    steps: [
      "Tell us which rooms or spaces you have and how they are used.",
      "We survey the site and design the system, with drawings on request.",
      "You get a clear proposal. Work starts only when you agree.",
    ],
    backgroundImage: `${IMG}/shure-intellimix-p300.webp`,
    button: { text: "Talk to an AV engineer", href: CONTACT_URL },
    phone: { label: "Call us", text: contactData.phone, href: contactData.phoneHref },
    email: { label: "Email us", text: contactData.email, href: contactData.emailHref },
  },

  footNote:
    "Shure, Microflex, MXA, IntelliMix and ULX-D are trademarks of Shure Incorporated. Microsoft Teams, Zoom and Cisco are trademarks of their respective owners.",
};
