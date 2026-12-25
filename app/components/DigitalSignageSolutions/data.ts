 import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "Digital Signage Solutions · Dubai & UAE · Since 2013",
  heading: "Digital Signage \n Solutions in Dubai",
  highlightLast: 3,
  description: "GS IT is a digital signage company in Dubai that designs, supplies, installs and supports display systems for businesses across the UAE.",
  backgroundImage: "/assets/images/digitalsignage/banner.jpg",
  // One alt for every screen size; also the share image alt (seo.ts)
  backgroundImageAlt: "Freestanding digital signage kiosk displaying GS IT branding",
  mobbanner: "/assets/images/digitalsignage/digital-signage-mobile.webp",
  points:[
   { value: `${portfolioData.years}+`, desc:"Years of Experience"},
   { value:"500+", desc:"AV Projects Delivered"},
   { value:"End-to-End", desc:"Digital Signage Services"},
   { value:"Authorized", desc:"Technology Partner"}
  ],
  buttons: [
    {
      text: "Explore solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#smart-digital-signage",
      hideUrl: true,
    },
    {
      text: "Book a signage consultation",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    },
  ],
};
export const techData = {
  tag: "Overview",
  heading: "Elevate Customer Experiences \n with Digital Signage Solutions in Dubai",
  highlightLast: 6,
  subhead: "Turn every screen into a powerful communication channel with GS IT's centrally managed digital signage that delivers engaging content and consistent brand messaging across all locations.",
  servicesData : [
  {
    icon: "Proportions",
    title: "Designed for Your Space",
    description: "Custom screen placement and layouts that match your space and audience.",
    href: "",
    featured: true,
  },
  {
    icon: "MonitorCloud",
    title: "Centrally Managed from Anywhere",
    description: "Update and control all screens remotely from one dashboard.",
    href: "",
    featured: true,
  },
  {
    icon: "MonitorSmartphone",
    title: "Wide Range of Displays",
    description: "Indoor and outdoor formats, including kiosks, video walls and digital menu boards.",
    href: "",
    featured: true,
  },
  {
    icon: "Database",
    title: "Easy-to-Use CMS Platform",
    description: "Manage content scheduling, templates and screen permissions with ease.",
    href: "",
    featured: true,
  },
  {
    icon: "MonitorPlay",
    title: "High-Impact Visual Communication",
    description: "Deliver bright, attention-grabbing visuals that enhance customer engagement.",
    href: "",
    featured: true,
  },
  {
    icon: "Clock5",
    title: "Built for 24/7 Operation",
    description: "Supports long operating hours with stable, consistent screen performance.",
    href: "",
    featured: true,
  },

]
};
export const digitalsignageData = {
  tag: "Display Technology",
  heading: "Core Components of a \n Digital Signage System",
  highlightLast: 3,
  subhead:
    "Digital signage solutions improve business communication by bringing commercial screens, media players, a network connection and a content management system (CMS) into one setup that is easy to update and schedule. Each display can play shared or location-specific content, with a video wall processor used where required for multi-screen installations.",

  cardsitem: [
    {
      id: "1",
      titleLine1: "Display Screens",
      titleLine2: "",
      description:
        "Commercial digital displays chosen for viewing distance, brightness and daily running hours.",
      image: "/assets/images/digitalsignage/ds1.jpeg",
      alt: "Commercial digital signage displays in a business environment",
      highlighted: true,
      url: "",
    },
    {
      id: "2",
      titleLine1: "Media Players",
      titleLine2: "",
      description:
        "Dedicated players store scheduled content and run it on the connected screens.",
      image: "/assets/images/digitalsignage/ds2.jpeg",
      alt: "Digital signage media player with network, USB and HDMI ports",
      highlighted: true,
      url: "",
    },
    {
      id: "3",
      titleLine1: "Content Management System",
      titleLine2: "",
      description:
        "One platform to schedule, update and organize the content on multiple screens.",
      image: "/assets/images/digitalsignage/ds3.jpeg",
      // Written from the photo: the handoff's "dashboard showing screen groups and scheduled playlists" isn't what it shows
      alt: "Hand touching a floating CMS icon beside network and web icons, with a laptop in front",
      highlighted: true,
      url: "",
    },

  ],
};
export const diffData = {
  tag: "The GS IT Difference",
  heading: "Digital Signage \n Service Capabilities",
  highlightLast: 2,
  subhead: "As a digital signage partner for businesses across the UAE, GS IT manages the display, network and software sides of your project.",
  headers : {
    scenario: "Capability",
    with: "What You Get with GS IT  ",
  },
   table: [
  {
    scenario: "Service Scope",
    with: "End-to-end digital signage services, including consulting, design, supply, installation, configuration and ongoing support."
  },
  {
    scenario: "AV & IT Integration",
    with: "Dedicated in-house AV and IT specialists for smooth integration with your existing network and business infrastructure. "
  },
  {
    scenario: "Technology Partnerships ",
    with: "Authorized partner for leading commercial display brands."
  },
  {
    scenario: "Post-Installation Support",
    with: "Remote diagnostics, on-site assistance and optional Annual Maintenance Contract (AMC) for long-term reliability."
  },
  {
    scenario: "CMS Integration ",
    with: "Custom integration with content management platforms, scheduling systems and existing business applications."
  },
  {
    scenario: "Industry Experience ",
    with: `Proven digital signage experience across industries in the UAE backed by ${portfolioData.years}+ years of industry expertise. `
  },
]
};
export const  longtermValueData = {
  tag: "Business Impact ",
  heading: "The Real Impact of \n Digital Signage on Business",
  highlightLast: 4,
  image: "/assets/images/structured-cabling/main.jpeg",
  subhead: "Digital signage for business supports promotions, keeps customers and employees informed and makes waiting areas more engaging. It also reduces the reliance on printed materials, as content can be updated digitally across multiple locations.",

  cards: [
    {
      id: "design",
      titleLine1: "Boost ",
      titleLine2: "Brand Visibility",
      description: "Digital signage displays help reinforce brand identity across key customer touchpoints.",
      highlighted: true,
    },
    {
      id: "spaces",
      titleLine1: "Promote ",
      titleLine2: "Offers at the Point of Sale",
      description: "Promotional content at the point of purchase can encourage additional sales while customers are still deciding.",
    },
    {
      id: "spaces",
      titleLine1: "Reduce ",
      titleLine2: "Perceived Wait Times",
      description: "Queue updates and news on digital signage screens keep visitors occupied, which can make the wait feel shorter.",
    },
    {
      id: "spaces",
      titleLine1: "Cut Printing & ",
      titleLine2: "Static Signage Costs",
      description: "Reduce recurring print costs by updating announcements and promotional content digitally.",
    },
    {
      id: "spaces",
      titleLine1: "Improve ",
      titleLine2: "Internal Communication",
      description: "Office digital signage keeps employees informed with real-time KPIs, announcements and company news.",
    },
    {
      id: "spaces",
      titleLine1: "Enhance ",
      titleLine2: "Customer Experience",
      description: "Interactive digital signage solutions let customers self-serve, explore products and find information independently.",
    },
    {
      id: "spaces",
      titleLine1: "Support ",
      titleLine2: "Multi-Location Campaigns",
      description: "Run one campaign in all branches, with room for local offers, languages and opening hours at individual sites.",
    },
    {
      id: "spaces",
      titleLine1: "Enable Real-Time ",
      titleLine2: "Content Updates",
      description: "Change a price, promotion or urgent notice on connected displays as soon as the new content is approved.",
    },
    {
      id: "spaces",
      titleLine1: "Increase ",
      titleLine2: "Audience Engagement",
      description: "Dynamic visuals and motion content can help draw attention to messages that might be overlooked on static displays.",
    },
  ],
};

export const featuresData = {
  tag: "Features",
  heading: "Smart Features for \n Better Digital Displays",
  highlightLast: 3,
  subhead: "Smart digital signage features help businesses plan content, reach the right audience and measure results. Availability depends on the selected CMS, hardware and project scope.",
  servicesData: [
  {
    icon: "MonitorSmartphone",
    title: "Remote Multi-Screen Control",
    description: "Update and manage all your screens from anywhere, without visiting each location.",
    href: "",
    featured: true,
  },
  {
    icon: "/assets/images/icons/touchfinger.svg",
    title: "Interactive Touch Experience",
    description: "Turn a screen into a product catalog, directory or self-service point.",
    href: "",
    featured: true,
  },
  {
    icon: "Radar",
    title: "Real-Time Engagement Tracking",
    description: "See how audiences respond while content is on screen, and use the results to refine it.",
    href: "",
    featured: true,
  },
  {
    icon: "UserStar",
    title: "Audience Demographic Insights",
    description: "Review aggregate audience trends to understand who your content reaches at different sites.",
    href: "",
    featured: true,
  },
  {
    icon: "RadioOff",
    title: "Offline Content Playback",
    description: "Media players keep showing stored content during an internet outage and update after reconnection.",
    href: "",
    featured: true,
  },
  {
    icon: "ShieldCheck",
    title: "Privacy-Conscious Audience Analytics",
    description: "Set data access and retention rules that follow the privacy requirements of your organization.",
    href: "",
    featured: true,
  },
  {
    icon: "FileText",
    title: "Personalized Content Targeting",
    description: "Adapt messages to the location, time of day or audience segment to keep them relevant.",
    href: "",
    featured: true,
  },
  {
    icon: "CalendarSync",
    title: "Automated Ad Scheduling",
    description: "Set your campaigns once and let the system handle timing and rotation.",
    href: "",
    featured: true,
  },
  {
    icon: "ThermometerSun",
    title: "Smart Weather-Based Content",
    description: "Link content to local weather data, such as promoting cold drinks when temperatures rise.",
    href: "",
    featured: true,
  },
  {
    icon: "/assets/images/icons/ad.svg",
    title: "Automated Campaign Optimization",
    description: "Adjust content rotation using campaign performance data and the rules your team defines.",
    href: "",
    featured: true,
  },
  {
    icon: "UserSearch",
    title: "Personalized Product Recommendations",
    description: "Suggest related products on screen based on context, stock or audience data from linked systems.",
    href: "",
    featured: true,
  },
  {
    icon: "FileText",
    title: "Data-Driven Ad Buying",
    description: "Use audience and campaign data to decide which ads to place, on which screens and when.",
    href: "",
    featured: true,
  },
]
};
export const usecaseData = {
  tag: "Use Cases",
  heading: "Display Solutions \n for Different Industries",
  highlightLast: 3,
  subhead:
    "The right screen and content depend on who is watching and why. GS IT plans digital signage solutions to suit the setting, audience and daily operations of each business.",
  data: [
  {
    icon: "ShoppingCart",
    title: "Retail Stores & Shopping Malls",
    description: "Drives in-store engagement through dynamic promotions and product showcases.",
    href: "",
  },
  {
    icon: "Hotel",
    title: "Corporate Offices",
    description: "Helps share internal communication, meeting information and company updates.",
    href: "",
  },
  {
    icon: "HeartHandshake",
    title: "Restaurants & Hospitality",
    description: "Commonly used for digital menu boards, promotions and guest information.",
    href: "",
  },
  {
    icon: "Hospital",
    title: "Healthcare Facilities",
    description: "Guides patients and visitors with directions, waiting-area updates and health notices.",
    href: "",
  },
  {
    icon: "Truck",
    title: "Airports & Transportation Hubs",
    description: "Gives passengers live schedules, directions and travel updates where they need them.",
    href: "",
  },
  {
    icon: "CalendarCheck2",
    title: "Events & Exhibitions",
    description: "Keeps visitors informed about schedules, hall locations and live announcements.",
    href: "",
  },
  {
    icon: "Landmark",
    title: "Banking & Financial Services",
    description: "Presents queue tokens, exchange rates and promotions to branch visitors.",
    href: "",
  },
],
  industryCTA: {
    title: "Your Industry",
    description: "Let’s discuss digital signage solutions for your industry and business needs.",
    href: "/contact-it-services-dubai",
  },
};
export const howweworkData = {
  tag: "HOW WE WORK",
  heading: "Our Digital Signage \n Installation Process",
  highlightLast: 2,
  subhead:
    "A clear process keeps your digital signage project on schedule, with GS IT coordinating design, supply, installation and training.",
  data: [
      {
        number: "01",
        title: "Consultation & Requirements",
        description: "We begin with a detailed discussion of your goals, environment and audience to recommend the most suitable digital signage system for your business.",
      },
      {
        number: "02",
        title: "Design & Planning",
        description: "Our AV design team creates a layout plan, specifying screen sizes, placement, mounting and cabling for your digital signage installation.",
      },
      {
        number: "03",
        title: "Hardware & Software Selection",
        description: "Working from the approved design, our specialists select digital signage screens, media players and CMS software that suit your content needs and budget.",
      },
      {
        number: "04",
        title: "Professional Installation",
        description: "Certified installers mount the screens, organize the cabling and connect the digital signage system to your network, following the approved layout plan.",
      },
      {
        number: "05",
        title: "Content Setup & Training",
        description: "With the CMS configured and initial content uploaded, your team receives training to manage and schedule digital signage content independently.",
      },
      {
        number: "06",
        title: "Ongoing Support & Optional AMC",
        description: "An optional AMC provides agreed preventive maintenance, remote troubleshooting, software updates and on-site support to help maintain digital signage reliability.",
      },
    ],
  };
 export const partnersData = {
  tag: "Technology Partners",
  heading: "Authorized Digital Signage \n Partner for Leading Brands",
  highlightLast: 4 ,
  subhead: "GS IT works with established display manufacturers to supply digital signage solutions in Dubai that suit your site, content and budget.",

  };
  export const logoData= [
  { src: "/assets/images/digitalsignage/partner1.svg", alt: "Barco" },
  { src: "/assets/images/digitalsignage/partner2.svg", alt: "Planar" },
  { src: "/assets/images/digitalsignage/partner3.svg", alt: "Samsung" },
  { src: "/assets/images/digitalsignage/partner4.svg", alt: "Panasonic" },
  { src: "/assets/images/digitalsignage/partner5.svg", alt: "LG" },
  { src: "/assets/images/digitalsignage/partner6.svg", alt: "Sony" },
  { src: "/assets/images/digitalsignage/partner7.svg", alt: "NEC" },
]  ;
export const whygsData = {
  tag: "Why GS IT",
  heading: "The Expertise \n Behind Every Display",
  highlightLast:3,
  subhead: "GS IT has delivered digital signage in Dubai since 2013, with a track record of 500+ AV projects across the UAE. Our certified AV professionals plan and install digital signage systems that are easy to manage and can expand with your business.",
  whygs: [
  {
    title: "End-to-End \n Expertise",
    description: "We handle consulting, design, supply and digital signage installation, with one point of contact and support through an optional AMC.",
    url: "",
  },
  {
    title: "Genuine Displays \n with Official Warranty",
    description: "As an authorized partner, GS IT supplies original digital signage products that protect your investment and come with dedicated technical support.",
    url: "",
  },
  {
    title: "Custom CMS & \n Systems Integration",
    description: "Full CMS configuration connects your digital signage system to existing marketing platforms, ERP or data feeds, which keeps on-screen content updated automatically.",
    url: "",
  },
  {
    title: "Interactive & \n Touch Solutions",
    description: "Beyond standard displays, we deliver interactive digital signage solutions, including touch screen kiosks and self-service units for customer-facing spaces.",
    url: "",
  },
  {
    title: "Scalable for \n Any Business Size",
    description: "Whether you need one digital advertising screen or hundreds across multiple locations, we plan the platform and network around your requirements.",
    url: "",
  },
  {
    title: "Ongoing Support & \n Maintenance",
    description: "After installation, an optional AMC adds remote diagnostics and on-site support to maintain the performance of your digital signage display network.",
    url: "",
  },
]
};




export const recomData = {
    backgroundImage: "/assets/images/digitalsignage/ctabanner.jpeg",
  mobbanner: "/assets/images/digitalsignage/mobctabanner.jpg",
  tag: "Get in Touch",
  heading: "Build a Smarter Display Experience \n with GS IT Digital Signage Solutions",
    highlightLast: 10,
  description: "Share your space, audience and content goals with GS IT. Our team will recommend suitable display technology and plan the installation and support around your site.",

  cta: "Discuss your project",
  ctaHref: "/contact-it-services-dubai",
};

export const faqHeaderData = {
  tag: "FAQs",
  heading: "Frequently Asked Questions",
  highlightLast:3,
 faqData: [
  {
    question: "What is a digital signage solution?",
    answer: "A digital signage solution allows businesses to display dynamic visual content on digital screens and manage it from a central platform. It replaces static posters and printed materials with digital signage displays that can be updated in real time. A typical digital signage system includes LED or LCD screens, a media player or digital signage screen controller, network connectivity and content management software (CMS) for scheduling content across single or multiple locations.",
  },
  {
    question: "Why is digital signage important for businesses?",
    answer: "Digital signage helps businesses communicate more effectively because moving visuals attract more attention than printed materials. Messages can be updated without printing costs and customized for specific audiences, times of day or locations. Timely promotions can also support brand recall, customer experience and sales.",
  },
  {
    question: "Does GS IT offer commercial digital signage displays?",
    answer: "Yes. GS IT, as one of the established digital signage companies in Dubai, offers commercial-grade digital signage display solutions for businesses of all sizes. Our digital signage services cover single-screen installations and multi-site deployments. We supply, install and support LED digital signage screens, LCD digital signage displays, digital signage touch screen kiosks and interactive digital signage solutions across retail, corporate, hospitality, healthcare and transportation sectors in the UAE.",
  },
  {
    question: "What factors should be considered when choosing a digital signage solution?",
    answer: "Key factors include viewing environment (indoor versus outdoor), screen size and resolution, content type (static, video, interactive), network connectivity requirements, ease of content management, scalability and total cost of ownership. For outdoor digital signage displays, brightness ratings, IP-rated protection and operating temperature range are critical. For interactive digital signage solutions, touch technology, durability and software compatibility should be evaluated. GS IT reviews these factors with you during the consultation and recommends a digital signage system to match.",
  },
  {
    question: "How do environmental factors like sunlight and temperature affect screen performance?",
    answer: "Environmental conditions play a critical role in digital signage performance. Direct sunlight can wash out colors and reduce readability, while extreme heat or cold can affect response and component longevity. Outdoor displays must also withstand rain, dust and humidity. Choosing a display rated for the site's light, heat and dust levels helps maintain visibility and extend its service life.",
  },
  {
    question: "What are the primary uses of digital signage screens?",
    answer: "Digital signage screens are used for wayfinding, advertising, menu boards, internal communication, queue management, urgent announcements and customer information. Retailers use digital signage displays for product awareness and promotions, while corporate offices share live data, KPIs and company news. Healthcare facilities guide patients with directions and service information, and transportation hubs rely on real-time schedules and alerts. Interactive digital signage solutions extend these uses further with self-service, product exploration and customer engagement applications.",
    links: [{ text: "queue management", href: "/queue-management-system" }],
  },
  {
    question: "How user-friendly is the content management system (CMS)?",
    answer: "Most digital signage CMS platforms are designed for teams without a technical background. Users typically update content with drag-and-drop tools and ready-made templates, while scheduling runs messages automatically at set times. Role-based access keeps responsibilities clear, and GS IT provides training on the platform you select.",
  },
  {
    question: "Can GS IT integrate signage with our existing marketing systems?",
    answer: "Yes. Using standard APIs, the signage can pull data from marketing platforms, social media feeds or internal business software. Updates can appear automatically, which keeps messaging consistent across locations. We confirm compatibility through technical checks before implementation.",
  },
  {
    question: "What security features are included in the digital signage system?",
    answer: "Security features depend on the selected CMS, media players and deployment model. Options may include encrypted communication, role-based access, multi-factor authentication and secure storage, with tamper-resistant enclosures where needed. GS IT configures agreed controls and maintenance arrangements according to your environment.",
  },
  {
    question: "Should we choose LED or LCD digital signage displays?",
    answer: "The choice depends on viewing distance, brightness, site conditions and content. Direct-view LED displays are often suitable for large-format or high-brightness installations, while commercial LCD displays, typically with LED backlighting, are useful for closer viewing and detailed content. We select indoor- or outdoor-rated equipment based on the installation environment and audience needs.",
  },
]
};
