 import { portfolioData, contactData } from "../common/data";
import {
  videoRoomLogos,
  audioDspLogos,
  displayLogos,
  controlSwitchingLogos,
  certificationLogos as certs,
} from "../common/logos";

export const bannerData = {
  tag: "Meeting Room Solutions Dubai, UAE · Since 2013 ",
  heading:
    "All-Inclusive Customized \n Meeting Room Solutions for Businesses  ",
  highlightLast: 5,
  description:
    "From compact huddle spaces to complete boardrooms, we survey, install, and support every meeting room technology layer in businesses across UAE.",
  backgroundImage: "/assets/images/meetingroom/banner1.webp",
  backgroundImageAlt:
    "Presenter standing beside a wall display during a hybrid meeting in a modern meeting room",
  mobbanner: "/assets/images/meetingroom/meeting-room-mob.webp",
  mobbannerAlt:
    "Presenter standing beside a wall display while a colleague joins the meeting from the table",
  points: [
    { value: `${portfolioData.years}+ Years`, desc: "Deploying AV in UAE" },
    { value: "One Touch", desc: "Instant Meeting Join" },
    { value: "Any Room Size", desc: "Huddle Spaces to Training Rooms" },
    { value: "Certified", desc: "Teams, Zoom & Webex Hardware" },
  ],
  buttons: [
    {
      text: "See what we offer",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#what-we-offer", // the What We Offer section
      hideUrl: true,
    },
    {
      text: "Get a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#consultation", // the Book a Room Consultation form section
      hideUrl: true,
    },
  ],
};
export const rightFitData = {
  tag: "Overview",
  heading: "Collaborate Without Friction: \n Meeting Room Solutions in Dubai",
  highlightLast: 5,
  subhead: "GS IT delivers complete meeting room conference systems across the UAE, covering huddle spaces to executive boardrooms.",
    features: [
    {
      titleLine1: "Custom",
      titleLine2: "Room Design",
      "description": "Displays, cameras and audio selected around your room layout, seating capacity and meeting needs.",
      "featured": false,
      "pattern": false
    },
    {
      titleLine1: "Built Around",
      titleLine2: "Your IT Environment",
      "description": "Room technology that fits your conferencing platforms, network and security requirements.",
      "featured": false,
      "pattern": false
    },
    {
      titleLine1: "One-Touch Access",
      titleLine2: "to Your Meeting Platforms",
      "description": "Join Microsoft Teams, Zoom and other business meetings directly from the room controls.",
      "featured": true,
      "pattern": true
    },
    {
      titleLine1: "Clear Sharing",
      titleLine2: "& Participation",
      "description": "Simple presentation sharing and room-wide audio and video coverage keep in-room and remote participants involved.",
      "featured": false,
      "pattern": false
    },
    {
      titleLine1: "Designed for",
      titleLine2: "Long-Term Value",
      "description": "Equipment selected with compatibility, <a href='/av-annual-maintenance-contract' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>maintenance</a> and future upgrades in mind to protect your investment.",
      "featured": false,
      "pattern": false
    },
    {
      titleLine1: "Clear Ownership",
      titleLine2: "& Support",
      "description": "One accountable partner for design, installation, configuration, commissioning and ongoing support.",
      "featured": false,
      "pattern": true
    }
  ],
  video: {
    thumbnail: "/assets/images/meetingroom/meeting-room-video-thumb.jpg",
    alt: "Presenter holding a remote beside a wall display while colleagues watch from a meeting table",
    videoUrl: "/assets/videos/meeting-room.mp4",
  // videoUrl: "https://www.youtube.com/embed/2kVbUEsn8uk?si=wc77rvXdgdY6whzA",
  }
};

export const roomConfigTabsData = {
  tag: "Room Configurations", // update, header copy wasn't in the PHP you sent
  heading: "Solutions Sized for \n Every Meeting Environment",
  highlightLast: 3,
  subhead: "GS IT designs smart meeting room solutions based on room dimensions, participant numbers and how the space is actually used, whether it's a daily stand-up or a boardroom presentation.",
  ctaText: "Get a customized room proposal",
  ctaLink: "#consultation", // the Book a Room Consultation form section
  ctaHideUrl: true,
  footNote:
    "One room can support several of these activities. We plan the equipment around the way your team actually uses the space.",
  supportLabel: "What the room should support:",
  rooms: [
    {
      id: "huddle",
      tab: "Huddle Room",
      people: "2–4 people",
      label: "Huddle room, 2–4 people",
      title: ["A focused space", "for quick conversations."],
      description:
        "Turn a compact room into a ready-to-use space for quick catch-ups, interviews and focused hybrid calls.",
      idealFor: "Daily stand-ups, interviews, quick client calls",
      image: "/assets/images/meetingroom/huddle-1.jpeg",
      imageAlt: "Huddle room setup with video conferencing display and integrated audio",
      features: [
        { icon: "/assets/images/icons/userroundgroup.svg", title: "Make Room for People", text: "Keep the table clear and equipment compact." },
        { icon: "Laptop", title: "Include Remote Colleagues", text: "Frame seats close to the screen and capture quiet voices." },
        { icon: "MonitorUp", title: "Start Without a Setup Routine", text: "Give occasional users a simple way to connect." },
      ],
      usedTitle: "Small groups. Focused conversations.",
      usedText: "",
      scenarios: [
        {
          title: "Quick Team Catch-Ups",
          text: "A few colleagues step away from their desks to share progress, resolve a blocker and agree on the next action.",
          support: "A shared screen for updates and a simple way to bring a remote teammate into the conversation.",
        },
        {
          title: "Interviews & One-to-One Meetings",
          text: "An interviewer and hiring manager meet a remote candidate, or a manager holds a focused check-in with a colleague.",
          support: "Close-range camera framing and clear speech so the conversation feels personal.",
        },
        {
          title: "Short Client & Partner Calls",
          text: "Two or three team members join a customer call to clarify a requirement or answer a question together.",
          support: "A compact camera and audio setup that includes everyone, with laptop sharing when needed.",
        },
      ],
    },
    {
      id: "small",
      tab: "Small Meeting Room",
      people: "5–8 people",
      label: "Small meeting room, 5–8 people",
      title: ["Everyday meetings,", "with everyone involved."],
      description:
        "Share updates, meet customers and work through ideas in a room that supports daily collaboration.",
      idealFor: "Team meetings, project reviews, client discussions",
      image: "/assets/images/meetingroom/small-meeting.png",
      imageAlt: "Small meeting room with conference table and wall-mounted display",
      features: [
        { icon: "Volume2", title: "Hear the Whole Table", text: "Make voices clear at both the near and far seats." },
        { icon: "Cable", title: "Welcome Guests Easily", text: "Support the way staff and visiting presenters connect." },
        { icon: "/assets/images/icons/dooelock.svg", title: "Keep the Room Simple", text: "Make calls, presentations and sharing easy to control." },
      ],
      usedTitle: "Teams, clients and ideas. Around one table.",
      usedText: "",
      scenarios: [
        {
          title: "Daily Team Meetings",
          text: "The team gathers around the table to review priorities, share project updates and agree on next steps, with remote colleagues joining the call.",
          support: "Camera and microphone coverage for the full table, with straightforward joining and screen sharing.",
        },
        {
          title: "Client & Partner Discussions",
          text: "Sales, account and delivery teams walk a customer through a proposal or demonstration, whether the guest is in the room or online.",
          support: "Readable presentations, clear two-way conversation and a tested connection for visiting presenters.",
        },
        {
          title: "Brainstorming & Project Reviews",
          text: "A small project team shares designs, compares ideas and works through feedback on the same screen.",
          support: "Easy content sharing, with an interactive display and saved whiteboard notes when annotation is part of the work.",
        },
      ],
    },
    {
      id: "medium",
      tab: "Medium Conference Room",
      people: "9–12 people",
      label: "Medium conference room, 9–12 people",
      title: ["Bring teams, locations", "and ideas together."],
      description:
        "Departments can review work, present to stakeholders and run collaborative sessions with remote teams.",
      idealFor: "Department meetings, hybrid workshops, presentations",
      image: "/assets/images/meetingroom/medium.png",
      imageAlt: "Medium conference room with integrated meeting room technology",
      features: [
        { icon: "Armchair", title: "Reach Every Seat", text: "Plan microphone coverage for a longer table." },
        { icon: "/assets/images/icons/scale.svg", title: "Keep Faces & Content Visible", text: "Balance camera framing with presentation sightlines." },
        { icon: "Handshake", title: "Make Handovers Easy", text: "Let different presenters share without interrupting the meeting." },
      ],
      usedTitle: "Longer tables. Wider conversations.",
      usedText: "",
      scenarios: [
        {
          title: "Department & Cross-Office Meetings",
          text: "A department meets colleagues from another office to review performance, coordinate work and make decisions together.",
          support: "Clear voices along the longer table and camera views that include the far seats.",
        },
        {
          title: "Customer Presentations & Reviews",
          text: "Several stakeholders review a proposal, project milestone or demonstration while remote customers ask questions and contribute feedback.",
          support: "Content visible from every seat, clear presenter audio and a simple way to switch between presenters.",
        },
        {
          title: "Workshops & Design Discussions",
          text: "People from different teams map a process, review requirements or develop a plan together, including colleagues joining remotely.",
          support: "Shared content and optional digital whiteboarding, with separate views of participants and working material where useful.",
        },
      ],
    },
    {
      id: "large",
      tab: "Large Room / Boardroom",
      people: "13–20 people",
      label: "Large room / boardroom, 13–20 people",
      title: ["A space for decisions that", "shape the business."],
      description:
        "Leadership discussions, formal reviews and cross-location meetings need clear sound, visible content and simple control.",
      idealFor: "Board meetings, leadership reviews, executive presentations",
      image: "/assets/images/meetingroom/large.png",
      imageAlt: "Large boardroom with a U-shaped conference table, ceiling microphones and a presentation display",
      features: [
        { icon: "Volume2", title: "Give Every Voice Equal Presence", text: "Cover long tables and quieter speakers consistently." },
        { icon: "MonitorCheck", title: "Make Remote Attendance Natural", text: "Plan camera views for the table, speaker and presentation." },
        { icon: "TvMinimal", title: "Keep the Controls Familiar", text: "Coordinate a complex room through a simple interface." },
      ],
      usedTitle: "Big decisions. Every voice heard.",
      usedText: "",
      scenarios: [
        {
          title: "Board & Leadership Meetings",
          text: "Directors and senior leaders review results, discuss strategy and make decisions, with some attendees joining from another location.",
          support: "Consistent voice coverage across the long table, useful camera views and simple meeting controls.",
        },
        {
          title: "Strategic Client & Partner Meetings",
          text: "Senior teams host customers or partners for proposals, negotiations and detailed business reviews involving multiple presenters.",
          support: "Clear presentation sightlines and a tested guest connection to the room's displays, cameras and audio.",
        },
        {
          title: "Cross-Office Business Reviews",
          text: "Regional teams present updates to leadership, compare performance and discuss priorities with colleagues across several offices.",
          support: "A clear view of both people and presentations, with camera coverage planned for speakers around the room.",
        },
      ],
    },
    {
      id: "training",
      tab: "Training / Custom",
      people: "21+ people", // the design tab showed "2–4 people", which looks like a copy-paste
      label: "Training / custom, 21+ or flexible layout",
      title: ["One space.", "Different ways to gather."],
      description:
        "For audiences of twenty-one or more, or rooms with changing layouts, start with how the space will be used.",
      idealFor: "Town halls & presentations, large-scale training sessions",
      image: "/assets/images/meetingroom/training-room.png",
      imageAlt: "Training room with classroom-style tables, a wall display, ceiling microphones and cameras",
      features: [
        { icon: "AudioLines", title: "Reach the Back of the Room", text: "Keep speech clear and content readable for the full audience." },
        { icon: "Blend", title: "Connect Presenters & Participants", text: "Support questions as well as the presentation." },
        { icon: "LayoutDashboard", title: "Adapt When the Room Changes", text: "Plan for training, events or divided-room use." },
      ],
      usedTitle: "Large audiences. Changing layouts.",
      usedText: "",
      scenarios: [
        {
          title: "Training & Instructor-Led Sessions",
          text: "An instructor delivers a workshop while attendees follow demonstrations, ask questions and join from other locations when required.",
          support: "Readable content to the back of the room, presenter coverage and microphones for participant questions.",
        },
        {
          title: "Town Halls & Company Presentations",
          text: "Leadership addresses a large audience, shares company updates and takes questions from employees in the room and online.",
          support: "Distributed sound, screens with suitable sightlines and camera views for the presenter and audience.",
        },
        {
          title: "Combined & Divided-Room Sessions",
          text: "Two groups meet separately in partitioned rooms, then the space opens up for a larger joint session.",
          support: "Separate AV zones and agreed control presets, tested for each combined and divided configuration.",
        },
      ],
    },
  ],
};


export const partnerBrandsData = {
  tag: "Our Partners",
  heading: "Hardware Backed by\nDirect Manufacturer Partnerships",
  highlightLast: 3,
  aside: {
    logo: "/assets/images/meetingroom/gsav.svg",
    logoAlt: "GS.AV",
    text: "Working directly with manufacturers helps us recommend equipment that suits the room and support it throughout its service life.",
  },
  groups: [
    {
      title: "Video & Room Systems",
      logos: Object.values(videoRoomLogos),
    },
    {
      title: "Audio & DSP",
      logos: Object.values(audioDspLogos),
    },
    {
      title: "Displays",
      logos: Object.values(displayLogos),
    },
    {
      title: "Control Systems",
      logos: Object.values(controlSwitchingLogos),
    },
  ],
  certTitle: "Certifications Held by Our Engineers",
  certifications: Object.values(certs), // every certification in common/logos.ts, in its order
};
export const roomWalkthroughData = {
  tag: "Room Walkthrough",
  heading: "Step-by-Step:\nThe Modern Meeting Room Experience",
  highlightLast: 5,
  subhead:
    "See how meeting room technology supports people before, during and after a call.",
  image: "/assets/images/meetingroom/roomw.jpeg",
  imageAlt:
    "Isometric illustration of a meeting room with a long table, dual wall displays, a whiteboard and a table control panel",
  steps: [
    {
      label: "Outside the door",
      title: "Availability before entry",
      text: "A scheduling panel at the door shows live availability before anyone enters.",
      tags: ["Meeting Room Scheduler"],
      x: 13, y: 58,
    },
    {
      label: "Walk in",
      title: "The room responds on arrival",
      text: "Sensors detect arrival and adjust lighting, temperature and blinds to preset levels.",
      tags: ["Occupancy Sensors", "Lighting Control", "HVAC"],
      x: 74, y: 74,
    },
    {
      label: "At the table",
      title: "Controls within arm’s reach",
      text: "Controls and connections sit within reach of the chair, and nobody leaves a seat to start a session.",
      tags: ["Touch Control Panel", "Table Microphones"],
      x: 29.7, y: 72.5,
    },
    {
      label: "On the wall",
      title: "Content at a readable scale",
      text: "Presentation content and remote faces stay legible for the person sitting in the last chair.",
      tags: ["Professional Displays", "Interactive Displays"],
      x: 78.5, y: 34,
    },
    {
      label: "Around the room",
      title: "Voice pickup and camera views",
      text: "Beamforming microphones and ceiling speakers deliver clear audio; smart cameras frame all members.",
      tags: ["Beamforming Microphone Arrays", "Ceiling Speakers", "Multi-Camera Setup"],
      x: 42.4, y: 61.5,
    },
    {
      label: "On the call",
      title: "Joining the meeting platform",
      text: "Room hardware joins the meeting platform and content moves to screen without a cable hunt.",
      tags: ["Video Conferencing", "Wireless Presentation"],
      x: 66, y: 24,
    },
    {
      label: "In the rack",
      title: "Processing and signal transport",
      text: "Processing and transport equipment stays out of sight while holding the whole room together.",
      tags: ["Digital Signal Processor", "AVoIP Distribution", "Network & AV Security"],
      x: 71, y: 47,
    },
  ],
};
export const capabilitiesData = {
  tag: "capabilities & outcomes", // update
  heading: "What a Connected  \n Meeting Room Delivers", // update
  highlightLast: 3,
  subhead: "Reliable room technology reduces delays, improves participation and makes meeting spaces easier to manage.",
items: [
  {
    icon: "Hand",
    title: "One-Touch Meeting Join",
    text: "Join Teams, Zoom, Webex or Google Meet from the room controller, without plugging in a laptop.",
    outcome: "Less setup time for hosts and guests before scheduled calls.",
  },
  {
    icon: "CalendarSearch",
    title: "Calendar-Synced Scheduling",
    text: "Door panels sync with <a href='/microsoft-365' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>Microsoft 365</a> or Google Workspace, and occupancy sensors can release no-show bookings.",
    outcome: "No double bookings, and real data on how rooms are used.",
  },
  {
    icon: "Video",
    title: "Hybrid-Ready Audio & Cameras",
    text: "Beamforming microphones, echo cancellation and camera framing tuned to the room and its seating.",
    outcome: "Remote attendees hear and see everyone in the room.",
  },
  {
    icon: "Cast",
    title: "Wireless Sharing & BYOD",
    text: "<a href='/wireless-presentation' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>Share a screen without cables or apps</a>, or run the call from your own laptop on the room's camera and microphones.",
    outcome: "Presenters switch in seconds, with no cable hunt.",
  },
  {
    icon: "PictureInPicture2",
    title: "Interactive Displays",
    text: "Annotate on the panel and save the session notes before the meeting ends.",
    outcome: "Workshop notes are saved and ready to share with the whole team.",
  },
  {
    icon: "AlignHorizontalSpaceAround",
    title: "Centralized Control & Management",
    text: "One touch panel runs displays, cameras, audio, lighting and climate, with rooms managed remotely.",
    outcome: "Fewer support calls and one familiar interface in every room.",
  },
],
platformStrip: {
  title: "Works With the Platforms Your Teams Already Use",
  platforms: [
    { logo: "/assets/images/meetingroom/teams.svg", name: "Microsoft Teams" }, // update paths
    { logo: "/assets/images/meetingroom/zoom.svg", name: "Zoom" },
    { logo: "/assets/images/meetingroom/webex.svg", name: "Webex Meetings" },
    { logo: "/assets/images/meetingroom/meet.svg", name: "Google Meet" },
  ],
},
};
export const problemSolutionData = {
  tag: "Common Problems",
  heading: "Why Meeting Rooms\nLet Your Teams Down",
  highlightLast: 4,
  subhead:
    "Booking conflicts, slow starts and unclear audio can interrupt a meeting even when the equipment is working. We look at the whole room to identify the cause and recommend the right solution.",
  footer:
    "Our work goes beyond supplying devices. We bring room design, system integration, control programming and ongoing support together to address the cause of each problem.",
  solutionLabel: "Our Solution",
  items: [
    {
      problem: "Double bookings",
      issue:
        "No booking panel at the door, or a panel that isn’t linked to the room calendar, leaves teams unsure who has booked the space.",
      solution:
        "A room booking panel linked to your calendar shows availability at the door and keeps bookings in sync, giving teams one reliable record of who has reserved the space.",
    },
    {
      problem: "Slow meeting starts",
      issue:
        "Calls wait while someone finds a cable, signs in or works out which remote to use.",
      solution:
        "Scheduled Teams, Zoom or Webex calls start from a single table control, and tested wired or wireless connections let laptop users and guests share content immediately.",
    },
    {
      problem: "Echo on calls",
      issue:
        "The room’s microphones pick up its own speakers, hard surfaces bounce sound around, or two laptops join the call with their audio on.",
      solution:
        "Microphone and speaker placement, echo cancellation and acoustic treatment are reviewed together, and users learn how to avoid duplicate audio connections.",
    },
    {
      problem: "Remote attendees can’t hear everyone",
      issue:
        "A video bar’s microphones may not reach the far end of a larger table, leaving quieter voices out of the conversation.",
      solution:
        "We plan microphone coverage around the room and seating layout, add table or ceiling microphones where needed, and test speech pickup from every seat.",
    },
  ],
};


export const offersData = {
  tag: "WHAT WE OFFER",
  heading: "Meeting Room Solutions & \n Services We Provide",
  highlightLast: 3,
  subhead: "Each service is available as a standalone engagement or as part of a fully integrated meeting room setup. GS IT handles supply, installation, configuration, and ongoing support of smart conference room solutions from a single point of contact.",
 description: "",
  cardsitem: [
    {
      image: "/assets/images/meetingroom/mr1.jpeg",
      alt: "Colleagues on a video conference shown on a wall display in a meeting room",
      titleLine1: "Video",
      titleLine2: "Conferencing Systems",
      description: "Teams, Zoom and Webex-certified hardware with PTZ cameras and integrated audio.",
      highlighted: false,
      url: "/video-conferencing-solutions",

    },
    {
      image: "/assets/images/meetingroom/mr2.jpeg",
      alt: "Presenter annotating on a wall-mounted interactive display",
      titleLine1: "Interactive",
      titleLine2: "Display Solutions",
      description: "Touch-enabled panels for live annotation, collaboration and wireless content sharing.",
      highlighted: false,
      url: "/interactive-display-solutions",

    },
    {
      image: "/assets/images/meetingroom/mr3.jpeg",
      alt: "Room scheduling panel mounted beside a meeting room door",
      titleLine1: "Meeting Room",
      titleLine2: "Schedulers",
      description: "Door panels synced with Microsoft 365 or Google Workspace showing live availability.",
      highlighted: false,
      url: "/room-booking-scheduling-solutions-dubai",

    },
    {
      image: "/assets/images/meetingroom/mr4.jpeg",
      alt: "Wireless presentation dongle plugged into a laptop",
      titleLine1: "Wireless",
      titleLine2: "Presentation Systems",
      description: "Cable-free screen sharing for laptops and mobile devices on a segmented network.",
      highlighted: false,
      url: "/wireless-presentation",

    },
    {
      image: "/assets/images/meetingroom/mr5.jpeg",
      alt: "Conference table with an individual monitor at each seat",
      titleLine1: "Retractable",
      titleLine2: "Monitor Systems",
      description: "Flush-fitted pop-up monitors for individual table viewing without cable clutter.",
      highlighted: false,
      url: "/retractable-monitor",

    },
    {
      image: "/assets/images/meetingroom/mr6.jpeg",
      alt: "Conference hall with a stage, projection screen and audience",
      titleLine1: "Room Acoustics & ",
      titleLine2: "Sound Masking Solutions",
      description: "Acoustic treatment and speech-privacy masking tuned for clearer calls and confidential meetings.",
      highlighted: false,
      url: "/room-acoustics-sound-masking-solutions",

    },
    {
      image: "/assets/images/meetingroom/mr7.jpeg",
      alt: "Audio mixing console and studio monitors in a sound control room",
      titleLine1: "Professional Audio",
      titleLine2: "Systems",
      description: "Microphones, speakers and DSP tuned to room geometry and seating for clearer sound.",
      highlighted: false,
      url: "/professional-audio-pa-systems",

    },
    {
      image: "/assets/images/meetingroom/mr8.jpeg",
      alt: "Boardroom with a touch-panel room controller on the table and two wall displays",
      titleLine1: "Meeting Room",
      titleLine2: "Automation Solutions",
      description: "Centralized touch interfaces managing displays, audio, video, lighting and climate.",
      highlighted: false,
      url: "/av-control-room-automation",

    }
  ]
};






export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on Meeting \n Room Technology Solutions",
  highlightLast:8,
 faqData: [
  {
    question: "We have five meeting rooms of different sizes. Can GS IT design a consistent experience across all of them?",
    answer:
      "Yes. GS IT produces a tiered hardware specification, one bill of materials per room category, so each space gets equipment scaled to its size while the control interface looks and behaves the same in every room. With our meeting room solutions in Dubai, users are trained on one system, not five.",
  },
  {
    question: "Our organization runs Microsoft Teams. Does it matter whether the hardware we choose is Teams-certified?",
    answer:
      "Yes, certification affects both daily use and support. Conference room equipment certified for Microsoft Teams Rooms provides one-touch calendar join, device management through the Teams Admin Center and consistent call behavior. Uncertified meeting room systems may work initially but can be harder to update and troubleshoot.",
  },
  {
    question: "What is the practical difference between a video bar and a complete conference room equipment setup?",
    answer:
      "A video bar is an integrated unit combining camera, speaker and microphone in one device, well-suited to rooms up to approximately eight seats. Larger rooms require separate PTZ cameras and dedicated ceiling or tabletop microphone arrays to achieve adequate coverage for all participants in the space.",
    links: [{ text: "PTZ cameras", href: "/video-conferencing-solutions" }],
  },
  {
    question: "How does GS IT handle cabling in an occupied office without disrupting staff?",
    answer:
      "We survey the room before installation and plan cabling routes that minimize disruption to finishes and adjacent spaces. The scope includes structured cabling, conduit and any wall or ceiling penetrations. The conference room installation follows a schedule agreed with your office team.",
    links: [{ text: "structured cabling", href: "/structured-cabling-company" }],
  },
  {
    question: "Can the room scheduler panel work with Google Workspace instead of Microsoft Exchange?",
    answer:
      "Yes. Scheduler panels from the brands we supply are compatible with Google Workspace, Microsoft 365 and Exchange on premises. We connect the calendars during commissioning, and later updates can be handled under an AV maintenance contract.",
    links: [{ text: "Scheduler panels", href: "/room-booking-scheduling-solutions-dubai" }],
  },
  {
    question: "A critical board meeting is scheduled. What happens if hardware fails that morning?",
    answer:
      "For clients on an AMC contract, remote engineers respond within 10 minutes during the agreed support hours. When the whole AV system is down, the on-site attendance target is 4 hours during business hours. Preventive maintenance visits, scheduled according to your AMC plan, also reduce the likelihood of critical failures close to an important meeting.",
    links: [{ text: "AMC contract", href: "/av-annual-maintenance-contract" }],
  },
  {
    question: "Should I go with an interactive display or a standard screen?",
    answer:
      "An interactive display suits rooms used for whiteboarding, training or multi-presenter sessions. For video calls and content viewing, a standard commercial display is usually the more economical choice. After reviewing how your team uses the room, our engineers can recommend a standard screen or interactive conference room display solutions.",
    links: [{ text: "interactive conference room display solutions", href: "/interactive-display-solutions" }],
  },
  {
    question: "Can GS IT take responsibility for rooms that a different company originally installed?",
    answer:
      "Yes. GS IT conducts a technical audit of the existing installation, documents all hardware and configuration, and brings the room under our AMC. Where meeting room technology is outdated or incorrectly configured, we provide remediation options and costs before assuming ongoing responsibility for the system.",
  },
  {
    question: "Is wireless presentation secure enough for a boardroom where confidential content is shared?",
    answer:
      "Yes, when it is configured correctly. Enterprise wireless meeting room solutions, including presentation systems from Barco and comparable vendors, support network segmentation, guest isolation and encrypted transmission. GS IT configures them on a dedicated VLAN to keep presentation traffic separate from corporate data.",
    links: [{ text: "Enterprise wireless meeting room solutions", href: "/wireless-presentation" }],
  },
  {
    question: "How long does a typical single-room installation take from design approval to a usable room?",
    answer:
      "The timeline for a single-room installation depends on the size of the room, the number of technologies involved and equipment availability. GS IT confirms the schedule once the design is approved, covering hardware delivery, installation and full commissioning. Larger projects are completed in phases to limit disruption to adjacent spaces and business operations.",
  },
],
};
export const whyChooseUsData = {
  tag: "WHY GS IT",
  heading: "What Makes GS IT \n the Right Choice for Meeting Room Solutions",
  highlightLast: 7,
  subhead: `Choosing the right meeting room integrator matters as much as choosing the right meeting room device in Dubai. These are the specific reasons our clients return to us for every new room or office fit-out.`,
  points: [
    {
      title: "Entirely Dubai-Based Team",
      description: "Our AV technicians are based in Dubai, which shortens travel time when your rooms need urgent repairs or a site visit.",
    },
    {
      title: "Authorized Partner Network",
      description: "Direct manufacturer relationships provide genuine hardware and access to full warranty support for your equipment.",
    },
    {
      title: "Single Scope, One Contractor",
      description: "One contract covers design, installation and support, with GS AV specialists responsible for each stage.",
    },
    {
      title: "Experience Across Every Room Size",
      description: "Our project experience covers huddle rooms, boardrooms, training spaces and auditoriums across the UAE.",
    },
    {
      title: "Documented Handover & Training ",
      description: "Hands-on training and complete documentation prepare your office team to manage daily room use confidently.",
    },
    {
      title: "Post-Installation Support Contracts",
      description: "Our AMC plans include scheduled maintenance visits, plus you get rapid on-site troubleshooting if an AV fault occurs.",
      link:'/av-annual-maintenance-contract'
    },
  ],
}

   export const deploymentProcessData = {
  tag: "Deployment Procedure",
  heading: "How We Build\nYour Meeting Room Setup in Dubai",
  highlightLast: 6,
  subhead:
    "At GS IT, we follow a structured process to deliver the right meeting room solution designed around your collaboration requirements.",
  steps: [
    {
      title: "Initial Consultation & Site Review",
      description: "We discuss how your teams meet, review the room on site or from plans, and record the technical requirements.",
    },
    {
      title: "Custom Design & Quote",
      description: "One design sets out the room layout, equipment and connections, with a clear quotation that reflects your budget.",
    },
    {
      title: "Product Demo",
      description:
        "See the proposed cameras, microphones and displays working before you commit, so you can judge picture and sound quality for yourself.",
    },
    {
      title: "Equipment Procurement",
      description: "Once the design is approved, we source the right meeting room equipment through authorized channels and arrange delivery.",
    },
    {
      title: "Professional Installation & Integration",
      description:
        "Cabling, mounting, ceiling microphones and speakers, coordinated in project meetings with your fit-out team.",
      link: { text: "AV Installation", href: "/av-installation-and-integration" },
    },
    {
      title: "Programming & Tuning",
      description:
        "We program control panels, tune the DSP, connect Teams or Zoom room accounts and calendars, and apply network quality of service.",
      link: { text: "AV Programming", href: "/av-programming" },
    },
    {
      title: "Testing & Commissioning",
      description: "Engineers test audio, video and controls on real calls and check speech pickup across the seating area before sign-off.",
    },
    {
      title: "Training & Handover",
      description: "Office staff learn the room controls, IT teams complete admin training, and you receive full documentation for reference.",
    },
  ],
  receive: {
    label: "At Handover",
    title: "What You Receive",
    items: [
      { icon: "DraftingCompass", title: "CAD Drawings & AV Schematics", description: "A record of room layouts and wiring to guide future changes." },
      { icon: "MonitorSmartphone", title: "Equipment Specifications", description: "Device models and locations recorded for easier maintenance." },
      { icon: "ShieldCheck", title: "Tested System", description: "Racks and rooms tested before use and ready for your first meeting." },
      { icon: "FileText", title: "User Manuals", description: "Clear reference guides that help staff and IT teams manage daily room use." },
      { icon: "User", title: "Staff & Admin Training", description: "Practical sessions that prepare office staff and IT teams to manage the rooms." },
      { icon: "Headset", title: "Optional AV AMC", description: "Get up to 24/7 <a href='/remote-it-support-dubai' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>remote help desk</a> access and SLA-backed on-site support with AMC." },
    ],
  },
};
export const supportAfterGoLiveData = {
  tag: "Support After Go-Live",
  heading: "Long-Term Care\nfor Your Meeting Rooms",
  highlightLast: 4,
  description:
    "Regular maintenance keeps calls, displays and controls working reliably after handover. An AV AMC combines preventive visits, remote support and on-site fixes in an annual contract, with plans matched to room use.",
  note: "If you also need support for IT and other systems, AV can be included in a GS IT 360° IT AMC with one contract and one point of contact.",
  items: [
    {
      icon: "Headset",
      title: "Remote Support",
      description: "Remote diagnostics and fixes, available up to 24/7 depending on your plan.",
    },
    {
      icon: "MapPinCheckInside",
      title: "On-Site Maintenance",
      description: "Engineers on site across the UAE when a room needs hands-on work.",
    },
    {
      icon: "CalendarCheck",
      title: "AV AMC",
      description: "An AV maintenance contract with scheduled preventive visits.",
    },
    {
      icon: "UserRoundCheck",
      title: "Dedicated AV Engineer",
      description: "A named engineer who knows your rooms and is assigned to your account.",
    },
    {
      icon: "RefreshCw",
      title: "Firmware & Platform Updates",
      description: "Room systems kept current with Teams, Zoom and device releases.",
    },
    {
      icon: "CircleUserRound",
      title: "Refresher Training",
      description: "For new staff, new rooms or new features.",
    },
  ],
};

export const consultationData = {
  tag: "GET STARTED",
  heading: "Book a Room {{Consultation}}",
  highlightLast: 3,
  subhead:
    "Tell us about your rooms. A GS AV engineer will review them with you and recommend what each room needs.",
  backgroundImage: "/assets/images/meetingroom/footercta.jpeg",
   mobileimage: "/assets/images/meetingroom/meeting-room-cta.jpeg",
  steps: [
    { num: "01", title: "We call you back", desc: "Within one business day" },
    { num: "02", title: "We review your rooms", desc: "On site, or from a floor plan and photos" },
    { num: "03", title: "You get a room-by-room plan", desc: "Equipment, layout and a clear quotation" },
  ],
  contact: {
    prefix: "Prefer to talk now?",
    phone: contactData.phone,
    phoneHref: contactData.phoneHref,
    email: "hello@gs-it.ae",
  },
  form: {
    title: "Request a Call Back",
    subtitle: "Share your meeting room requirements",
    button: "Submit request",
    fields: [
      { name: "name", label: "Full name", type: "text" as const, required: true },
      { name: "company", label: "Company", type: "text" as const },
      { name: "email", label: "Work email", type: "email" as const, required: true },
      { name: "phone", label: "Phone", type: "tel" as const, required: true },
      {
        name: "rooms",
        label: "Number of rooms",
        type: "select" as const,
        placeholder: "Select Range",
        options: ["1", "2 to 5", "6 to 15", "16 to 50", "Over 50"],
      },
      {
        name: "roomType",
        label: "Room type",
        type: "select" as const,
        placeholder: "Select",
        options: ["Huddle Room", "Small Meeting Room", "Medium Conference Room", "Large Room / Boardroom", "Training / Custom", "Not sure yet"],
      },
      {
        name: "message",
        label: "What isn’t working today? (optional)",
        type: "textarea" as const,
        full: true,
        placeholder: "e.g., unclear audio, slow meeting starts, room booking conflicts",
      },
    ],
  },
};
