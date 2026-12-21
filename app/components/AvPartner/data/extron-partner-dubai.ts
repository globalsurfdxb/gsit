import { portfolioData } from "@/app/components/common/data";
import type { AvPartnerData } from "../types";
import { ctaPhone, ctaEmail } from "../shared";

const IMG = "/assets/images/extron";

// Generated from the Jabra / Extron / AVer partner pages handoff: pages/extron-partner-dubai.html
export const extronPartner: AvPartnerData = {
  slug: "extron-partner-dubai",
  seo: {
    title: "Extron Partner Dubai | AV Switching and Control | GS IT",
    description: "GS IT is an Extron partner in Dubai. We design, install, program and support Extron switching, control, audio and AV over IP. Talk to an AV engineer.",
    image: `${IMG}/extron-partner-dubai-mob-banner.jpeg`, // share image = mobile banner (JPEG copy of mob-extron-hero.webp)
    imageAlt: "Extron room booking touchpanel showing Available on the wall outside a meeting room",
    imageWidth: 920,
    imageHeight: 765,
    imageType: "image/jpeg",
  },
  bannerOverlay: true, // dark fade behind the white copy: the hero is a full bright room photo
  bannerData: {
    tag: "Extron partner in Dubai",
    heading: "Extron partner in Dubai\n for AV that just works",
    highlightLast: 5,
    description: "GS IT is an Extron partner in Dubai. We design, supply, install and program Extron switching, control, audio and AV over IP, so your meeting rooms, classrooms and boardrooms across the UAE behave the same way every time someone walks in.",
    backgroundImage: `${IMG}/extron-hero.webp`,
    mobbanner: `${IMG}/mob-extron-hero.webp`,
    buttons: [
      { text: "Explore the range", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
      { text: "Talk to an AV engineer", icon: "", bgButton: "bg-white", dark: false, href: "#start" },
    ],
    points: [
      { value: "4K", desc: "Signal switching and distribution" },
      { value: "NAV Pro", desc: "AV over IP on your network" },
      { value: "1 panel", desc: "To run the whole room" },
      { value: "10 min", desc: "AMC critical response, remote" },
    ],
  },
  whyData: {
    tag: "Why Extron",
    heading: "The layer behind the room\n that nobody should notice",
    highlightLast: 4,
    subhead: "",
    layout: "five",
    data: [
      {
        variant: "dark",
        big: "1",
        title: "Ecosystem for the room",
        dim: "",
        text: [
          "Switching, control, audio and AV over IP from one maker, designed to work together and supported as one system.",
        ],
      },
      {
        variant: "light",
        title: "Built for installed AV",
        dim: "",
        text: [
          "Extron products are designed to sit in racks, ceilings and furniture for years of daily use.",
        ],
      },
      {
        variant: "light",
        title: "AV over IP for IT teams",
        dim: "",
        text: [
          "NAV Pro sends 4K video over standard network switches, with management your IT team recognises.",
        ],
      },
      {
        variant: "light",
        title: "Control people can use",
        dim: "",
        text: [
          "TouchLink Pro touchpanels give every room the same simple layout, so users never relearn a room.",
        ],
      },
      {
        variant: "light",
        title: "Scales room by room",
        dim: "",
        text: [
          "Start with one boardroom and extend the same design to every floor or campus building.",
        ],
      },
    ],
  },
  rangeData: {
    tag: "Extron product range",
    heading: "Extron switching, control\n and AV over IP",
    highlightLast: 4,
    subhead: "The Extron control systems, switchers, audio and AV over IP we design and install, from one meeting room to a full campus.",
    imageFit: "contain",
    data: [
      {
        split: { title: "Meeting rooms and classrooms", text: "Single-room systems" },
        image: `${IMG}/extron-switching.webp`,
        alt: "Extron DTP3 IN2004 presentation switcher",
        title: "Switching and signal extension",
        lead: "Get every laptop, camera and source onto the right screen, over the distances real buildings need.",
        categories: [
          {
            title: "DTP3 CrossPoint and IN series",
            text: "Presentation and matrix switchers that combine sources and send them to displays.",
          },
          { title: "DTP3 extension", text: "Sends video, audio and control up to 100 m over shielded CAT 6A cable." },
          { title: "XTP Systems", text: "Fibre and twisted-pair signal distribution for larger and longer runs." },
        ],
      },
      {
        image: `${IMG}/extron-control.webp`,
        alt: "Extron TouchLink Pro 1035 touchpanel",
        title: "Control and collaboration",
        lead: "One touch to start a meeting, share content or switch the room off.",
        categories: [
          { title: "IP Link Pro xi processors", text: "Secure control processors that run lights, displays, cameras and audio." },
          { title: "TouchLink Pro 35 Series", text: "Touchpanels with IPS displays and browser-based design, in several sizes." },
          { title: "ShareLink Pro 2500", text: "Wireless presentation and collaboration for BYOD content sharing." },
        ],
      },
      {
        split: { title: "Building-wide AV", text: "Multi-room, campus and venue systems" },
        image: `${IMG}/extron-nav.webp`,
        alt: "Extron NAV E 121 AV over IP encoder",
        title: "AV over IP and streaming",
        lead: "Distribute and record video across floors and buildings on your network.",
        categories: [
          {
            title: "NAV Pro AV over IP",
            text: "Low-latency 4K distribution and switching over Ethernet, designed for the enterprise network.",
          },
          {
            title: "NAV E 121 and NAV E 111 DTP3",
            text: "Compact encoders for HDMI sources, and for bringing DTP3 signals onto NAV.",
          },
          { title: "SMP streaming media processors", text: "Stream and record presentations and lectures." },
        ],
      },
      {
        image: `${IMG}/extron-audio.webp`,
        alt: "Extron DMP 128 Plus audio processors",
        title: "Audio and architectural",
        lead: "Clear speech in the room and tidy connectivity in the furniture.",
        categories: [
          { title: "DMP 128 Plus", text: "Digital audio processor for mixing, echo cancellation and routing." },
          { title: "VoiceLift Pro", text: "Microphone systems that lift the presenter's voice in classrooms and halls." },
          {
            title: "Architectural connectivity",
            text: "Cable cubbies and PoleVault Digital and WallVault Digital systems for tables and walls.",
          },
        ],
      },
    ],
    platforms: {
      strong: "Works with",
      text: "the platforms and systems you already run.",
      chips: [
        "Microsoft Teams Rooms",
        "Zoom Rooms",
        "Dante and AES67 audio",
        "Your network switches",
        "Third-party displays and cameras",
      ],
    },
  },
  servicesData: {
    tag: "What GS IT delivers",
    heading: "Extron integration in Dubai,\n from design to support",
    highlightLast: 4,
    subhead: "",
    data: [
      {
        icon: "ClipboardList",
        title: "Survey and design",
        description: "We map sources, displays, cable routes and network for each room, with 2D and 3D drawings on request.",
      },
      {
        icon: "PackageCheck",
        title: "Supply and installation",
        description: "We supply current Extron products. AV installers rack, mount and cable the system. See our AV installation service.",
        links: [
          { text: "AV installation service", href: "/av-installation-and-integration" },
        ],
      },
      {
        icon: "Wrench",
        title: "Control programming",
        description: "Dedicated AV programmers build the touchpanel interface and control logic, then test every function with you.",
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
    tag: "Extron characteristics",
    heading: "Reliable AV\n your IT team can manage",
    highlightLast: 5,
    subhead: "",
    data: [
      {
        icon: "<rect x=\"9\" y=\"2\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"2\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><rect x=\"16\" y=\"17\" width=\"6\" height=\"5\" rx=\"1\"/><path d=\"M12 7v5M5 17v-3h14v3\"/>",
        title: "Network ready",
        description: "NAV Pro and IP control run on standard enterprise network infrastructure.",
      },
      {
        icon: "<rect x=\"4\" y=\"10\" width=\"16\" height=\"11\" rx=\"2\"/><path d=\"M8 10V7a4 4 0 0 1 8 0v3\"/>",
        title: "Secure control",
        description: "IP Link Pro xi processors are built with network security in mind.",
      },
      {
        icon: "<rect x=\"3\" y=\"4\" width=\"18\" height=\"13\" rx=\"2\"/><path d=\"M8 21h8M12 17v4\"/>",
        title: "Consistent rooms",
        description: "The same touchpanel layout in every room means less training and fewer calls.",
      },
      {
        icon: "<path d=\"M3 7l9-4 9 4-9 4-9-4z\"/><path d=\"M3 7v10l9 4 9-4V7\"/><path d=\"M12 11v10\"/>",
        title: "Flexible extension",
        description: "DTP3 and XTP carry 4K signals between rooms, racks and floors.",
      },
      {
        icon: "<path d=\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>",
        title: "Clear speech",
        description: "DMP and VoiceLift Pro audio keep presenters and remote attendees easy to hear.",
      },
      {
        icon: "<path d=\"M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4 4 0 0 1 0 9z\"/>",
        title: "Remote oversight",
        description: "Networked devices can be monitored and updated without a site visit.",
      },
    ],
  },
  whyGsitData: {
    tag: "Why GS IT",
    heading: "One partner.\n Every layer of your IT.",
    highlightLast: 5,
    subhead: "An Extron system ties together displays, audio, cameras, network and control. We look after every layer, so a fault has one owner.",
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
    heading: "Extron systems\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is GS IT an Extron partner in Dubai?",
        answer: "Yes. GS IT is an Extron partner in Dubai. We design, supply, install, program and support Extron switching, control, audio and AV over IP across the UAE, from a single boardroom to a full campus, and one team stays accountable after go-live.",
      },
      {
        question: "Can I buy Extron products from GS IT?",
        answer: "Yes. As an Extron supplier in Dubai, we supply current Extron products on their own or as part of a full system. We recommend a short design review first, so switching, cabling and control match your rooms and the sources you use.",
      },
      {
        question: "Who programs the Extron control system?",
        answer: "Dedicated AV programmers at GS IT build the touchpanel interface and control logic, separate from the installation team. We test every button with you before handover and keep the source files for future changes.",
      },
      {
        question: "What is Extron AV over IP (NAV Pro)?",
        answer: "Extron NAV Pro sends low-latency 4K video and audio over a standard Ethernet network instead of dedicated AV cabling. It suits multi-room buildings, campuses and signage, and we plan it together with your network team.",
      },
      {
        question: "Can Extron work with Microsoft Teams Rooms and Zoom?",
        answer: "Yes. Extron switching, audio and control integrate with Teams Rooms and Zoom Rooms systems. We design the room so the meeting platform, cameras and microphones work together from one touchpanel.",
      },
      {
        question: "Do you support Extron systems after installation?",
        answer: "Yes. We provide user handover, documentation, firmware updates and ongoing maintenance. Clients on a GS IT AMC get a 10-minute remote response on critical issues, handled by engineers who know your system.",
      },
    ],
  },
  ctaData: {
    tag: "Get started",
    heading: "Plan your Extron system\n with an AV engineer",
    highlightLast: 4,
    steps: [
      "Tell us which rooms or spaces you have and how they are used.",
      "We survey the site and design the system, with drawings on request.",
      "You get a clear proposal. Work starts only when you agree.",
    ],
    backgroundImage: `${IMG}/extron-partner-dubai-cta-banner.webp`, // was a plain dark band
    imageAlt: "",
    button: { text: "Talk to an AV engineer", href: "/contact-it-services-dubai" },
    phone: ctaPhone,
    email: ctaEmail,
  },
  footNote: "Extron, NAV, TouchLink, ShareLink, IP Link, DTP3, XTP, VoiceLift, PoleVault and WallVault are trademarks of RGB Systems, Inc. Other names are trademarks of their respective owners.",
};
