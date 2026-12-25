import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "ENTERPRISE IPTV SOLUTION PROVIDER · DUBAI & UAE · SINCE 2013",
  heading: "Enterprise \n IPTV Solutions in Dubai",
  highlightLast: 4,
  description: "GS IT designs, installs and supports enterprise IPTV systems for hotels, hospitals and marine properties in Dubai and across the UAE, centralizing live television, on-demand video and guest services.",
  backgroundImage: "/assets/images/iptvsolutions/banner.jpeg",
  // One alt for every screen size; also the share image alt (seo.ts)
  backgroundImageAlt: "Guest seated in a yacht lounge facing a wall-mounted television",
  mobbanner: "/assets/images/iptvsolutions/mob-banner.jpeg",
  points: [
    { value: `${portfolioData.years}+ Years`, desc: "delivering technology across the UAE" },
    { value: "4K-Ready", desc: "live TV and on-demand video" },
    { value: 'H.265', desc: "compression for more channels per link" },
    { value: "Licensed", desc: "feeds sourced via authorized distributors" }
  ],
  buttons: [
    {
      text: "Explore our solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "#iptv-solutions",
      hideUrl: true,
    },{
      text: "Connect with <uppercase>IPTV</uppercase> experts",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/contact-it-services-dubai",
    }
  ],
};
 
export const servicesData = {
  tag: "Platform Features",
  heading: "Turn Every Room \n Screen into a Guest Service Hub",
  highlightLast: 6,
  subhead: "A well-planned IPTV system makes each stay more convenient for guests and patients, while giving your team a simpler way to serve them across the property.",
  // New note box under the cards (handoff "Add this box")
  footerdata: "Depending on the selected platform, IPTV can also support interactive program guides, time-shifted viewing, multi-device playback and audience reporting. Public-area screens can display wayfinding, announcements and promotions alongside in-room entertainment.",
servicesData: [
  {
    icon: "ShieldCheck",
    title: "Licensed Channel Delivery",
    description: "Regional and international channels, matched to your content package.",
    href: "#",
    featured: true,
  },
  {
    icon: "SquarePlay",
    title: "Video on Demand",
    description: "Users can browse a central library to stream movies or internal videos on demand.",
    href: "#",
    featured: true,
  },
  {
    icon: "FileCog",
    title: "In-Room Information",
    description: "Display customized welcome messages, venue guides and local facility highlights.",
    href: "#",
    featured: true,
  },
  {
    icon: "/assets/images/icons/target.svg",
    title: "Targeted Promotions",
    description: "Run promotional offers by floor, by wing or property-wide from a central dashboard.",
    href: "#",
    featured: true,
  },
  {
    icon: "TicketCheck",
    title: "On-Screen Service Requests",
    description: "With compatible integrations, food and beverage, housekeeping and maintenance requests can be routed to staff with timestamps.",
    href: "#",
    featured: true,
  },
  {
    icon: "TabletSmartphone",
    title: "Personal Device Casting",
    description: "Guests cast supported content from their own devices to compatible room TVs.",
    href: "#",
    featured: true,
  },
],
};


 
 

 
export const licensingComplianceData = {
  tag: "LICENSING & COMPLIANCE",
  heading: "How Content Reaches \n {{Your Screens Legally in the UAE}}",
  highlightLast: 6,
  subhead: "Running IPTV in UAE properties involves content rights and approvals, which we review as part of the technical design.",
  points: [
    {
      icon: "Shield",
      title: "Regulatory Alignment",
      description: "System design follows the UAE media rules that apply to your property.",
    },
    {
      icon: "/assets/images/icons/dbtick.svg",
      title: "Guest Data Handling",
      description: "We handle viewing activity and user logs under applicable UAE privacy laws.",
    },
    {
      icon: "FileCheck",
      title: "Content Standards",
      description: "A package review checks each channel against UAE media content standards.",
    },
    {
      icon: "ShieldCheck",
      title: "Documentation Handover",
      description: "Receive the applicable distributor licensing documentation and equipment inventory at handover.",
    },
  ],
  image: "/assets/images/iptvsolutions/main.jpeg",
  imageAlt: "Children watching TV in a hotel room at night",
  note: "IPTV deployments must use authorized content sources and applicable distribution rights. Media licensing and any relevant telecommunications approvals depend on the activity and jurisdiction. We confirm channel availability and property-specific rights with the authorized distributor before deployment.",
} 

 
 

export const recomData = {
  backgroundImage: "/assets/images/iptvsolutions/ctabanner.jpeg",
  mobbanner: "/assets/images/iptvsolutions/mob-ctabanner.jpeg",
  tag: "",
  heading: "Planning an IPTV Rollout in the UAE \n for Your Property or Fleet?",
  highlightLast: 13,
  description: "Talk to us about your property layout to schedule a site survey and scope for your IPTV installation in Dubai.",
points:['One accountable scope','Engineer-led initial survey','Cutover around occupancy','Growth without a full rebuild'],
  cta: "Get your <uppercase>IPTV</uppercase> consultation ",
  ctaHref: "/contact-it-services-dubai",
};

export const usecaseData = {
  tag: "OUR SOLUTIONS",
  heading: "IPTV Solutions for Hotels, \n {{Hospitals & Marine Properties}}",
  highlightLast: 4,
  subhead:
    "GS IT integrates IPTV platforms for hotels, healthcare facilities and marine properties, from content sourcing and headend installation to room screens, centralized management and ongoing support.",

  cardsitem: [
    {
      id: "hotels-hospital-iptv",
      titleLine1: "Hotel & Hospital IPTV Systems",
      titleLine2: "",
      description: "Interactive room portals combine live TV, on-demand entertainment, hotel guest services or patient information.",
      image: "/assets/images/iptvsolutions/solution1.jpeg",
      alt: "Hotel resort buildings surrounding an outdoor swimming pool",
      highlighted: true,
      url: "",
    },
    {
      id: "commercial-buildings",
      titleLine1: "Marine IPTV Systems",
      titleLine2: "",
      description: "Deliver licensed live TV, on-demand entertainment, ship information and guest services to cabins and shared areas through a centrally managed onboard IPTV platform.",
      image: "/assets/images/iptvsolutions/solution2.jpeg",
      alt: "Cruise ship with multiple passenger decks",
      highlighted: false,
      url: "",
    },
  ],

  cta: {
    title: "Not sure which IPTV setup your site needs?",
    description: "Start by talking to our engineers about the property and schedule a site survey.",
    buttonText: "Book a Consultation",
    href: "/contact-it-services-dubai",
  },
};
export const learningEnvironmentsData = {
  tag: "IPTV SYSTEM COMPONENTS",
  heading: "How Enterprise \n {{IPTV Systems Work}}",
  highlightLast: 3,
  subhead:
    "Enterprise IPTV carries television and on-demand video over a managed IP network, replacing separate coaxial feeds to each screen. Its components work together to deliver and manage content across the property.",
  data: [
    {
      icon: "SatelliteDish",
      title: "IPTV Headend",
      description:
        "Receives, processes and encodes approved television feeds for distribution over the IP network.",
    },
    {
      icon: "Merge",
      title: "Middleware",
      description: "Centralized software builds the channel guide and manages on-demand catalogs.",
    },
    {
      icon: "GlobeLock",
      title: "Encryption Control",
      description: "DRM stream encryption and device pairing keep channel lineups on approved screens.",
    },
    {
      icon: "Network",
      title: "Distribution Network",
      description: "Switching and cabling move multicast video to each room without saturating links.",
    },
    {
      icon: "TvMinimal",
      title: "Room Endpoints",
      description:
        "Compatible smart TVs and IPTV set-top boxes play live channels, on-demand content and interactive guest services.",
    },
    {
      icon: "Columns2",
      title: "Management Console",
      description: "A single dashboard controls channel lineups and screen groups across properties.",
    },
  ],
} 

 
  export const serverChoicesData = {
  tag: "Overview",
  heading: "IPTV Solutions & Network \n Integration Across Your Property",
  highlightLast: 4 ,
  subhead:
    "GS IT’s enterprise IPTV in Dubai gives hotels, hospitals and marine properties one managed system for television and on-screen services.",
 items: [
  {
    type: "card",
    icon: "Route",
    title: "One Contract Across the Build",
    description: "We supply the headend and the endpoints under one contract that can also cover licensing and support.",
  },
  {
    type: "card",
    icon: "Files",
    title: "Channel Rights Cleared Early",
    description: "Content sourcing is agreed with authorized distributors well before final project sign-off and launch.",
  },
  {
    type: "image",
    image: "/assets/images/iptvsolutions/overview1.jpeg",
    alt: "Two viewers seated on a sofa watching television",
    title: "",
  },
  {
    type: "image",
    image: "/assets/images/iptvsolutions/overview2.jpeg",
    alt: "Wall-mounted television and media equipment in a seating area",
    title: "",
  },
  {
    type: "card",
    icon: "/assets/images/icons/dbtick.svg",
    title: "Integrated with Systems You Run",
    description: "Data from compatible property management, point-of-sale or hospital information systems appears on the screens you select.",
  },
  {
    type: "card",
    icon: "LandPlot",
    title: "New Sites on the Same Platform",
    description: "A new site joins the same platform and interface while keeping its own channels and branding.",
  },
],
};
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions \n on IPTV Solutions",
  highlightLast: 3,
  faqData: [
  {
    question: "Can we keep our existing televisions when moving to IPTV?",
    answer: "In many cases, yes. Hospitality smart TVs that support the chosen IPTV platform can run its software directly, while other sets usually need a set-top box. As an IPTV provider in Dubai, we list which units carry over and which need replacing before you approve the budget.",
  },
  {
    question: "Is an enterprise IPTV system the same as an IPTV subscription in Dubai?",
    answer: "No. A consumer IPTV subscription typically delivers television to an individual household over an internet connection. An enterprise IPTV system serves multiple rooms or sites through a managed platform and network, with centralized administration, custom branding and interactive guest services.",
  },
  {
    question: "How long does IPTV installation in Dubai take for a mid-sized property?",
    answer: "IPTV installation in Dubai usually takes a few weeks for a mid-sized property, depending on the number of rooms and their availability. After the survey and network preparation, much of the headend setup and branding is completed off-site, which limits the time spent in your rooms. If the network cabling requires full replacement, the schedule will be longer, and we confirm this after the site survey.",
    links: [{ text: "network cabling", href: "/structured-cabling-company" }],
  },
  {
    question: "Can we start with one wing and expand the system later?",
    answer: "Yes, you can start with one wing and expand in phases. During the design stage, we size the headend for your whole property, which allows new wings to be added without replacing the original system. The added wings use the same guest menus, and licenses are extended to cover the extra screens.",
  },
  {
    question: "What happens to the system if the internet connection drops?",
    answer: "Locally sourced live TV and locally stored on-demand media can remain available if the property’s IPTV headend and network stay online. Internet-dependent channels, cloud services and external apps may be interrupted. When planning hospitality IPTV solutions, we can identify which services rely on the internet and discuss suitable backup options for your property.",
    links: [{ text: "hospitality IPTV solutions", href: "/hospitality-iptv" }],
  },
  {
    question: "Can one platform manage several properties from a single console?",
    answer: "Yes. From one console, your team can update content across all properties or make changes to a single site, while each property keeps its own channels and branding. You also have one place to track licensing, which makes IPTV systems across multiple sites easier to run consistently.",
  },
  {
    question: "What happens to our existing satellite dishes and coaxial cabling?",
    answer: "Your existing satellite dishes can usually be reused to receive channels for the new IPTV system. The coaxial cabling is no longer needed for television once your rooms receive channels over the IP network, but it stays in use until each area has moved to the new system. During the site survey, we check the condition of your current equipment and confirm what can be reused before preparing your quote.",
  },
  {
    question: "What should a business compare when shortlisting IPTV providers?",
    answer: "Start with who owns the headend configuration and who manages content sourcing. A commercial IPTV system integrator in the UAE should carry a single accountable scope from supply through to handover. Ask which parts of delivery are outsourced and how post-handover support is handled if a channel drops.",
  },
  {
    question: "Who updates the content after the system is handed over?",
    answer: "Your team manages daily updates through a browser dashboard, and we provide training at handover. If you prefer to hand over routine maintenance and content changes, our IPTV services team can include them in a managed agreement.",
    links: [{ text: "routine maintenance", href: "/av-annual-maintenance-contract" }],
  },
  {
    question: "Can guest rooms and public area screens run from the same platform?",
    answer: "Yes. One platform drives in-room television and lobby signage from a single content library. Guest room TVs can show the interactive menu while hallway screens play scheduled playlists. Properties using IPTV in Dubai can manage both from one dashboard.",
    links: [{ text: "lobby signage", href: "/digital-signage-solutions" }],
  },
],
};
 
 
 
export const postdevelopmentData = {
  tag: "EXECUTION WORKFLOW ",
  heading: "Structured IPTV Integration: \n From Survey to Complete Handover",
  highlightLast: 5,
  subhead:
    "Our enterprise IPTV installation in Dubai is scheduled to limit disruption for guests, patients and staff.",
data: [
  {
    number: "01",
    title: "Site Survey",
    description: "Technicians audit existing cabling, screen locations and required channel lineups.",
  },
  {
    number: "02",
    title: "System Design",
    description: "Engineers map headend hardware and middleware licensing to total screen counts.",
  },
  {
    number: "03",
    title: "Network Preparation",
    description: "Infrastructure upgrades and switch configurations are finalized across the property.",
  },
  {
    number: "04",
    title: "Staging & Build",
    description: "Rack assembly and custom branding take place off-site before rollout.",
  },
  {
    number: "05",
    title: "Phased Cutover",
    description: "Migrating rooms in small blocks minimizes television downtime for active users.",
  },
  {
    number: "06",
    title: "Testing & Handover",
    description: "Our teams verify interface speeds and live channels across rooms before sign-off.",
  },
],
cta:{
  title: "Building from the ground up? Let us talk pre-construction.",
  description:"We coordinate with MEP teams during the planning phase to design IPTV network risers well before fit-outs.",
  button:'Talk to <uppercase>IPTV</uppercase> experts ',
  href: "/contact-it-services-dubai",
  background:"bg-[#F5F9FC]",
}
};
 
export const whyChooseUsData = {
  tag: "WHY GS IT",
  heading: "Choosing GS IT as \n {{Your IPTV Service Provider in Dubai}}",
  highlightLast: 6,
  subhead: "As a trusted enterprise IPTV system provider in Dubai, we deliver reliable video systems with structured execution and full support.",
  points: [
    {
      title: "Single-Source Accountability",
      description: "Coordination between AV and network specialists helps avoid gaps and project delays.",
    },
    {
      title: "Vendor-Neutral Solutions",
      description: "Free from single-vendor ties, we choose the middleware that fits your operational needs.",
    },
    {
      title: "Customized Interface Design",
      description: "Menus, layouts and branding reflect how your property presents itself to guests.",
    },
    {
      title: "Transparent Project Quotes",
      description: "Detailed site surveys help us prepare clear project quotes, with any scope changes agreed before additional work begins.",
    },
    {
      title: "Flexible Project Scheduling",
      description: "Installation follows your occupancy and working hours to limit disruption.",
    },
    {
      title: "Continuous Support Through AMC",
      description: "An optional AMC adds scheduled maintenance and SLA-backed fault response.",
    },
  ],
}  

