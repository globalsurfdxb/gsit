import { contactData, portfolioData, portfolioFormatted } from "@/app/components/common/data";
import type { FeatureItem } from "@/app/components/common/Banner/BannerMain";
import type { BentoData } from "@/app/components/common/Sections/OverviewBento";
import type { CategoryGroupsData } from "@/app/components/common/Sections/CategoryGroups";
import type { ServicesDataType } from "@/app/components/common/Sections/ServicesGrid";
import type { WhyDataType } from "@/app/components/common/Sections/WhyMetrics";
import type { DarkCtaData } from "@/app/components/common/Sections/DarkCta";

// Yamaha audio partner page (/yamaha-audio-partner-dubai), from the Yamaha handoff
// (ai22-yamaha-audio-partner-dubai/index.html). Same layout as the QSC partner page.
const IMG = "/assets/images/yamaha";
const CONTACT_URL = "/contact-it-services-dubai";

export const seo = {
  url: "/yamaha-audio-partner-dubai",
  title: "Yamaha Audio Partner Dubai | Yamaha Pro Audio Systems | GS IT",
  description:
    "GS IT is a Yamaha audio partner in Dubai. We supply, install and support Yamaha mixers, processors, amplifiers and speakers across the UAE.",
  image: `${IMG}/yamaha-partner-banner.webp`,
  imageAlt: "Yamaha powered loudspeakers, subwoofers, stage monitors and a column PA system",
};

export const bannerData: FeatureItem = {
  tag: "Yamaha partner in Dubai",
  heading: "Yamaha Audio Partner Dubai\n from the mixing desk to the ceiling speaker",
  highlightLast: 8,
  description:
    "GS IT is a Yamaha audio partner in Dubai for auditoriums, hotels, offices, schools, places of worship and event venues. We supply, design, install and support Yamaha mixers, processors, amplifiers, speakers and conferencing systems across the UAE, and one team stays accountable after go-live.",
  backgroundImage: seo.image,
  mobbanner: seo.image,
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
  tag: "Why Yamaha",
  heading: "One maker for the whole signal chain,\n from input to loudspeaker",
  highlightLast: 4,
  subhead:
    "Yamaha makes the mixers, processors, amplifiers, speakers and network switches in a system. The parts are designed to work together, so a venue is simpler to build, run and support.",
  data: [
    {
      variant: "photo",
      image: `${IMG}/yamaha-signal-chain.webp`,
      alt: "Yamaha mixing console, I/O racks, network switch, processors, amplifiers and speakers linked as one signal chain",
      title: "Built as one system",
      dim: "Designed to work together",
      text: ["Yamaha consoles, processors, amplifiers and Dante speakers share one network and one set of design and control tools."],
    },
    {
      variant: "light",
      big: "1887",
      title: "Founded in Japan",
      dim: "Over 135 years of sound",
      text: ["Yamaha began with musical instruments. The same ear for sound now goes into its live and installed audio systems."],
    },
    {
      variant: "dark",
      title: "Networked by design",
      dim: "Dante and ProVisionaire",
      text: [
        "Yamaha's current processors, amplifiers, I/O racks and ADECIA conferencing products connect over Dante and are managed in ProVisionaire software.",
        "Your IT team gets a system it can see and manage on the network.",
      ],
    },
  ],
};

export const rangeData: CategoryGroupsData = {
  tag: "Yamaha products we supply and install",
  heading: "Yamaha pro audio,\n matched to each space",
  highlightLast: 4,
  subhead:
    "From a single meeting room to a concert hall. The current Yamaha professional range, grouped by the job each product does.",
  imageFit: "banner",
  data: [
    {
      image: `${IMG}/yamaha-digital-mixing-consoles.webp`,
      alt: "Yamaha digital mixing consoles",
      tag: "Mixers",
      title: "Digital mixing consoles",
      lead: "Consoles for live events, auditoriums, places of worship and broadcast.",
      categories: [
        { title: "RIVAGE PM Series", text: "Yamaha's flagship mixing systems for large venues, touring and broadcast." },
        { title: "DM7 and DM5", text: "Scalable digital consoles for mid to large events and installations." },
        { title: "DM3", text: "Compact digital console for smaller venues, halls and portable systems." },
        { title: "TF Series", text: "TouchFlow consoles and TF-RACK for conference venues, schools and hotels." },
      ],
    },
    {
      image: `${IMG}/yamaha-io-racks-network-switches.webp`,
      alt: "Yamaha I/O racks and network switches",
      tag: "I/O and networking",
      title: "Interfaces and network switches",
      lead: "Stage boxes and Dante-ready switches that carry audio across the building.",
      categories: [
        { title: "Rio and Tio I/O racks", text: "Stage and rack I/O that connect microphones and outputs to the console over Dante." },
        { title: "RUio utility I/O", text: "Compact Dante I/O units for stages, lecterns and equipment rooms." },
        { title: "Network switches", text: "Yamaha PoE switches set up for Dante audio and powered devices." },
      ],
    },
    {
      image: `${IMG}/yamaha-signal-processors.webp`,
      alt: "Yamaha signal processors",
      tag: "Processors",
      title: "Signal processors",
      lead: "The routing, zoning and room tuning behind hotels, malls, airports and campuses.",
      categories: [
        { title: "DME7", text: "Open-architecture processor for large, complex installations." },
        { title: "DME5 and DME3", text: "Signal processors with flexible processing for a wide range of buildings." },
        { title: "MTX3 and MTX5-D", text: "Matrix processors for zoned audio in retail, restaurants and banquet rooms." },
      ],
    },
    {
      image: `${IMG}/yamaha-power-amplifiers.webp`,
      alt: "Yamaha power amplifiers",
      tag: "Amplifiers",
      title: "Power amplifiers",
      lead: "The right power for every zone, from one café to a full building.",
      categories: [
        { title: "PC-D and PC-DI", text: "Multi-channel amplifiers with matrix functions and Dante for large installations." },
        { title: "XMV Series", text: "Multi-channel amplifiers built for commercial installed sound." },
        { title: "PX Series", text: "Stereo amplifiers with speaker processing for live and installed systems." },
        { title: "MA and PA Series", text: "Compact Lo-Z/Hi-Z amplifiers for shops, restaurants and classrooms." },
      ],
    },
    {
      image: `${IMG}/yamaha-installed-live-speakers.webp`,
      alt: "Yamaha live sound and installation speakers",
      tag: "Speakers",
      title: "Installed and live speakers",
      lead: "Speakers for every ceiling, wall and stage.",
      categories: [
        { title: "VXC and VXS", text: "Ceiling and surface-mount speakers for background music and announcements." },
        { title: "VXH and VXL", text: "Pendant speakers for open ceilings and slim column line arrays for halls." },
        { title: "DZR and CZR", text: "Powered and passive loudspeakers for auditoriums, ballrooms and live events." },
        { title: "STAGEPAS", text: "All-in-one portable PA for presentations and small events." },
        { title: "Studio monitors", text: "Reference monitors for control rooms and broadcast studios." },
      ],
    },
    {
      image: `${IMG}/yamaha-adecia-meeting-room.webp`,
      alt: "Yamaha ADECIA meeting room with RM-CG ceiling microphone, RM-CR processor, tabletop microphone, ceiling speaker and column speaker",
      tag: "ADECIA",
      title: "Meeting room and conferencing audio",
      lead: "A complete Yamaha audio package for meeting rooms, training rooms and hybrid spaces.",
      categories: [
        { title: "RM-CG ceiling microphone", text: "Beamforming ceiling array that tracks several talkers at once." },
        { title: "RM-TT tabletop microphone", text: "Wired tabletop array for rooms where a ceiling mic does not suit." },
        { title: "RM-CR processor", text: "Conference processor that detects and configures the ADECIA devices." },
        { title: "PoE speakers", text: "VXL1-16P column and VXC2P ceiling speakers powered over the network." },
      ],
    },
  ],
  platforms: {
    strong: "Works with",
    text: "the network and calling setup in your building.",
    chips: ["Dante networked audio", "ProVisionaire design and control", "USB, Bluetooth and SIP calling (ADECIA)", "PoE network switches"],
  },
};

export const servicesData: ServicesDataType = {
  tag: "What GS IT delivers",
  heading: "Yamaha integration in Dubai,\n from survey to support",
  highlightLast: 4,
  subhead:
    "A Yamaha system runs on your network, so an audio project is also an IT project. One partner handles the supply, the install, the network and the support.",
  data: [
    {
      icon: "ClipboardList",
      title: "Site survey",
      description: "We assess each space's size, acoustics, ceilings, cable routes and network before choosing equipment.",
    },
    {
      icon: "PackageCheck",
      title: "Supply and design",
      description:
        "We size consoles, processing, amplifiers and speakers per space and supply current Yamaha models. 2D and 3D drawings are available on request.",
    },
    {
      icon: "Wrench",
      title: "Installation and programming",
      description:
        "Dedicated AV installers mount and cable the system. Specialist engineers programme processing, zones and Dante routing. See our AV installation service.",
      links: [{ text: "AV installation service", href: "/av-installation-and-integration" }],
    },
    {
      icon: "Headphones",
      title: "Support after go-live",
      description: "User training, firmware updates and a 10-minute remote response on critical issues for clients on our AV maintenance contract.",
      links: [{ text: "AV maintenance contract", href: "/av-annual-maintenance-contract" }],
    },
  ],
  related: {
    text: "Planning a wider AV project? See our audio video solutions in Dubai.",
    links: [{ text: "audio video solutions in Dubai", href: "/audio-video-solutions" }],
  },
};

export const traitsData: ServicesDataType = {
  tag: "Yamaha characteristics",
  heading: "Pro audio\n built for installed systems",
  highlightLast: 4,
  subhead: "What the Yamaha professional range has in common, from one meeting room to a multi-zone building.",
  data: [
    {
      icon: "Network",
      title: "Dante throughout",
      description: "Consoles, I/O, processors, amplifiers and PoE speakers share audio over one Dante network.",
    },
    {
      icon: "MonitorCog",
      title: "Designed and run in software",
      description: "ProVisionaire tools plan the system, then give staff simple control panels for daily use.",
    },
    {
      icon: "Split",
      title: "Made for distributed audio",
      description: "Lo-Z/Hi-Z amplifiers and speakers let one amplifier feed many zones across a floor.",
    },
    {
      icon: "Mic",
      title: "Voices tracked in meetings",
      description: "The ADECIA ceiling mic follows several talkers at once and can send position data to camera systems.",
    },
    {
      icon: "PlugZap",
      title: "Powered over the network",
      description: "VXL1-16P and VXC2P speakers run on PoE, so meeting rooms need fewer amplifiers and cables.",
    },
    {
      icon: "Maximize2",
      title: "Scales with the venue",
      description: "The same family runs from a compact TF console to a RIVAGE PM system in a concert hall.",
    },
  ],
};

export const whyData: WhyDataType = {
  tag: "Why GS IT",
  heading: "One partner.\n Every layer of your IT.",
  highlightLast: 5,
  subhead:
    "A Yamaha system depends on the network, the room, the control system and the people using it. We look after all four, so a fault has one owner.",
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
  heading: "Yamaha pro audio\n questions answered",
  highlightLast: 2,
  faqData: [
    {
      question: "Is GS IT a Yamaha audio partner in Dubai?",
      answer:
        "Yes. GS IT is a Yamaha audio partner in Dubai. We supply, design, install and support Yamaha mixers, processors, amplifiers, speakers and ADECIA conferencing systems across the UAE, and one team stays accountable after go-live.",
    },
    {
      question: "Can I buy Yamaha pro audio products from GS IT?",
      answer:
        "Yes. We supply current Yamaha professional audio products on their own or as part of a full installation. We recommend a quick site survey first, so the console, processing, amplifiers and speakers match the space and how it is used.",
    },
    {
      question: "Which Yamaha mixer suits my venue?",
      answer:
        "It depends on the size of the venue and the number of inputs. TF Series and DM3 consoles suit conference rooms, schools and smaller halls, DM7 and DM5 suit mid to large events and installations, and RIVAGE PM suits large venues and broadcast. We confirm the fit during the survey.",
    },
    {
      question: "Do Yamaha systems use Dante?",
      answer:
        "Yes. Yamaha's current consoles, I/O racks, processors, many amplifiers and its PoE speakers connect over Dante, so audio travels across your network instead of on separate analogue cabling. We design and set up the network as part of the project.",
    },
    {
      question: "Can Yamaha ADECIA work in our meeting rooms?",
      answer:
        "Yes. ADECIA combines the RM-CG ceiling microphone or RM-TT tabletop microphone with the RM-CR processor, PoE switches and PoE speakers. The ceiling microphone tracks several talkers at once. We confirm compatibility with your meeting platform during the survey.",
    },
    {
      question: "We have an older Yamaha CL or QL console. Can you upgrade it?",
      answer:
        "Yes. We audit the existing system, confirm which I/O, processing and amplifiers can stay, and recommend a current console such as the DM7, DM5 or RIVAGE PM. We plan the change around your events and working hours.",
    },
    {
      question: "Do you support Yamaha systems after installation?",
      answer:
        "Yes. We provide user training, documentation, firmware updates and ongoing maintenance. Clients on a GS IT AMC get a 10-minute remote response on critical issues, so a fault in a hall, ballroom or meeting room is picked up quickly by the team that knows the system.",
    },
  ],
};

export const ctaData: DarkCtaData = {
  tag: "Get started",
  heading: "Plan your Yamaha audio system\n with an AV engineer",
  highlightLast: 4,
  steps: [
    "Tell us which spaces you have and how they are used.",
    "We survey the site and design the system, with drawings on request.",
    "You get a clear proposal. Work starts only when you agree.",
  ],
  backgroundImage: `${IMG}/yamaha-cta-signal-chain.webp`,
  imageAlt: "Yamaha mixing console, processors, amplifiers, network switch and speakers",
  button: { text: "Talk to an AV engineer", href: CONTACT_URL },
  phone: { label: "Call us", text: contactData.phone, href: contactData.phoneHref },
  email: { label: "Email us", text: contactData.email, href: contactData.emailHref },
};

export const footNote =
  "Yamaha, RIVAGE, ADECIA, ProVisionaire, STAGEPAS and TouchFlow are trademarks of Yamaha Corporation. Dante is a trademark of Audinate. Other names are trademarks of their respective owners.";
