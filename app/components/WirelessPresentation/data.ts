 import { contactData, portfolioData } from "../common/data";

export const bannerData = {
  tag: "Wireless Presentation System Dubai, UAE · Since 2013",
  heading: "Wireless Presentation System for Interactive Meetings in Dubai",
  highlightLast: 2,
  description:
    "GS IT plans and installs wireless presentation systems for meeting rooms in Dubai and across the UAE, letting compatible laptops and phones share to the display in a single step.",
  backgroundImage: "/assets/images/wireless-presetation/Modern-meeting.png",
  backgroundImageAlt: "Wireless presentation system with laptop and meeting room display",
  mobbanner:
    "/assets/images/wireless-presetation/wireless-presentationmob1.jpeg",
  mobbannerAlt: "Wireless screen sharing system in a modern meeting room",
  points: [
    {
      value: `${portfolioData.years}+ Years`,
      desc: "Serving UAE Businesses",
    },
    { value: "4K Ultra HD", desc: "Wireless Content Sharing Support" },
    { value: "One-Tap", desc: "Screen Sharing" },
    { value: "Clutter-Free", desc: "Meeting Room Setup" },
  ],
  buttons: [
    {
      text: "Explore our services",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#services", // the Our Services section
      hideUrl: true,
    },
    {
      text: "Book a site assessment",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "#contact", // the enquiry form section near the end of the page
      hideUrl: true,
    },
  ],
};
export const overviewData = {
    backgroundImage: "/assets/images/wireless-presetation/main.jpeg",
  mobbanner: "/assets/images/wireless-presetation/mobmain.jpg",
  // Same scene in both photos, so one alt for desktop and phone
  backgroundImageAlt: "Laptop and wireless presentation button connected to a meeting room display",
  tag: "Overview",
  heading: "Wireless Presentation Systems: \n Simplifying Your Collaborations",
  highlightLast: 3,
  description: [`A wireless presentation system allows users to share content from compatible laptops and mobile devices to a room display using a wireless receiver, native casting protocol or presentation button, without a wired video connection to the display. GS IT designs and installs these systems for businesses across the UAE, selecting the setup that fits each room's size and use.`,
   `Every project begins with an assessment of the room, the current display and the devices used in daily meetings. From there GS IT configures the network, tests the wireless presentation device and hands the room over ready for immediate use.`]

};
export const servicesData = {
  tag: "Our Services",
  heading: "Optimizing \n Your Workplace Presentations",
  highlightLast: 3,
  subhead: "GS IT handles the installation and integration behind each wireless presentation system for conference room and boardroom projects.",
  servicesData : [
  {
    icon: "Wifi",
    title: "Wireless System Deployment",
    description: "Covers hardware selection and installation right through to network setup and testing.",
    href: "",
    featured: true,
  },
  {
    icon: "Repeat",
    title: "Legacy Upgrades & Replacement",
    description: "Current, better-supported equipment replaces outdated hardware in the room.",
    href: "",
    featured: true,
  },
  {
    icon: "SquaresExclude",
    title: "Multi-Room Standardization",
    description: "Rolls out one consistent wireless presentation setup across several rooms or entire floors.",
    href: "",
    featured: true,
  },
  {
    icon: "HdmiPort",
    title: "Video Conferencing Platform Integration",
    description: "Connects the system to the video conferencing platform your team already uses.",
    href: "",
    featured: true,
  },
  {
    icon: "/assets/images/icons/handpoint.svg",
    title: "Interactive Display & Touchback Setup",
    description: "Adds interactive panels to wireless casting for on-screen annotation and touch control.",
    href: "",
    featured: true,
  },
  {
    icon: "MonitorSmartphone",
    title: "Guest & BYOD Access Configuration",
    description: "Lets visitors present from personal devices while keeping them off the company network.",
    href: "",
    featured: true,
  },

]
};
export const installationData = {
  tag: "Installation Workflow",
  heading: "Our Structured Wireless \n Presentation Deployment",
  highlightLast: 2,
  subhead: "A structured deployment gives your meeting rooms secure, hassle-free casting with minimal disruption to daily work.",
 data: [
  {
    "number": "01",
    "title": "Site Assessment",
    "description": "Audits the room layout, network stability and existing AV equipment to produce a clear deployment plan."
  },
   {
    "number": "02",
    "title": "System Design",
    "description": "We map out hardware placement and bandwidth needs customized to room scale."
  },
   {
    "number": "03",
    "title": "Procurement & Configuration",
    "description": "Sources the required hardware and pre-configures network security policies."
  },
   {
    "number": "04",
    "title": "Installation",
    "description": "Our team mounts the receivers, hides cabling and connects your existing displays."
  },
   {
    "number": "05",
    "title": "Testing",
    "description": "Engineers test multi-device casting, signal strength and guest access across the room."
  },
   {
    "number": "06",
    "title": "Handover & Training",
    "description": "Your team receives a hands-on walkthrough of daily operation before handover."
  },
],
};
export const featuresData = {

  tag: "Features",
  heading: "Built-In Standards \n Supporting Your Presentations",
  highlightLast: 3,
  subhead:
    "The wireless presentation systems GS IT deploys across the UAE combine high-quality content sharing, secure connections and support for hybrid meetings.",
items:[
  {
    id: "ptz-cameras",
    title: "Multi-Device Compatibility",
    description:"Share content from compatible Windows and macOS laptops, phones or tablets.",
    image: "/assets/images/wireless-presetation/features1.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "4K Ultra HD Resolution",
    description:"Supports up to 4K output on compatible displays for detailed slides and wireless video presentations.",
    image: "/assets/images/wireless-presetation/features2.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "BYOM Support",
    description:"Links your laptop wirelessly to the in-room camera and microphone for hybrid calls.",
    image: "/assets/images/wireless-presetation/features3.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "Cloud Content Access",
    description:"Open presentations from cloud storage on supported systems, without saving files locally.",
    image: "/assets/images/wireless-presetation/features4.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "Encrypted Connections",
    description:"Encrypted casting on supported systems helps protect shared content on the network.",
    image: "/assets/images/wireless-presetation/features5.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "Touch & Annotation Support",
    description:"Mark up slides or control apps directly from the interactive display.",
    image: "/assets/images/wireless-presetation/features6.jpeg",
  },
]
  };
export const makingswichData = {
  tag: "Making the Switch",
  heading: "Wireless vs Wired Presentation Setups",
  highlightLast: 0,
  highlight_first:true,
  subhead: "Moving a room from a wired setup to a wireless presentation system improves meeting start-up, guest sharing and layout flexibility in daily use.",
  headers : {
    scenario: "Consideration",
    without: "Wired Setup",
    with: "Wireless Presentation System",
  },
   table: [
  {
    scenario: "Device Connection",
    without: "Needs the matching cable or adapter for each device before anyone can present.",
    with: "Compatible laptops and phones share to the display without a cable."
  },
  {
    scenario: "Number of Presenters",
    without: "Presenters usually take turns at a single cable or input.",
    with: "Several presenters can connect and switch the shared screen quickly."
  },
  {
    scenario: "Cable Management",
    without: "Cable runs pass under or across the meeting table and need regular tidying.",
    with: "Presenters no longer need cables at the table."
  },
  {
    scenario: "Guest Access",
    without: "Visitors often cannot present without borrowing the right adapter.",
    with: "Guests can present through a shared network or a wireless presentation device."
  },
  {
    scenario: "Setup Time",
    without: "Each new presenter spends a minute or two finding and connecting the right cable.",
    with: "Screen sharing starts within seconds of a presenter connecting."
  },
  {
    scenario: "Room Flexibility",
    without: "Moving the display or table means re-running or extending cable runs.",
    with: "The table layout can change without re-running presenter cables."
  },
]
};

export const partnersHeaderData = {
  tag: "Brands We Deploy",
  heading: "Leading Brands, \n Proven Technology",
  highlightLast: 3 ,
}
  export const partnerslogoData= [
  { src: "/assets/images/wireless-presetation/partner1.svg", alt: "Barco" },
  { src: "/assets/images/wireless-presetation/partner2.svg", alt: "Crestron" },
  { src: "/assets/images/wireless-presetation/partner3.svg", alt: "Yealink" },
  { src: "/assets/images/wireless-presetation/partner4.svg", alt: "Kramer" },
  { src: "/assets/images/wireless-presetation/partner5.svg", alt: "BenQ" },
  { src: "/assets/images/wireless-presetation/partner6.svg", alt: "WolfVision" },
]  ;

export const whygsData = {
  tag: "Why Choose Us",
  heading: "What We Bring to \n Every Deployment",
  highlightLast: 2,
  subhead: "GS IT brings local engineers, independent hardware advice and ongoing support to each wireless presentation system project in Dubai and the UAE.",
  whygs:[
  {
    "title": "Room- \n First Design",
    "description": "Device choice and settings follow the room layout and the way your team presents.",
    "url":""
  },
  {
    "title": "Vendor- \n Neutral Approach",
    "description": "We draw from diverse hardware manufacturers to pick the right fit for your office.",
    "url":""
  },
  {
    "title": "Dubai- \nBased Expertise",
    "description": "Site visits, installation and training happen locally across Dubai and the wider UAE.",
    "url":""
  },
  {
    "title": "Full Integration \n Handling",
    "description": "GS IT connects wireless systems to your existing office displays and audio equipment.",
    "url":""
  },
  {
    "title": "Training & \n Renewal Management",
    "description": "We train your team at handover and track license and warranty dates for renewals on time.",
    "url":""
  },
  {
    "title": "AMC-Backed \n Continuity",
    "description": "Ongoing maintenance and support are available through an AV AMC for organizations that need it.",
    "url":""
  },
]
};


export const recomData = {
    backgroundImage: "/assets/images/wireless-presetation/cta.jpeg",
  mobbanner: "/assets/images/wireless-presetation/mobcta-cropped.jpg",
  tag: "Get Started",
  heading: "Ready for Hassle-Free Wireless \n Boardroom Casting?",
    highlightLast: 7,
  description: "Connect with us to design and configure a reliable wireless presentation setup for your workplace.",

  cta: `Call ${contactData.phone}`,
  ctaHref: contactData.phoneHref,
  ctaOutline: true, // white button
  ctaIcon: "Phone",
  // Email button beside the call button
  secondaryCta: contactData.email,
  secondaryCtaHref: contactData.emailHref,
  secondaryCtaIcon: "Mail",
  points:['Free room walkthrough','Room-specific system','Clear scope before installation','Agreed deployment timeline'],
  // General enquiry form beside this section
  form: {
    title: "Request a callback",
    subtitle: "Let's discuss your wireless presentation project",
    submitText: "Submit request",
    fields: [
      { name: "name", label: "Name", type: "text" as const, required: true, autoComplete: "name", half: true },
      { name: "company", label: "Company name", type: "text" as const, autoComplete: "organization", half: true },
      { name: "email", label: "Email", type: "email" as const, required: true, autoComplete: "email", half: true },
      { name: "phone", label: "Phone number", type: "tel" as const, required: true, autoComplete: "tel", half: true },
      { name: "message", label: "Message", type: "textarea" as const, placeholder: "Tell us about your meeting rooms", rows: 3 },
    ],
  },
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on Wireless \n Presentation Systems",
  highlightLast:7,
 faqData : [
  {
    question: "Does a wireless presentation system for conference room use need its own dedicated network?",
    answer: "A dedicated network is not always required, though many offices choose to isolate wireless presentation traffic for stability and security. GS IT confirms the right network configuration during the site assessment, before any hardware is ordered.",
    links: [{ text: "network configuration", href: "/network-solutions" }],
  },
  {
    question: "How does a wireless presentation system differ from a wired HDMI adapter?",
    answer: "A wired HDMI adapter connects a device to a display through a physical cable. A wireless presentation system shares content wirelessly through a compatible receiver, casting protocol or presentation button. Guest access, encryption and multi-user sharing depend on the selected system.",
  },
  {
    question: "How many presenters can connect to a meeting room wireless presentation system at once?",
    answer: "Capacity varies by model and licensing, with some meeting room wireless presentation systems showing one source at a time and others several side by side. GS IT matches the system to your presenter count during the site assessment.",
  },
  {
    question: "Is a 4K wireless presentation system necessary for a small huddle room?",
    answer: "4K is not always necessary for a small huddle room. GS IT recommends the resolution based on screen size, viewing distance, content type and the capabilities of the display and presentation system.",
  },
  {
    question: "What is a wireless interactive presentation solution and when would a training room need one?",
    answer: "A wireless interactive presentation solution adds touchback and annotation to standard screen casting on supported systems. A training room benefits when trainers need to write on shared slides, highlight details or let participants contribute from their own devices, using compatible interactive displays.",
    links: [{ text: "interactive displays", href: "/interactive-display-solutions" }],
  },
  {
    question: "Will conference room presentation systems work without replacing our existing display?",
    answer: "In most cases, a compatible receiver can be added to an existing display or projector using an available HDMI input. GS IT checks input compatibility, supported resolution and system requirements before recommending replacement.",
  },
  {
    question: "Can a wireless presentation system handle wireless video presentation from a laptop?",
    answer: "Yes, supported wireless presentation systems can share full-motion video from compatible laptops. Video quality and performance depend on the selected hardware, network conditions and compression capabilities.",
  },
  {
    question: "Can guests share content without joining our corporate network?",
    answer: "Yes, guest presentation can be configured on supported systems through a guest network, a presentation button or another approved sharing method. GS IT checks your security requirements and network setup before installation.",
  },
  {
    question: "How do I know which is the best wireless presentation system for my office?",
    answer: "Room size, presenter count and your video conferencing platforms decide the best wireless presentation system for your office. GS IT compares suitable options during a site assessment and explains the trade-offs before you choose.",
  },
  {
    question: "Do you provide wireless presentation solutions in Dubai for older office buildings?",
    answer: "Yes, GS IT provides wireless presentation solutions in Dubai for older office buildings, including those with dated network infrastructure. Older sites sometimes need a network upgrade alongside the casting system to run reliably.",
  }

]
};



export const checklistData = {

     tag: "Pre-Installation Checklist",
    heading: "What to Check \n Before Choosing a System",
    highlightLast: 4,
    subhead: "GS IT reviews the practical factors that shape a reliable, easy-to-use wireless presentation deployment.",


      checklistItems: [
        {
          id: "image-1",
          type: "image",
          image: "/assets/images/wireless-presetation/check01.jpeg",
          alt: "Wireless presentation buttons and charging dock",
        },
        {
          id: "room-size",
          type: "text",
          icon: "ImageUpscale",
          title: "Room Size & Screen Distance",
          description:
            "Larger rooms and longer viewing distances call for a system that streams sharp, high-resolution content.",
        },
        {
          id: "presenters",
          type: "text",
          icon: "Users",
          title: "Number of Simultaneous Presenters",
          description:
            "Some teams need two or three people sharing at once, side by side on screen.",
        },
        {
          id: "network",
          type: "text",
          icon: "Network",
          title: "Existing Network Capacity",
          description:
            "Network-based systems need enough capacity to carry wireless casting traffic alongside daily office use.",
        },
        {
          id: "compatibility",
          type: "text",
          icon: "Puzzle",
          title: "Conferencing Platform Compatibility",
          description:
            "The new system should work with existing tools like Microsoft Teams or Zoom.",
        },
        {
          id: "ease-of-use",
          type: "text",
          icon: "UsersRound",
          title: "Ease of Use for Non-Technical Staff",
          description:
            "A system adds value when presenters can start sharing without help from IT.",
        },
        {
          id: "future-growth",
          type: "text",
          icon: "TrendingUp",
          title: "Room for Future Growth",
          description:
            "A system that supports extra rooms, buttons and licenses can grow with your team.",
        },
        {
          id: "image-2",
          type: "image",
          image: "/assets/images/wireless-presetation/check02.jpeg",
          alt: "Meeting participants sharing content on a wireless presentation display",
        },
      ]
      };
