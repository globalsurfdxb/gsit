 import { contactData, portfolioData } from "../common/data";

export const bannerData = {
  tag: "WIRELESS PRESENTATION SYSTEM DUBAI, UAE · SINCE 2013",
  heading: "Wireless Presentation System for Interactive Meetings in Dubai",
  highlightLast: 2,
  description:
    "GS IT plans and installs wireless presentation systems for meeting rooms across Dubai and the UAE, so any laptop or phone connects to the display in a single step.",
  backgroundImage: "/assets/images/wireless-presetation/Modern-meeting.png",
  backgroundImageAlt: "Wireless presentation system with laptop and meeting room display",
  mobbanner:
    "/assets/images/wireless-presetation/wireless-presentationmob1.jpeg",
  mobbannerAlt: "Wireless screen sharing system in a modern meeting room",
  points: [
    {
      value: `${portfolioData.years}+ Years`,
      desc: "Interactive Display Solutions Across Dubai & UAE",
    },
    { value: "4K Ultra HD", desc: "Wireless Content Sharing Support" },
    { value: "One-Tap", desc: "Screen Sharing from Any Device" },
    { value: "Clutter-Free", desc: "Setup for Every  Meeting Room" },
  ],
  buttons: [
    {
      text: "Get a free site assessment",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#contact", // the enquiry form section near the end of the page
    },
  ],
};
export const overviewData = {
    backgroundImage: "/assets/images/wireless-presetation/main.jpeg",
  mobbanner: "/assets/images/wireless-presetation/mobmain.jpg",
  // Same scene in both photos, so one alt for desktop and phone
  backgroundImageAlt: "Laptop and wireless presentation button connected to a meeting room display",
  tag: "Overview",
  heading: "Wireless Video Presentations: \n Simplifying Boardroom Collaborations ",
  highlightLast: 3,
  description: [`A wireless presentation system allows users to share content from compatible laptops and mobile devices to a room display using a wireless receiver, native casting protocol or presentation button, without a wired video connection to the display. GS IT designs and installs these systems for businesses in Dubai and the UAE, choosing the setup that fits each room instead of a one-size approach.`,
   `Every project begins with an assessment of the room, the current display and the devices used in daily meetings. From there GS IT configures the network, tests the wireless presentation device and hands the room over ready for immediate use.`]

};
export const servicesData = {
  tag: "Our Services",
  heading: "Optimizing \n Your Workplace Presentations",
  highlightLast: 3,
  subhead: "Core installation and integration work behind every wireless presentation system for conference room and boardroom projects.",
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
    description: "Replaces outdated hardware with current, better-supported equipment across the room.",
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
    description: "Connects the system to whichever video calling platform your team already relies on daily.",
    href: "",
    featured: true,
  },
  {
    icon: "/assets/images/icons/handpoint.svg",
    title: "Interactive Display & Touchback Setup",
    description: "Wireless casting setup with interactive panels for on-screen annotation and full control.",
    href: "",
    featured: true,
  },
  {
    icon: "MonitorSmartphone",
    title: "Guest & BYOD Access Configuration",
    description: "Lets visitors present from their own devices without joining the internal company network.",
    href: "",
    featured: true,
  },

]
};
export const installationData = {
  tag: "Installation Workflow ",
  heading: "Our Structured Wireless \n Presentation Deployment ",
  highlightLast: 2,
  subhead: "This step-by-step deployment process ensures your meeting rooms get secure, hassle-free casting capabilities.",
 data: [
  {
    "number": "01",
    "title": "Site Assessment",
    "description": "Clear deployment plans backed by room layout, network stability, and AV gear audits."
  },
   {
    "number": "02",
    "title": "System Design",
    "description": "We map out hardware placement and bandwidth needs customized to room scale."
  },
   {
    "number": "03",
    "title": "Procurement & Configuration",
    "description": "Sources the required hardware and pre-configure network security policies upfront."
  },
   {
    "number": "04",
    "title": "Installation",
    "description": "Our team mounts the receivers, hides cabling, and connects your existing displays."
  },
   {
    "number": "05",
    "title": "Testing",
    "description": "We test multi-device casting, signal strength, and guest access across the room."
  },
   {
    "number": "06",
    "title": "Handover & Training",
    "description": "Your team gets a quick walkthrough of daily operations before our team wraps up."
  },
],
};
export const featuresData = {

  tag: "Features",
  heading: "Built-In Standards  \n Supporting Your Presentations",
  highlightLast: 3,
  subhead:
    "Core capabilities built into the wireless presentation systems GS IT deploys across the UAE.",
items:[
  {
    id: "ptz-cameras",
    title: "Multi-Device Compatibility",
    description:"Cast instantly from any Windows laptop, Apple MacBook, phone, or tablet.",
    image: "/assets/images/wireless-presetation/features1.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "4K Ultra HD Resolution",
    description:"Delivers sharp high-resolution output for detailed slides and video playback.",
    image: "/assets/images/wireless-presetation/features2.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "BYOM Support",
    description:"Wirelessly link your laptop to the in-room camera and mic for hybrid calls.",
    image: "/assets/images/wireless-presetation/features3.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "Cloud Content Access",
    description:"Open presentations directly from your cloud files without any local saving.",
    image: "/assets/images/wireless-presetation/features4.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "Encrypted Connections",
    description:"Secure network encryption protects all active casting streams from end to end.",
    image: "/assets/images/wireless-presetation/features5.jpeg",
  },
  {
    id: "ptz-cameras",
    title: "Touch & Annotation Support",
    description:"Markup slides or control apps directly from the interactive boardroom screen.",
    image: "/assets/images/wireless-presetation/features6.jpeg",
  },
]
  };
export const makingswichData = {
  tag: "MAKING THE SWITCH",
  heading: "Wireless vs Wired Presentation Setups ",
  highlightLast: 0,
  highlight_first:true,
  subhead: "What changes in daily use when a room moves from a wired setup to a wireless presentation system.",
  headers : {
    scenario: "Consideration",
    without: "Wired Setup",
    with: "Wireless Presentation System ",
  },
   table: [
  {
    scenario: "Device Connection",
    without: "Needs the matching cable or adapter for each device before anyone can present.",
    with: "Any laptop or phone connects to the display without a physical cable."
  },
  {
    scenario: "Number of Presenters",
    without: "Only one device can stay connected to the display at a time.",
    with: "Several presenters can connect and switch the shared screen quickly."
  },
  {
    scenario: "Cable Management",
    without: "Cable runs sit under or across the meeting table and need regular tidying.",
    with: "The meeting table and floor stay clear with no cables to route."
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
    with: "The room layout can change without touching any physical wiring."
  },
]
};

export const partnersHeaderData = {
  tag: "Technology Partnership",
  heading: "Trusted Brands.  \n Proven Technology ",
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
  heading: "What We Bring to \n Every Deployment ",
  highlightLast: 2,
  subhead: "GS IT's approach to wireless presentation system projects across Dubai and the UAE.",
  whygs:[
  {
    "title": "Room- \n First Design",
    "description": "Device and configurations match the room layout and daily team casting behaviors.",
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
    "description": "Wireless setups connect smoothly into current office screens and audio equipment.",
    "url":""
  },
  {
    "title": "Trained \n Handover",
    "description": "Every team receives detailed walkthroughs from GS IT to run the device confidently.",
    "url":""
  },
  {
    "title": "AMC-Backed \n Continuity",
    "description": "Ongoing support stays available through an AMC for organizations that want it in place.",
    "url":""
  },
]
};


export const recomData = {
    backgroundImage: "/assets/images/wireless-presetation/cta.jpeg",
  mobbanner: "/assets/images/wireless-presetation/mobcta.jpg",
  tag: "",
  heading: "Ready for hassle-free wireless \n boardroom casting? ",
    highlightLast: 7,
  description: "Connect with us to design and configure a reliable wireless presentation setup for your workplace.",

  cta: `Call ${contactData.phone}`,
  ctaHref: contactData.phoneHref,
  ctaOutline: true, // white button
  points:['Free Room Walkthrough','Room-Specific System','Clear Scope Before Installation','Fast Deployment Timeline'  ],
  // General enquiry form beside this section
  form: {
    title: "Request a Call Back",
    subtitle: "Let's discuss your wireless presentation project",
    submitText: "Request Call Back",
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
  heading: "Common Questions on Wireless \n Presentation Systems  ",
  highlightLast:7,
 faqData : [
  {
    question: "Does a wireless presentation system for conference room use need its own dedicated network? ",
    answer: "A dedicated network is not always required, though many offices choose to isolate wireless presentation traffic for stability and security. GS IT confirms this during the network configuration stage of each installation.",
    links: [{ text: "network configuration", href: "/network-solutions" }],
  },
  {
    question: "How does a wireless presentation system differ from a wired HDMI adapter?",
    answer: "A wired HDMI adapter connects a device to a display through a physical cable. A wireless presentation system shares content wirelessly through a compatible receiver, casting protocol or presentation button. Guest access, encryption and multi-user sharing depend on the selected system.",
  },
  {
    question: "How many presenters can connect to a meeting room wireless presentation system at once? ",
    answer: "The number of connected and simultaneously presenting devices depends on the selected hardware, software and configuration. GS IT assesses presenter count during site assessment and recommends a system that meets your requirements.",
  },
  {
    question: "Is a 4K wireless presentation system necessary for a small huddle room?",
    answer: "4K is not always necessary for a small huddle room. GS IT recommends the resolution based on screen size, viewing distance, content type and the capabilities of the display and presentation system.",
  },
  {
    question: "What is a wireless interactive presentation solution and when would a training room need one? ",
    answer: "A wireless interactive presentation solution adds touchback and annotation to standard screen casting on supported systems. Training rooms and design teams benefit from compatible interactive displays that allow presenters to annotate shared content directly.",
    links: [{ text: "interactive displays", href: "/interactive-display-solutions" }],
  },
  {
    question: "Will conference room presentation systems work without replacing our existing display? ",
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
    question: "How do I know which is the best wireless presentation system for my office? ",
    answer: "The best wireless presentation system for your office depends on room size, presenter count and the video conferencing platforms your team already uses. GS IT recommends a specific setup after reviewing these requirements during a site assessment.",
  },
  {
    question: "Do you provide wireless presentation solutions in Dubai for older office buildings?",
    answer: "Yes, GS IT provides wireless presentation solutions in Dubai for buildings of any age, including those with older network infrastructure. Older sites sometimes need a network upgrade alongside the casting system to run reliably.",
  }

]
};



export const checklistData = {

     tag: "Pre-Installation Checklist",
    heading: "What to Check \n Before Choosing a System ",
    highlightLast: 4,
    subhead: "Our team at GS IT reviews these practical factors to keep your deployment efficient.",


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
            "Large spaces require high resolution, so text remains readable from the back row.",
        },
        {
          id: "presenters",
          type: "text",
          icon: "Users",
          title: "Number of Simultaneous Presenters",
          description:
            "Some teams need two or three people casting together rather than one at a time.",
        },
        {
          id: "network",
          type: "text",
          icon: "Network",
          title: "Existing Network Capacity",
          description:
            "Your business network must comfortably support heavy wireless casting loads.",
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
            "A system only helps the room if every presenter can operate it without guidance.",
        },
        {
          id: "future-growth",
          type: "text",
          icon: "TrendingUp",
          title: "Room for Future Growth",
          description:
            "Invest in expandable hardware that easily adapts to future headcount scaling needs.",
        },
        {
          id: "image-2",
          type: "image",
          image: "/assets/images/wireless-presetation/check02.jpeg",
          alt: "Meeting participants sharing content on a wireless presentation display",
        },
      ]
      };
