import { portfolioData } from "@/app/components/common/data";
import type { AvPartnerData } from "../types";
import { ctaPhone, ctaEmail } from "../shared";

const IMG = "/assets/images/aver";

// Generated from the Jabra / Extron / AVer partner pages handoff: pages/aver-partner-dubai.html
export const averPartner: AvPartnerData = {
  slug: "aver-partner-dubai",
  seo: {
    title: "AVer Partner Dubai | PTZ Cameras and Video Bars | GS IT",
    description: "GS IT is an AVer partner in Dubai. We supply, install and support AVer PTZ cameras, video bars and ceiling speakerphones in the UAE. Talk to an engineer.",
    image: `${IMG}/aver-hero.webp`,
    imageAlt: "Meeting room with AVer AI framing on each participant",
  },
  bannerOverlay: true,
  bannerData: {
    tag: "AVer partner in Dubai",
    heading: "AVer partner in Dubai\n for cameras that follow the room",
    highlightLast: 6,
    description: "GS IT is an AVer partner in Dubai. We supply, install and support AVer PTZ cameras, video bars and conferencing audio, so remote attendees see the right person clearly, whether your UAE team meets in a small room, a boardroom or a training hall.",
    backgroundImage: `${IMG}/aver-hero.webp`,
    mobbanner: `${IMG}/aver-hero.webp`,
    buttons: [
      { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
      { text: "Talk to an AV engineer", icon: "", bgButton: "bg-white", dark: false, href: "#start" },
    ],
    points: [
      { value: "PTZ", desc: "Pan, tilt and optical zoom" },
      { value: "AI", desc: "Auto tracking and framing" },
      { value: "USB + IP", desc: "Works with any meeting app" },
      { value: "10 min", desc: "AMC critical response, remote" },
    ],
  },
  whyData: {
    tag: "Why AVer",
    heading: "Camera control\n for rooms of every size",
    highlightLast: 5,
    subhead: "",
    layout: "five",
    data: [
      {
        variant: "dark",
        big: "Zoom",
        title: "Real optical reach",
        dim: "",
        text: [
          "PTZ cameras with optical zoom keep faces sharp at the far end of a long boardroom table or a training hall.",
        ],
      },
      {
        variant: "light",
        title: "Tracking without an operator",
        dim: "",
        text: ["AI auto tracking follows the presenter, so nobody needs to steer the camera."],
      },
      {
        variant: "light",
        title: "Open to your platform",
        dim: "",
        text: [
          "USB cameras and bars work with Teams, Zoom and other meeting apps on the room PC or laptop.",
        ],
      },
      {
        variant: "light",
        title: "Audio that pairs with video",
        dim: "",
        text: ["FONE700 ceiling speakerphones can drive voice tracking with AVer cameras."],
      },
      {
        variant: "light",
        title: "One standard, many rooms",
        dim: "",
        text: [
          "Fit huddle rooms, boardrooms and halls from one range, so every room works the same way.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "AVer product range",
    heading: "AVer PTZ cameras and video bars\n for meeting and training rooms",
    highlightLast: 5,
    subhead: "Every AVer video bar, PTZ camera and speakerphone we supply in the UAE, grouped by the space it suits.",
    imageFit: "contain",
    data: [
      {
        split: { title: "Meeting rooms", text: "Huddle rooms to boardrooms" },
        image: `${IMG}/aver-video-bars.webp`,
        alt: "AVer video bars for meeting rooms",
        title: "Video bars",
        lead: "Camera, microphones and speaker in one bar for quick, tidy rooms.",
        categories: [
          { title: "VB150", text: "All-in-one USB video bar for small rooms." },
          { title: "VB342 Pro and VB350", text: "Dual-lens PTZ video bars for medium and large rooms, with 4K on the VB350." },
          { title: "VB370A", text: "Android-powered dual-lens 4K bar with an 18x PTZ camera for mid to large rooms." },
        ],
      },
      {
        image: `${IMG}/aver-conference-cameras.webp`,
        alt: "AVer PTZ conference cameras",
        title: "Conference cameras and kits",
        lead: "Separate cameras for rooms where the display, audio and camera need different positions.",
        categories: [
          { title: "CAM520 Pro3", text: "USB PTZ conference camera for medium and large rooms." },
          {
            title: "CAM550 and CAM570",
            text: "4K dual-lens cameras with AI. The CAM570 adds audio tracking and up to 36x total zoom.",
          },
          { title: "VC520 Pro3", text: "1080p60 PTZ camera with 12x optical zoom plus a full-duplex speakerphone." },
        ],
      },
      {
        split: { title: "Pro AV and larger spaces", text: "Training rooms, halls and multi-camera rooms" },
        image: `${IMG}/aver-ptz-cameras.webp`,
        alt: "AVer AI auto tracking PTZ cameras",
        title: "PTZ and auto tracking cameras",
        lead: "Broadcast-style cameras for presenters who move, and rooms that need more than one view.",
        categories: [
          { title: "TR535", text: "Dual-lens auto tracking camera, certified for Microsoft Teams." },
          { title: "TR615", text: "AI auto tracking PTZ camera with NDI HX3, certified for Zoom Rooms." },
          { title: "PTZ211 and PTZ231", text: "AI PTZ cameras for meeting rooms, lecture capture and streaming." },
        ],
      },
      {
        image: `${IMG}/aver-audio-control.webp`,
        alt: "AVer FONE speakerphones and ceiling speakerphone",
        title: "Audio and room control",
        lead: "Audio and control that complete the room.",
        categories: [
          { title: "FONE540 and FONE700", text: "Speakerphones. The FONE700 is a ceiling system certified for Microsoft Teams." },
          { title: "CP10 G2", text: "Room controller and scheduler for meeting rooms." },
          {
            title: "HUB30 and UE1",
            text: "BYOM switching so laptops can use the room camera and audio, including with Barco ClickShare.",
          },
        ],
      },
    ],
    platforms: {
      strong: "Works with",
      text: "the platforms and systems you already run.",
      chips: ["Microsoft Teams", "Zoom", "Barco ClickShare", "NDI production systems", "USB and IP control"],
    },
  },
  servicesData: {
    tag: "What GS IT delivers",
    heading: "AVer rooms in Dubai,\n from survey to support",
    highlightLast: 4,
    subhead: "",
    data: [
      {
        icon: "ClipboardList",
        title: "Room survey",
        description: "We check room size, seating, lighting and presenter areas before choosing cameras and audio.",
      },
      {
        icon: "PackageCheck",
        title: "Supply and design",
        description: "We supply current AVer models sized to each room, with 2D and 3D drawings on request.",
      },
      {
        icon: "Wrench",
        title: "Installation and tuning",
        description: "AV installers mount cameras and speakerphones. Engineers set presets, tracking zones and voice tracking. See our AV installation service.",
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
    tag: "AVer characteristics",
    heading: "Camera systems\n that frame the right person",
    highlightLast: 5,
    subhead: "",
    data: [
      {
        icon: "<rect x=\"3\" y=\"6\" width=\"13\" height=\"12\" rx=\"2\"/><path d=\"M16 10l5-3v10l-5-3\"/>",
        title: "Optical PTZ zoom",
        description: "Real optical zoom keeps detail at the back of the room.",
      },
      {
        icon: "<path d=\"M12 3v3M12 18v3M3 12h3M18 12h3\"/><circle cx=\"12\" cy=\"12\" r=\"4\"/>",
        title: "AI auto tracking",
        description: "Cameras follow presenters and frame groups without an operator.",
      },
      {
        icon: "<path d=\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>",
        title: "Voice tracking",
        description: "Paired with FONE700, cameras switch to whoever is speaking.",
      },
      {
        icon: "<path d=\"M5 12l4 4 10-10\"/>",
        title: "Platform certified",
        description: "Selected models are certified for Microsoft Teams or Zoom Rooms.",
      },
      {
        icon: "<rect x=\"9\" y=\"2\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7v5M5 17v-3h14v3\"/>",
        title: "IP and NDI",
        description: "Pro AV cameras stream over the network into production and capture systems.",
      },
      {
        icon: "<path d=\"M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4 4 0 0 1 0 9z\"/>",
        title: "Fleet management",
        description: "AVer software lets IT manage and update devices across rooms.",
      },
    ],
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One partner.\n Every layer of your IT.",
    highlightLast: 5,
    subhead: "A camera system depends on the network, the display, the audio and the meeting platform. We look after all four, so a fault has one owner.",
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
    heading: "AVer cameras\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is GS IT an AVer partner in Dubai?",
        answer: "Yes. GS IT is an AVer partner in Dubai. We supply, design, install and support AVer PTZ cameras, video bars and conferencing audio across the UAE, from a single meeting room to multi-camera training halls, and one team stays accountable after go-live.",
      },
      {
        question: "Can I buy AVer cameras from GS IT?",
        answer: "Yes. As an AVer supplier in Dubai, we supply current AVer cameras, video bars and speakerphones on their own or as part of a full room installation. We recommend a quick room survey first, so the camera, zoom and audio match the room size and the platform you use.",
      },
      {
        question: "Which AVer camera suits my room?",
        answer: "Small rooms suit the VB150 video bar. Medium and large rooms suit the VB350, VB370A or a CAM570 with separate audio. Rooms with a moving presenter suit the TR535 or TR615 auto tracking cameras. We confirm the choice during the site survey.",
      },
      {
        question: "Do AVer cameras work with Microsoft Teams and Zoom?",
        answer: "Yes. AVer USB cameras and video bars work with Teams, Zoom and other meeting apps, and selected models such as the TR535 and FONE700 are certified for Microsoft Teams. The TR615 is certified for Zoom Rooms.",
      },
      {
        question: "Can AVer cameras track the person speaking?",
        answer: "Yes. AI auto tracking cameras follow a presenter, and the FONE700 ceiling speakerphone can drive voice tracking so the camera switches to whoever is talking. We set the zones and presets during commissioning.",
      },
      {
        question: "Do you support AVer systems after installation?",
        answer: "Yes. We provide user handover, documentation, firmware updates and ongoing maintenance. Clients on a GS IT AMC get a 10-minute remote response on critical issues, handled by the team that installed the room.",
      },
    ],
  },
  ctaData: {
    tag: "Get started",
    heading: "Plan your AVer meeting rooms\n with an AV engineer",
    highlightLast: 4,
    steps: [
      "Tell us which rooms or spaces you have and how they are used.",
      "We survey the site and design the system, with drawings on request.",
      "You get a clear proposal. Work starts only when you agree.",
    ],
    button: { text: "Talk to an AV engineer", href: "/contact-it-services-dubai" },
    phone: ctaPhone,
    email: ctaEmail,
  },
  footNote: "AVer is a trademark of AVer Information Inc. Microsoft Teams, Zoom, Barco ClickShare and NDI are trademarks of their respective owners.",
};
