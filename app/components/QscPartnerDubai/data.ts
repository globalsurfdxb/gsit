import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { CategoryGroupsData } from "@/app/components/common/Sections/CategoryGroups";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { DarkCtaData } from "@/app/components/common/Sections/DarkCta";

// QSC partner page (/qsc-partner-dubai), from the QSC handoff (ai20-gsit-qsc-pages-handoff/pages/qsc-partner-dubai.html).
// Same layout as the Biamp partner page, without the deployment section. No partner status is claimed: "QSC partner in Dubai" only.
const IMG = "/assets/images/qsc";
const CONTACT_URL = "/contact-it-services-dubai";

export const seo = {
  url: "/qsc-partner-dubai",
  title: "QSC Partner Dubai | Q-SYS and QSC Audio Systems | GS IT",
  description:
    "GS IT is a QSC partner in Dubai. We design, install and support Q-SYS meeting room AV and QSC loudspeakers across the UAE. Talk to an AV engineer today.",
  image: `${IMG}/qsc-k2-series-hero.webp`,
  imageAlt: "QSC K.2 Series powered loudspeakers and stage monitor",
};

export const bannerData: FeatureItem = {
  tag: "QSC partner in Dubai",
  heading: "QSC Partner Dubai\n for networked AV and live sound",
  highlightLast: 6,
  description:
    "GS IT is a QSC partner in Dubai for both sides of the brand: the Q-SYS platform for meeting rooms and buildings, and QSC loudspeakers for halls, venues and events. We design, install, programme and support QSC systems across the UAE, and one team stays accountable after go-live.",
  backgroundImage: seo.image,
  mobbanner: `${IMG}/mob-qsc-k2-hero.webp`,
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
};

export const overviewData: BentoData = {
  tag: "Why QSC",
  heading: "One brand for the boardroom\n and the ballroom",
  highlightLast: 3,
  subhead:
    "QSC covers two jobs most brands split. Q-SYS runs audio, video and control on your network. QSC Audio puts out the sound in halls and at events. One brand means fewer handovers between systems.",
  data: [
    {
      variant: "photo",
      image: `${IMG}/qsc-q-sys-core-processors.webp`,
      alt: "QSC Q-SYS Core processors stacked with a server-class Core",
      title: "Built like IT",
      dim: "Software-based, on standard networks",
      text: ["Q-SYS processing runs as software on Core hardware and uses standard network switches. Your AV is managed and secured like the rest of your IT."],
    },
    {
      variant: "light",
      big: "1968",
      title: "Founded in California",
      dim: "Over 55 years in professional audio",
      text: ["QSC started with power amplifiers. Today the same engineering sits in Q-SYS processors, network amplifiers and loudspeakers."],
    },
    {
      variant: "dark",
      title: "Ready for your meeting platform",
      dim: "Teams, Zoom and Google Meet",
      text: [
        "Q-SYS offers room designs certified for Microsoft Teams Rooms, Zoom Rooms and Google Meet.",
        "Your rooms run on the platform your people already use.",
      ],
    },
  ],
};

export const rangeData: CategoryGroupsData = {
  tag: "QSC products we work with",
  heading: "Q-SYS and QSC Audio,\n matched to each space",
  highlightLast: 4,
  subhead:
    "From one meeting room to a full venue. Both QSC lines, grouped by what each one does, so you can see what your space needs.",
  imageFit: "contain",
  data: [
    {
      split: { title: "Q-SYS platform", text: "Networked audio, video and control for meeting rooms and buildings." },
      image: `${IMG}/qsc-q-sys-core-processors.webp`,
      alt: "QSC Q-SYS Core processors",
      tag: "Processing and control",
      title: "Core processors and control",
      lead: "The brain of every Q-SYS system, from a single room to a campus.",
      categories: [
        { title: "Core Processors", text: "Core Nano and Core 8 Flex for rooms, up to server-class X Class Cores for large sites." },
        { title: "Touch Screen Controllers", text: "TSC Series panels that start meetings and set sources, volume and lighting." },
        { title: "Q-SYS Reflect", text: "Remote monitoring and reporting across every Q-SYS room you run." },
      ],
    },
    {
      image: `${IMG}/qsc-q-sys-nv-series-video-endpoints.webp`,
      alt: "QSC Q-SYS NV-21-HU and NV-32-H network video endpoints with wall plate",
      tag: "Meeting rooms",
      title: "Collaboration and video",
      lead: "Cameras, microphones and video that turn a room into a video meeting space.",
      categories: [
        { title: "NV Series Video Endpoints", text: "HDMI video over the network, with USB bridging to the room PC." },
        { title: "NC Series Cameras", text: "PTZ network cameras for boardrooms, training rooms and halls." },
        { title: "NM-T1 Microphone", text: "Q-SYS tabletop network microphone for meeting tables." },
        { title: "VisionSuite", text: "Automatic camera switching and presenter tracking for larger rooms." },
      ],
    },
    {
      image: `${IMG}/qsc-q-sys-cx-q-8k4-network-amplifier.webp`,
      alt: "QSC Q-SYS CX-Q 8K4 network amplifier",
      tag: "Building-wide audio",
      title: "Networked audio",
      lead: "Speech, paging and background music in every zone, over the same network.",
      categories: [
        { title: "Network Amplifiers", text: "CX-Q and SPA-Q amplifiers that power and monitor loudspeakers over the network." },
        { title: "Loudspeakers", text: "AcousticDesign ceiling and surface models, plus NL Series network loudspeakers." },
        { title: "Audio I/O", text: "QIO expanders and network I/O to bring microphones and sources into the system." },
        { title: "Network Switches", text: "NS Series switches pre-configured for Q-SYS audio, video and control traffic." },
      ],
    },
    {
      split: { title: "QSC Audio", text: "Powered loudspeakers and line arrays for halls, venues and events." },
      image: `${IMG}/qsc-k2-series-loudspeakers.webp`,
      alt: "QSC K.2 Series powered loudspeakers",
      tag: "Halls and events",
      title: "Loudspeakers and line arrays",
      lead: "Clear, powerful sound for ballrooms, auditoriums, worship and events.",
      categories: [
        { title: "K Class", text: "K.2 Series powered speakers, the KC12 column and KS subwoofers." },
        { title: "C Class", text: "CP Series compact speakers, the battery-powered CB10 and CS subwoofers." },
        { title: "L Class", text: "LA108 and LA112 line arrays with LS118 and LS218 subwoofers for larger rooms." },
      ],
    },
  ],
  platforms: {
    strong: "Works with",
    text: "the meeting platforms and networks you already run.",
    chips: ["Microsoft Teams Rooms", "Zoom Rooms", "Google Meet", "USB to any room PC", "Standard network switches"],
  },
};

export const servicesData: ServicesDataType = {
  tag: "What GS IT delivers",
  heading: "Q-SYS integration in Dubai,\n from survey to support",
  highlightLast: 4,
  subhead:
    "Q-SYS runs on your network, so an AV project is also an IT project. One partner handles the design, the install, the network and the support.",
  data: [
    {
      icon: "ClipboardList",
      title: "Site survey",
      description: "We assess each space's size, ceiling, acoustics, network and how each room or zone is used.",
    },
    {
      icon: "PencilRuler",
      title: "System design",
      description: "We size the Core, cameras, microphones and speaker coverage per space. 2D and 3D drawings are available on request.",
    },
    {
      icon: "Wrench",
      title: "Installation and programming",
      description:
        "Dedicated AV installers mount and cable the system. Specialist programmers build the Q-SYS design, user controls and room tuning. See our AV installation and integration service.",
      links: [{ text: "AV installation and integration", href: "/av-installation-and-integration" }],
    },
    {
      icon: "Headphones",
      title: "Support after go-live",
      description: "Firmware updates, user handover and a 10-minute remote response on critical issues for clients on our AV maintenance contract.",
      links: [{ text: "AV maintenance contract", href: "/av-annual-maintenance-contract" }],
    },
  ],
  related: {
    text: "Planning a wider AV project? See our Biamp partner page, JBL partner page and Yealink partner page.",
    links: [
      { text: "Biamp partner page", href: "/biamp-partner-dubai" },
      { text: "JBL partner page", href: "/jbl-partner-dubai" },
      { text: "Yealink partner page", href: "/yealink-partner-dubai" },
    ],
  },
};

export const traitsData: ServicesDataType = {
  tag: "QSC characteristics",
  heading: "Professional AV,\n simple to run every day",
  highlightLast: 5,
  subhead: "What the Q-SYS platform and QSC Audio range have in common, from one meeting room to a multi-zone venue.",
  data: [
    {
      icon: "Layers",
      title: "One platform, every room",
      description: "Audio, video and control share one Q-SYS design, so every room behaves the same and is managed the same way.",
    },
    {
      icon: "MonitorCheck",
      title: "Remote monitoring",
      description: "Q-SYS Reflect reports device health across sites, so faults are seen before a meeting or event starts.",
    },
    {
      icon: "Network",
      title: "Scales without rip-out",
      description: "Rooms and zones are added in software and on the network, so growth rarely means replacing what already works.",
    },
    {
      icon: "Video",
      title: "Cameras that follow the room",
      description: "VisionSuite switches cameras and tracks presenters automatically, so remote attendees see who is speaking.",
    },
    {
      icon: "Speaker",
      title: "Sound sized to the space",
      description: "From the battery-powered CB10 to L Class line arrays, QSC Audio covers a meeting hall to a large venue.",
    },
    {
      icon: "Usb",
      title: "One cable to the room PC",
      description: "NV Series endpoints bridge Q-SYS cameras and audio to the room PC over USB, so any meeting app sees them.",
    },
  ],
};

export const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "One partner.\n Every layer of your IT.",
  highlightLast: 5,
  subhead:
    "A Q-SYS room depends on the network, the display, the meeting platform and the room itself. We look after all four, so a fault has one owner.",
  data: [
    { value: "98%", title: "Client retention", text: "Most clients stay with us after the first project." },
    {
      value: "AVIXA",
      title: "Certified AV engineers",
      text: "Industry-certified AV engineers design and commission your system, with AVIXA CTS and ANP credentials.",
    },
    { value: `${portfolioData.employees}+`, title: "Specialists in-house", text: "Separate teams for AV installation, programming and network." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "QSC and Q-SYS\n questions answered",
  highlightLast: 2,
  faqData: [
    {
      question: "Is GS IT a QSC partner in Dubai?",
      answer:
        "Yes. GS IT is a QSC partner in Dubai. We design, install, programme and support Q-SYS audio, video and control systems and QSC loudspeakers across the UAE, from a single meeting room to a full building or venue, and one team stays accountable after go-live.",
    },
    {
      question: "What is the difference between QSC and Q-SYS?",
      answer:
        "QSC is the company. Q-SYS is its platform for networked audio, video and control in meeting rooms and buildings. QSC Audio is its pro audio line, with K.2 and CP powered loudspeakers, KC12 columns and L Class line arrays. Many sites use both, and we work with both.",
    },
    {
      question: "Does Q-SYS work with Microsoft Teams, Zoom and Google Meet?",
      answer:
        "Yes. Q-SYS offers room designs certified for Microsoft Teams Rooms, Zoom Rooms and Google Meet. Q-SYS cameras and audio connect to the room PC over a single USB cable, so the meeting runs on the platform you already use. We confirm the right design for each room during the survey.",
    },
    {
      question: "Can Q-SYS run audio across a whole building?",
      answer:
        "Yes. Q-SYS runs on standard network switches, so one Core processor can serve meeting rooms, paging and background music across floors. Zones, sources and schedules are managed from one design. We plan the network side with our IT team, so audio traffic is set up correctly from day one.",
    },
    {
      question: "Which QSC loudspeakers suit events and halls?",
      answer:
        "It depends on the space and how often the system moves. K.2 powered speakers suit portable PA and smaller events, the KC12 column suits presenters and speech, and LA108 or LA112 line arrays suit larger halls and ballrooms. We confirm coverage and subwoofer needs during the site survey.",
    },
    {
      question: "Can you work with our existing Q-SYS system?",
      answer:
        "Yes. We audit existing Q-SYS designs, update firmware, reprogramme user controls and extend the system to new rooms. Where an older Core or peripheral limits the system, we recommend the current model that fits and plan the change around your working hours.",
    },
    {
      question: "Do you support QSC systems after installation?",
      answer:
        "Yes. We provide user handover, documentation, firmware updates and ongoing maintenance. Clients on a GS IT AMC get a 10-minute remote response on critical issues, so a fault in a boardroom, hall or lobby is picked up quickly by the team that knows the system.",
    },
  ],
};

export const ctaData: DarkCtaData = {
  tag: "Get started",
  heading: "Plan your QSC system\n with an AV engineer",
  highlightLast: 4,
  steps: [
    "Tell us which rooms or spaces you have and how they are used.",
    "We survey the site and design the system, with drawings on request.",
    "You get a clear proposal. Work starts only when you agree.",
  ],
  backgroundImage: `${IMG}/qsc-k2-series-banner.webp`,
  button: { text: "Talk to an AV engineer", href: CONTACT_URL },
  phone: { label: "Call us", text: contactData.phone, href: contactData.phoneHref },
  email: { label: "Email us", text: contactData.email, href: contactData.emailHref },
};

export const footNote =
  "QSC, Q-SYS and AcousticDesign are trademarks of QSC, LLC. Microsoft Teams, Zoom and Google Meet are trademarks of their respective owners.";
