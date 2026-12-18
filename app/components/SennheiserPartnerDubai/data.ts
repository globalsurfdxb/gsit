import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { BrandPartnerPageData } from "@/app/components/common/BrandPartner/BrandPartnerPage";
import type { BrandPartnerSeo } from "@/app/components/common/BrandPartner/seo";

// Sennheiser partner page (/sennheiser-partner-dubai), from the Shure and Sennheiser handoff
// (ai47-gsit-shure-sennheiser-pages-handoff/pages/sennheiser-partner-dubai.html). Same layout as the QSC partner page.
// Business AV only (TeamConnect and wireless); no partner status is claimed: "Sennheiser partner in Dubai" only.
const IMG = "/assets/images/sennheiser-partner-dubai";
const CONTACT_URL = "/contact-it-services-dubai";

export const seo: BrandPartnerSeo = {
  url: "/sennheiser-partner-dubai",
  title: "Sennheiser Partner Dubai | TeamConnect and Wireless | GS IT",
  description:
    "GS IT is a Sennheiser partner in Dubai. We supply, install and support TeamConnect ceiling mics, video bars and wireless mics across the UAE. Talk to us.",
  image: `${IMG}/sennheiser-teamconnect-ceiling-hero.webp`,
  imageAlt: "Team meeting in a room equipped with Sennheiser TeamConnect conferencing",
  brand: "Sennheiser",
  breadcrumb: "Sennheiser Partner Dubai",
};

export const pageData: BrandPartnerPageData = {
  bannerData: {
    tag: "Sennheiser partner in Dubai",
    heading: "Sennheiser Partner Dubai\n for clear speech in every room",
    highlightLast: 6,
    description:
      "GS IT is a Sennheiser partner in Dubai for meeting rooms, lecture halls and presentation spaces. We supply, design, install and support Sennheiser TeamConnect conferencing and wireless microphones across the UAE, and one team stays accountable after go-live.",
    backgroundImage: seo.image,
    mobbanner: `${IMG}/mob-sennheiser-teamconnect-ceiling-hero.webp`,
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
    tag: "Why Sennheiser",
    heading: "Every word carried,\n from huddle room to lecture hall",
    highlightLast: 6,
    subhead:
      "Sennheiser covers the two places speech matters most at work: the meeting room and the presentation. One brand means one set of tools and one way of managing both.",
    data: [
      {
        variant: "photo",
        image: `${IMG}/sennheiser-teamconnect-bar.webp`,
        alt: "Hybrid meeting with a Sennheiser TeamConnect Bar under the display",
        title: "One bar, whole room",
        dim: "Camera, microphones and speakers in one unit",
        text: ["TeamConnect Bars connect to the room PC or a laptop over USB, so small and mid-sized rooms are ready quickly."],
      },
      {
        variant: "light",
        big: "1945",
        title: "Founded in Germany",
        dim: "80 years in professional audio",
        text: ["Sennheiser marked its 80th anniversary in 2025. The same engineering now sits in its ceiling microphones, video bars and wireless systems."],
      },
      {
        variant: "dark",
        title: "Certified for your meeting platform",
        dim: "Microsoft Teams and Zoom",
        text: [
          "TeamConnect Bars are certified for Microsoft Teams and Zoom, in desktop apps and in Teams Rooms and Zoom Rooms.",
          "They also work with Crestron, Extron and Q-SYS control systems.",
        ],
      },
    ],
  },

  rangeData: {
    tag: "Sennheiser products we supply and install",
    heading: "Sennheiser business audio,\n matched to each space",
    highlightLast: 4,
    subhead: "The current Sennheiser range for meetings, teaching and presentations, grouped by the job each product does.",
    imageFit: "contain",
    data: [
      {
        image: `${IMG}/sennheiser-teamconnect-ceiling-2-and-medium.webp`,
        alt: "Sennheiser TeamConnect Ceiling 2 and TeamConnect Ceiling Medium microphones",
        tag: "TeamConnect Ceiling",
        title: "Ceiling microphones",
        lead: "Beamforming ceiling microphones that follow the talker, with no mics on the table.",
        categories: [
          { title: "TeamConnect Ceiling 2", text: "Square ceiling array with dynamic beamforming for large rooms and spaces." },
          { title: "TeamConnect Ceiling Medium", text: "The compact ceiling array for small and mid-sized rooms." },
          { title: "TeamConnect Ceiling M Plus", text: "The newest TeamConnect Ceiling model, introduced in 2026." },
          { title: "TruVoicelift", text: "Voice lift in larger rooms, so people at the back hear the presenter." },
        ],
      },
      {
        image: `${IMG}/sennheiser-teamconnect-bar-s-and-m.webp`,
        alt: "Sennheiser TeamConnect Bar M and TeamConnect Bar S video bars",
        tag: "TeamConnect Bar",
        title: "All-in-one video bars",
        lead: "Camera, microphones and speakers in one unit for small and mid-sized rooms.",
        categories: [
          { title: "TeamConnect Bar S", text: "Four microphones and two speakers for small rooms and huddle spaces." },
          { title: "TeamConnect Bar M", text: "Six microphones and four speakers for mid-sized rooms, with auto framing." },
          { title: "TeamConnect Intelligent Speaker", text: "A compact speakerphone option for small rooms." },
          { title: "Expand over Dante", text: "Add an extension microphone or a TeamConnect Ceiling as the room grows." },
        ],
      },
      {
        image: `${IMG}/sennheiser-ew-dx-wireless-set.webp`,
        alt: "Sennheiser EW-DX digital wireless handheld, bodypack and receiver set",
        tag: "Wireless",
        title: "Wireless microphones",
        lead: "Presenter and speech microphones for lecture halls, auditoriums and events.",
        categories: [
          { title: "EW-DX Digital Wireless", text: "Handheld, bodypack and table-stand mics for halls, events and presentations." },
          { title: "SpeechLine Digital Wireless", text: "Wireless for lectures and speech, with Dante and network power." },
          { title: "Spectera", text: "Wideband, two-way wireless for larger venues and productions." },
          { title: "MobileConnect", text: "Assistive listening streamed to phones over the campus Wi-Fi." },
        ],
      },
    ],
    platforms: {
      strong: "Works with",
      text: "the meeting platforms, networks and control systems you already run.",
      chips: ["Microsoft Teams Rooms", "Zoom Rooms", "Dante networked audio", "Crestron, Extron and Q-SYS control", "Sennheiser Control Cockpit"],
    },
  },

  servicesData: {
    tag: "What GS IT delivers",
    heading: "Sennheiser integration in Dubai,\n from survey to support",
    highlightLast: 4,
    subhead:
      "Sennheiser conferencing runs on your network, so an AV project is also an IT project. One partner handles the supply, the install, the network and the support.",
    data: [
      {
        icon: "ClipboardList",
        title: "Room survey",
        description: "We assess each room's size, ceiling, acoustics, seating and network before choosing a microphone or bar.",
      },
      {
        icon: "PencilRuler",
        title: "Supply and design",
        description:
          "We size ceiling mics, bars and wireless systems per space and supply current Sennheiser models. 2D and 3D drawings are available on request.",
      },
      {
        icon: "Wrench",
        title: "Installation and tuning",
        description:
          "Dedicated AV installers mount and cable the system. Specialist engineers set beam zones, voice lift and wireless frequencies. See our AV installation service.",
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
    tag: "Sennheiser characteristics",
    heading: "Business audio\n that is simple to manage",
    highlightLast: 5,
    subhead: "What the TeamConnect and wireless ranges have in common, from one meeting room to a whole campus.",
    data: [
      { icon: "Crosshair", title: "Dynamic beamforming", description: "Ceiling microphones follow the person speaking, anywhere in the room, with no manual setup per seat." },
      { icon: "Megaphone", title: "Voice lift built in", description: "TruVoicelift carries the presenter's voice to the back of larger rooms through the room's speakers." },
      { icon: "Network", title: "Dante on your network", description: "Ceiling mics and bars use Dante audio over the network, and work with Dante Domain Manager." },
      { icon: "MonitorCheck", title: "Remote management", description: "Sennheiser Control Cockpit and the DeviceHub cloud platform set up, monitor and update devices remotely." },
      { icon: "Lock", title: "Secure by default", description: "TeamConnect Bars encrypt control traffic and are password protected out of the box." },
      { icon: "Layers", title: "Room for growth", description: "Start with a bar, then add ceiling microphones or wireless mics on the same network as needs change." },
    ],
  },

  whyData: {
    tag: "Why GS IT",
    heading: "One partner.\n Every layer of your IT.",
    highlightLast: 5,
    subhead:
      "A Sennheiser room depends on the network, the display, the meeting platform and the room acoustics. We look after all four, so a fault has one owner.",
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
    heading: "Sennheiser business audio\n questions answered",
    highlightLast: 2,
    faqData: [
      {
        question: "Is GS IT a Sennheiser partner in Dubai?",
        answer:
          "Yes. GS IT is a Sennheiser partner in Dubai. We supply, design, install and support Sennheiser TeamConnect ceiling microphones, video bars and wireless microphone systems across the UAE, and one team stays accountable after go-live.",
      },
      {
        question: "Can I buy Sennheiser products from GS IT?",
        answer:
          "Yes. We supply current Sennheiser business audio products on their own or as part of a full room installation. We recommend a quick room survey first, so the ceiling microphone, bar or wireless system matches the room size and the meeting platform you use.",
      },
      {
        question: "Which is better for my room: a ceiling microphone or a video bar?",
        answer:
          "A TeamConnect Bar suits small and mid-sized rooms that need camera, microphones and speakers in one unit. A TeamConnect Ceiling suits larger rooms, boardrooms and rooms where the table must stay clear. Many rooms combine both over Dante.",
      },
      {
        question: "Do Sennheiser TeamConnect products work with Microsoft Teams and Zoom?",
        answer:
          "Yes. TeamConnect Bars are certified for Microsoft Teams and Zoom, including Teams Rooms and Zoom Rooms, and connect to the room PC or a laptop over USB. We confirm the right setup for each room during the survey.",
      },
      {
        question: "Which Sennheiser wireless system suits a lecture hall?",
        answer:
          "SpeechLine Digital Wireless is built for lectures and speech and connects over Dante with network power. EW-DX suits halls, events and presentations that need handheld and bodypack mics. We plan frequencies and coverage during the site survey.",
      },
      {
        question: "Do you supply Sennheiser headsets and headphones?",
        answer:
          "Our Sennheiser work focuses on meeting room and speech audio. Sennheiser's business headsets moved to EPOS in 2020, and its consumer headphones are now made by Sonova. For conferencing headsets, ask our team about suitable options for your setup.",
      },
      {
        question: "Do you support Sennheiser systems after installation?",
        answer:
          "Yes. We provide user handover, documentation, firmware updates and ongoing maintenance. Clients on a GS IT AMC get a 10-minute remote response on critical issues, so a fault in a boardroom or lecture hall is picked up quickly by the team that knows the system.",
      },
    ],
  },

  ctaData: {
    tag: "Get started",
    heading: "Plan your Sennheiser rooms\n with an AV engineer",
    highlightLast: 4,
    steps: [
      "Tell us which rooms or spaces you have and how they are used.",
      "We survey the site and design the system, with drawings on request.",
      "You get a clear proposal. Work starts only when you agree.",
    ],
    backgroundImage: `${IMG}/sennheiser-ew-dx-receivers.webp`,
    button: { text: "Talk to an AV engineer", href: CONTACT_URL },
    phone: { label: "Call us", text: contactData.phone, href: contactData.phoneHref },
    email: { label: "Email us", text: contactData.email, href: contactData.emailHref },
  },

  footNote:
    "Sennheiser, TeamConnect, SpeechLine, Spectera, MobileConnect and TruVoicelift are trademarks of Sennheiser electronic SE & Co. KG. Microsoft Teams and Zoom are trademarks of their respective owners.",
};
