import { portfolioData } from "@/app/components/common/data";
import type { AvPartnerData } from "../types";
import { ctaPhone, ctaEmail } from "../shared";

const IMG = "/assets/images/jabra";

// Generated from the Jabra / Extron / AVer partner pages handoff: pages/jabra-partner-dubai.html
export const jabraPartner: AvPartnerData = {
  slug: "jabra-partner-dubai",
  seo: {
    title: "Jabra Partner Dubai | PanaCast Video Bars UAE | GS IT",
    description: "GS IT is a Jabra partner in Dubai. We supply, install and support Jabra PanaCast video bars for huddle rooms to boardrooms. Talk to an AV engineer today.",
    image: `${IMG}/jabra-hero.webp`,
    imageAlt: "Meeting pod with a Jabra PanaCast 40 VBS video bar",
  },
  bannerOverlay: true,
  bannerData: {
    tag: "Jabra partner in Dubai",
    heading: "Jabra partner in Dubai\n for PanaCast meeting rooms",
    highlightLast: 4,
    description: "GS IT is a Jabra partner in Dubai. We supply, install and support Jabra PanaCast video bars, so every meeting room in your UAE offices, from a two-person huddle space to a large boardroom, starts on time and keeps everyone in view.",
    backgroundImage: `${IMG}/jabra-hero.webp`,
    mobbanner: `${IMG}/jabra-hero.webp`,
    buttons: [
      { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
      { text: "Talk to an AV engineer", icon: "", bgButton: "bg-white", dark: false, href: "#start" },
    ],
    points: [
      { value: "180°", desc: "Panoramic view on most PanaCast bars" },
      { value: "Teams + Zoom", desc: "Certified meeting platforms" },
      { value: "1 to 5", desc: "Cameras per room with Room Kits" },
      { value: "10 min", desc: "AMC critical response, remote" },
    ],
  },
  whyData: {
    tag: "Why Jabra",
    heading: "Video that fits the room,\n not the other way round",
    highlightLast: 5,
    subhead: "",
    layout: "five",
    data: [
      {
        variant: "dark",
        big: "180°",
        title: "Everyone in frame",
        dim: "",
        text: [
          "A panoramic field of view lets you push the table to the wall and still see every face, including people sitting right next to the screen.",
        ],
      },
      {
        variant: "light",
        title: "No room PC to manage",
        dim: "",
        text: [
          "PanaCast VBS models run Microsoft Teams Rooms or Zoom Rooms on board, so there is one device to install, secure and update.",
        ],
      },
      {
        variant: "light",
        title: "Plug in and meet",
        dim: "",
        text: [
          "USB bars such as the PanaCast U30 and PanaCast 50 work with the laptop your team brings, over a single cable.",
        ],
      },
      {
        variant: "light",
        title: "Grows with the room",
        dim: "",
        text: [
          "PanaCast 55 VBS Room Kits add cameras and SpeakerMic audio later, without replacing the bar.",
        ],
      },
      {
        variant: "light",
        title: "Managed at scale",
        dim: "",
        text: [
          "Jabra Plus lets your IT team update and monitor every Jabra room from one place.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "Jabra product range",
    heading: "Jabra PanaCast video bars\n for every size of room",
    highlightLast: 5,
    subhead: "Every Jabra video bar we supply in the UAE, grouped by room size, from BYOD huddle spaces to multi-camera boardrooms.",
    imageFit: "contain",
    data: [
      {
        split: { title: "Small rooms and huddle spaces", text: "Two to six people, BYOD or dedicated rooms" },
        image: `${IMG}/jabra-panacast-small-rooms.webp`,
        alt: "Jabra PanaCast 40 VBS video bar with Jabra Control touch controller",
        title: "Small meeting rooms",
        lead: "Compact bars for the rooms you book most. Choose USB for bring-your-own-laptop meetings, or an all-in-one bar for a dedicated Teams or Zoom room.",
        categories: [
          {
            title: "PanaCast U30",
            text: "USB-C video bar for huddle rooms of up to 6 people, with a 120° field of view and built-in audio.",
          },
          {
            title: "PanaCast 40 VBS",
            text: "All-in-one Android bar for Teams Rooms and Zoom Rooms. 180° view, rooms up to 4.5 m x 4.5 m, touch controller included.",
          },
          {
            title: "PanaCast 50",
            text: "USB video bar with three 13 MP cameras stitched into a 180° panoramic 4K view, for BYOD rooms that need more reach.",
          },
        ],
      },
      {
        split: { title: "Medium and large rooms", text: "Boardrooms and multi-camera spaces" },
        image: `${IMG}/jabra-panacast-large-rooms.webp`,
        alt: "Jabra PanaCast 50 VBS video bar with table stand and touch controller",
        title: "Meeting rooms and boardrooms",
        lead: "Native Teams and Zoom rooms for bigger tables, with options to add cameras and microphones as the room grows.",
        categories: [
          {
            title: "PanaCast 50 VBS",
            text: "All-in-one version of the PanaCast 50 for Teams Rooms and Zoom Rooms, with the PanaCast Control touch controller.",
          },
          {
            title: "PanaCast 55 VBS",
            text: "180° video bar built for mid-size to large rooms, with ports for extra cameras and audio extensions.",
          },
          {
            title: "PanaCast Room Kits",
            text: "PanaCast 55 VBS with one, three or five cameras (Jabra Cams) and PanaCast SpeakerMic for wider audio coverage.",
          },
        ],
      },
      {
        image: `${IMG}/jabra-plus-management.webp`,
        alt: "Jabra Control touch controller for PanaCast meeting rooms",
        title: "Control and management",
        lead: "The tools that keep a fleet of rooms consistent once they are live.",
        categories: [
          { title: "Jabra Control", text: "Touch controller to start, join and manage meetings from the table." },
          { title: "Jabra Plus", text: "Cloud platform to update, configure and monitor Jabra video devices remotely." },
          { title: "Mounting and accessories", text: "Wall, display and table mounts to fit the bar to your room layout." },
        ],
      },
    ],
    platforms: {
      strong: "Works with",
      text: "the platforms and systems you already run.",
      chips: [
        "Microsoft Teams Rooms",
        "Zoom Rooms",
        "BYOD laptops over USB",
        "Your existing displays",
        "Jabra Plus",
      ],
    },
  },
  servicesData: {
    tag: "What GS IT delivers",
    heading: "Jabra rooms in Dubai,\n from survey to support",
    highlightLast: 4,
    subhead: "",
    data: [
      {
        icon: "ClipboardList",
        title: "Room survey",
        description: "We check room size, seating, glass walls, display position and network before choosing a bar.",
      },
      {
        icon: "PackageCheck",
        title: "Supply and design",
        description: "We supply current Jabra PanaCast models sized to each room, with 2D and 3D drawings on request.",
      },
      {
        icon: "Wrench",
        title: "Installation and setup",
        description: "AV installers mount the bar and display. Our engineers provision Teams or Zoom and set up framing. See our AV installation service.",
        links: [
          { text: "AV installation service", href: "/av-installation-and-integration" },
        ],
      },
      {
        icon: "Headphones",
        title: "Support after go-live",
        description: "Firmware updates, user handover and a 10-minute remote response on critical issues for clients on our AV maintenance contract.",
        links: [
          { text: "AV maintenance contract", href: "/av-annual-maintenance-contract" },
        ],
      },
    ],
    related: {
      text: "Planning a wider AV project? See our audio video solutions in Dubai.",
      links: [
        { text: "audio video solutions in Dubai", href: "/audio-video-solutions" },
      ],
    },
  },
  traitsData: {
    tag: "Jabra characteristics",
    heading: "Meeting room video\n built for hybrid teams",
    highlightLast: 4,
    subhead: "",
    data: [
      {
        icon: "<rect x=\"3\" y=\"6\" width=\"13\" height=\"12\" rx=\"2\"/><path d=\"M16 10l5-3v10l-5-3\"/>",
        title: "Talker focus",
        description: "Virtual Director uses AI video and audio to frame whoever is speaking.",
      },
      {
        icon: "<path d=\"M12 3v3M12 18v3M3 12h3M18 12h3\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/>",
        title: "Glass-room boundaries",
        description: "Intelligent Meeting Space keeps people outside the glass out of the picture.",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/>",
        title: "Gallery views",
        description: "Dynamic Composition shows close-ups of people in the room plus a full room view.",
      },
      {
        icon: "<path d=\"M5 12l4 4 10-10\"/>",
        title: "Platform certified",
        description: "PanaCast VBS bars are certified for Microsoft Teams Rooms and Zoom Rooms.",
      },
      {
        icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/>",
        title: "Secure by design",
        description: "VBS models run on the Microsoft Device Ecosystem Platform (MDEP).",
      },
      {
        icon: "<path d=\"M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4 4 0 0 1 0 9z\"/>",
        title: "Remote management",
        description: "Jabra Plus updates and monitors every room without a site visit.",
      },
    ],
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One partner.\n Every layer of your IT.",
    highlightLast: 5,
    subhead: "A video room depends on the network, the display, the meeting platform and the acoustics. We look after all four, so a fault has one owner.",
    data: [
      { value: "98%", title: "Client retention", text: "Most clients stay with us after the first project." },
      {
        value: "AVIXA",
        title: "Certified AV engineers",
        text: "Industry-certified AV engineers design and commission your system, with AVIXA CTS and ANP credentials.",
      },
      {
        value: `${portfolioData.employees}+`,
        title: "Specialists in-house",
        text: "Separate teams for AV installation, programming and network.",
      },
    ],
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Jabra PanaCast\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is GS IT a Jabra partner in Dubai?",
        answer: "Yes. GS IT is a Jabra partner in Dubai. We supply, design, install and support Jabra PanaCast video bars across the UAE, from a single huddle room to every meeting room in your building, and one team stays accountable after go-live.",
      },
      {
        question: "Can I buy Jabra PanaCast video bars from GS IT?",
        answer: "Yes. As a Jabra supplier in Dubai, we supply current Jabra PanaCast models on their own or as part of a full room installation. We recommend a quick room survey first, so the bar, display and mounting match the room size and the meeting platform you use.",
      },
      {
        question: "Which Jabra PanaCast bar suits my room?",
        answer: "For huddle rooms of up to 6 people, the PanaCast U30 or PanaCast 40 VBS fits well. Larger rooms suit the PanaCast 50 VBS or PanaCast 55 VBS, and Room Kits add cameras and microphones. We confirm the choice during the site survey.",
      },
      {
        question: "What is the difference between PanaCast USB and VBS models?",
        answer: "USB models such as the PanaCast U30 and PanaCast 50 connect to a laptop or room PC. VBS models run Microsoft Teams Rooms or Zoom Rooms on the bar itself, so there is no separate room PC to buy, secure or maintain.",
      },
      {
        question: "Do Jabra video bars work in glass-walled meeting rooms?",
        answer: "Yes. Intelligent Meeting Space lets you set a virtual boundary, so people walking past the glass are not framed. We set the boundary to your room layout during commissioning.",
      },
      {
        question: "Do you support Jabra systems after installation?",
        answer: "Yes. We provide user handover, documentation, firmware updates and ongoing maintenance. Clients on a GS IT AMC get a 10-minute remote response on critical issues, handled by the team that installed the room.",
      },
    ],
  },
  ctaData: {
    tag: "Get started",
    heading: "Plan your Jabra meeting rooms\n with an AV engineer",
    highlightLast: 4,
    steps: [
      "Tell us which meeting rooms you have and how many people use them.",
      "We survey the site and design the system, with drawings on request.",
      "You get a clear proposal. Work starts only when you agree.",
    ],
    button: { text: "Talk to an AV engineer", href: "/contact-it-services-dubai" },
    phone: ctaPhone,
    email: ctaEmail,
  },
  footNote: "Jabra and PanaCast are trademarks of GN Audio A/S. Microsoft Teams and Zoom are trademarks of their respective owners.",
};
