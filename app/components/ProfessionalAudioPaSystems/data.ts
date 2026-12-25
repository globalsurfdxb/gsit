import { contactData, portfolioData } from "@/app/components/common/data";
import { enquiryHref, type EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import type { FeatureItem as BannerData } from "@/app/components/common/Banner/BannerMain";
import type { ContrastTableData } from "@/app/components/common/Sections/ContrastTable";
import type { FactorGroupsData } from "@/app/components/AvConsultingDesign/Sections/FactorGroups";
import type { ControlFlowData } from "@/app/components/common/Sections/ControlFlow";
import type { SpaceCardsData } from "@/app/components/AvConsultingDesign/Sections/SpaceCards";
import type { ProcessOutputsData } from "@/app/components/AvConsultingDesign/Sections/ProcessOutputs";
import type { WhyCertifiedData } from "@/app/components/AvConsultingDesign/Sections/WhyCertified";

// Professional audio & PA systems page (/professional-audio-pa-systems)
// Visible page content only. Head tags and JSON-LD live in ./seo.ts

const years = portfolioData.years;
const clients = portfolioData.clients;

const BANNER = "/assets/images/professional-audio-pa-systems/banner.webp";
const BANNER_ALT =
  "Auditorium set up for an event, with a JBL speaker, digital mixing console, wireless microphone and amplifier rack in the foreground, and rows of seats facing a stage with a lectern and large screen";

// A space card: opens the form on the given tab with the space picked
// (pick: the form's space option, when the card's title differs from it)
const space = (title: string, text: string, pick: string) => ({
  title,
  text,
  href: enquiryHref("new", { src: `Space: ${title}`, fields: { space_type: pick } }),
});

export const bannerData: BannerData = {
  tag: "Pro Audio & Public Address · Dubai, UAE · Since 2013",
  heading: "Professional Audio &\n PA Systems in Dubai",
  highlightLast: 4,
  description:
    "Whether you need paging across floors, music in public areas, or sound for meeting rooms and halls, GS IT designs and installs professional audio systems in Dubai and across the UAE, matched to your requirements.",
  backgroundImage: BANNER,
  backgroundImageAlt: BANNER_ALT,
  mobbanner: BANNER,
  mobbannerAlt: BANNER_ALT,
  buttons: [
    {
      text: "Plan your audio system",
      icon: "ArrowRight",
      bgButton: "bg-primary",
      dark: true,
      href: enquiryHref("new", { src: "Hero: Plan an audio system" }),
    },
    // outline button on the dark photo
    {
      text: "See what we deliver",
      icon: "ArrowRight",
      hoverScroll: true,
      bgButton: "bg-primary md:bg-transparent md:!border-white/55", // phones: light banner, so a solid blue button
      hoverBg: "bg-white/10",
      dark: true,
      href: "#included",
    },
  ],
  points: [
    { value: `${years}+ years`, desc: "delivering AV in the UAE" },
    { value: `${clients}+`, desc: "clients served" },
    { value: `${portfolioData.employees}+`, desc: "in-house specialists" },
    { value: "AVIXA", desc: "CTS and ANP certified AV engineers" },
  ],
};

export const compareData: ContrastTableData = {
  tag: "Why Design Matters",
  heading: "Common Audio Issues &\n How We Design Them Out",
  highlightLast: 5,
  subhead:
    "Most issues with a PA system trace back to speaker placement, zoning and tuning. Here is how we address each one at the design stage.",
  columns: ["Area", "Common problem", "How we design it"],
  rows: [
    {
      label: "Announcements",
      values: [
        "Pages echo through open areas and only part of the message comes across.",
        "Speakers are positioned and tuned for speech, with pages sent to one zone, a group or the whole site.",
      ],
    },
    {
      label: "Background Music",
      values: [
        "One volume setting for the whole building leaves reception too loud and the café too quiet.",
        "Each zone has its own source and volume level, set for the way that space is used.",
      ],
    },
    {
      label: "Speech in Halls",
      values: [
        "Microphones feed back, the front rows feel loud and people at the back struggle to hear.",
        "Coverage is mapped across the seating and the room is tuned for stable microphone levels.",
      ],
    },
    {
      label: "Meeting Rooms",
      values: [
        "Remote participants hear echo and room noise, and voices farther from the microphone are hard to follow.",
        "Ceiling or table microphones work with echo cancellation in the room's audio processor.",
      ],
    },
    {
      label: "Daily Control",
      values: [
        "Staff adjust amplifier settings manually and levels drift over time.",
        "Wall panels give staff source and volume control within set limits while core settings stay locked.",
      ],
    },
  ],
};

export const includedData: FactorGroupsData = {
  tag: "What We Deliver",
  heading: "The Audio We Design & Install",
  highlightLast: 2,
  subhead:
    "Paging, music, speech and meeting audio usually share one building. Our PA systems in Dubai bring them onto a common platform with shared zones and controls.",
  groups: [
    {
      label: "PA & Paging",
      items: [
        { title: "Zoned Paging", text: "Announcements to one zone or many" },
        { title: "Paging Stations", text: "Desk and wall mics with zone buttons" },
        { title: "Scheduled Messages", text: "Timed chimes, bells and messages" },
        { title: "Phone Paging", text: "Pages from compatible IP phones" },
      ],
    },
    {
      label: "Background Music",
      items: [
        { title: "Multi-Zone Music", text: "Separate sources and levels by area" },
        { title: "Local Control", text: "Wall panels with set volume limits" },
        { title: "Music Schedules", text: "Playlists that change by time of day" },
        { title: "Noise-Aware Levels", text: "Volume that adapts to room noise" },
      ],
    },
    {
      label: "Speech & Sound Reinforcement",
      items: [
        { title: "Stage Monitors", text: "Keeps performers in time and in tune" },
        { title: "Microphones", text: "Wireless, lectern and gooseneck mics" },
        { title: "Mixing Consoles", text: "Digital desks for events and worship" },
        { title: "Portable & Event PA", text: "Powered speakers for flexible spaces" },
      ],
    },
    {
      label: "Conference & Meeting Audio",
      items: [
        { title: "Ceiling & Table Microphones", text: "Beamforming arrays for clear pickup" },
        { title: "Audio Processing", text: "Echo cancellation and auto-mixing" },
        { title: "Room Speakers", text: "Ceiling or PoE speakers for calls" },
        { title: "Teams & Zoom Ready", text: "Room audio linked to your platform" },
      ],
    },
  ],
  logos: {
    strong: "Audio Brands We Design & Install With.",
    text: "We choose PA equipment from the range that suits each space and works with anything already installed.",
    brands: [
      { name: "JBL", logo: "/assets/images/partners/jbl-by-harman.webp", href: "/jbl-partner-dubai" },
      { name: "Bose Professional", logo: "/assets/images/partners/bose.svg", href: "/bose-professional-partner-dubai" },
      { name: "QSC & Q-SYS", logo: "/assets/images/partners/q-sys.webp", href: "/qsc-partner-dubai" },
      { name: "Yamaha", logo: "/assets/images/partners/yamaha.svg", href: "/yamaha-audio-partner-dubai" },
      { name: "Biamp", logo: "/assets/images/partners/biamp.webp", href: "/biamp-partner-dubai" },
      { name: "Shure", logo: "/assets/images/partners/shure.svg", href: "/shure-partner-dubai" },
      { name: "Sennheiser", logo: "/assets/images/partners/sennheiser.svg", href: "/sennheiser-partner-dubai" },
    ],
  },
  note: {
    title: "Are announcements unclear or controls difficult to use?",
    text: "We measure the installed system in the room and retune or upgrade only the parts that need it. Speakers and cabling in good condition are usually kept.",
    button: { text: "Ask about an audio review", href: enquiryHref("upgrade", { src: "Included: upgrade existing audio" }) },
  },
  related: {
    label: "Related Services",
    links: [
      { text: "Townhall AV", href: "/townhall-av-solutions" },
      { text: "Meeting Room Solutions", href: "/meeting-room-solutions" },
      { text: "AV Control & Room Automation", href: "/av-control-room-automation" },
      { text: "AV Installation & Integration", href: "/av-installation-and-integration" },
      { text: "AV Programming", href: "/av-programming" },
    ],
  },
};

export const flowData: ControlFlowData = {
  tag: "Signal Path",
  heading: "How Your Audio System Connects",
  highlightLast: 2,
  subhead:
    "Each source passes through a central processor that mixes, routes and tunes the audio for its zone before the amplifiers drive the speakers.",
  label: "Conceptual diagram of a professional audio system",
  inputs: {
    title: "Sources",
    items: ["Microphones", "Paging Stations", "Music Players & Streaming", "Meeting Room Systems", "Scheduled Messages"],
  },
  core: {
    title: "Audio Processor & Amplifiers",
    text: "Handles mixing, routing, EQ and feedback control for each zone, with amplifiers sized to drive its speakers.",
  },
  outputs: {
    title: "Speakers by Zone",
    items: [
      "Ceiling & Pendant Speakers",
      "Wall & Column Speakers",
      "Line Arrays for Halls",
      "Subwoofers for Music",
      "Weather-Rated Outdoor Speakers",
    ],
    text: "Speaker selection may include surface-mounted, pendant, point-source, powered or weather-rated landscape speakers, chosen to suit the acoustics, coverage and intended use of each space.",
  },
  band: {
    strong: "Control & network layer.",
    text: "Staff adjust volume and music sources from wall panels or a tablet. On networked systems, audio travels over Dante on the building network, and clients under an AMC can have our engineers check and adjust settings remotely.",
  },
  note: "Conceptual diagram. Sources, zones and equipment are confirmed for your building during design, and networked audio follows the policies set by your IT team.",
};

export const spacesData: SpaceCardsData = {
  tag: "Spaces We Equip",
  heading: "Sound Shaped for Each Space",
  highlightLast: 2,
  subhead:
    "The best PA system for a space depends on its size, layout and the way people use it. Pick the closest match below.",
  linkText: "Plan this space",
  columns: 3,
  spaces: [
    space(
      "Offices & Corporate Buildings",
      "Floor paging, reception music and meeting room audio managed together across the building.",
      "Offices and corporate buildings",
    ),
    space(
      "Hotels, Restaurants & Ballrooms",
      "Music zones for each outlet, divisible ballroom sound and paging for back-of-house teams.",
      "Hotels, restaurants and ballrooms",
    ),
    space(
      "Retail & Malls",
      "Store music and promotional messages by area, with levels that follow your trading hours.",
      "Retail and malls",
    ),
    space(
      "Auditoriums & Halls",
      "Sound reinforcement systems that carry speech and music evenly from front to back.",
      "Auditoriums and halls",
    ),
    space(
      "Schools & Universities",
      "Campus paging, class bells and lecture hall sound, all managed from one central point.",
      "Schools and universities",
    ),
    space(
      "Places of Worship",
      "Clear speech across large reflective spaces, with outdoor coverage where the site needs it.",
      "Places of worship",
    ),
  ],
};

export const processData: ProcessOutputsData = {
  tag: "How We Deliver",
  heading: "From Site Survey to\n Sound You Can Sign Off",
  highlightLast: 5,
  subhead:
    "Zones, speaker layouts and controls are agreed with you before equipment is ordered, and your team signs off the work at each stage that follows.",
  outputLabel: "Output",
  steps: [
    {
      title: "Site Survey",
      text: "Our engineers visit each space to check its size, ceilings, surfaces, noise levels and cable routes, and confirm what the audio must do in each area.",
      output: "Agreed zones and requirements",
    },
    {
      title: "System Design",
      text: "AV designers plan speaker positions, zoning, processing and controls, then share 2D drawings with you for approval. 3D views are available on request.",
      output: "Approved design and equipment list",
    },
    {
      title: "Supply & Installation",
      text: "Our installation team mounts and connects the PA equipment, then runs the cabling in step with your fit-out program and site access hours.",
      output: "Installed, tested hardware",
    },
    {
      title: "Programming & Tuning",
      text: "Engineers program the processor with your zones and schedules, then measure each space in person and tune its levels and EQ to the room.",
      output: "Zones tuned and working",
    },
    {
      title: "Commissioning",
      text: "We test paging, music and microphones zone by zone, then fine-tune the system with your team once the building is in use.",
      output: "System signed off by users",
    },
    {
      title: "Training & Handover",
      text: "Staff learn the everyday controls and receive the drawings and settings for the system. Ongoing support is available to clients under an AV AMC.",
      output: "Documented system ready for use",
    },
  ],
  note: {
    text: "Support after handover is available under our {link}.",
    link: { text: "AV annual maintenance contracts", href: "/av-annual-maintenance-contract" },
    button: { text: "See our AV installation & integration", href: "/av-installation-and-integration" },
  },
};

export const whyData: WhyCertifiedData = {
  tag: "Why GS IT",
  heading: "Audio Expertise Backed by IT",
  highlightLast: 3,
  subhead:
    "Modern audio depends on the network, meeting platforms and cabling around it. Our AV and IT engineers plan all of these together on each project.",
  points: [
    {
      title: "Certified",
      kicker: "AVIXA-Certified AV Engineers",
      text: "CTS and ANP certified engineers lead the design and commissioning of your system.",
    },
    {
      title: "AV + IT",
      kicker: "Networked Audio Done Right",
      text: "Dante audio is set up to match your IT team's network and security policies.",
    },
    {
      title: "Brand-Flexible",
      kicker: "The Right Range for the Space",
      text: "We recommend the best PA system for your acoustics and budget.",
    },
    {
      title: "Dubai-Based",
      kicker: "Local Engineers on Site",
      text: "Our UAE team installs and tunes on site, with support visits for AMC clients.",
    },
    {
      title: "Tuned",
      kicker: "Set Up in the Real Room",
      text: "Levels and EQ are set by measuring the finished space with furnishings in place.",
    },
    {
      title: "Documented",
      kicker: "Records for Future Changes",
      text: "Drawings, zone lists and processor settings are handed over for later updates.",
    },
  ],
  // Same badges as the AV control and AV programming pages
  certs: {
    title: "Certifications & Partnerships",
    text: "Partner status and credentials held across our AV design, programming and audio teams.",
    logos: [
      { src: "/assets/images/av-consulting-design/partner6.svg", alt: "Crestron Certified Integrated Partner" },
      { src: "/assets/images/av-consulting-design/partner1.svg", alt: "Certified Crestron Programmer" },
      { src: "/assets/images/av-consulting-design/partner4.svg", alt: "AMX Certified Expert (ACE)" },
      { src: "/assets/images/av-consulting-design/partner5.svg", alt: "AVIXA Certified Technology Specialist (CTS)" },
      { src: "/assets/images/av-consulting-design/partner3.svg", alt: "AVIXA Network Professional (ANP)" },
      { src: "/assets/images/av-consulting-design/partner2.svg", alt: "Biamp Certified Technician" },
    ],
  },
};

export const faqData = {
  tag: "FAQs",
  heading: "PA & Audio Questions Answered",
  highlightLast: 2,
  faqData: [
    {
      question: "What is the best PA system for a commercial building?",
      answer:
        "The best PA system for a commercial building is the one matched to its layout, background noise and the way each area is used, which is why we survey the site before recommending any product. A lobby with stone floors calls for different speakers than a carpeted office floor. Our engineers then select options from our partner brands that fit both the space and your budget.",
    },
    {
      question: "How many zones does a building need?",
      answer:
        "A PA system needs one zone for each area with its own announcements, music or volume. Small offices often manage with a few, while hotels and malls can run to dozens. When we design a public address system in Dubai, the zone list is agreed during the site survey and can usually grow later on a networked platform.",
    },
    {
      question: "How much does PA system installation in Dubai cost?",
      answer:
        "Pricing for PA system installation in Dubai depends mainly on the number of zones, the speaker types and whether existing PA equipment can be reused. A single meeting space and a multi-floor hotel differ widely in scope. After the site survey, we send a proposal that lists the equipment, labor and timeline line by line.",
    },
    {
      question: "Can announcements be made from our phone system?",
      answer:
        "Yes, staff can page through a PA system from a desk phone when the IP phone platform and paging equipment support SIP paging. Depending on the selected audio processor, a compatible SIP interface or gateway may be needed. We confirm compatibility with your phone system during design.",
      links: [{ text: "IP phone platform", href: "/ip-telephone-solutions-dubai" }],
    },
    {
      question: "Do you supply a PA system for band performances and live events?",
      answer:
        "We do, for venues that host live music as well as speeches and presentations. A PA system for band performances typically combines a digital mixing console, stage monitors and main speakers sized to the room. Hotel ballrooms, auditoriums and event halls are where these professional live audio systems are most often installed.",
    },
    {
      question: "Do you install outdoor speakers?",
      answer:
        "Yes, we install weather-rated speakers for terraces, pool decks, courtyards and building exteriors, using mounting suited to UAE heat, humidity and sun exposure. Each outdoor area runs as its own zone with its own level. Poolside music then stays at a comfortable volume without carrying into nearby rooms or offices.",
    },
    {
      question: "What is Dante, and do we need it?",
      answer:
        "Dante is a protocol that carries audio over a standard computer network, and it is most useful when a system spans several rooms or floors. Sources and zones can then be added through the network with fewer dedicated cable runs. For a small single-zone setup, conventional audio cabling usually works well.",
      links: [{ text: "conventional audio cabling", href: "/audio-video-cabling" }],
    },
    {
      question: "How long does professional sound system installation take?",
      answer:
        "Timelines for professional sound system installation depend on building size, the number of zones and how far the fit-out has progressed. A single hall is the quickest to complete. Multi-floor buildings take longer because cabling, rack work and tuning happen zone by zone, and you receive a project timeline once the scope is confirmed.",
    },
    {
      question: "Do you handle public address system installation across the UAE?",
      answer:
        "Yes, our Dubai-based team carries out public address system installation in the UAE for offices, hotels, schools and retail sites, with projects outside Dubai scheduled around site access and travel. The survey, design and commissioning process stays the same wherever the site is located.",
    },
    {
      question: "Do you provide maintenance after installation?",
      answer:
        "Maintenance for professional audio systems in Dubai is available to clients with an AV annual maintenance contract (AMC). The AMC covers scheduled preventive visits, fault response within agreed times and remote checks on networked systems by our engineers. Clients without an AMC can book service visits as needed.",
      links: [{ text: "AV annual maintenance contract", href: "/av-annual-maintenance-contract" }],
    },
  ],
};

const spaces = [
  "Offices and corporate buildings",
  "Hotels, restaurants and ballrooms",
  "Retail and malls",
  "Auditoriums and halls",
  "Schools and universities",
  "Places of worship",
  "Other",
];

export const ctaData: EnquiryTabsData = {
  tag: "Get Started",
  heading: "Better Sound Begins\n With a Single Site Visit",
  highlightLast: 5,
  steps: [
    "Tell us about your building and how you plan to use audio in each area.",
    "Our AV team reviews your spaces, zones and existing equipment on site.",
    "You receive a proposal with a zone plan, equipment list and timeline.",
  ],
  ticks: ["On-site survey", "Zone-by-zone plan", "Clear scope before installation"],
  ticksAfterSteps: true,
  glance: {
    strong: "Professional audio and PA systems in Dubai",
    text: `· ${clients}+ UAE clients · ${years}+ years. Design, supply, installation and support from one accountable partner.`,
  },
  legend: "What do you need?",
  tabs: [
    { value: "new", label: "New system", title: "Plan a new audio system", pickName: "New system", doneName: "audio system" },
    { value: "upgrade", label: "Upgrade existing system", title: "Upgrade an existing audio system", pickName: "Upgrade existing system", doneName: "upgrade" },
    { value: "multi", label: "Multiple buildings or sites", title: "Plan audio across buildings or sites", pickName: "Multiple buildings or sites", doneName: "multi-site" },
    { value: "expert", label: "Talk to an audio engineer", title: "Talk to an audio engineer", pickName: "Talk to an audio engineer", doneName: "consultation" },
  ],
  fields: [
    { name: "space_type", label: "Type of space", type: "select", show: ["new", "upgrade", "multi"], full: true, empty: "Not sure yet", options: spaces },
    {
      name: "audio_scope",
      label: "What should the system do?",
      type: "checks",
      show: ["new", "upgrade", "multi"],
      full: true,
      options: ["Paging and announcements", "Background music", "Speech in halls", "Meeting room audio", "Event PA", "Outdoor areas"],
    },
    {
      name: "zones",
      label: "Areas or zones",
      type: "select",
      show: ["new", "upgrade", "multi"],
      empty: "Not sure",
      options: ["1", "2 to 5", "6 to 15", "16 to 50", "Over 50"],
    },
    {
      name: "current_brand",
      label: "Current audio brand",
      type: "select",
      show: ["upgrade", "multi"],
      empty: "None or not sure",
      options: ["JBL", "Bose Professional", "QSC or Q-SYS", "Yamaha", "Biamp", "Shure", "Sennheiser", "Other or mixed"],
    },
    { name: "sites", label: "Number of locations", type: "number", show: ["multi"], placeholder: "2" },
    {
      name: "timeline",
      label: "Target completion",
      type: "select",
      show: ["new", "upgrade", "multi"],
      empty: "Not fixed yet",
      options: ["Within 1 month", "1 to 3 months", "3 to 6 months", "Over 6 months"],
    },
    {
      name: "current_setup",
      label: "What is wrong with the sound today?",
      type: "textarea",
      show: ["upgrade"],
      full: true,
      placeholder: "e.g. Announcements hard to understand, music too loud in some areas, feedback in the hall",
    },
  ],
  initial: { audio_scope: "Paging and announcements" },
  linkFields: ["space_type"],
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Location, building stage, fit-out timeline",
  page: "professional-audio-pa-systems",
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/lets-talk",
  submitText: "Get consultation",
  sendingText: "Sending…",
  smallText: "A GS IT AV specialist will review your request and reply with next steps.",
  errorText: `Sorry, your request did not send. Please try again, or call ${contactData.phone}.`,
  doneTitle: "Thank you. Your request is in.",
  engineer: "AV specialist",
  againText: "Send another request",
};
