import { portfolioData } from "@/app/components/common/data";

// Room booking & scheduling page (/room-booking-scheduling-solutions-dubai), moved from the CMS as static content.
// Images: the page folder is public/assets/images/room-booking/ (see the file names below).

export const bannerData = {
  tag: "Room Booking & Scheduling Solutions",
  heading: "Meeting Room \nBooking System for Businesses ",
  highlightLast: 4,
  description: "GS IT designs and installs meeting room schedulers that connect your meeting spaces to the calendar platform your organization already runs in the UAE. ",
  bannercta: "",
  backgroundImage: "/assets/images/room-booking/banner.jpeg",
  mobbanner: "/assets/images/room-booking/banner.jpeg",
  buttons: [
    {
      text: "Explore the solutions",
      href: "#",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
    },
    {
      text: "Book a consultation ",
      href: "#",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
    },
  ],
  points: [
    {
      value: `${portfolioData.years}+ Years`,
      desc: "Equipping meeting spaces across the UAE",
    },
    {
      value: "Multi-Vendor",
      desc: "Panels matched to your calendar platform",
    },
    {
      value: "In-House Cabling",
      desc: "Drops pulled by our own technicians",
    },
    {
      value: "One Console",
      desc: "Whole panel fleet can be managed centrally ",
    },
  ],
};

export const overviewData = {
  tag: "Overview",
  heading: "Total Control Over Your\nRoom Assets & Schedules ",
  highlightLast: 4,
  subhead: "Connect calendar resources with modern hardware panels to keep room schedules accurate and space accessible. ",
  items: [
    {
      type: "card",
      icon: "CalendarCheck2",
      title: "Ghost Booking\nAuto-Release ",
      description: "Automated system audits flag unused recurring holds, which allows dormant time slots to return to the active pool.",
    },
    {
      type: "card",
      icon: "Users",
      title: "Multi-Vendor \nPanel Choices ",
      description: "Match panels directly to specific rooms using a broad portfolio of supported hardware from various partners. \n",
    },
    {
      type: "image",
      image: "/assets/images/room-booking/overview1.jpeg",
      title: "",
    },
    {
      type: "image",
      image: "/assets/images/room-booking/overview2.jpeg",
      title: "",
    },
    {
      type: "card",
      icon: "CalendarCog",
      title: "Calendar-\nLed Configuration ",
      description: "Rooms connect as bookable resources inside your existing central calendar, keeping all scheduling in one place. ",
    },
    {
      type: "card",
      icon: "ChartPie",
      title: "Actionable \nSpace Analytics",
      description: "Configured during initial setup, usage reports offer your facilities teams clear insights into individual room trends. ",
    },
  ],
};

export const solutionsData = {
  tag: "OUR SOLUTIONS",
  heading: "Smarter Meeting Space \nManagement in the UAE ",
  highlightLast: 4,
  subhead: "Each conference room booking system we deliver is scoped to the spaces and platforms already in place. ",
  image: "/assets/images/room-booking/solutions.jpeg",
  imageAlt: "",
  leftItems: [
    {
      title: "Room Scheduling  Panel Deployment ",
      description: "Touch panels fitted outside each meeting space showing live room status.",
    },
    {
      title: "Calendar \nPlatform Integration",
      description: "Room resources configured inside the calendar tenant your staff use daily.",
    },
    {
      title: "Wayfinding \n& Status Displays",
      description: "Lobby and corridor screens that direct staff to free rooms on each floor.",
    },
  ],
  rightItems: [
    {
      title: "Desk & \nHot Desk Booking",
      description: "Workstation reservation through compact desk displays or the mobile app.",
    },
    {
      title: "Occupancy \nSensing & Release",
      description: "Sensors return no-show rooms to the available pool without manual input.",
    },
    {
      title: "Utilization \nReporting Setup",
      description: "Dashboards configured to show booking volume and space demand by floor.",
    },
  ],
};

export const platformsData = {
  tag: "INTEGRATION ",
  heading: "Calendar Platforms the\nScheduling System Connects To ",
  highlightLast: 4,
  subhead: "Conference room management systems draw availability from your existing calendar tenant. Configuration happens inside that platform.",
  tablecolumn: [
    {
      key: "key1",
      label: "Platform ",
    },
    {
      key: "key2",
      label: "How Rooms Are Set Up ",
    },
    {
      key: "key3",
      label: "What Users Get ",
    },
  ],
  items: [
    {
      key1: "Microsoft 365 with Exchange Online",
      key2: "Each space is created as a resource mailbox in the tenant",
      key3: "Booking directly from the desktop calendar client or physical panel ",
    },
    {
      key1: "Exchange Server on premises ",
      key2: "Room mailboxes reside on your local mail server ",
      key3: "Standard panel functionality without dependence on cloud calendaring ",
    },
    {
      key1: "Google Workspace ",
      key2: "Spaces are added as calendar resources in the admin directory ",
      key3: "Scheduling via web calendar or ad-hoc walk-ups at the display ",
    },
    {
      key1: "Zoom Rooms ",
      key2: "Rooms link to designated room accounts in the admin portal ",
      key3: "A scheduling display paired directly with the meeting space system ",
    },
    {
      key1: "Third-party workspace platforms ",
      key2: "Spaces sync to the panel fleet through dedicated platform connectors ",
      key3: "Desk booking and interactive wayfinding managed alongside room reservations ",
    },
  ],
  cta: {
    title: "Want to see how these panel integrations fit your current setup? ",
    description: "We evaluate your existing infrastructure and provide hardware-neutral scheduling options built around your environment.",
    button: "Book a consultation",
    background: "bg-[#F5F9FC]",
  },
};

export const mountingData = {
  tag: "SITE READINESS ",
  heading: "Mounting Options & \nCabling Points to Confirm Early ",
  highlightLast: 5,
  subhead: "Wall construction and cable routing decide what can be fitted. Both are checked during the site survey.",
  servicesData: [
    {
      icon: "MirrorRectangular",
      title: "Glass Wall Mounting",
      description: "Adhesive mounts secure panels onto glass partitions without any drilling.",
      href: "#",
      featured: false,
    },
    {
      icon: "/assets/images/icons/gaphorizontal.svg",
      title: "Mullion & Frame Fixing",
      description: "Slim brackets fit narrow metal frames beside glass rooms to conceal cables.",
      href: "#",
      featured: false,
    },
    {
      icon: "BrickWall",
      title: "Drywall Back Boxes",
      description: "Standard in-wall brackets recess into drywall for a flush finish by doors.",
      href: "#",
      featured: false,
    },
    {
      icon: "/assets/images/icons/angle.svg",
      title: "Angled Viewing Position",
      description: "Angled mounts tilt displays outward for clear status visibility down halls.",
      href: "#",
      featured: false,
    },
    {
      icon: "Cable",
      title: "PoE Cable Runs",
      description: "One network cable carries power and data, eliminating local power outlets.",
      href: "#",
      featured: false,
    },
    {
      icon: "SwitchCamera",
      title: "Switch Port Capacity",
      description: "Switches need available PoE ports and power capacity for added panels.",
      href: "#",
      featured: false,
    },
  ],
};

export const rolloutData = {
  tag: "Deployment Procedure",
  heading: "Structured Meeting \nRoom Scheduler Rollout",
  highlightLast: 3,
  subhead: "Implementation proceeds through clear sequential stages with direct sign-offs at each delivery step.",
  data: [
    {
      number: "01",
      title: "Site Survey",
      description: "Engineers inspect room walls on site while mapping nearby active network drops.",
    },
    {
      number: "02",
      title: "Requirement Review",
      description: "Booking rules and approval levels are agreed with the teams who manage those spaces.",
    },
    {
      number: "03",
      title: "System Design",
      description: "After selecting display dimensions and mounts, we issue a clear costed proposal.",
    },
    {
      number: "04",
      title: "Calendar Configuration",
      description: "Rooms and desks are set up as bookable resources inside your existing calendar tenant.",
    },
    {
      number: "05",
      title: "Installation",
      description: "Once technicians secure wall brackets, hardware cables link directly to switches.",
    },
    {
      number: "06",
      title: "Testing & Handover",
      description: "Bookings are tested room by room, and your administrators are trained on the console.",
    },
  ],
};

export const whyChooseUsData = {
  tag: "Why Choose Us",
  heading: "Reliable Meeting Room \nManagement Solutions",
  highlightLast: 2,
  subhead: "Experienced technicians coordinate hardware choices, cabling, and calendar integration with minimal operational disruption.",
  points: [
    {
      title: "Panels Matched to Platform",
      description: "Our hardware inventory aligns directly with official calendar platform standards.",
    },
    {
      title: "Cabling Handled In-House",
      description: "Dedicated internal teams run new data connections to every room display location.",
    },
    {
      title: "Clean Surface Finishing",
      description: "Direct factory channels secure genuine commercial panels and shorten lead times.",
    },
    {
      title: "Custom Display Interfaces",
      description: "Touchscreen interfaces display corporate logos and preferred color themes.",
    },
    {
      title: "Emirates-Wide Rollouts",
      description: "Regional branch sites deploy simultaneously under a unified project timetable.",
    },
    {
      title: "IT Policy Compliance",
      description: "Account settings follow strict access boundary guidelines set by your IT team.",
    },
  ],
};

export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Brands We Integrate",
  highlightLast: 1,
  subhead: "",
};

export const partnerslogoData = [
  {
    src: "/assets/images/room-booking/partner-yealink.svg",
    alt: "",
  },
  {
    src: "/assets/images/room-booking/partner-poly.svg",
    alt: "",
  },
  {
    src: "/assets/images/room-booking/partner-cisco.svg",
    alt: "",
  },
  {
    src: "/assets/images/room-booking/partner-qsys.svg",
    alt: "",
  },
  {
    src: "/assets/images/room-booking/partner-jbl.svg",
    alt: "",
  },
  {
    src: "/assets/images/room-booking/partner-jabra.svg",
    alt: "",
  },
  {
    src: "/assets/images/room-booking/partner-crestron.svg",
    alt: "",
  },
  {
    src: "/assets/images/room-booking/partner-logitech.svg",
    alt: "",
  },
];

export const recomData = {
  backgroundImage: "/assets/images/room-booking/cta-banner.jpeg",
  mobbanner: "/assets/images/room-booking/cta-banner.jpeg",
  tag: "",
  heading: "Looking for a cleaner way to manage \nroom bookings? ",
  highlightLast: 10,
  description: "Our team aligns physical touchscreens and calendar platforms to deliver clear availability across your entire office. ",
  cta: "Book a consultation",
  points: [
    "No-Obligation Site Walkthrough ",
    "Room-by-Room Panel Sizing ",
    "Calendar Integration Handled ",
    "Admin Training at Handover ",
  ],
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions",
  highlightLast: 3,
  faqData: [
    {
      question: "Can we keep our existing meeting room calendars when panels are installed?",
      answer: "Yes, installing a conference room scheduling display keeps your existing calendar platform as the primary record. Rooms map as bookable resources inside your current tenant without rebuilding schedules. Staff continue reserving spaces using their familiar calendar client while the hardware reflects updates in real time.",
    },
    {
      question: "How long does a rollout across twenty meeting rooms usually take?",
      answer: "Deploying a meeting room booking system across twenty rooms typically takes two to three weeks after hardware arrives. Initial surveys and calendar configuration take a few days, followed by floor-by-floor hardware setup to minimize disruption. Regional projects, such as a meeting room scheduling solution in Dubai, may require extra time for network cabling.",
    },
    {
      question: "Do the panels still work if the internet connection drops?",
      answer: "Yes, a digital meeting room booking system continues displaying the last synced schedule during network drops. On-screen room status stays visible, and new bookings made at the unit queue locally until connectivity returns. Local calendar deployments maintain sync paths internally, helping an office meeting room booking system run smoothly during internet outages.",
    },
    {
      question: "Can we restrict who is allowed to book certain rooms?",
      answer: "Yes, access controls are configured individually for every conference room reservation system. Executive boardrooms can require named access or approval steps, while standard spaces remain open to all staff. Permission rules reside in your primary calendar service, so restrictions apply equally to desktop tools and the meeting room scheduler at the door.",
    },
    {
      question: "Do the room panels support Arabic display?",
      answer: "Yes, select models within a conference room booking system offer full Arabic interface support. Language availability depends on hardware firmware, which we verify during the design phase. Room names pull directly from your calendar entries in their original script, and sample units are available to demonstrate language options before deployment.",
    },
    {
      question: "What happens when someone books a room and does not turn up?",
      answer: "Unused spaces automatically release after a set grace period. Requiring check-in on the meeting room booking management system frees unconfirmed reservations back into the availability pool. Integrating occupancy sensors provides additional verification by tracking physical presence, with grace periods tailored during initial setup.",
    },
    {
      question: "Do we need a power socket at each meeting room door?",
      answer: "No power outlet is required at the door for a conference room management system. Displays run on Power over Ethernet (PoE), using a single network cable to deliver data and power. Our pre-installation survey checks switch capacity and PoE budgets to confirm network readiness before finalizing the hardware quote.",
    },
    {
      question: "Can desks be booked through the same platform as meeting rooms?",
      answer: "Yes, multi-resource software allows desk booking alongside a meeting room scheduling system. Staff view desk availability and room schedules through an online meeting room booking system interface or mobile app. Expanding the platform to cover parking spots or shared amenities requires no separate management tools.",
    },
    {
      question: "Which manufacturers does GS IT supply for room scheduling hardware?",
      answer: "We supply hardware from Crestron, Logitech, Yealink, Biamp, and Onelan. Hardware selection matches your calendar platform and room dimensions, as panel features and mounting formats vary. Operating across multiple vendor partnerships ensures your meeting room management system uses certified devices suited to your physical space.",
    },
    {
      question: "What happens once the installation is complete?",
      answer: "Project completion includes full room testing and admin console training. Manufacturer warranties cover panel hardware, while trained internal admins can push future firmware updates directly from the portal. Ongoing maintenance for meeting room management solutions can be managed through our team via separate support agreements.",
    },
  ],
};
