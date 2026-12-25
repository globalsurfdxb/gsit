import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import { portfolioData } from "../common/data";
import { certificationLogos } from "../common/logos";
export const bannerData = {
  tag: "AV COMPANY IN DUBAI DELIVERING ACROSS UAE SINCE 2013",
  heading: "Audio Video Solutions \n Company in Dubai",
  highlightLast: 3,
  description: "GS IT delivers advanced AV solutions in Dubai and the UAE designed for modern workspaces, meeting rooms, learning environments, and enterprise communication.",
 bannercta:"Total Ownership from Design to Delivery",
  backgroundImage: "/assets/images/avsolution/banner1.jpeg", 
  mobbanner: "/assets/images/avsolution/mobbanner4.jpeg", 
  mobbannerAlt: "Video conference room with dual displays, ceiling camera, table microphones and touch control panels",
   points:[
   { value: `${portfolioData.years}+`, desc:"Years in UAE",icon:""},
   { value:`500+`, desc:"AV projects completed",icon:""},
   { value:`${portfolioData.av_engineers}+`, desc:"Certified AV engineers",icon:""},
   { value:`${portfolioData.google_score}`, desc:"Google rating",icon:"/assets/images/icons/stars.svg"}
  ],
  buttons: [
    {
      text: "Explore solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#our-av-solutions",
    },
    {
      text: "Get a consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#contact",
    },
  ],
};  

export const statsData = [
  { value: `${portfolioData.years}+`,  description: "Years in UAE" ,icon:""}, 
  { value: `${portfolioData.clients}+`,  description: "Active Clients" ,icon:""}, 
  { value: `${portfolioData.employees}+`,  description: "Certified engineers" ,icon:""}, 
  { value: `${portfolioData.google_score}`,  description: "Google Rating" ,icon:"/assets/images/icons/star.svg"}, 
]; 


export const solutionstitleData = {
  tag: "Our Audio Video Solutions",
  heading: "Everything AV. \n All in One Place.",
  highlightLast: 4,
  subhead:
    "GS IT is a full-service AV solutions company delivering commercial and corporate AV solutions across Dubai and the UAE. Our audio and video solutions cover a wide range of environments, from huddle rooms to enterprise campuses.",
  cardData: [
  {
    id: "meeting-rooms-collaboration",
    label: "Meeting Rooms & Collaboration",
    cards: [
      {
        id: "meeting-room-solutions",
        titleLine1: "Meeting Room Solutions",
        titleLine2: "",
        description: "Modern meeting spaces for smarter teamwork and better communication.",
        image: "/assets/images/avsolution/meeting-room1.jpeg",
        alt: "Meeting room with a wall-mounted display and table connectivity box",
        url: "/meeting-room-solutions",
        highlighted: true,
      },
      {
        id: "executive-boardrooms",
        titleLine1: "Executive Boardrooms",
        titleLine2: "",
        description: "Integrated AV for meetings, presentations and decisions.",
        image: "/assets/images/avsolution/meeting-room2.jpeg",
        alt: "Executive boardroom with a long conference table and front projection screen",
        url: "/boardroom-av-solutions",
        highlighted: false,
      },
      {
        id: "video-conferencing",
        titleLine1: "Video Conferencing",
        titleLine2: "",
        description: "Cameras, audio and platforms for connected hybrid meetings.",
        image: "/assets/images/avsolution/meeting-room3.jpeg",
        alt: "Hybrid video conference with remote participants on a large meeting room display",
        url: "/video-conferencing-solutions",
        highlighted: false,
      },
      {
        id: "wireless-presentation",
        titleLine1: "Wireless Presentation",
        titleLine2: "",
        description: "Cable-free screen sharing from any laptop or phone.",
        image: "/assets/images/avsolution/meeting-room4.jpeg",
        alt: "Team sharing a laptop screen wirelessly to a meeting room display",
        url: "/wireless-presentation",
        highlighted: false,
      },
      {
        id: "interactive-displays",
        titleLine1: "Interactive Displays",
        titleLine2: "",
        description: "Touch displays for collaboration, teaching and presentations.",
        image: "/assets/images/avsolution/meeting-room5.jpeg",
        alt: "Teacher and students writing on an interactive touch display",
        url: "/interactive-display-solutions",
        highlighted: false,
      },
      {
        id: "room-booking-scheduling",
        titleLine1: "Room Booking & Scheduling",
        titleLine2: "",
        description: "Panels and software to book and manage meeting spaces.",
        image: "/assets/images/avsolution/meeting-room6.jpeg",
        alt: "Wall-mounted room booking panel showing a meeting room as occupied",
        url: "/room-booking-scheduling-solutions-dubai",
        highlighted: false,
      },
    ],
  },
  {
    id: "displays-audio-control",
    label: "Displays, Audio & Control",
    cards: [
      {
        id: "led-lcd-video-walls",
        titleLine1: "LED & LCD Video Walls",
        titleLine2: "",
        description: "Large-format LED and LCD displays for high-impact visuals and live data.",
        image: "/assets/images/avsolution/displays-audio-control1.jpeg",
        alt: "Freestanding LED video wall showing a coral reef scene",
        url: "/video-wall-solutions",
        highlighted: true,
      },
      {
        id: "digital-signage",
        titleLine1: "Digital Signage",
        titleLine2: "",
        description: "Screens for promotions, announcements and real-time updates.",
        image: "/assets/images/avsolution/displays-audio-control2.jpeg",
        alt: "Freestanding digital signage display in a building lobby",
        url: "/digital-signage-solutions",
        highlighted: false,
      },
      {
        id: "digital-kiosks",
        titleLine1: "Digital Kiosks",
        titleLine2: "",
        description: "Self-service touch kiosks for wayfinding and information.",
        image: "/assets/images/avsolution/displays-audio-control3.jpeg",
        alt: "Woman using a touchscreen self-service kiosk",
        url: "/digital-kiosks",
        highlighted: false,
      },
      {
        id: "iptv",
        titleLine1: "IPTV",
        titleLine2: "",
        description: "Live TV and video channels delivered over your network.",
        image: "/assets/images/avsolution/displays-audio-control4.jpeg",
        alt: "Hotel room TV showing IPTV content",
        url: "/iptv-dubai",
        highlighted: false,
      },
      {
        id: "professional-audio-pa-systems",
        titleLine1: "Professional Audio & PA Systems",
        titleLine2: "",
        description: "Speech, music and announcements across every zone.",
        image: "/assets/images/avsolution/displays-audio-control5.jpeg",
        alt: "Portable PA speakers and subwoofers on an office floor",
        url: "/professional-audio-pa-systems",
        highlighted: false,
      },
      {
        id: "background-music-bgm",
        titleLine1: "Background Music (BGM)",
        titleLine2: "",
        description: "Zoned background music for offices, retail and hospitality.",
        image: "/assets/images/avsolution/displays-audio-control6.jpeg",
        alt: "Wall-mounted background music speaker in a restaurant",
        url: "/bgm-solutions",
        highlighted: false,
      },
      {
        id: "av-control-room-automation",
        titleLine1: "AV Control & Room Automation",
        titleLine2: "",
        description: "One-touch control of displays, audio, lighting and blinds.",
        image: "/assets/images/avsolution/displays-audio-control7.jpeg",
        alt: "AV control touch panel on a boardroom table with dual displays",
        url: "/av-control-room-automation",
        highlighted: false,
      },
      {
        id: "room-acoustics",
        titleLine1: "Room Acoustics & Sound Masking",
        titleLine2: "",
        description: "Less echo and better speech privacy for offices and meeting rooms.",
        image: "/assets/images/avsolution/displays-audio-control8.jpeg",
        alt: "Room Acoustics & Sound Masking",
        url: "/room-acoustics-sound-masking-solutions",
        highlighted: false,
      },
    ],
  },
  {
    id: "venues-events-learning",
    label: "Venues, Events & Learning",
    cards: [
      {
        id: "auditoriums",
        titleLine1: "Auditoriums",
        titleLine2: "",
        description: "Dynamic audio-video setups for presentations and live events.",
        image: "/assets/images/avsolution/venue-events1.jpeg",
        alt: "Auditorium with stage lighting and tiered seating",
        url: "/auditorium-solutions",
        highlighted: true,
      },
      {
        id: "ballrooms",
        titleLine1: "Ballrooms",
        titleLine2: "",
        description: "Flexible AV for events, banquets and divisible halls.",
        image: "/assets/images/avsolution/venue-events2.jpeg",
        alt: "Ballroom set for an event with round tables and side screens",
        url: "/ballroom-av-solutions",
        highlighted: false,
      },
      {
        id: "town-halls",
        titleLine1: "Town Halls",
        titleLine2: "",
        description: "Clear audio, displays and streaming for all-hands meetings.",
        image: "/assets/images/avsolution/venue-events3.jpeg",
        alt: "Town hall audience facing a presenter and projection screen on stage",
        url: "/townhall-av-solutions",
        highlighted: false,
      },
      {
        id: "smart-classrooms",
        titleLine1: "Smart Classrooms",
        titleLine2: "",
        description: "Technology-driven classrooms for interactive learning.",
        image: "/assets/images/avsolution/venue-events4.jpeg",
        alt: "Teacher presenting to students with a classroom display",
        url: "/smart-classroom-av-solutions",
        highlighted: false,
      },
      {
        id: "podcast-studios",
        titleLine1: "Podcast Studios",
        titleLine2: "",
        description: "Recording, mixing and camera setups for audio and video podcasts.",
        image: "/assets/images/avsolution/venue-events5.jpeg",
        alt: "Podcast studio with microphones on boom arms and lounge chairs",
        url: "/podcast-room-av-solutions",
        highlighted: false,
      },
    ],
  },
  {
    id: "specialist-immersive-spaces",
    label: "Specialist & Immersive Spaces",
    cards: [
      {
        id: "command-control-centers",
        titleLine1: "Command & Control Centers",
        titleLine2: "",
        description: "Video walls and control for round-the-clock operations.",
        image: "/assets/images/avsolution/specialistimmersive1.jpeg",
        alt: "Command and control center with a large video wall and operator desks",
        url: "/command-and-control-center-solutions",
        highlighted: true,
      },
      {
        id: "crisis-rooms",
        titleLine1: "Crisis Rooms",
        titleLine2: "",
        description: "Shared situational views for fast, coordinated decisions.",
        image: "/assets/images/avsolution/specialistimmersive2.jpeg",
        alt: "Crisis room with a curved video wall and operator workstations",
        url: "/crisis-room-av-solutions",
        highlighted: false,
      },
      {
        id: "experience-centers",
        titleLine1: "Experience Centers",
        titleLine2: "",
        description: "Displays and content spaces that showcase your brand.",
        image: "/assets/images/avsolution/specialistimmersive3.jpeg",
        alt: "Experience center with interactive display walls and lounge seating",
        url: "/experience-centre-av-solutions",
        highlighted: false,
      },
      {
        id: "immersive-rooms",
        titleLine1: "Immersive Rooms",
        titleLine2: "",
        description: "Wraparound visuals and audio for immersive experiences.",
        image: "/assets/images/avsolution/specialistimmersive4.jpeg",
        alt: "Visitor in an immersive room surrounded by projected underwater visuals",
        url: "/immersive-room-av-solutions",
        highlighted: false,
      },
      {
        id: "projection-mapping",
        titleLine1: "Projection Mapping",
        titleLine2: "",
        description: "Projected content mapped onto buildings, stages and objects.",
        image: "/assets/images/avsolution/specialistimmersive5.jpeg",
        alt: "Projection mapping on a building facade at night",
        url: "/projection-mapping",
        highlighted: false,
      },
      {
        id: "home-cinemas",
        titleLine1: "Home Cinemas",
        titleLine2: "",
        description: "Private cinema rooms with projection and surround sound.",
        image: "/assets/images/avsolution/specialistimmersive6.jpeg",
        alt: "Home cinema with recliner seating and a large projection screen",
        url: "/home-cinema-solution",
        highlighted: false,
      },
    ],
  },
  ],
};

export const businessData = {
  tag: "OUR COVERAGE TYPES",
  heading: "Smart AV. One Solution. \n Flawless Communication.",
  highlightLast: 2, 
  subhead: "GS IT is a leading AV solution provider delivering complete audio and visual solutions for businesses of every size across the UAE. Every AV solution we design is built around your space, your workflow, and your communication goals.",
  table: [
   {
    icon: "Route",
    title: "Design to Delivery",
    description: "End-to-end AV execution from concept to setup.",
    href: "",
  }, 
   {
    icon: "HardDrive",
    title: "Spaces that Perform",
    description: "AV setups that improve communication and collaboration.",
    href: "",
  }, 
   {
    icon: "BrainCircuit",
    title: "Future Ready Innovation",
    description: "Scalable AV tech built for future needs.",
    href: "",
  }, 
   {
    icon: "CalendarCheck",
    title: "Long Term Support",
    description: "SLA-backed maintenance post-installation.",
    href: "",
  }, 
],
 
};
export const AvProfessionalData = {
  tag: "AV Professional Services ",
  heading: "AV Solutions that \n Elevate Engagement ",
  subhead:"Expert AV consulting and professional services to assess requirements, design customized solutions, manage implementation, and provide ongoing support for reliable, high-performing audio visual systems. ",
  highlightLast: 2,  
    offerData : [
   {
    title: "AV Consulting & Design",
    description:
      "We assess your space, usage, and equipment needs to create practical AV designs that support communication, collaboration, and daily operations.",
    image: "/assets/images/avsolution/img1.jpg",
    href: "#",
  },
  {
    title: "AV Integration & Installation",
    description:
      "We integrate AV equipment and handle professional installation, connecting displays, audio, conferencing, and control systems for dependable day-to-day operation.",
    image: "/assets/images/avsolution/img2.jpg",
    href: "#",
  },
  {
    title: "AV Programming",
    description:
      "We program AV control systems to simplify device management, automate routine functions, and give users straightforward control over connected equipment.",
    image: "/assets/images/avsolution/img3.jpg",
    href: "#",
  },
  {
    title: "AV Annual Maintenance Contract (AMC)",
    description:
      "We program AV control systems to simplify device management, automate routine functions, and give users straightforward control over connected equipment.",
    image: "/assets/images/avsolution/img4.jpg",
    href: "#",
  },
]
   
};
export const AvProfessionalSolutionsData = {
  tag: "AV Professional Services",
  heading: "AV Professional Solutions that \n Elevate Engagement",
  subhead:
    "Expert AV consulting and professional services to assess requirements, design customized solutions, manage implementation, and provide ongoing support for reliable, high-performing commercial audio visual solutions.",
  highlightLast: 2,
  items: [
    {
      title: "AV Consulting & Design",
      imageAlt: "AV designer drafting a room layout on technical drawings",
      description:
        "We assess your space, usage, and equipment needs to create practical AV designs that support communication, collaboration, and daily operations.",
      image: "/assets/images/avsolution/ser1.jpeg",
      href: "/av-design-and-consulting",
    },
    {
      title: "AV Integration & Installation",
      imageAlt: "Hand adjusting an audio interface connected to network and AV cables",
      description:
        "Professional installation connects displays, audio, conferencing and control systems for dependable day-to-day operation.",
      image: "/assets/images/avsolution/ser2.jpeg",
      href: "/av-installation-and-integration",
    },
    {
      title: "AV Programming",
      imageAlt: "Engineer programming an AV control system on a touch panel beside an equipment rack",
      description:
        "Programmed control systems simplify device management, automate routine functions and give users straightforward control over connected equipment.",
      image: "/assets/images/avsolution/av-programming.jpg",
      href: "/av-programming",
    },
    {
      title: "AV Annual Maintenance Contract (AMC)",
      imageAlt: "Technician servicing the back of a display during AV maintenance",
      description:
        "Scheduled maintenance, firmware updates and fault response that keep your audiovisual systems working reliably after installation.",
      image: "/assets/images/avsolution/amc.jpg",
      href: "/av-annual-maintenance-contract",
    },
  ],
};
export const CompetitorData = {
  tag: "Competitor Comparison",
  heading: "GS IT vs \n Other AV Companies in Dubai",
  highlightLast: 5, 
  highlight_first:false,
  subhead: "When evaluating audio visual companies in Dubai, GS IT stands apart with a structured, space-specific and fully integrated approach. We go beyond a general solutions listing and design each environment around how it will be used.",
  headers : {
    scenario: "Aspect",
    without: "Typical AV Setups",
    with: "GS IT ",
  },
   table: [
  {
    scenario: "Design Approach",
    without: "Generic packages applied to most rooms",
    with: "Designs planned around each space and how it is used"
  },
  {
    scenario: "Solution Range",
    without: "Limited to a few room types",
    with: "Meeting rooms, venues, learning and specialist spaces"
  },
  {
    scenario: "Meeting & Collaboration Solutions",
    without: "Basic meeting room offerings",
    with: "Comprehensive collaboration and conferencing solutions"
  },
  {
    scenario: "Programming & Control",
    without: "Default settings with limited customization",
    with: "Control systems programmed for one-touch operation"
  },
  {
    scenario: "Documentation & Training",
    without: "Minimal handover materials",
    with: "Manuals and user training at handover"
  },
  {
    scenario: "Support After Installation",
    without: "Ad hoc or on-call fixes",
    with: "SLA-backed AMC with scheduled maintenance"
  },
]
};
export const  OverviewData = {
  tag: "Understanding Audio Video Solutions",
  heading: "Smart AV. One Solution. \n Clearer Communication.",
  highlightLast: 2,
  subhead:
    "GS IT is an experienced AV solution provider delivering complete audio and visual solutions for businesses of every size across the UAE. Every AV solution we design is built around your space, your workflow, and communication goals.",
  image: "/assets/images/avsolution/smart-av.jpeg",
  imageAlt: "Meeting room with a wall-mounted interactive display, conference camera and laptop on the table",
  cards: [
    {
      id: "design",
      titleLine1: "Design",
      titleLine2: "to Delivery",
      description: "End-to-end AV execution covering site survey, system design, installation and handover.",
    },
    {
      id: "spaces",
      titleLine1: "Spaces",
      titleLine2: "That Perform",
      description: "AV designed around each room's size, acoustics and purpose, with one simple way to start a meeting.",
      highlighted: true,
    },
    {
      id: "support",
      titleLine1: "Long-Term",
      titleLine2: "Support",
      description: "SLA-backed maintenance after installation, with scheduled checks and fast fault response.",
    },
    {
      id: "future",
      titleLine1: "Future-Ready",
      titleLine2: "Innovation",
      description: "Scalable AV technology that lets you add rooms, displays and platforms as you grow.",
    },
  ],
};
export const workData = {
  tag: "HOW WE WORK  ",
  heading: "Our AV Implementation Process  ",
  highlightLast: 1, 
  subhead: "GS IT manages every stage of your AV project with a proven implementation process, ensuring accurate planning, seamless execution, comprehensive testing, user training, and continuous maintenance for dependable, future-ready audio visual systems.",
 data: [
  {
    "number": "01",
    "title": "AV Consultation",
    "description": "Expert evaluation of AV requirements to enhance communication and system efficiency."
  }, 
   {
    "number": "02",
    "title": "Solution Design",
    "description": "A detailed AV design is created, covering layouts and system planning."
  }, 
   {
    "number": "03", 
    "title": "Estimation",
    "description": "Clients receive accurate cost estimates and project timelines for approval."
  }, 
   {
    "number": "04",
    "title": "Project Execution",
    "description": "AV systems are installed and deployed according to the approved design."
  }, 
   {
    "number": "05",
    "title": "Quality Check",
    "description": "Testing confirms that each system meets reliability standards."
  }, 
   {
    "number": "06",
    "title": "Documentation & Training",
    "description": "Manuals and training help staff use the systems confidently."
  }, 
   {
    "number": "07",
    "title": "Maintenance",
    "description": "Ongoing maintenance, technical support, and system optimization after handover."
  }, 
], 
};
 
export const partnersHeaderData = {
  tag: "  Technology Partners",
  heading: "Trusted Technology Alliances",
  highlightLast: 1 ,
  };
// Shown under the partner logos in TechPartner: every certification in common/logos.ts, in its order
export const certificationsData = {
  title: "Certifications Held by Our Engineers",
  logos: Object.values(certificationLogos),
};
   export const TechnologyAlliancesData = [ 
  { src: "/assets/images/avsolution/partner2.svg", alt: "QSC" },  
  { src: "/assets/images/avsolution/partner3.svg", alt: "Bose" },  
  { src: "/assets/images/avsolution/partner4.svg", alt: "Jabra" },  
  { src: "/assets/images/avsolution/partner5.svg", alt: "Logitech" },  
  { src: "/assets/images/avsolution/partner6.svg", alt: "Barco" },    
  { src: "/assets/images/avsolution/partner8.svg", alt: "Poly" },  
  { src: "/assets/images/avsolution/partner9.svg", alt: "Yamaha" },  
  { src: "/assets/images/avsolution/partner10.svg", alt: "Cisco" },  
  { src: "/assets/images/avsolution/partner11.svg", alt: "Yealink" },  
  { src: "/assets/images/avsolution/partner12.svg", alt: "Shure" },  
  { src: "/assets/images/avsolution/partner13.svg", alt: "Sennheiser" },  
];
    export const ClienteleHeaderData = {
  tag: "Clients",
  heading: "Trusted Across the UAE",
  highlightLast: 0, 
  };
  export const ctabannermData = {
    backgroundImage: "/assets/images/avsolution/cta.jpeg", 
  mobbanner: "/assets/images/avsolution/mobcta.jpg", 
  tag: "Get started",
  heading: "Transform Your Spaces with \n Intelligent AV Solutions",
  highlightLast: 3,
  description:"GS IT helps your teams meet, present and collaborate with less friction in every space.",
  cta: "Book your consultation", 
}; 

export const faqHeaderData = {
  tag: "QUESTIONS WE GET ASKED",
  heading: "Frequently Asked Questions",
  highlightLast:8,
 faqData : [
  {
    question: "What are audio video solutions?",
    answer: "Audio and video solutions, also known as AV solutions, are integrated technologies combining displays, microphones, speakers, and cameras designed to capture, process, and distribute high-quality audio and visual content. They improve collaboration and reduce communication barriers through video conferencing, interactive displays and automation, giving remote and in-room participants an equally effective meeting experience.",
    links: [{ text: "video conferencing", href: "/video-conferencing-solutions" }, { text: "interactive displays", href: "/interactive-display-solutions" }],
  },   
  {
    question: "What is audio video technology?",
    answer: "AV technology refers to electronic systems that combine sound and visual components to enhance communication, collaboration, and entertainment. It encompasses hardware like microphones, projectors, cameras, and displays, as well as software used for video conferencing and streaming. Common uses include corporate video conferencing, educational smartboards, live stage performances, and digital signage.",
    links: [{ text: "digital signage", href: "/digital-signage-solutions" }],
  },   
  {
    question: "What industries commonly use AV technology solutions in Dubai?",
    answer: "Audio visual technology in Dubai is widely used across hospitality, corporate, education, real estate, and events sectors. It enhances guest experiences, improves communication, supports smart learning, equips private home cinemas, and powers large events. These industries adopt audio visual solutions in Dubai to boost engagement, efficiency, and align with Dubai's smart city and digital transformation goals.",
    links: [{ text: "private home cinemas", href: "/home-cinema-solution" }],
  },   
  {
    question: "What components are used for audio video solutions?",
    answer: "Audio visual (AV) solutions integrate sound, video, and control technologies to enhance communication and presentation in spaces like boardrooms, classrooms, and venues. Core components include input devices (cameras, microphones), output devices (displays, speakers), processing hardware (DSP, switchers), and control systems (touch panels) to manage the entire setup.",
  },   
  {
    question: "How are audio video solutions integrated into meeting rooms?",
    answer: "Audio visual (AV) solutions are integrated into meeting rooms by combining high-definition displays, AI-powered cameras, beamforming microphones, and intelligent control systems into a unified platform. These systems connect over the corporate network, with wired or wireless BYOD (Bring Your Own Device) connections for laptops and phones. Together they support hybrid collaboration, auto-framing and noise cancellation with one-touch meeting joining.",
    links: [{ text: "intelligent control systems", href: "/av-control-room-automation" }],
  },   
  {
    question: "What are the advantages of wireless AV solutions?",
    answer: "Wireless AV solutions improve flexibility and real-time collaboration, with less cable clutter and simple screen sharing that needs fewer adapters. These systems support hybrid work by integrating smoothly with existing equipment and enabling BYOD (Bring Your Own Device) policies, which can raise productivity and reduce installation work.",
    links: [{ text: "simple screen sharing", href: "/wireless-presentation" }],
  },   
  {
    question: "How are AV solutions evolving with cloud computing?",
    answer: "Audio Visual (AV) solutions are evolving from hardware-centric, on-premises systems into software-defined, cloud-managed platforms, enabling remote management, enhanced scalability, and reduced infrastructure costs. This transition to AV-over-IP (AVoIP) lets businesses connect disparate AV components such as displays, microphones and cameras over IT networks. Those networks may need upgrades for bandwidth and quality of service, and the components can be controlled from centralized, cloud-based dashboards.",
  },   
  {
    question: "Why choose GS IT as your audio video company in Dubai?",
    answer: "GS IT is a reputable audio video company in Dubai and trusted audio video solution provider with more than 14 years of experience in providing customized AV solutions for diverse industries. Our team specializes in understanding your business requirements and creating systems that improve productivity and communication. We offer complete services, including installation, integration, maintenance, consultancy, and remote support up to 24/7, depending on plan. We deploy innovative AV technology to achieve your objectives, with a focus on reliability and responsive service.",
  },   
  {
    question: "How does GS IT ensure seamless installation of audio visual systems in Dubai?",
    answer: "GS IT ensures seamless installation of audio visual systems through meticulous planning, expert execution, and thorough testing. After a needs assessment and site evaluation, the team designs, and installs AV systems using advanced tools and technologies. Post-installation training, support and maintenance services keep your systems running smoothly.",
    links: [{ text: "installs AV systems", href: "/av-installation-and-integration" }],
  },   
  {
    question: "What are the maintenance requirements for audio visual solutions?",
    answer: "AV solutions need regular maintenance to work well and last longer. Preventive maintenance covers quarterly or biannual system checks, firmware updates and equipment cleaning, plus lamp and filter care for lamp-based projectors. A technician should also check audio levels and EQ settings periodically, and networked components need regular security updates. Your audio visual solution provider in Dubai can set up a maintenance program with remote monitoring to catch issues before they escalate.",
    links: [{ text: "maintenance program", href: "/av-annual-maintenance-contract" }],
  },
  {
    question: "How long does it take to install audio visual solutions in Dubai?",
    answer: "The installation timeline depends on project scale and complexity. A conference room setup may take 1 to 2 days, while complex auditorium systems can take weeks or months. After the initial consultation and site assessment, we provide a detailed timeline covering site survey and planning, infrastructure preparation, equipment installation, system configuration and testing, and user training.",
  },
  {
    question: "How do you choose the right audio video solutions provider in Dubai?",
    answer: "Look for a provider with proven experience in projects like yours, a reliable track record and good client reviews. Check that they can customize solutions to your technical and aesthetic needs, and that they offer design, installation, integration and ongoing support. A trustworthy audio visual company should also plan for future upgrades and communicate clearly throughout the project.",
  },
]
};

// CTA with the tabbed enquiry form (same layout as the AV AMC page); left copy kept from ctabannermData
export const ctaEnquiryData: EnquiryTabsData = {
  tag: ctabannermData.tag,
  heading: ctabannermData.heading,
  highlightLast: ctabannermData.highlightLast,
  intro: ctabannermData.description,
  image: ctabannermData.backgroundImage,
  steps: [],
  note: "",
  legend: "What do you need?",
  tabs: [
    { value: "new", label: "New AV project", title: "Plan a new AV project", pickName: "New AV project", doneName: "AV project" },
    { value: "upgrade", label: "Upgrade or extend", title: "Upgrade your existing AV", pickName: "Upgrade existing AV", doneName: "AV upgrade" },
    { value: "multi", label: "Multiple rooms or sites", title: "AV for multiple rooms or sites", pickName: "Multiple rooms or sites", doneName: "multi-site AV" },
    { value: "expert", label: "Talk to an AV specialist", title: "Talk to an AV specialist", pickName: "Talk to an AV specialist", doneName: "consultation" },
  ],
  fields: [
    {
      name: "space_type", label: "Type of space", type: "select", show: ["new", "upgrade", "multi"], full: true, halfIn: ["multi"], empty: "Not sure yet",
      options: ["Meeting and boardrooms", "Training and conference rooms", "Auditoriums and event spaces", "Video walls and LED displays", "Command and control rooms"],
    },
    { name: "project_type", label: "Project type", type: "select", show: ["multi"], noEmpty: true, options: ["New AV project", "Upgrade or extend"] },
    { name: "rooms", label: "Number of rooms", type: "select", show: ["new", "upgrade", "multi"], empty: "Select", options: ["1", "2 to 5", "6 to 15", "16 to 50", "Over 50"] },
    { name: "sites", label: "Number of locations", type: "number", show: ["multi"], placeholder: "2" },
    { name: "timeline", label: "Timeline", type: "select", show: ["new", "upgrade", "multi"], empty: "Not fixed yet", options: ["Immediately", "Within 1 month", "1 to 3 months", "3 months or more"] },
    { name: "current_setup", label: "Current setup and what you would like to change", type: "textarea", show: ["upgrade"], full: true, placeholder: "e.g. 4 meeting rooms with old projectors, want wireless sharing and video calls" },
  ],
  linkFields: ["space_type"],
  initial: { project_type: "New AV project" },
  detailsTitle: "Your details",
  messageLabel: "Anything else we should know?",
  messagePlaceholder: "Location, room sizes, platforms you use",
  page: "av-solutions",
  formKey: "service_tabbed_enquiry",
  endpoint: "/api/lets-talk",
  submitText: "Submit request",
  sendingText: "Sending…",
  smallText: "A GS IT AV specialist will review your request and reply with next steps.",
  errorText: "Sorry, your request did not send. Please try again, or call {phone}.",
  doneTitle: "Thank you. Your request is in.",
  engineer: "AV specialist",
  againText: "Send another request",
};
