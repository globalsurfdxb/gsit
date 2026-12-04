import { portfolioData } from "@/app/components/common/data";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { RangeData } from "@/app/components/common/Sections/ProductFamilies";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { CtaDataType } from "@/app/components/common/Sections/BarcoCta";
import faq from "./faq.json";

// HP Poly partner page (/poly-partner-dubai), from the HP Poly pages handoff (pages/poly-partner-dubai.html).
// Same structure as the Yealink partner page. faq.json holds the FAQs as extracted from the handoff page.

const IMG = "/assets/images/hp-poly";
export const PAGE_PATH = "/poly-partner-dubai";
const CONTACT_URL = "/contact-it-services-dubai";

export const seo = {
  title: "HP Poly Partner Dubai | Video Conferencing & Phones | GS IT",
  description: `HP Poly partner in Dubai for Studio video bars, G7500 rooms, Trio and CCX phones. Supplied, installed and supported by GS IT, ${portfolioData.years}+ years in the UAE.`,
  image: `${IMG}/hp-poly-meeting-room-og.jpg`,
};

export const bannerData = {
  crumbs: [{ label: "Home", href: "/" }, { label: "Technology Partners" }, { label: "HP Poly" }],
  tag: "HP Poly partner in Dubai",
  heading: "HP Poly Partner Dubai\n for meeting rooms and phones",
  highlightLast: 5,
  description:
    "GS IT is an HP Poly partner in Dubai. We supply, install and support HP Poly video bars, modular room systems, conference phones and desk phones for businesses across the UAE. We size each room, demo the system in your own space, and order only once you agree.",
  backgroundImage: `${IMG}/hp-poly-meeting-room-hero.jpeg`,
  mobbanner: `${IMG}/hp-poly-meeting-room-hero.jpeg`,
  buttons: [
    { text: "Explore products", icon: "ArrowDown", bgButton: "bg-primary", dark: true, href: "#range" },
    { text: "Contact us", icon: "", bgButton: "bg-white", dark: false, href: CONTACT_URL },
  ],
  points: [
    { value: `${portfolioData.years}+ years`, desc: "delivering IT and AV in the UAE" },
    { value: `${Number(portfolioData.clients).toLocaleString("en-US")}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: `${portfolioData.google_score}/5`, desc: "Google rating" },
  ],
};

export const overviewData: BentoData = {
  tag: "Why HP Poly",
  heading: "Polycom audio,\n now backed by HP",
  highlightLast: 3,
  subhead:
    "Poly brings decades of Polycom and Plantronics audio and video engineering. Since HP acquired Poly in 2022, the range has a single owner from the laptop to the boardroom, with one management platform behind it.",
  data: [
    {
      variant: "photo",
      image: `${IMG}/hp-poly-g7500.webp`,
      alt: "HP Poly G7500 modular system with camera, microphone and touch controller",
      title: "One range for every room",
      dim: "Huddle space to boardroom",
      text: ["Standardise each room size on one HP Poly system, so people start a meeting the same way wherever they sit."],
    },
    {
      variant: "dark",
      big: "HP Poly",
      title: "Audio first",
      dim: "NoiseBlockAI and Acoustic Fence",
      text: [
        "Poly's noise-blocking and Acoustic Fence technologies keep keyboard, paper and corridor noise out of the call, on video bars and desk phones alike.",
      ],
    },
    {
      variant: "light",
      title: "Managed from one console",
      dim: "HP Poly Lens",
      text: [
        "Video bars, conference phones and desk phones report into HP Poly Lens for firmware, room status and usage insights.",
        "Your IT team sees every room and desk in one place.",
      ],
    },
  ],
};

export const rangeData: RangeData = {
  tag: "The HP Poly range we supply",
  heading: "HP Poly products\n we supply in Dubai and the UAE",
  highlightLast: 7,
  subhead: "Video conferencing for the meeting rooms, and phones for the desks, receptions and conference tables around them.",
  data: [
    {
      media: "product",
      image: `${IMG}/hp-poly-studio-x52.webp`,
      alt: "HP Poly Studio X52 video bar",
      tag: "Video conferencing",
      title: "HP Poly video conferencing",
      points: [
        "Studio X all-in-one video bars with Teams Rooms, Zoom Rooms and Google Meet built in",
        "Studio V USB video bars for laptop-led and BYOD rooms",
        "G7500, Studio G62 and Studio Room Compute for larger rooms and boardrooms",
        "Cameras, table and ceiling microphones, and touch controllers",
      ],
      fitLabel: "Best for",
      fit: "any room that runs Teams, Zoom or Google Meet calls every day.",
      link: { text: "HP Poly video conferencing in Dubai", href: "/hp-poly-video-conferencing" },
    },
    {
      media: "product",
      image: `${IMG}/hp-poly-trio-c60.webp`,
      alt: "HP Poly Trio C60 conference phone",
      tag: "Phones",
      title: "HP Poly phones",
      points: [
        "Edge V, Edge E and CCX desk phones for open SIP phone systems and Microsoft Teams",
        "Trio C60 and Trio 8300 conference phones",
        "Sync USB and Bluetooth speakerphones",
        "Rove DECT handsets and bases for staff on the move",
      ],
      fitLabel: "Best for",
      fit: "receptions, executives, open-plan desks and small meeting rooms.",
      link: { text: "HP Poly phones in Dubai", href: "/hp-poly-phones" },
    },
  ],
  platforms: {
    strong: "Works with",
    text: "the meeting and calling platforms you already use.",
    chips: ["Microsoft Teams", "Zoom", "Google Meet", "Open SIP and IP PBX"],
  },
};

export const servicesData: ServicesDataType = {
  tag: "What GS IT delivers",
  heading: "From the room survey\n to support after go-live",
  highlightLast: 5,
  subhead:
    "One partner handles the HP Poly hardware, the room it sits in, the network it runs on and the Teams, Zoom or phone accounts behind it.",
  data: [
    {
      icon: "ClipboardList",
      title: "Room survey and on-site demo",
      description: "We survey each room's size, displays, acoustics and network, then demo the proposed HP Poly system in your own space.",
    },
    {
      icon: "ShieldCheck",
      title: "Genuine HP Poly supply",
      description: "Genuine HP Poly products with the manufacturer warranty, for single rooms or whole floors.",
    },
    {
      icon: "Wrench",
      title: "Installation and configuration",
      description: "Our AV installers mount and cable the room. Our engineers set up room accounts, phones, network and device management.",
    },
    {
      icon: "Headset",
      title: "Support after go-live",
      description:
        "Firmware updates, user handover and an AV maintenance contract, with a 10-minute remote response on critical issues for AMC clients.",
    },
  ],
};

export const traitsData: ServicesDataType = {
  tag: "HP Poly product characteristics",
  heading: "Clear audio and video,\n in every room and at every desk",
  highlightLast: 7,
  subhead: "What HP Poly video systems and phones have in common.",
  data: [
    {
      icon: "AudioLines",
      title: "Noise kept out of the call",
      description:
        "NoiseBlockAI filters typing and room noise. Acoustic Fence picks up the people inside the meeting zone and ignores the rest of the office.",
    },
    {
      icon: "ScanFace",
      title: "AI camera framing",
      description:
        "DirectorAI frames the group, follows the active speaker and can split the room into individual frames, so remote attendees see faces.",
    },
    {
      icon: "BadgeCheck",
      title: "Certified for your platform",
      description:
        "Microsoft Teams, Zoom and Google Meet certified video bars, and phones for Teams or open SIP, so the hardware fits what you already run.",
    },
    {
      icon: "Camera",
      title: "4K video across the range",
      description: "20 MP 4K cameras on the Studio X and V bars, with dual-camera models and PTZ optical zoom for long tables.",
    },
    {
      icon: "LayoutDashboard",
      title: "One console with HP Poly Lens",
      description: "Firmware, device status and room usage for every video bar and phone, managed from one cloud console.",
    },
    {
      icon: "Lock",
      title: "Built with security in mind",
      description: "Encrypted calls and central firmware control, with Trusted Security Module hardware on the new Edge V desk phones.",
    },
  ],
};

export const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "One partner.\n Every layer of your IT.",
  highlightLast: 5,
  subhead:
    "An HP Poly room depends on the display, the network, the calendar and the meeting platform. We support all four, so a fault has one owner.",
  data: [
    { value: "AVIXA", title: "Certified AV engineers", text: "Engineers holding AVIXA CTS and ANP credentials design and commission the rooms." },
    { value: "98%", title: "Client retention", text: "Most clients stay with us after the first project." },
    { value: `${portfolioData.employees}+`, title: "Specialists in-house", text: "Separate teams for AV installation, programming, network and support." },
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "HP Poly and Polycom\n questions answered",
  highlightLast: 2,
  faqData: faq.faq,
};

export const ctaData: CtaDataType = {
  tag: "Get started",
  heading: "Book an HP Poly demo\n in your own meeting room",
  highlightLast: 5,
  steps: [
    "Tell us how many rooms and desks you need to equip.",
    "We demo the proposed HP Poly system on your Teams or Zoom account.",
    "You get a per-room proposal. Nothing is ordered until you agree.",
  ],
  button: { text: "Book a demo", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: CONTACT_URL },
};

export const footNote = "HP, Poly and the Poly logo are trademarks of HP Inc. Microsoft Teams, Zoom and Google Meet are trademarks of their respective owners.";
