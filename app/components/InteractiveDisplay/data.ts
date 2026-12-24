 import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "Interactive Display Solutions Dubai & UAE · Since 2013",
  heading: "Touch. Present. Collaborate. \n Interactive Display Solutions in Dubai",
  highlightLast: 5,
  description: "GS IT equips your workspaces with interactive screens that turn every meeting, lesson, and presentation into an engaging experience.",
  backgroundImage: "/assets/images/intractivedisplay/banner.jpeg",
  mobbanner: "/assets/images/intractivedisplay/Interactive-display-mob1.jpeg",
  backgroundImageAlt: "Presenter annotating a chart on a large interactive display",
  points:[
   { value: `${portfolioData.years}+ Years`, desc:"Interactive Display Solutions Across Dubai & UAE"},
   { value:"4K Ultra", desc:"HD resolution"},
   { value:'55" to 105"', desc:"Interactive Flat Panel Displays"},
   { value:"24/7", desc:"Technical Support & Maintenance"}
  ],
  buttons: [
    {
      text: "Book a free consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      // Opens the enquiry popup on this page (no address shown on hover)
      href: "#popup-quote",
      hideUrl: true,
    }
  ],
};
export const overviewData = {
    backgroundImage: "/assets/images/intractivedisplay/main.jpeg",
  mobbanner: "/assets/images/intractivedisplay/mobmain.jpg",
  backgroundImageAlt: "Presenter pointing to charts on a large interactive display in a meeting room",
  tag: "Overview",
  heading: "Smart Displays.\n Smarter Workspaces ",
  highlightLast: 2,
  description: [`GS IT has been delivering interactive display solutions across Dubai and the UAE for ${portfolioData.years}+ years. Businesses searching for interactive screens in Dubai trust GS IT to transform their meeting rooms, training centers, boardrooms, and classrooms into environments built for real collaboration.`
  ,`Every interactive panel GS IT supplies is a purpose-built professional tool. Unlike a consumer TV, an interactive flat panel display combines a high-resolution touch surface with built-in processing, integrated AV, and collaboration software all in a single device.`]

};
export const usecaseData = {
  tag: "USE CASE ",
  heading: "Interactive Display Solutions \n for Every Industry ",
  highlightLast: 3,
  subhead:
    "GS IT supplies, installs, and supports every type of interactive screen across Dubai and the UAE for diverse environments: ",

  cardsitem: [
    {
      id: "cctv-installation-maintenance",
      titleLine1: "Education ",
      titleLine2: "",
      description:
        "Create engaging classrooms with Interactive Flat Panel Displays and Interactive Whiteboards, enabling 4K lessons, multi-touch collaboration, real-time annotation, wireless content sharing, and interactive learning experiences. ",
      image: "/assets/images/intractivedisplay/usecase1.jpeg",
      alt: "Teacher using an interactive display to teach a class of students",
      highlighted: true,
      url: "/interactive-display-for-education",
    },
    {
      id: "cctv-installation-maintenance",
      titleLine1: "Healthcare ",
      titleLine2: "",
      description:
        "Improve patient communication using Interactive Touch Screen Panels and Interactive Wall Displays for digital wayfinding, patient education, self-service information, and collaborative healthcare environments. ",
      image: "/assets/images/intractivedisplay/usecase2.jpeg",
      alt: "Medical team on a video consultation using a wall-mounted display",
      highlighted: true,
      url: "",
    },
    {
      id: "cctv-installation-maintenance",
      titleLine1: "Hospitality ",
      titleLine2: "",
      description:
        "Enhance guest experiences with Interactive Touch Screen Panels and Interactive LED Screens for digital concierge services, event schedules, wayfinding, promotions, and seamless visitor engagement. ",
      image: "/assets/images/intractivedisplay/usecase3.jpeg",
      alt: "Person using a large wall-mounted touch display in a lounge",
      highlighted: true,
      url: "",
    },
    {
      id: "cctv-installation-maintenance",
      titleLine1: "Retail & Experience Centers ",
      titleLine2: "",
      description:
        "Drive customer engagement with Interactive LED Screens, Touch Screen Panels, and Video Walls for immersive product demonstrations, digital catalogs, branded experiences, and impactful visual merchandising. ",
      image: "/assets/images/intractivedisplay/usecase4.jpeg",
      alt: "Retail staff and a customer using an interactive touch kiosk to browse products",
      highlighted: true,
      url: "",
    },
    {
      id: "cctv-installation-maintenance",
      titleLine1: "Corporate ",
      titleLine2: "",
      description:
        "Transform meeting rooms with Interactive Flat Panel Displays and Interactive Whiteboards, featuring 4K visuals, wireless connectivity, real-time annotation, hybrid collaboration, and seamless team productivity. ",
      image: "/assets/images/intractivedisplay/usecase5.jpeg",
      alt: "Colleagues presenting data on an interactive display in a meeting room",
      highlighted: true,
      url: "",
    },
    {
      id: "cctv-installation-maintenance",
      titleLine1: "Government & Public Sector ",
      titleLine2: "",
      description:
        "Deliver efficient public services using Interactive Video Walls, Wall Displays, and Touch Screen Panels for command centers, information kiosks, digital directories, announcements, and collaborative operations. ",
      image: "/assets/images/intractivedisplay/usecase6.jpeg",
      alt: "Team reviewing charts on a large interactive video wall",
      highlighted: true,
      url: "",
    },
  ],
};
export const howitorksData = {
  tag: "How It Works",
  heading: "Built. Installed. \n Ready to Perform",
  highlightLast: 3,
  subhead: "GS IT handles every step, so your team can focus on what matters.",
 data: [
  {
    "number": "01",
    "title": "Consultation",
    "description": "GS IT helps you choose the ideal interactive touch screen monitor or interactive display setup based on your room size, workflow, and collaboration needs. "
  },
   {
    "number": "02",
    "title": "Design and Sizing",
    "description": 'We propose the ideal screen size (55" to 105"), mounting setup, and connectivity configuration based on your room dimensions and how the space will be used.'
  },
   {
    "number": "03",
    "title": "Installation",
    "description": "Our certified technicians handle the full installation, including AV integration with your video conferencing platforms, wireless presentation systems, and room automation controls."
  },
   {
    "number": "04",
    "title": "Ongoing Support",
    "description": "GS IT provides 24/7 technical support, remote diagnostics, and scheduled on-site maintenance to keep every interactive display performing at its best throughout its lifetime."
  },
],
};
export const technicaldata = {
    tag: "Technical Capabilities",
  heading: "Built for Smarter Collaboration",
  highlightLast: 2,
  subhead:
    "Explore the powerful features behind GS IT's interactive display solutions, built to support smooth communication, real-time interaction, and reliable performance.",
  items:[
    {
    title: "4K Ultra \n HD Display",
    description:  "Clear visuals for presentations, training, and collaboration across every interactive display screen."
  },
    {
    title: "Integrated \n Collaboration Tools",
    description:  "Annotate, brainstorm, and share ideas in real time using built-in whiteboarding and productivity tools.",
  },
    {
    title: "Wireless \n Presentation",
    description:  "Connect laptops, tablets, and mobile devices instantly without cable clutter.",
  },
    {
    title: "Multi-User \n Connectivity",
    description:  "Supports simultaneous interaction, making every interactive touch screen ideal for teamwork.",
  },
    {
    title: "Wireless Device \n Connectivity",
    description:  "Seamlessly connect with Microsoft Teams, Zoom, Google Meet, and BYOD environments.",
  },
    {
    title: "Built-In Audio-Visual \n System",
    description:  "Integrated speakers, microphones, and conferencing support for interactive displays for business.",
  },
    {
    title: "Extended Interactive \n Whiteboard",
    description:  "Write, draw, and annotate across the full screen, then save or share the notes with your team.",
  },
    {
    title: "Centralized Tool \n Navigation",
    description:  "Quickly access presentation, conferencing, and annotation features through an intuitive interface.",
  },
    {
    title: "Interactive Touch Monitor \n Experience",
    description:  "Smooth multi-touch response and a natural writing feel for lessons, workshops, and presentations.",
  },
  ]
};

// New section after "Built for Smarter Collaboration" (handoff gives no tag or intro line)
export const benefitsData = {
  tag: "",
  heading: "Benefits of Interactive Display Solutions",
  highlightLast: 3,
  subhead: "",
  whygs: [
    {
      title: "Increased Engagement",
      description: "Capture and maintain audience attention through interactive presentations and collaborative sessions.",
    },
    {
      title: "Efficient Collaboration",
      description: "Foster teamwork and creativity with real-time annotation and shared whiteboarding.",
    },
    {
      title: "Enhanced Learning",
      description: "Give students an immersive learning environment with interactive whiteboards.",
    },
    {
      title: "Professional Presentation",
      description: "Impress clients and stakeholders with high-quality visuals and interactive elements in business meetings.",
    },
    {
      title: "Better Customer Experiences",
      description: "Stand out in retail and hospitality with interactive, personalized customer interactions.",
    },
  ],
};


export const roomFitItems = {
  tag: "Available Sizes",

  heading: "Every Room \n Has the Right Fit",
  highlightLast:4,
  subhead:
    "GS IT provides interactive displays in a full range of sizes to match any room configuration:",

items:[
  {
    id: "size-55",
    size: "55",
    idealFor: "Small meeting rooms and huddle spaces",
    typicalSettings: "Breakout rooms, private offices",
    image: "/assets/images/intractivedisplay/as-1.jpeg",
    alt: "55-inch interactive display mounted in a small meeting room",
  },
  {
    id: "size-65",
    size: "65",
    idealFor: "Medium meeting rooms ",
    typicalSettings: "Team meeting rooms, classrooms ",
    image: "/assets/images/intractivedisplay/as-2.jpeg",
    alt: "65-inch interactive display in a medium meeting room with a conference table",
  },
  {
    id: "size-75",
    size: "75",
    idealFor: "Standard boardrooms and training rooms ",
    typicalSettings: "Corporate meeting rooms, learning centers ",
    image: "/assets/images/intractivedisplay/as-3.jpeg",
    alt: "75-inch interactive display in a boardroom with a long meeting table",
  },
  {
    id: "size-86",
    size: "86",
    idealFor: "Large boardrooms and conference halls ",
    typicalSettings: "Executive boardrooms, large training rooms ",
    image: "/assets/images/intractivedisplay/as-4.jpeg",
    alt: "86-inch interactive display in a large meeting room",
  },
  {
    id: "size-98",
    size: "98",
    idealFor: "Auditoriums and presentation theatres ",
    typicalSettings: "Training theatres, events spaces ",
    image: "/assets/images/intractivedisplay/as-5.jpeg",
    alt: "98-inch interactive display in a large boardroom with video cameras",
  },
  {
    id: "size-105",
    size: "105",
    idealFor: "Command centers and large-scale setups ",
    typicalSettings: "Control rooms, flagship boardrooms ",
    image: "/assets/images/intractivedisplay/as-6.jpeg",
    alt: "105-inch interactive display in an executive boardroom with city views",
  },
]
};
export const partnersHeaderData = {
  tag: " Technology Partnership",
  heading: "Trusted Brands.  \n Proven Technology ",
  highlightLast: 3 ,
};
  export const logoData= [
  { src: "/assets/images/intractivedisplay/partner1.svg", alt: "Clevertouch" },
  { src: "/assets/images/intractivedisplay/partner2.svg", alt: "Huawei" },
  { src: "/assets/images/intractivedisplay/partner3.svg", alt: "SMART Technologies" },
  { src: "/assets/images/intractivedisplay/partner4.svg", alt: "Samsung" },
  { src: "/assets/images/intractivedisplay/partner5.svg", alt: "MAXHUB" },
  { src: "/assets/images/intractivedisplay/partner6.svg", alt: "ViewSonic" },
  { src: "/assets/images/intractivedisplay/partner7.svg", alt: "OneScreen" },
]  ;
export const whygsData = {
  tag: "Why GS IT",
  heading: "Why Businesses in \n Dubai Choose GS IT ",
  highlightLast: 4,
  subhead: "GS IT brings together technology expertise, certified partnerships, and a commitment to long-term service that sets it apart from other interactive screen display service providers in the UAE.",
  whygs:[
  {
    "title": `${portfolioData.years}+ Years \n Experience`,
    "description": `GS IT has been installing interactive displays for business and education across Dubai for more than ${portfolioData.years} years, with a track record covering boardrooms, classrooms, training centers, and retail environments.`,
    "url":""
  },
  {
    "title": "Certified \n Technology Partners",
    "description": "GS IT holds authorized partner status with Clevertouch, OneScreen, SMART, and other leading interactive display brands, ensuring access to genuine products, warranties, and technical resources.",
    "url":""
  },
  {
    "title": "End-to-End \n Delivery",
    "description": "GS IT manages the entire project: initial consultation, design, installation, integration with existing platforms, and post-deployment support.",
    "url":""
  },
  {
    "title": "BYOD and \n Platform Integration",
    "description": "GS IT's interactive screens integrate with Microsoft Teams, Google Meet, Zoom, and other platforms already used by your team, with no additional hardware required for wireless casting.",
    "url":""
  },
  {
    "title": "Flexible Sizing \n for Every Room",
    "description": 'With interactive panels from 55" to 105", GS IT provides the right fit for every space, from small huddle rooms to large auditoriums and command centers.',
    "url":""
  },

  {
    "title": "Annual Maintenance Contract (AMC) ",
    "description": "Keep your interactive displays performing at their best with GS IT's optional Annual Maintenance Contract, including preventive maintenance, firmware updates, and dedicated technical assistance. ",
    "url":"/av-annual-maintenance-contract"
  },
]
};

export const recomData = {
  backgroundImage: "/assets/images/intractivedisplay/cta.jpeg",
  mobbanner: "/assets/images/intractivedisplay/Smiling-mobcta.webp",
  tag: "",
  heading: "Ready to Upgrade Your Workspace with \n Interactive Displays? ",
  highlightLast: 9,
  description:
    "GS IT helps businesses, schools, and organizations deploy the right interactive display solutions for smarter meetings, better learning, and stronger collaboration. Get started with the right setup today.",

  cta: "Get a free site assessment",
  // Opens the enquiry popup on this page (no address shown on hover)
  ctaHref: "#popup-quote",
  ctaHideUrl: true,
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions & Answers on \n Display Solutions ",
  highlightLast:8,
 faqData : [
  {
    question: "What is an interactive display?",
    answer: 'An interactive display is a large-format touchscreen panel that allows users to write, annotate, present, and collaborate directly on the screen. Unlike regular monitors or TV, interactive displays are designed for active participation, with multi-touch input, built-in software, and connectivity for multiple devices and platforms. GS IT supplies interactive displays across Dubai for offices, schools, hospitals, and retail environments. ',
  },
  {
    question: "What is an interactive whiteboard, and how does it differ from an interactive panel? ",
    answer: 'An interactive whiteboard is a touch-sensitive surface that replaces the traditional classroom or meeting room board. A modern interactive panel combines the whiteboard functionality with a full HD or 4K display and processing power, making it a complete collaboration device rather than just a writing surface. GS IT supplies both dedicated interactive whiteboards for schools and all-in-one interactive flat panel displays for corporate use. ',
    links: [{ text: "interactive whiteboards for schools", href: "/smart-classroom-av-solutions" }],
  },
  {
    question: "What is the difference between an interactive screen and a regular TV? ",
    answer: "A TV is built for passive content viewing. An interactive screen is a professional tool designed for active use: users touch, draw, annotate, and cast content directly to the screen. An interactive touch screen monitor also includes built-in computing, cameras, microphones, and speakers, whereas a TV does not. GS IT's interactive touch screen panels are purpose-built for meeting rooms, classrooms, and conference rooms. ",
  },
  {
    question: "Which screen sizes does GS IT provide? ",
    answer: 'GS IT supplies interactive displays from 55" to 105" to suit rooms of all sizes. A 55" or 65" interactive flat panel is well suited to small meeting rooms and huddle spaces. Larger rooms such as boardrooms, training centers, and auditoriums typically use 86", 98", or 105" panels. ',
    links: [
      { text: "small meeting rooms", href: "/meeting-room-solutions" },
      { text: "boardrooms", href: "/boardroom-av-solutions" },
    ],
  },
  {
    question: "Can GS IT's interactive display work with Microsoft Teams or Zoom? ",
    answer: "Yes. GS IT's interactive display solutions integrate natively with Microsoft Teams, Zoom, Google Meet, and other video conferencing platforms, allowing teams to run a full meeting directly from the interactive screen without connecting a separate laptop. ",
    links: [{ text: "video conferencing platforms", href: "/video-conferencing-solutions" }],
  },
  {
    question: "Can remote team members interact during a session? ",
    answer: "Yes. GS IT's interactive screens support full remote collaboration: remote participants can join live sessions, view content in real time, and annotate shared materials as if they were in the room. Cloud sync ensures all participants work from the same up-to-date content. ",
  },
  {
    question: "How long do interactive displays typically last? ",
    answer: 'With proper care and maintenance, interactive displays from GS IT typically last 7 to 10 years. GS IT offers preventive maintenance programs, regular software updates, and hardware servicing to extend the lifespan of every interactive panel and protect your investment. ',
    links: [{ text: "preventive maintenance", href: "/av-annual-maintenance-contract" }],
  },
  {
    question: "Does GS IT provide installation and training? ",
    answer: "Yes. GS IT handles the complete installation of every interactive display screen, including wall mounting, cabling, and platform integration. After installation, GS IT's team provides hands-on training so your staff can use every feature confidently from day one. ",
  },
  {
    question: "What support does GS IT provide after installation?",
    answer: 'GS IT offers 24/7 technical support covering remote diagnostics, a dedicated help desk, on-site visits, and scheduled preventive maintenance. Whether you have a single interactive screen for a meeting room or a multi-display setup across an entire facility, GS IT ensures every screen continues to perform reliably. ',
  },
  {
    question: "How do I choose the right interactive display for my space?",
    answer: 'The right interactive display depends on room size, number of users, viewing distance, and usage requirements. GS IT assesses your environment and recommends the ideal interactive panel for meeting rooms, classrooms, training centers, or conference spaces. ',
  },
  {
    question: "What is a smart interactive touchscreen display?",
    answer: "A smart interactive touchscreen display is an interactive panel with its own operating system, processor, and memory, so it can run apps, video calls, and whiteboard software without a separate computer. Most models also include built-in cameras, microphones, and speakers for meetings and classes.",
  },
  {
    question: "What affects the cost of an interactive display project?",
    answer: 'The main factors are screen size (55" to 105"), the number of rooms, mounting type, the conferencing and wireless presentation tools you need, and the support plan. GS IT assesses your rooms first and then provides a quotation for the right panel size and setup.',
  },

]
};
