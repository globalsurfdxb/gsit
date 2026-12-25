 import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "Interactive Display Solutions · Dubai & UAE",
  heading: "Touch. Present. Collaborate. \n Interactive Display Solutions in Dubai",
  highlightLast: 5,
  description: "Turn everyday meetings and lessons into active discussions with interactive screens from GS IT, set up for workplaces, schools and public venues across the UAE.",
  backgroundImage: "/assets/images/intractivedisplay/banner.jpeg",
  mobbanner: "/assets/images/intractivedisplay/Interactive-display-mob1.jpeg",
  backgroundImageAlt: "Presenter annotating a chart on a large interactive display",
  points:[
   { value: `${portfolioData.years}+ Years`, desc:"Supporting UAE Businesses"},
   { value:"Up to 4K", desc:"Ultra HD Resolution"},
   { value:'55" to 105"', desc:"Interactive Flat Panel Displays"},
   { value:"24/7", desc:"remote assistance available"}
  ],
  buttons: [
    {
      text: "Explore solutions by sector",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      // Scrolls to the use cases section on this page (no address shown on hover)
      href: "#use-cases",
      hideUrl: true,
    },
    {
      text: "Book a consultation",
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
  description: ["An interactive flat panel display combines a high-resolution touch surface, built-in processing, audio and collaboration software in one device. Presenters, teachers and teams can write on the screen, share content and work through ideas together during a meeting or lesson."
  ,"Businesses investing in interactive screens in Dubai and across the UAE often need advice on brand, compatibility and running costs before they decide. GS IT compares the options with you and recommends interactive display solutions that fit your existing systems, budget and long-term plans."]

};
export const usecaseData = {
  tag: "Use Cases",
  heading: "Interactive Display Solutions \n for Every Industry ",
  highlightLast: 3,
  subhead:
    "Interactive displays serve a different purpose in each sector, and GS IT recommends the screen type and features that match your audience and daily activities.",

  cardsitem: [
    {
      id: "cctv-installation-maintenance",
      titleLine1: "Education ",
      titleLine2: "",
      description:
        "Teachers explain lessons visually on interactive whiteboards, while students solve problems and present their answers in front of the class.",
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
        "Interactive wall displays direct visitors to the right department and help doctors explain scans, treatments and care plans to patients.",
      image: "/assets/images/intractivedisplay/usecase2.jpeg",
      alt: "Medical team on a video consultation using a stand-mounted display",
      highlighted: true,
      url: "",
    },
    {
      id: "cctv-installation-maintenance",
      titleLine1: "Hospitality ",
      titleLine2: "",
      description:
        "Hotel guests check event schedules, find their way around and request concierge services on interactive touch screen panels in the lobby.",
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
        "Shoppers compare products, browse digital catalogs and discover new promotions on interactive LED screens across the store.",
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
        "Office and remote teams review documents, mark up plans and agree on next steps in one session using interactive flat panel displays.",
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
        "Command centers track live information on interactive video walls, while service halls use digital directories to guide the public.",
      image: "/assets/images/intractivedisplay/usecase6.jpeg",
      alt: "Team reviewing charts on a large interactive video wall",
      highlighted: true,
      url: "",
    },
  ],
};
export const howitorksData = {
  tag: "How It Works",
  heading: "A Structured Approach \n to Your Display Project",
  highlightLast: 4,
  subhead: "A clear process keeps your project on track, with the display, mounting and platform setup agreed before installation begins.",
 data: [
  {
    "number": "01",
    "title": "Consultation",
    "description": "GS IT reviews your room and daily needs to identify a suitable interactive display setup."
  },
   {
    "number": "02",
    "title": "Design & Sizing",
    "description": "Room size and viewing distance guide the screen size, mounting and connectivity plan."
  },
   {
    "number": "03",
    "title": "Installation",
    "description": "Certified technicians mount the display, connect your AV systems and test the setup."
  },
   {
    "number": "04",
    "title": "Ongoing Support",
    "description": "Optional plans add 24/7 technical support, remote diagnostics and on-site visits."
  },
],
};
export const technicaldata = {
    tag: "Technical Capabilities",
  heading: "Features That Support \n Productive Meetings & Lessons",
  highlightLast: 4,
  subhead:
    "Well-chosen features make an interactive display easier to use, helping people present, write and join calls from one screen.",
  items:[
    {
    title: "4K Ultra \n HD Display",
    description:  "Text, charts and video stay sharp on the interactive display screen, including for people seated at the back."
  },
    {
    title: "Integrated \n Collaboration Tools",
    description:  "Built-in whiteboarding and productivity tools let teams annotate, brainstorm and record ideas in real time.",
  },
    {
    title: "Wireless \n Presentation",
    description:  "Laptops, tablets and mobile devices share content to the screen without cables across the meeting table.",
  },
    {
    title: "Multi-User \n Touch Input",
    description:  "Several people can write on the interactive touch screen together, which suits workshops and group lessons.",
  },
    {
    title: "Video Conferencing \n & BYOD",
    description:  "Microsoft Teams, Zoom and Google Meet calls run on the display itself or from a connected BYOD laptop.",
  },
    {
    title: "Built-In Audio-Visual \n System",
    description:  "Interactive displays for business include speakers and microphones, with cameras on selected models.",
  },
    {
    title: "Extended Interactive \n Whiteboard",
    description:  "The full screen works as a writing surface, and finished notes can be saved or shared with the team.",
  },
    {
    title: "Centralized Tool \n Navigation",
    description:  "Presentation, conferencing and annotation tools open from one on-screen menu that is easy to learn.",
  },
    {
    title: "Interactive Touch Monitor \n Experience",
    description:  "Smooth multi-touch response and a natural writing feel keep lessons, workshops and presentations moving.",
  },
  ]
};

// Benefits section, after the technical capabilities
export const benefitsData = {
  tag: "Benefits",
  heading: "What Teams, Students & Visitors \n Gain from Interactive Displays",
  highlightLast: 4,
  subhead: "The difference shows in daily routines, with less time spent on follow-up emails, repeated explanations and basic visitor questions.",
  whygs: [
    {
      title: "Meeting Notes Ready to Share",
      description: "Notes, sketches and action points made on screen can be saved and emailed before everyone leaves the room.",
    },
    {
      title: "Fewer Rounds of Revisions",
      description: "Teams mark up drawings, budgets and plans together, settling changes that would otherwise take several emails.",
    },
    {
      title: "Lessons Students Can Revisit",
      description: "Teachers can save annotated lessons and share them with students who were absent or are revising for exams.",
    },
    {
      title: "Client Questions Answered Live",
      description: "Sales teams can open floor plans, product details or pricing on screen as clients raise questions in a meeting.",
    },
    {
      title: "Shorter Reception Queues",
      description: "Visitors look up directions, services and event details themselves, easing pressure on front-desk staff.",
    },
    {
      title: "Hands-On Staff Training",
      description: "New employees can try company software on the large screen while trainers guide the group and correct mistakes.",
    },
  ],
};


export const roomFitItems = {
  tag: "Available Sizes",

  heading: "Every Room \n Has the Right Fit",
  highlightLast:4,
  subhead:
    `GS IT provides interactive displays from 55" to 105", with the screen size matched to the room's layout, seating and viewing distance.`,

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
    idealFor: "Boardrooms, auditoriums and presentation theaters",
    typicalSettings: "Training theaters, event spaces",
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
  heading: "Interactive Display Brands \n Available Through GS IT",
  highlightLast: 4,
  subhead: "Working with established manufacturers gives GS IT the flexibility to recommend displays that suit the features, room size and budget of each project.",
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
  // One line in the handoff ("Why Businesses Choose GS IT"), last three words highlighted
  heading: "Why Businesses Choose GS IT",
  highlightLast: 3,
  subhead: "GS IT combines AV expertise, authorized brand partnerships and long-term support, giving UAE businesses one accountable partner for their interactive screens.",
  whygs:[
  {
    "title": `${portfolioData.years}+ Years \n Experience`,
    "description": "Interactive displays for business and education are backed by our project experience across the UAE since 2013.",
    "url":""
  },
  {
    "title": "Authorized \n Technology Partners",
    "description": "Authorized status with Clevertouch, OneScreen and SMART gives clients genuine products and warranties.",
    "url":""
  },
  {
    "title": "End-to-End \n Delivery",
    "description": "GS AV specialists manage each stage, with GS IT as your single point of contact throughout the entire project.",
    "url":""
  },
  {
    "title": "BYOD & \n Platform Integration",
    "description": "Interactive screens connect with Microsoft Teams, Google Meet, Zoom and the devices your team already uses.",
    "url":""
  },
  {
    "title": "Flexible Sizing \n for Every Room",
    "description": 'Interactive panels from 55" to 105" suit huddle rooms, boardrooms, auditoriums and command centers.',
    "url":""
  },

  {
    "title": "Annual Maintenance \n Contract (AMC)",
    "description": "An optional contract covers preventive maintenance, firmware updates and dedicated technical assistance.",
    "url":"/av-annual-maintenance-contract"
  },
]
};

export const recomData = {
  backgroundImage: "/assets/images/intractivedisplay/cta.jpeg",
  mobbanner: "/assets/images/intractivedisplay/Smiling-mobcta.webp",
  tag: "Get Started",
  // Written in sentence case as in the handoff; h2 headings display in title case (see common/titleCase)
  heading: "Ready to upgrade your space \n with interactive displays?",
  highlightLast: 8,
  description:
    "Share your room details with GS IT for advice on the screen size, mounting and features that suit your meetings or classes.",

  cta: "Book a consultation",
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
    answer: "An interactive display is a large-format touchscreen panel that allows users to write, annotate, present, and collaborate directly on the screen. A smart interactive touchscreen display also has its own operating system, processor and memory to run apps and whiteboard software without a separate computer. GS IT supplies interactive displays across Dubai for offices, schools, hospitals, and retail environments.",
  },
  {
    question: "What is an interactive whiteboard, and how does it differ from an interactive panel? ",
    answer: "An interactive whiteboard is a touch-sensitive surface that replaces the traditional classroom or meeting room board. A modern interactive panel combines the whiteboard functionality with a full HD or 4K display and processing power, making it a complete collaboration device as well as a writing surface. GS IT supplies interactive whiteboards for schools and all-in-one interactive flat panel displays for classrooms and corporate use.",
    links: [{ text: "interactive whiteboards for schools", href: "/smart-classroom-av-solutions" }],
  },
  {
    question: "What is the difference between an interactive screen and a regular TV? ",
    answer: "A TV is designed for viewing content, while an interactive screen lets users touch, draw, annotate and cast content directly on the display. An interactive touch screen monitor also combines whiteboard software, computing, microphones and speakers, with cameras on selected models. GS IT supplies interactive touch screen panels for meeting rooms, classrooms and conference rooms.",
  },
  {
    question: "Which screen sizes does GS IT provide? ",
    answer: 'GS IT supplies interactive displays from 55" to 105". A 55" interactive flat panel suits small meeting rooms and huddle spaces, while 65" and 75" panels work well in medium meeting rooms, classrooms and standard boardrooms. Large boardrooms, training centers and auditoriums typically use 86", 98" or 105" panels.',
    links: [
      { text: "small meeting rooms", href: "/meeting-room-solutions" },
      // The handoff links "Large boardrooms", the second "boardrooms" after the first link
      { text: "boardrooms", href: "/boardroom-av-solutions", occurrence: 2 },
    ],
  },
  {
    question: "Can GS IT's interactive display work with Microsoft Teams or Zoom? ",
    answer: "Yes. GS IT's interactive displays work with Microsoft Teams, Zoom, Google Meet and other video conferencing platforms. Depending on the model and license, meetings run on the display's own system, an added PC module or a connected laptop.",
    links: [{ text: "video conferencing platforms", href: "/video-conferencing-solutions" }],
  },
  {
    question: "Can remote team members interact during a session? ",
    answer: "Yes. Remote participants can join live sessions, view content in real time and annotate shared materials when the meeting or whiteboard platform supports it. Cloud-based whiteboards keep everyone on the same version.",
  },
  {
    question: "How long do interactive displays typically last? ",
    answer: 'With proper care and maintenance, interactive displays from GS IT typically last 7 to 10 years. GS IT offers preventive maintenance programs, regular software updates, and hardware servicing to extend the lifespan of every interactive panel and protect your investment. ',
    links: [{ text: "preventive maintenance", href: "/av-annual-maintenance-contract" }],
  },
  {
    question: "Does GS IT provide installation and training? ",
    answer: "Yes. GS IT handles the complete installation of your interactive display screen, including wall mounting, cabling and platform integration. Hands-on training follows, giving your staff the confidence to use the display in daily meetings or lessons.",
  },
  {
    question: "What support does GS IT provide after installation?",
    answer: "Support after installation is optional and available through an AV Annual Maintenance Contract. Plans can include 24/7 technical support, remote diagnostics, help desk assistance, on-site visits and scheduled preventive maintenance for a single interactive screen or a multi-display setup.",
  },
  {
    question: "How do I choose the right interactive display for my space?",
    answer: "Room size, viewing distance, the number of users and the way you plan to use the screen all influence the right interactive display. A GS IT specialist can review these on-site and recommend an interactive panel for your meeting room, classroom, training center or conference space.",
  },
  {
    question: "What affects the cost of an interactive display project?",
    answer: 'The main factors are screen size (55" to 105"), the number of rooms, mounting type, the conferencing and wireless presentation tools you need, and any optional support plan. When comparing interactive screen display service providers in the UAE, check in advance that they offer support after installation, even if you plan to add it later. GS IT assesses your rooms first and then provides a quotation for the right panel size and setup.',
  },

]
};
