import { portfolioData } from "../common/data";
export const bannerData = {
  tag: " Custom AV Solutions since 2013",
  heading: "Audio Video Solutions \n Company in Dubai.  ",
  highlightLast: 3,
  description: "GS IT delivers advanced AV solutions in Dubai designed for modern workspaces, meeting rooms, learning environments, and enterprise communication. ",
 bannercta:"Total Ownership from Design to Delivery",
  backgroundImage: "/assets/images/avsolution/banner1.jpeg", 
  mobbanner: "/assets/images/avsolution/mobbanner4.jpeg", 
   points:[
   { value: `${portfolioData.years}+`, desc:"Years in UAE",icon:""},
   { value:`500+`, desc:"Projects completed",icon:""},
   { value:`${portfolioData.employees}+`, desc:"Certified engineers",icon:""},
   { value:`${portfolioData.google_score}`, desc:"Google rating",icon:"/assets/images/icons/stars.svg"}
  ],
  buttons: [
    {
      text: "View Plans",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "/",
    },
    {
      text: "Get a Free Quote",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/",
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
  heading: "Everything AV. \n All in One Place",
  highlightLast: 4,
  subhead:
    "GS IT is a full-service AV solutions company delivering commercial AV solutions, corporate AV solutions, and commercial audio visual solutions across Dubai and the UAE. Our complete range of audio and video solutions covers every environment, from huddle rooms to enterprise campuses.",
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
        url: "/meeting-room",
        highlighted: true,
      },
      {
        id: "executive-boardrooms",
        titleLine1: "Executive Boardrooms",
        titleLine2: "",
        description: "Integrated AV for meetings, presentations and decisions.",
        image: "/assets/images/avsolution/meeting-room2.jpeg",
        url: "/boardroom-av",
        highlighted: false,
      },
      {
        id: "video-conferencing",
        titleLine1: "Video Conferencing",
        titleLine2: "",
        description: "Cameras, audio and platforms for connected hybrid meetings.",
        image: "/assets/images/avsolution/meeting-room3.jpeg",
        url: "/video-conferencing",
        highlighted: false,
      },
      {
        id: "wireless-presentation",
        titleLine1: "Wireless Presentation",
        titleLine2: "",
        description: "Cable-free screen sharing from any laptop or phone.",
        image: "/assets/images/avsolution/meeting-room4.jpeg",
        url: "/wireless-presentation",
        highlighted: false,
      },
      {
        id: "interactive-displays",
        titleLine1: "Interactive Displays",
        titleLine2: "",
        description: "Touch displays for collaboration, teaching and presentations.",
        image: "/assets/images/avsolution/meeting-room5.jpeg",
        url: "/interactive-display",
        highlighted: false,
      },
      {
        id: "room-booking-scheduling",
        titleLine1: "Room Booking & Scheduling",
        titleLine2: "",
        description: "Panels and software to book and manage meeting spaces.",
        image: "/assets/images/avsolution/meeting-room6.jpeg",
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
        description: "Large-format walls for high-impact visuals and data.",
        image: "/assets/images/avsolution/displays-audio-control1.jpeg",
        url: "/videowall-solutions",
        highlighted: true,
      },
      {
        id: "digital-signage",
        titleLine1: "Digital Signage",
        titleLine2: "",
        description: "Screens for promotions, announcements and real-time updates.",
        image: "/assets/images/avsolution/displays-audio-control2.jpeg",
        url: "/digital-signage-solutions",
        highlighted: false,
      },
      {
        id: "digital-kiosks",
        titleLine1: "Digital Kiosks",
        titleLine2: "",
        description: "Self-service touch kiosks for wayfinding and information.",
        image: "/assets/images/avsolution/displays-audio-control3.jpeg",
        url: "/digital-kiosk-solutions",
        highlighted: false,
      },
      {
        id: "iptv",
        titleLine1: "IPTV",
        titleLine2: "",
        description: "Live TV and video channels delivered over your network.",
        image: "/assets/images/avsolution/displays-audio-control4.jpeg",
        url: "/iptv-solutions",
        highlighted: false,
      },
      {
        id: "professional-audio-pa-systems",
        titleLine1: "Professional Audio & PA Systems",
        titleLine2: "",
        description: "Speech, music and announcements across every zone.",
        image: "/assets/images/avsolution/displays-audio-control5.jpeg",
        url: "/professional-audio-pa-systems",
        highlighted: false,
      },
      {
        id: "background-music-bgm",
        titleLine1: "Background Music (BGM)",
        titleLine2: "",
        description: "Zoned background music for offices, retail and hospitality.",
        image: "/assets/images/avsolution/displays-audio-control6.jpeg",
        url: "/bgm-solutions",
        highlighted: false,
      },
      {
        id: "av-control-room-automation",
        titleLine1: "AV Control & Room Automation",
        titleLine2: "",
        description: "One-touch control of displays, audio, lighting and blinds.",
        image: "/assets/images/avsolution/displays-audio-control7.jpeg",
        url: "/av-control-room-automation",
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
        description: "Large-format walls for high-impact visuals and data.",
        image: "/assets/images/avsolution/venue-events1.jpeg",
        url: "/auditorium-solutions",
        highlighted: true,
      },
      {
        id: "ballrooms",
        titleLine1: "Ballrooms",
        titleLine2: "",
        description: "Flexible AV for events, banquets and divisible halls.",
        image: "/assets/images/avsolution/venue-events2.jpeg",
        url: "/ballroom-av-solutions",
        highlighted: false,
      },
      {
        id: "town-halls",
        titleLine1: "Town Halls",
        titleLine2: "",
        description: "Clear audio, displays and streaming for all-hands meetings.",
        image: "/assets/images/avsolution/venue-events3.jpeg",
        url: "/townhall-solutions",
        highlighted: false,
      },
      {
        id: "smart-classrooms",
        titleLine1: "Smart Classrooms",
        titleLine2: "",
        description: "Technology-driven classrooms for interactive learning.",
        image: "/assets/images/avsolution/venue-events4.jpeg",
        url: "/smart-classroom-solutions",
        highlighted: false,
      },
      {
        id: "podcast-studios",
        titleLine1: "Podcast Studios",
        titleLine2: "",
        description: "Recording, mixing and camera setups for audio and video podcasts.",
        image: "/assets/images/avsolution/venue-events5.jpeg",
        url: "/podcast-room-solutions",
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
        url: "/command-and-control-center-solutions",
        highlighted: true,
      },
      {
        id: "crisis-rooms",
        titleLine1: "Crisis Rooms",
        titleLine2: "",
        description: "Shared situational views for fast, coordinated decisions.",
        image: "/assets/images/avsolution/specialistimmersive2.jpeg",
        url: "/crisis-room-av-solutions",
        highlighted: false,
      },
      {
        id: "experience-centers",
        titleLine1: "Experience Centers",
        titleLine2: "",
        description: "Displays and content spaces that showcase your brand.",
        image: "/assets/images/avsolution/specialistimmersive3.jpeg",
        url: "/experience-centre-av-solutions",
        highlighted: false,
      },
      {
        id: "immersive-rooms",
        titleLine1: "Immersive Rooms",
        titleLine2: "",
        description: "Wraparound visuals and audio for immersive experiences.",
        image: "/assets/images/avsolution/specialistimmersive4.jpeg",
        url: "/immersive-room-solutions",
        highlighted: false,
      },
      {
        id: "projection-mapping",
        titleLine1: "Projection Mapping",
        titleLine2: "",
        description: "Projected content mapped onto buildings, stages and objects.",
        image: "/assets/images/avsolution/specialistimmersive5.jpeg",
        url: "/projection-mapping",
        highlighted: false,
      },
      {
        id: "home-cinemas",
        titleLine1: "Home Cinemas",
        titleLine2: "",
        description: "Private cinema rooms with projection and surround sound.",
        image: "/assets/images/avsolution/specialistimmersive6.jpeg",
        url: "/home-cinema-solutions",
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
    "Expert <a href='/av-consulting-services' class='font-medium no-underline text-primary transition-colors duration-200 hover:text-[#4578FF]'>AV consulting</a> and professional services to assess requirements, design customized solutions, manage implementation, and provide ongoing support for reliable, high-performing audio visual systems.",
  highlightLast: 2,
  items: [
    {
      title: "AV Consulting & Design",
      imageAlt: "AV Consulting & Design",
      description:
        "We assess your space, usage, and equipment needs to create practical AV designs that support communication, collaboration, and daily operations.",
      image: "/assets/images/avsolution/ser1.jpeg",
      href: "/av-consulting-services",
    },
    {
      title: "AV Integration & Installation",
      imageAlt: "AV Integration & Installation",
      description:
        "We integrate AV equipment and handle professional installation, connecting displays, audio, conferencing, and control systems for dependable day-to-day operation.",
      image: "/assets/images/avsolution/ser2.jpeg",
      href: "/av-installation",
    },
    {
      title: "AV Programming",
      imageAlt: "AV Programming",
      description:
        "We program AV control systems to simplify device management, automate routine functions, and give users straightforward control over connected equipment.",
      image: "/assets/images/avsolution/av-programming.jpg",
      href: "/av-programming",
    },
    {
      title: "AV Annual Maintenance Contract (AMC)",
      imageAlt: "AV Annual Maintenance Contract (AMC)",
      description:
        "We program AV control systems to simplify device management, automate routine functions, and give users straightforward control over connected equipment.",
      image: "/assets/images/avsolution/amc.jpg",
      href: "/it-amc-dubai",
    },
  ],
};
export const CompetitorData = {
  tag: "Competitor Comparison",
  heading: "Why GS IT vs Other AV \n Companies in Dubai? ",
  highlightLast: 7, 
  highlight_first:true,
  subhead: "When evaluating audio visual companies in Dubai, GS IT stands apart from other audio visual companies with a structured, space-specific, and fully integrated approach. As a dedicated AV company in Dubai, we deliver more than any general solutions listing, we deliver precision-built environments.",
  headers : {
    scenario: "Scenario",
    without: "Other AV Vendors",
    with: "GS IT ",
  },
   table: [ 
  {
    scenario: "Solution Categorization ",
    without: "Generalized service listings  ",
    with: "Well structured and detailed solution categories "
  }, 
  {
    scenario: "AV by Space Solutions",
    without: "Limited or unavailable",
    with: "Dedicated space-based AV solutions available"
  },  
  {
    scenario: "Meeting & Collaboration Solutions",
    without: "Basic meeting room offerings",
    with: "Comprehensive collaboration and conferencing solutions"
  },  
  {
    scenario: "Digital Signage Solutions",
    without: "Often briefly mentioned",
    with: "Dedicated digital signage solution section"
  },  
  {
    scenario: "User Experience & Navigation",
    without: "Standard website structure",
    with: "Organized layout with easy navigation"
  },  
  {
    scenario: "Industry Focused Solutions",
    without: "Limited industry-specific focus",
    with: "Solutions tailored for multiple industries"
  }, 
]
};
export const  OverviewData = {
  tag: "Understanding Audio Video Solutions",
  heading: "Smart AV. One Solution. \n Flawless Communication.",
  highlightLast: 2,
  subhead:
    "GS IT is a leading AV solution provider delivering complete audio and visual solutions for businesses of every size across the UAE. Every AV solution we design is built around your space, your workflow, and your communication goals.",
  image: "/assets/images/avsolution/smart-av.jpeg",
  cards: [
    {
      id: "design",
      titleLine1: "Design",
      titleLine2: "to Delivery",
      description: "End-to-end AV execution from concept to setup.",
    },
    {
      id: "spaces",
      titleLine1: "Spaces",
      titleLine2: "that Perform",
      description: "Wide-angle cameras engineered to frame everyone in the room.",
      highlighted: true,
    },
    {
      id: "support",
      titleLine1: "Long",
      titleLine2: "Term Support",
      description: "SLA-backed maintenance post-installation.",
    },
    {
      id: "future",
      titleLine1: "Future",
      titleLine2: "Ready Innovation",
      description: "Scalable AV tech built for future needs.",
    },
  ],
};
export const workData = {
  tag: "HOW WE WORK  ",
  heading: "Our AV Implementation Process  ",
  highlightLast: 1, 
  subhead: "GS IT manages every stage of your AV project with a proven implementation process, ensuring accurate planning, seamless execution, comprehensive testing, user training, and continuous maintenance for dependable, future ready audio visual systems.",
 data: [
  {
    "number": "01",
    "title": "AV Consultation",
    "description": "Expert evaluation of AV requirements to enhance communication and system efficiency."
  }, 
   {
    "number": "02",
    "title": "Solution Design",
    "description": "Create detailed AV system design with layout and planning process."
  }, 
   {
    "number": "03", 
    "title": "Estimation",
    "description": "Provide accurate cost estimates and project timelines for the approval of clients"
  }, 
   {
    "number": "04",
    "title": "Project Execution",
    "description": "Install and deploy AV systems according to approved design plan"
  }, 
   {
    "number": "05",
    "title": "Quality Check",
    "description": "Test and evaluate AV systems to ensure reliability standards."
  }, 
   {
    "number": "06",
    "title": "Documentation & Training",
    "description": "Provide manuals and training for effective AV system usage support."
  }, 
   {
    "number": "07",
    "title": "Maintenance",
    "description": "Provide ongoing maintenance, technical support, and system optimization. "
  }, 
], 
};
 
export const partnersHeaderData = {
  tag: "  Technology Partners",
  heading: "Trusted Technology Alliances",
  highlightLast: 1 ,
  };
   export const TechnologyAlliancesData = [
  { src: "/assets/images/avsolution/partner1.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner2.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner3.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner4.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner5.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner6.svg", alt: "" },    
  { src: "/assets/images/avsolution/partner8.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner9.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner10.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner11.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner12.svg", alt: "" },  
  { src: "/assets/images/avsolution/partner13.svg", alt: "" },  
];
    export const ClienteleHeaderData = {
  tag: "Clients",
  heading: "Trusted Across the UAE",
  highlightLast: 0, 
  };
  export const ctabannermData = {
    backgroundImage: "/assets/images/avsolution/cta.jpeg", 
  mobbanner: "/assets/images/avsolution/mobcta.jpg", 
  tag: "Get expert recommendations",
  heading: "Transform Your Spaces with \n Intelligent AV Solutions from GS IT ",
  highlightLast: 6,
  description:"Better meetings, clearer communication, and effortless collaboration across every environment.",
  cta: "Get Started", 
}; 

export const faqHeaderData = {
  tag: "QUESTIONS WE GET ASKED",
  heading: "Frequently Asked Questions",
  highlightLast:8,
 faqData : [
  {
    question: "What are audio video solutions?",
    answer: "Audio and video solutions, also known as AV solutions, are integrated technologies combining displays, microphones, speakers, and cameras designed to capture, process, and distribute high-quality audio and visual content. They remove communication barriers in professional settings, improving collaboration and engagement through seamless video conferencing, interactive displays, and automation, making distance less noticeable.",
  },   
  {
    question: "What is Audio Video Technology?",
    answer: "AV technology refers to electronic systems that combine sound and visual components to enhance communication, collaboration, and entertainment. It encompasses hardware like microphones, projectors, cameras, and displays, as well as software used for video conferencing and streaming. Common uses include corporate video conferencing, educational smartboards, live stage performances, and digital signage.",
  },   
  {
    question: "What industries commonly use AV technology solutions in Dubai?",
    answer: "Audio visual technology in Dubai is widely used across hospitality, corporate, education, real estate, and events sectors. It enhances guest experiences, improves communication, supports smart learning, enables home automation, and powers large events. These industries adopt audio visual solutions in Dubai to boost engagement, efficiency, and align with Dubai's smart city and digital transformation goals.",
  },   
  {
    question: "What components are used for audio video solutions?",
    answer: "Audio visual (AV) solutions integrate sound, video, and control technologies to enhance communication and presentation in spaces like boardrooms, classrooms, and venues. Core components include input devices (cameras, microphones), output devices (displays, speakers), processing hardware (DSP, switchers), and control systems (touch panels) to manage the entire setup.",
  },   
  {
    question: "How are audio video solutions integrated into meeting rooms?",
    answer: "Audio visual (AV) solutions are integrated into meeting rooms by combining high-definition displays, AI-powered cameras, beamforming microphones, and intelligent control systems into a unified platform. These systems are connected via corporate networks and BYOD (Bring Your Own Device) cables to enable seamless hybrid collaboration, auto-framing, noise cancellation, and one-touch meeting joining.",
  },   
  {
    question: "What are the advantages of wireless AV solutions?",
    answer: "Wireless AV solutions offer significant advantages, including enhanced, real-time collaboration, improved flexibility, reduced cable clutter, and seamless screen sharing without the need for adapters or IT support. These systems support hybrid work by integrating smoothly with existing equipment for better video conferencing and enabling BYOD (Bring Your Own Device) policies, leading to increased productivity and lower installation costs.",
  },   
  {
    question: "How are AV solutions evolving with cloud computing?",
    answer: 'Audio Visual (AV) solutions are evolving from hardware-centric, on-premises systems into software-defined, cloud-managed platforms, enabling remote management, enhanced scalability, and reduced infrastructure costs. This transition to AV-over-IP (AVoIP) allows businesses to connect to disparate AV components such as displays, microphones, and cameras over existing IT networks, which are then controlled via centralized, cloud-based dashboards.',
  },   
  {
    question: "Why choose GS IT as your audio video company in Dubai?",
    answer: "GS IT is a reputable audio video company in Dubai and trusted audio video solution provider with more than ten years of experience in providing customized AV solutions for diverse industries. Unlike other audio visual companies, our group specializes in comprehending your business requirements and creating systems that improve productivity and communication. We offer complete services, including installation, integration, maintenance, consultancy, and 24/7 remote support. GS IT guarantees the smooth deployment of innovative AV technology to achieve your objectives with an emphasis on innovation, dependability, and outstanding customer service.",
  },   
  {
    question: "How does GS IT ensure seamless installation of audio visual systems in Dubai?",
    answer: "GS IT ensures seamless installation of audio visual systems through meticulous planning, expert execution, and thorough testing. Our process begins with a comprehensive needs assessment and site evaluation. We then design and install AV systems using advanced tools and technologies. Our team ensures all components are integrated flawlessly and provides training for your staff to maximize system usage. Post-installation support and maintenance services guarantee smooth operation.",
  },   
  {
    question: "What are the maintenance requirements for Audio Visual solutions?",
    answer: "AV solutions need frequent maintenance to work well and last. Quarterly or biannual system checks, firmware updates, and equipment cleaning constitute preventive maintenance. Cable connections, system operation, display calibration, and control system programming updates are routine chores. Users should often test and change audio components' levels and EQ settings. Based on usage, projectors need lamp replacement and filter cleaning. Regular security and performance updates are needed for networked components. Your audio visual solution provider in Dubai can help you create a maintenance program to prevent system failures and extend equipment life. Remote monitoring can help identify issues before they escalate.",
  },      
]
};
