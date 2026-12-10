import { contactData } from "@/app/components/common/data";
import { DoorClosed, User } from "lucide-react";
import { portfolioData, TrustedbyData as sharedTrustedbyData } from "../common/data";
import { SITE } from "../common/site";

export const bannerData = {
  tag: "Video Conferencing Solutions Dubai, UAE · Since 2013 ",
  heading: "Video Conferencing Solutions in Dubai ",
  highlightLast: 3,
  description:
    "GS IT installs reliable video conferencing equipment scaled to your space, helping teams collaborate clearly with authorized hardware on your chosen platform. ",
  backgroundImage: "/assets/images/video-conf/banner.jpeg",
  backgroundImageAlt:
    "Video conferencing solutions in Dubai for modern business meeting rooms",
  mobbanner: "/assets/images/video-conf/video-conf-mob1.jpeg",
  points: [
    { value: `Since 2013`, desc: "Deploying AV solutions in the UAE " },
    { value: "One-Touch", desc: "Join from the room controller" },
    { value: "Multi-Platform ", desc: "Teams, Zoom & Webex certified " },
    { value: "UAE Support ", desc: "Full AMC coverage across emirates " },
  ],
  buttons: [
    {
      text: "Explore Our Solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "/",
    },
    {
      text: "Get a free consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/",
    },
  ],
};

const clientLogoAltTexts = [
  "INB client logo",
  "American School client logo",
  "MultiBank Group client logo",
  "Bayara client logo",
  "Emaar client logo",
];

export const videoConferencingTrustedByData = sharedTrustedbyData.map(
  (client, index) => ({
    ...client,
    alt: clientLogoAltTexts[index] ?? client.alt,
  }),
);

export const rightFitData = {
  tag: "Overview",
  heading:
    "Hybrid Meetings Without the Gap:\nVideo Conferencing Solutions in Dubai",
  highlightLast: 5,
  subhead:
    "Whether your team is connecting with remote colleagues or presenting to clients overseas, GS IT enables professional and productive interactions through video conference room solutions customized to your spaces. ",
  features: [
    {
      titleLine1: "Built for ",
      titleLine2: "Your Platform ",
      description:
        "Runs natively on Teams, Zoom, and Webex without setup or complex downloads. ",
      featured: false,
      pattern: false,
    },
    {
      titleLine1: "Right Sized",
      titleLine2: "to Each Space",
      description:
        "Displays, mics, and cameras match the exact room size for optimal audio visuals. ",
      featured: false,
      pattern: false,
    },
    {
      titleLine1: "No Seat ",
      titleLine2: "Left Off-Screen ",
      description:
        "Wide-angle lenses adjust dynamically to keep the entire room clearly in view. ",
      featured: true,
      pattern: true,
    },
    {
      titleLine1: "Any Device, ",
      titleLine2: "Any Guest ",
      description:
        "BYOD capabilities support visitors to join discussions from their own devices. ",
      featured: false,
      pattern: false,
    },
    {
      titleLine1: "Easy to Use",
      titleLine2: "Without Expert Support",
      description:
        "Simple touch controls and straightforward guides let staff run meetings smoothly. ",
      featured: false,
      pattern: false,
    },
    {
      titleLine1: "One Partner from",
      titleLine2: "Survey to Support",
      description:
        "A single vendor manages site evaluation, hardware installation, and <a href='/it-amc-dubai' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>maintenance</a>. ",
      featured: false,
      pattern: true,
    },
  ],
  video: {
    thumbnail: "/assets/images/video-conf/video2.jpg",
    videoUrl: "/assets/videos/meeting-room.mp4",
    // videoUrl: "https://www.youtube.com/embed/2kVbUEsn8uk?si=wc77rvXdgdY6whzA",
  },
};
export const probData = {
  tag: "The Problem",
  heading: "Common {{Challenges}} \n That Impact Video Collaborations",
  highlightLast: 4,
  subhead:
    "Even the best teams struggle when conferencing technology creates friction. Modern video conference room solutions should remove barriers and create a consistent experience for every participant.",
  servicesData: [
    {
      icon: "/assets/images/icons/audiolinesx.svg",
      title: "Poor Audio Quality",
      description:
        "Background noise and uneven voice capturing ruin clarity and stall meetings.",
      href: "#",
      featured: true,
    },
    {
      icon: "HeartHandshake",
      title: "Inconsistent User Experience",
      description:
        "Varied room setups and tricky device behaviors slow adoption and productivity.",
      href: "#",
      featured: false,
    },
    {
      icon: "TabletSmartphone",
      title: "Platform Compatibility Issues",
      description:
        "Switching between various meeting apps causes unexpected glitches and delays.",
      href: "#",
      featured: false,
    },
    {
      icon: "HouseWifi",
      title: "Remote Participant Engagement",
      description:
        "Subpar audio or video stream drops make remote team members feel excluded.",
      href: "#",
      featured: false,
    },
    {
      icon: "MapPlus",
      title: "Scaling Across Locations",
      description:
        "Keeping conferencing consistent across all branches needs centralized planning.",
      href: "#",
      featured: false,
    },
    {
      icon: "Cable",
      title: "Complex Cable Setup",
      description:
        "Messy cables and physical dongles delay start times and introduce failure points.",
      href: "#",
      featured: false,
    },
  ],
};

export const videoConferencingItems = {
  tag: "Our Customized Solutions",
  heading: "Video Conferencing \n Designed for Every Workspace",
  subhead:
    "Different environments require different conferencing approaches. GS IT delivers video conferencing devices that align with room size, user expectations, and collaboration needs.",
  highlightLast: 4,
  items: [
    {
      id: "huddle",
      tag: "Huddle Room",
      title: "Quick Collaboration Spaces",
      icon: "DoorClosed",
      peopleIcon: "User",
      people: "2-4 People",
      description:
        "Purpose-built systems for quick team discussions that deliver a smooth meeting experience for 2-4 people.",
      imageAlt: "Huddle room video conferencing setup for small teams",
      tags: [
        "All-in-one video bar ",
        "Echo tuned to the room ",
        "One-touch join ",
      ],
      image: "/assets/images/video-conf/custom-solution/huddle-room.jpeg",
    },
    {
      id: "small-office",
      tag: "Small Meeting Room",
      title: "A Video Bar with Room to Grow",
      icon: "DoorClosed",
      peopleIcon: "User",
      people: "5–8 People",
      description:
        "Video conferencing systems that help growing teams connect with clients and remote staff without complexity.",
      imageAlt: "Small meeting room video conferencing system",
      tags: [
        "Group and speaker framing",
        "Extension mic for far seats",
        "Split screen",
      ],
      image: "/assets/images/video-conf/custom-solution/small-meeting.jpeg",
    },
    {
      id: "mid-boardroom",
      tag: "Medium Conference Room",
      title: "Where One Device Stops Being Enough",
      icon: "DoorClosed",
      peopleIcon: "User",
      people: "9–12 People",
      description:
        "Designed for structured discussions where clear communication and dependable room coverage are essential.",
      imageAlt: "Medium conference room video conferencing setup",
      tags: ["PTZ or dual cameras", "Table or ceiling mics", "All-in-one display"],
      image: "/assets/images/video-conf/custom-solution/medium-conference.jpeg",
    },
    {
      id: "large-rooms",
      tag: "Large Room / Boardroom",
      title: "Board-Level Calls, Every Voice Covered",
      icon: "DoorClosed",
      peopleIcon: "User",
      people: "13–20 People",
      description:
        "Multi-camera systems and distributed audio ensure every participant can be seen and heard across larger spaces.",
      imageAlt:
        "Large boardroom video conferencing system with integrated audio and video",
      tags: [
        "Mic-based speaker tracking",
        "DSP-based audio system",
        "Advanced control system",
      ],
      image: "/assets/images/video-conf/custom-solution/large-room.jpeg",
    },
    {
      id: "training",
      tag: "Training / Town Hall",
      title: "Built for Learning & Knowledge Sharing",
      icon: "DoorClosed",
      peopleIcon: "User",
      people: "21+ People",
      description:
        "Designed for instructor-led sessions where clear presentation delivery and audience participation matter equally.",
      imageAlt: "Training room video conferencing and presentation setup",
      tags: [
        "Presenter and audience tracking",
        "Audience microphones",
        "Live streaming & recording",
      ],
      image: "/assets/images/video-conf/custom-solution/training.jpeg",
    },
    // {
    //   id: "hybrid",
    //   tag: "Multi-Site & Hybrid Offices",
    //   title: "One Standard Across Every Location",
    //   icon: "DoorClosed",
    //   peopleIcon: "User",
    //   people: null,
    //   description:
    //     "Delivers consistent meeting experience for office teams and remote participants across different locations.",
    //   tags: ["One interface", "Cross-platform joining", "Central management"],
    //   image: "/assets/images/video-conf/room6.jpeg",
    // },
  ],
};

export interface TechComponentItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const smarterEquipmentData = {
  tag: "TECHNICAL COMPONENTS",
  heading: "Smarter AV Elevating \nHybrid Meetings ",
  highlightLast: 2,
  subhead:
    "GS IT supplies and installs the full range of hardware that makes a video conferencing system function as intended. Each category below is available individually or as part of a complete conference room audio video solution.",
  items: [
    {
      image: "/assets/images/video-conf/tech-components/ptz-camers.jpeg",
      imageAlt: "PTZ and wide-angle cameras for video conferencing rooms",
      title: "PTZ & Wide-Angle Cameras",
      description:
        "Pan-tilt-zoom and fixed-angle conference cameras matched to the room's seating count and depth.",
    },
    {
      image: "/assets/images/video-conf/tech-components/room-audio.jpeg",
      imageAlt: "Conference room audio system and microphone arrays",
      title: "Room Audio & Microphone Arrays",
      description:
        "Advanced ceiling and table mic systems with DSP processing for clear voice capture across the room. ",
    },
    {
      image: "/assets/images/video-conf/tech-components/video-bar.jpeg",
      imageAlt: "All-in-one video bars for compact meeting rooms",
      title: "Video Bars for Compact Spaces",
      description:
        "All-in-one camera, microphone and speaker units that suit huddle and small rooms up to around eight seats.",
    },
    {
      image: "/assets/images/video-conf/tech-components/wireless-byod.jpeg",
      imageAlt: "Wireless screen sharing and BYOD video conferencing solution",
      title: "Wireless Sharing & BYOD ",
      description:
        "Cable-free content sharing from any device on a segmented network without drivers or app installation.",
    },
    {
      image: "/assets/images/video-conf/tech-components/controll-system.jpeg",
      imageAlt: "Integrated video conferencing room control system",
      title: "Control Systems",
      description:
        "One touch panel runs cameras, displays, audio and lighting, with presets programmed for each room by our in-house team.",
    },
    {
      image: "/assets/images/video-conf/tech-components/all-in-one-1.jpeg",
      imageAlt: "Interactive display solutions for video conferencing rooms",
      title: "All-in-One Display Solutions",
      description:
        "Touch-enabled panels for annotation, co-editing and content sharing during video conference sessions. ",
    },
  ],
};
// export const approachData = {
//   tag: "Deployment Procedure ",
//   heading: "How We Deploy Video \n Conferencing Solutions in Dubai ",
//   highlightLast: 4,
//   subhead:
//     "We always deploy audio video conferencing solutions following a defined process. Each stage is completed and signed off before the next begins, so there are no specification gaps at installation and no configuration surprises at commissioning.",
//   data: [
//     {
//       number: "01",
//       title: "Site Assessment & System Design",
//       description:
//         "Engineers measure dimensions, analyze acoustics and verify network readiness before making design choices.",
//     },
//     {
//       number: "02",
//       title: "Hardware Supply & Procurement",
//       description:
//         "We source authorized equipment with full warranties, verifying every physical item prior to installation.",
//     },
//     {
//       number: "03",
//       title: "Professional Installation & Cabling",
//       description:
//         "All hardware is mounted professionally, hiding cables to deliver an exceptionally clean and lasting finish.",
//     },
//     {
//       number: "04",
//       title: "Configuration, Testing & Training",
//       description:
//         "After provisioning your Zoom or Teams room, we test call quality and walk your staff through the system.",
//     },
//     {
//       number: "05",
//       title: "Ongoing Support & AMC",
//       description:
//         "Annual contracts cover critical firmware updates, fast fault responses, and SLA-backed on-site support.",
//     },
//   ],
// };
export const approachData = {
  tag: "DEPLOYMENT PROCEDURE",
  heading: "How We Deploy Video \n Conferencing Solutions in Dubai",
  highlightLast: 4,
  subhead:
    "We always deploy <a href='/meeting-room-solutions' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>audio video meeting solutions</a> following a structured process. Each stage is completed and signed off before the next begins, so there are no specification gaps at installation and no configuration surprises at commissioning.",
  data: [
    {
      number: "01",
      title: "Site Survey & Video Readiness Check",
      description:
        "We check camera sightlines, microphone coverage, screen size and network capacity in each room, and confirm which platforms your team uses.",
    },
    {
      number: "02",
      title: "System Design & Quote",
      description:
        "Camera positions, microphone coverage, displays and platform are specified room by room in a clear quotation.",
    },
    {
      number: "03",
      title: "On-Site Device Demo",
      description:
        "We bring the proposed video bar, camera or audio kit to your room and run a live test call, so you see and hear it before you approve.",
    },
    {
      number: "04",
      title: "Authorized Supply",
      description:
        "Once you approve the demo and quote, we order platform-certified hardware through authorised channels, with full manufacturer warranty.",
    },
    {
      number: "05",
      title: "Installation & Cabling",
      description:
        "Cameras, microphones, displays and <a href='/structured-cabling-company' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>cabling</a> installed neatly and coordinated with your fit-out team.",
    },
    {
      number: "06",
      title: "Platform & Network Setup",
      description:
        "Room accounts, calendars, device management, DSP tuning, quality of service and firewall rules configured.",
    },
    {
      number: "07",
      title: "Test Calls & Training",
      description:
        "Every room tested on real calls from every seat. Staff are trained in the room and IT gets admin training.",
    },
  ],
  handoverData: {
    tag: "At Handover",
    heading: "What you receive",
    subhead:
      "Every project closes with documentation, tested rooms and trained people, so your team is never dependent on memory.",
    items: [
      {
        id: "av-schematics",
        icon: "/assets/images/video-conf/process/schematic.svg",
        title: "AV Schematics & Drawings",
        description:
          "How every room is built, wired and connected",
      },
      {
        id: "equipment-register",
        icon: "/assets/images/video-conf/process/equipment.svg",
        title: "Equipment & Account Register",
        description: "Every device, model, firmware version and room account",
      },
      {
        id: "test-call-report",
        icon: "/assets/images/video-conf/process/test-call.svg",
        title: "Warranty report",
        description:
          "Warranty details for every device, with model, serial number and cover period",
      }, 
      {
        id: "staff-training",
        icon: "/assets/images/video-conf/process/training.svg",
        title: "Staff & Admin Training",
        description: "For the people who use the rooms and the IT team that manages them",
      },
      {
        id: "amc-contract",
        icon: "/assets/images/video-conf/process/av-amc.svg",
        title: "AV AMC contract",
        description: "24/7 remote help desk access and SLA-backed on-site support",
      },
    ],
  },
};

export const amcData = {
  tag: "AV AMC",
  heading: "Keep Every Room\nCall-Ready After Go-Live",
  descriptionParagraphs: [
    "With an AV AMC, your team gets regular checkups and fast technical support when issues pop up. GS IT offers dedicated AV maintenance plans to ensure consistent, hassle-free video conferencing in Dubai.",
    "Rooms installed by another company? We audit them first, document what is there, and then bring them under the same contract.",
  ],
  buttonText: "Explore Our Solutions",
  buttonHref: "#",
  cardTitle: "WHAT AN AV AMC COVERS",
  features: [
    {
      id: "help-desk",
      title: "24/7 remote help desk",
      description: "Remote diagnostics and fixes, around the clock",
    },
    {
      id: "onsite-support",
      title: "SLA-Backed On-Site Support",
      description:
        "Prompt physical intervention whenever devices fail on site.",
    },
    {
      id: "preventive-maintenance",
      title: "Preventive Maintenance Visits",
      description:
        "Scheduled inspections detect potential faults before calls.",
    },
    {
      id: "updates",
      title: "Firmware & Platform Updates",
      description: "Timely patches align room devices with platform changes.",
    },
    {
      id: "monitoring",
      title: "Device monitoring",
      description: "Real-time status checks flag unresponsive AV units early.",
    },
    {
      id: "training",
      title: "Refresher training",
      description: "User guidance for onboarding staff, new rooms, or updates.",
    },
  ],
};
export const techData = {
  tag: "CAPABILITIES & OUTCOMES",
  heading: "What Our Video Conferencing\n Systems Change for Your Team",
  highlightLast: 5,
  subhead:
    "Every capability GS IT configures is there for a business reason. Here is what each one does, and what changes for the people on both ends of the call.",
  servicesData: [
    {
      icon: "/assets/images/video-conf/capabilities/touch-controller.svg", // or your preferred path
      title: "Touch Controller & One-Tap Join",
      description:
        "Scheduled calendar meetings launch instantly via tabletop touch displays.",
      highlight:
        "Attendees connect on time without cable hunting or account logins.",
      href: "",
      featured: true,
    },
    {
      icon: "/assets/images/video-conf/capabilities/auto-framing.svg",
      title: "Auto-Framing & Speaker Tracking",
      description:
        "AI-powered cameras frame the entire group while following active speakers.",
      highlight:
        "Distributed team members maintain full context during group debates.",
      href: "",
      featured: true,
    },
    {
      icon: "/assets/images/video-conf/capabilities/noise-cancellation.svg",
      title: "Noise Cancellation & Echo Suppression",
      description:
        "Advanced acoustic filters eliminate background HVAC hums and typing sounds.",
      highlight:
        'Conversations flow without "can you repeat that?" interruptions.',
      href: "",
      featured: true,
    },
    {
      icon: "/assets/images/video-conf/capabilities/cross-platform.svg",
      title: "Cross-Platform Joining & BYOD",
      description:
        "Connect to Teams, Zoom, or Webex meetings through unified room hardware.",
      highlight:
        "Client calls run on the room's camera and audio, whoever sends the invite.",
      href: "",
      featured: true,
    },
    {
      icon: "/assets/images/video-conf/capabilities/remote-device.svg",
      title: "Remote Device Management",
      description:
        "Web portals provide technical teams with full visibility of hardware health metrics.",
      highlight:
        "Technical faults get resolved prior to scheduled calendar appointments.",
      href: "",
      featured: true,
    },
    {
      icon: "/assets/images/video-conf/capabilities/one-standard.svg",
      title: "One Standard Across Every Room",
      description:
        "Consistent layouts and user interfaces deploy uniformly across office locations.",
      highlight:
        "Staff use every room the same way, and new rooms are added without redesign.",
      href: "",
      featured: true,
    },
  ],
  ecosystemBadges: {
    title: "Built for the platforms you use every day",
    platforms: [
      {
        name: "Microsoft Teams",
        icon: "/assets/images/video-conf/capabilities/ecosystem/team.svg",
      },
      {
        name: "Zoom",
        icon: "/assets/images/video-conf/capabilities/ecosystem/zoom.svg",
      },
      {
        name: "Webex Meetings",
        icon: "/assets/images/video-conf/capabilities/ecosystem/webex.svg",
      },
      {
        name: "Pexip",
        icon: "/assets/images/video-conf/capabilities/ecosystem/pexip.svg",
      },
    ],
  },
};

export const platformCompatibilityData = {
  tag: "PLATFORM COMPATIBILITY",
  heading: "Built for the Platforms {{You}} \n  {{Use Everyday}}",
  highlightLast: 4,
  paragraphs: [
    `GS IT has been delivering interactive display solutions across Dubai and the UAE for ${portfolioData.years} Years. Businesses searching for interactive screens in Dubai trust GS IT to transform their meeting rooms, training centers, boardrooms, and classrooms into environments built for real collaboration.`,
    "Every interactive panel GS IT supply is a purpose-built professional tool. Unlike a consumer TV, an interactive flat panel display combines a high-resolution touch surface with built-in processing, integrated AV, and collaboration software all in a single device.",
  ],
  platforms: [
    { name: "Microsoft Teams", logo: "/assets/images/video-conf/icon1.svg" },
    { name: "Zoom", logo: "/assets/images/video-conf/icon2.svg" },
    { name: "Pexip", logo: "/assets/images/video-conf/icon3.svg" },
    {
      name: "Video Conferencing Platform",
      logo: "/assets/images/video-conf/icon4.svg",
    },
  ],
};
export const serverChoicesData = {
  tag: "BUSINESS OUTCOMES ",
  heading: "What Changes \n When Your Video Calls Actually Work ",
  highlightLast: 6,
  subhead:
    "Unreliable video conferencing in Dubai has a measurable cost: delayed meetings, excluded remote participants, and IT resources diverted to recurring AV faults. A properly installed video conferencing system avoids these friction points.",
  items: [
    {
      type: "card",
      icon: "CalendarCheck",
      title: "Meetings Start on Schedule",
      description:
        "Calendar-linked, one-touch join eliminates the annoying setup friction that routinely delays calls in makeshift spaces.",
    },
    {
      type: "card",
      icon: "Users",
      title: "Equal Presence for Offsite Teams",
      description:
        "Wide-angle lenses and room-grade audio let offsite colleagues see, hear, and contribute without repeating themselves.",
    },
    {
      type: "card",
      icon: "MonitorPlay",
      title: "Credibility in External Meetings",
      description:
        "High-end video setups signal deep operational maturity immediately, which matters immensely during vital client calls.",
    },
    {
      type: "card",
      icon: "Headset",
      title: "Lower IT Support Overhead",
      description:
        "Certified hardware with remote management and AMC coverage reduces ad-hoc fault callouts across every location.",
    },
    {
      type: "card",
      icon: "Handshake",
      title: "Consistent Experience Across Sites",
      description:
        "Standardized technology means staff deals with the same interface whether they are in Dubai or a remote branch office.",
    },
    {
      type: "card",
      icon: "TrendingUp",
      title: "Scalable as Your Business Grows",
      description:
        "Platform-certified gear integrates into existing management tools, expanding to new rooms without structural rework.",
    },
  ],
};
export const partnersData = {
  tag: "AUTHORISED PARTNERS",
  heading: "Hardware Backed by \n Direct Manufacturer Partnerships ",
  highlightLast: 3,
  imageSrc: "/assets/images/video-conf/GS.AV.svg",
  imageAlt: "GS AV logo",
  rightDescription:
    "We choose equipment for the room, not the other way round. Crestron, QSC and Yealink are brands we're authorised dealers for.",
};
export const logoData = [
  { src: "/assets/images/meetingroom/tecpartner1.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner2.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner3.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner4.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner5.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner6.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner7.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner8.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner9.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner10.svg", alt: "" },
  { src: "/assets/images/meetingroom/tecpartner11.svg", alt: "" },
];

export const techPartnerData = [
  {
    id: "video-room",
    title: "Video & All-in-One Bars",
    logos: [
      { src: "/assets/images/meetingroom/tecpartner10.svg", alt: "Yealink" },

      { src: "/assets/images/meetingroom/tecpartner3.svg", alt: "Logitech" },
      { src: "/assets/images/meetingroom/tecpartner6.svg", alt: "Poly" },
      { src: "/assets/images/meetingroom/tecpartner9.svg", alt: "Barco" },
      { src: "/assets/images/meetingroom/tecpartner8.svg", alt: "Cisco" },
      { src: "/assets/images/video-conf/tech-partner/avr.svg", alt: "avr" },
      {
        src: "/assets/images/video-conf/tech-partner/huddly.svg",
        alt: "huddly",
      },
      { src: "/assets/images/meetingroom/tecpartner5.svg", alt: "Jabra" },
    ],
  },
  {
    id: "audio-dsp",
    title: "Audio Systems",
    logos: [
      { src: "/assets/images/meetingroom/tecpartner2.svg", alt: "QSC" },
      {
        src: "/assets/images/video-conf/tech-partner/shure.svg",
        alt: "Shure",
      },
      {
        src: "/assets/images/video-conf/tech-partner/sennheiser.svg",
        alt: "Sennheiser",
      },
      // {
      //   src: "/assets/images/video-conf/tech-partner/clearone.svg",
      //   alt: "ClearOne",
      // },
      { src: "/assets/images/meetingroom/tecpartner7.svg", alt: "Biamp" },
      {
        src: "/assets/images/video-conf/tech-partner/yamaha.svg",
        alt: "Yamaha",
      },
      { src: "/assets/images/video-conf/tech-partner/jbl.svg", alt: "JBL" },
      // { src: "/assets/images/video-conf/tech-partner/bose.svg", alt: "Bose" },
    ],
  },
  {
    id: "displays",
    title: "Displays",
    logos: [
      {
        src: "/assets/images/video-conf/tech-partner/clevertouch.svg",
        alt: "Clevertouch",
      },
      {
        src: "/assets/images/video-conf/tech-partner/onescreen.svg",
        alt: "OneScreen",
      },
      // {
      //   src: "/assets/images/video-conf/tech-partner/maxhub.svg",
      //   alt: "Maxhub",
      // },
      {
        src: "/assets/images/video-conf/tech-partner/samsung.svg",
        alt: "Samsung",
      },
      { src: "/assets/images/video-conf/tech-partner/lg.svg", alt: "LG" },
      { src: "/assets/images/video-conf/tech-partner/sony.svg", alt: "Sony" },
      {
        src: "/assets/images/video-conf/tech-partner/sharp-nec.svg",
        alt: "Sharp/NEC",
      },
    ],
  },
  {
    id: "control-systems",
    title: "Control Systems",
    logos: [
      {
        src: "/assets/images/video-conf/tech-partner/crestron.svg",
        alt: "Crestron",
      },
      {
        src: "/assets/images/video-conf/tech-partner/q-sys.svg",
        alt: "Q-SYS",
      },
      {
        src: "/assets/images/video-conf/tech-partner/extron.svg",
        alt: "Extron",
      },
      { src: "/assets/images/video-conf/tech-partner/amx.svg", alt: "AMX" },
      {
        src: "/assets/images/video-conf/tech-partner/kramer.svg",
        alt: "Kramer",
      },
    ],
  },
];

export const AvCertificateData = {
  title:"AV certifications held by our engineers",
  data: [
    {
      id: "crestron",

      src: "/assets/images/video-conf/certificate/crestron.svg",
      alt: "Crestron Certificate",
    },

    {
      id: "q-sys",

      src: "/assets/images/video-conf/certificate/q-sys.svg",
      alt: "Q-SYS Certificate",
    },
    {
      id: "yealink",

      src: "/assets/images/video-conf/certificate/yealink.svg",
      alt: "Yealink Certificate",
    },
    {
      id: "microsoft",

      src: "/assets/images/video-conf/certificate/microsoft.svg",
      alt: "Microsoft Certificate",
    },
    {
      id: "extron",

      src: "/assets/images/video-conf/certificate/extron.svg",
      alt: "Extron Certificate",
    },
    {
      id: "cisco",
      src: "/assets/images/video-conf/certificate/cisco.svg",
      alt: "Cisco Certificate",
    },
  ],
};
// export const whyChooseUsData = {
//   tag: "WHY GS IT",
//   heading: "What Sets Our Video Conferencing \n Solutions Apart in Dubai",
//   highlightLast: 4,
//   subhead: `Selecting a video conferencing supplier in Dubai is not only about hardware pricing. The quality of the installation, the depth of platform knowledge, and the reliability of post-installation support determine whether the investment performs over time.`,
//   points: [
//     {
//       title: "Dubai-Based Engineers",
//       description:
//         "Our local engineers design, install, and service your system, delivering faster on-site responses for critical faults.",
//     },
//     {
//       title: "Manufacturer-Authorized Supply",
//       description:
//         "Direct partnerships grant you genuine warranty support, access to the latest product ranges, and zero grey-market risks.",
//     },
//     {
//       title: "Platform-Certified Hardware",
//       description:
//         "Video conferencing systems with verified certification for Teams, Zoom, or Webex before the workspace is handed over.",
//     },
//     {
//       title: "Transparent, Scope-Based Pricing",
//       description:
//         "You receive a detailed bill of materials upfront without any hidden installation charges or surprise post-survey additions.",
//     },
//     {
//       title: "Full Documentation at Handover",
//       description:
//         "Each project concludes with as-built drawings, a complete hardware configuration inventory, and a live training session.",
//     },
//     {
//       title: "Proactive AMC Coverage",
//       description:
//         "Expect scheduled firmware updates, quarterly preventive maintenance visits, and priority on-site response via live calls.",
//       link: "/",
//     },
//   ],
// };
export const whyChooseUsData = {
  tag: "WHY GS IT",
  heading: "What Sets Our Video Conferencing \n Solutions Apart in Dubai",
  highlightLast: 4,
  subhead:
    "Selecting a video conferencing supplier in Dubai is not only about hardware pricing. The quality of the installation, the depth of platform knowledge, and the reliability of post-installation support determine whether the investment performs over time.",
  points: [
    {
      title: "Pre-Configured Platform Kits",
      description:
        "Teams and Zoom Room kits supplied with integrated calendars, accounts, and controls.",
    },
    {
      title: "Acoustics Tuned for Clarity",
      description:
        "Microphones and digital signal processors calibrated to room acoustics for voice clarity.",
    },
    {
      title: "Single-Vendor AV & Network",
      description:
        "GS AV handles room systems; GS IT and GS Security configure network rules and firewalls.",
    },
    {
      title: "In-House Control Programming",
      description:
        "Control code written internally supports one-touch start, camera presets, and controls.",
    },
    {
      title: "High-Availability AV Architecture",
      description:
        "Redundant power and dual signal routes protect live video conferencing against failures.",
    },
    {
      title: "Proactive AMC Coverage",
      description:
        "Round-the-clock <a href='/remote-it-support-dubai' class='font-medium no-underline text-[#CFE0FF] transition-colors duration-200 hover:text-white'>remote help desk</a> backed by scheduled preventive visits and field response.",
    },
  ],
};
export const challengesData = {
  tag: "CHALLENGES WE RESOLVE",
  heading: "Solving Your Frustrating Video Conferencing Issues",
  highlightLast: 3,
  subhead:
    "Subpar meeting quality usually points to poor audio reach, wrong camera placement, or unoptimized networks. A properly installed video conferencing system avoids these friction points.",
  items: [
    {
      id: "voices-fade",
      problemLabel: "The Problem",
      problemTitle: "Voices fade at the far end",
      problemDescription:
        "A central table device fails to capture participants sitting further away, leaving soft voices unheard.",
      solutionLabel: "Our solution",
      solutionDescription:
        "We map microphone coverage per seat, install ceiling or table units, and verify audio pickup from all positions.",
    },
    {
      id: "distant-faces",
      problemLabel: "The Problem",
      problemTitle: "Distant faces unclear for remote attendees",
      problemDescription:
        "A fixed wide shot shows the whole table, so faces are small, and it is hard to identify the speaker.",
      solutionLabel: "Our solution",
      solutionDescription:
        "AI-powered cameras with auto-framing and speaker tracking automatically highlight whoever is actively speaking.",
    },
    {
      id: "unexpected-platform",
      problemLabel: "The Problem",
      problemTitle: "Clients invite you on unexpected platform",
      problemDescription:
        "The room runs Teams, but a client sends a Zoom or Webex link, forcing everyone to crowd around one laptop.",
      solutionLabel: "Our solution",
      solutionDescription:
        "We configure cross-platform joining where the room system supports it, with a tested BYOD connection as fallback.",
    },
    {
      id: "bandwidth-lags",
      problemLabel: "The Problem",
      problemTitle: "Bandwidth lags cause dropped calls",
      problemDescription:
        "Room devices on shared <a href='/wifi-solutions' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>Wi-Fi</a> or an unplanned network segment lose quality whenever office traffic peaks.",
      solutionLabel: "Our solution",
      solutionDescription:
        "AV hardware receives dedicated network segmentation, prioritized bandwidth, and precise <a href='/next-generation-firewall' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>firewall access</a>.",
    },
    {
      id: "inconsistent-controls",
      problemLabel: "The Problem",
      problemTitle: "Inconsistent controls across rooms",
      problemDescription:
        "Different equipment and controls in every room mean retraining staff and more support tickets.",
      solutionLabel: "Our solution",
      solutionDescription:
        "Standardized systems, interfaces, and joining methods are deployed per room size and managed centrally.",
    },
    {
      id: "inefficient-setup",
      problemLabel: "The Problem",
      problemTitle: "Inefficient setup delays meetings",
      problemDescription:
        "Tangled cords, missing adapters, and sign-in steps waste the first five minutes of scheduled sessions.",
      solutionLabel: "Our solution",
      solutionDescription:
        "Calendar-linked touch controllers enable one-touch joins, while tested wireless and cable options handle screen sharing.",
    },
  ],
};

export const recomData = {
  backgroundImage: "/assets/images/video-conf/ctabanner.jpeg",
  backgroundImageAlt:
    "Professional using a video conferencing system for a business meeting",
  mobbanner: "/assets/images/video-conf/mobctabanner.jpg",
  tag: "",
  heading: "Ready to upgrade your \n video conferencing setup? ",
  highlightLast: 8,
  description:
    "Tell us about your rooms and the platform you use. A GS AV engineer will assess them, recommend the right system for each one, and send a clear, itemized quote.",

  cta: "Get a free site assessment",
  points: [
    "Authorized Partner Sourcing ",
    "Platform-Certified Hardware ",
    "Multi-Room Project Capability ",
    "UAE-Wide AMC Coverage",
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on \n Video Conferencing Solutions in Dubai ",
  highlightLast: 9,
  faqData: [
    {
      question:
        "What hardware does GS IT recommend for a small office video conferencing setup?",
      answer:
        "For rooms seating two to four people, an all-in-one video bar from Logitech or Yealink with an integrated camera, speaker, and microphone is recommended. It connects directly to the room display and requires no dedicated compute hardware beyond a laptop or a compact codec device.",
    },
    {
      question:
        "Can GS IT install video conferencing equipment for a large conference room?",
      answer:
        "Yes. GS IT deploys video conference cameras for large rooms with wide field-of-view optics, distributed microphone arrays, and multi-screen display configurations. Room acoustics and seating layout are evaluated before any hardware is specified. ",
    },
    {
      question:
        "How does GS IT size a video conference camera for a large room?",
      answer:
        "Camera selection for large conference rooms is based on room depth, seating count, and table configuration. Rooms beyond four meters typically need a PTZ camera with optical zoom and auto-framing to ensure remote participants see all seated attendees without a fixed wide-angle lens cutting off the table ends.",
    },
    {
      question:
        "How much does a video conference setup at the office typically cost? ",
      answer:
        "Costs vary based on room size, equipment tier, and platform requirements. A small office video conferencing solution starts significantly lower than a large-room system with PTZ cameras and distributed audio. GS IT provides a detailed, itemized quote after the free site assessment. ",
    },
    {
      question:
        "What is a wireless video conference system and is it reliable for business use?",
      answer:
        "Wireless systems use a receiver connected to room display hardware, allowing participants to share content from their own devices without cables. Enterprise-grade wireless conferencing systems are reliable for business use when installed on a stable dedicated network connection. ",
    },
    {
      question: "How long does a video conferencing installation take? ",
      answer:
        "Most single-room installations complete within one business day. Multi-room projects are phased to avoid operational disruption. GS IT schedules cabling and installation work around your business hours where needed, including evening slots for sensitive environments. ",
    },
    {
      question:
        "Do you offer video conferencing solutions for small offices in Dubai?",
      answer:
        "Yes. GS IT configures small office video conferencing solutions using compact all-in-one video bars and USB camera units that are straightforward to use without dedicated IT management. Setups are ready for Teams or Zoom out of the box. ",
    },
    {
      question:
        "What is the difference between a video bar and a traditional camera and speaker setup? ",
      answer:
        "A video bar integrates the camera, microphone array, and speaker into a single unit, reducing cabling complexity and setup time. Traditional setups offer more flexibility for large rooms where a single device cannot provide adequate audio coverage across the full space. ",
    },
    {
      question:
        "Can GS IT set up video conferencing in a room that another company originally installed? ",
      answer:
        "Yes. GS IT conducts a technical audit of the existing installation, documents all audio video conferencing systems and configuration, and identifies what is reusable versus what requires replacement. Remediation costs and scope are presented before GS IT assumes ongoing responsibility for the system. ",
    },
    {
      question:
        "What is included in GS IT's AMC for video conferencing systems?",
      answer:
        "GS IT's AMC covers scheduled maintenance visits, firmware management, remote diagnostics, and priority on-site response for critical faults. Clients in Dubai receive same-day or next-business-morning attendance for failures affecting rooms scheduled for important calls.",
    },
  ],
};
export const seo = {
  title: "Expert Video Conferencing Solutions in Dubai | GS IT",
  description:
    "We provide top video conferencing solutions, systems, and equipment in Dubai. Elevate your meetings with GS IT's advanced video conferencing technology.",
  openGraph: {
    siteName: "GS IT - IT Solutions Company Dubai",
    title: "Video Conferencing Solutions in Dubai | GS IT",
    description:
      "Enhance business communication with professional video conferencing solutions in Dubai. GS IT provides video conferencing systems, meeting room integration and reliable AV solutions for businesses.",
    type: "website" as const,
    url: `${SITE}/video-conferencing-solutions`,
    image: {
      url: "https://cdn.gs-it.ae/images/video-conferencing-solutions/banner.jpeg",
      alt: "GS IT Video Conferencing Solutions for Business Meeting Rooms in Dubai",
    },
  },
  structuredData: {
    localBusiness: {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      name: "GS IT",
      legalName: "Global Surf IT Infrastructure",
      slogan: "One Partner. Every Layer of Your IT.",
      description:
        "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
      image: `${SITE}/images/logo.png`,
      url: `${SITE}/`,
      telephone: contactData.phone,
      email: "hello@gs-it.ae",
      address: {
        "@type": "PostalAddress",
        streetAddress: "SIT Tower, Dubai Silicon Oasis",
        addressLocality: "Dubai",
        postalCode: "13653",
        addressCountry: "UAE",
      },
      areaServed: {
        "@type": "Place",
        hasMap:
          "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747%22",
        geo: {
          "@type": "GeoCoordinates",
          latitude: 25.117789,
          longitude: 55.390675,
        },
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "17:30",
      },
      sameAs: [
        "https://twitter.com/gsituae",
        "https://www.facebook.com/gsituae/",
        "https://www.linkedin.com/company/gsituae/",
        "https://www.instagram.com/gsituae/",
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: Number(portfolioData.google_score),
        ratingCount: 82,
        reviewCount: 82,
      },
      review: [
        {
          "@type": "Review",
          author: {
            "@type": "Person",
            name: "Mark Jestony Catolos",
            jobTitle: "AV & Theatre Technical Team",
            worksFor: {
              "@type": "Organization",
              name: "Raha International School",
            },
          },
          reviewBody:
            "From the initial site visit to final commissioning, GS IT delivered a flawless audiovisual setup on schedule. Our IB Diploma Drama & Theatre facility at Raha International School is now fully equipped with state-of-the-art lighting and sound infrastructure.",
        },
      ],
    },
    service: {
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Video Conferencing Solutions Dubai",
      alternateName: "Professional Video Conferencing and Collaboration Solutions",
      description:
        "GS IT provides professional video conferencing solutions in Dubai, delivering customized systems for huddle rooms, small meeting rooms, medium conference rooms, large boardrooms, and training spaces. Solutions include PTZ cameras, video bars, microphone arrays, audio systems, interactive displays, wireless sharing, and integrated room controls, with support for Microsoft Teams, Zoom, and Webex.",
      url: `${SITE}/video-conferencing-solutions`,
      image: `${SITE}/images/gsit-logo.svg`,
      slogan: "Complete IT Solutions",
      areaServed: {
        "@type": "City",
        name: "Dubai",
        "@id": `${SITE}/contact-it-services-dubai#City`,
      },
      provider: {
        "@type": "Organization",
        name: "GS IT",
        "@id": `${SITE}/#Organization`,
        url: `${SITE}/`,
        logo: `${SITE}/images/gsit-logo.svg`,
        description:
          "GS IT (Global Surf IT Infrastructure) provides IT infrastructure, audio visual, collaboration, and technology solutions for businesses in Dubai.",
        telephone: contactData.phone,
        email: "support@gs-it.ae",
        address: {
          "@type": "PostalAddress",
          streetAddress: "SIT Tower, Dubai Silicon Oasis",
          postOfficeBoxNumber: "13653",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
        knowsLanguage: "English",
        slogan: "Complete IT Solutions",
        sameAs: [
          "https://twitter.com/gsituae",
          "https://www.facebook.com/gsituae/",
          "https://www.linkedin.com/company/gsituae/",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          name: "GS IT Support Contact Point",
          "@id": `${SITE}/contact-it-services-dubai#ContactPoint`,
          telephone: contactData.phone,
          email: "support@gs-it.ae",
          availableLanguage: "English",
        },
      },
    },
  },
};

