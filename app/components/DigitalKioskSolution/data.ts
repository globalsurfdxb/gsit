import { portfolioFormatted } from "@/app/components/common/data";
import { portfolioData } from "../common/data";

export const bannerData = {
  tag: "Kiosk Installation · Dubai, UAE · Since 2013",
  heading: "Digital Kiosk Solutions \nfor Every Space & Business",
  highlightLast: 5,
  description: "GS IT executes end-to-end digital kiosk setup across the UAE, handling site preparation, mounting, system integration, and post-launch support. ",
  backgroundImage: "/assets/images/bgm-solutions/banner.jpeg",
  mobbanner: "/assets/images/bgm-solutions/banner.jpeg",
  points: [
    { value: `${portfolioData.years}+ Years`, desc: "Of AV & IT delivery in the UAE" },
    { value: "IP65 Sealing", desc: "Sealed builds for exposed outdoor sites" },
    { value: 'Arabic & English', desc: "Bilingual kiosk interfaces" },
    { value: "Remote Updates", desc: "Change the content without a site visit" }
  ],
  buttons: [
    {
      text: "Explore the solutions",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
      href: "/",
    },
    {
      text: "Talk to Kisok experts",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
      href: "/",
    },
  ],
};
export const servicesData = {
  tag: "OUR SOLUTIONS",
  heading: "Digital Kiosk Solutions: \nStreamlining High-Traffic Venues",
  highlightLast: 3,
  subhead: "Our digital kiosk installations streamline daily foot traffic, guest check-ins, and on-site payments automatically.",
servicesData: [
  {
    icon: "/assets/images/icons/step.svg",
    title: "Wayfinding & Directory Kiosks",
    description: "Clear floor-by-floor maps guide visitors smoothly through large commercial sites.",
    href: "#",
    featured: true,
  },
  {
    icon: "DoorClosedLocked",
    title: "Self-Check-In & Registration Kiosks",
    description: "Quick digital arrival workflows register visitors fast and keep your entrances clear.",
    href: "#",
    featured: true,
  },
  {
    icon: "ListOrdered",
    title: "Queue Management Kiosks",
    description: "Automated ticket dispatch connects walk-in guests directly to open service desks.",
    href: "#",
    featured: true,
  },
  {
    icon: "/assets/images/icons/creditcard.svg",
    title: "Payment & Ordering Kiosks",
    description: "Secure card readers process payments and sync data directly with back offices.",
    href: "#",
    featured: true,
  },
  {
    icon: "CloudSun",
    title: "Outdoor & Weather-Sealed Kiosks",
    description: "High-brightness outdoor displays stay clearly visible even in direct Dubai sunlight.",
    href: "#",
    featured: true,
  },
  {
    icon: "Languages",
    title: "Information & Service Kiosks",
    description: "Dual-language touch interfaces give guests quick access to local department info.",
    href: "#",
    featured: true,
  },
],
};
  export const overviewData = {
  tag: "Overview",
  heading: "Interactive Digital Kiosks \n to Simplify Daily Visitor Flow",
  highlightLast: 5 ,
  subhead:
    "GS IT deploys standard touch screen kiosks to help maintain fast transaction speeds across all customer touchpoints.",
 items: [
  {
    type: "card",
    icon: "Palette",
    title: "Few Taps to \nFinish a Request",
    description: "Shallow menu depth enables guests to finish routine payments or check-ins with minimal screen taps.",
  },
  {
    type: "card",
    icon: "Palette",
    title: "Modular \nComponent Upgrades",
    description: "A new payment module or scanner goes into the existing unit when the service you offer changes later.",
  },
  {
    type: "image",
    image: "/assets/images/bgm-solutions/overview1.jpeg",
    title: "",
  },
  {
    type: "image",
    image: "/assets/images/bgm-solutions/overview2.jpeg",
    title: "",
  },
  {
    type: "card",
    icon: "Fullscreen",
    title: "Design Matched \nto the Interior",
    description: "The bezel color and body finish are chosen to pair with surrounding wall treatments and lobby furniture.",
  },
  {
    type: "card",
    icon: "ThermometerSun",
    title: "Standardized \nMulti-Site Rollout",
    description: "Deploying identical configurations across branches gives returning users a familiar interface everywhere.",
  },
],
};
export const whyChooseUsData = {
  tag: "WHY CHOOSE US",
  heading: "Measured Acoustic Precision \n Executed by Certified AV Experts",
  highlightLast: 5,
  subhead: `GS IT's engineering discipline and site-specific planning ensure background music for streaming performs reliably for every business across the UAE.`,
  points: [
    {
      title: "Peak Occupancy Calibration",
      description: "System settings account for high-occupancy hours to keep music clear and relaxing.",
    },
    {
      title: "Off-Site Rack Staging",
      description: "Equipment racks are wired and signal-tested off-site before arriving at your venue.",
    },
    {
      title: "Surface-Safe Speaker Mounting",
      description: "Exact ceiling layouts guide every cutout, preserving high-end decorative finishes.",
    },

    {
      title: "Dedicated Zone Routing",
      description: "Individual signal feeds are mapped directly to each venue zone to prevent overlap.",
    },
    {
      title: "Complete As-Built Documentation",
      description: "Handover packages include updated zone layouts, cable schedules, and DSP records.",
    },
    {
      title: "Ongoing AMC Coverage",
      description: "Dedicated support contracts cover routine preventive visits and rapid fault response.",
    },
  ],
}
export const sixFeaturesGridData = {
  tag: "Podcast Room Solutions ",
  heading: "Record. Produce. Publish",
  highlightLast:1,
  subhead:
    "Bring recording space, acoustic treatment, and AV equipment together with integrated solutions designed by GS IT to support professional podcasts, wherever you record in Dubai.",

  image: "/assets/images/podcast-room-solutions/main.jpeg",
  imageAlt: "Record. Produce. Publish",
leftItems: [
  {
    title: "Professional \n Audio Systems",
    description: "Microphones, audio mixers, interfaces, headphones, and monitoring systems for clear, studio-quality podcast audio.",
  },
  {
    title: "Acoustic \n Solutions",
    description: "Acoustic treatment solutions designed to control unwanted reflections, reduce echo, and create a cleaner recording environment.",
  },
  {
    title: "Recording & \n Streaming Solutions",
    description: "Integrated systems for audio and video recording, live streaming, content capture, switching, and online broadcasting.",
  },
],
rightItems: [
  {
    title: "Podcast \n Video Systems",
    description: "Professional cameras, PTZ cameras, camera controllers, and multi-camera setups for high-quality video podcasts.",
  },
  {
    title: "Studio \n Lighting Solutions",
    description: "Professional lighting systems that provide balanced illumination for hosts, guests, interviews, and video podcast production.",
  },
  {
    title: "AV Control & \n Integration",
    description: "Centralised control of cameras, audio, displays, lighting, and other AV systems for a more efficient recording workflow.",
  },
],
};

export const throwDistanceData = {
  tag: "Versatile Mounting Options",
  heading: "Kiosk Enclosure Formats & \n the Areas They Suit",
  highlightLast: 4 ,
  subhead:
    "Selecting the proper enclosure format ensures your interactive kiosk setup matches your space and foot traffic.",
  tablecolumn: [
  { key: "key1", label: "Space Type" },
  { key: "key2", label: "Typical Zones" },
  { key: "key3", label: "Distance for 6 m Wide Image" },
  { key: "key4", label: "Source Setup" },
],
items: [
  {
    key1: "Freestanding floor unit",
    key2: "32 to 55 inch",
    key3: "Lobbies and mall concourses",
    key4: "Cabling needs a floor core or a surface trunking route",
  },
  {
    key1: "Wall mounted unit",
    key2: "22 to 43 inch",
    key3: "Corridors and lift lobbies",
    key4: "Frees floor space where circulation width is tight",
  },
  {
    key1: "Countertop unit",
    key2: "15 to 27 inch",
    key3: "Reception and service counters",
    key4: "Works for seated and standing users at the same desk",
  },
  {
    key1: "Outdoor sealed enclosure",
    key2: "43 to 75 inch",
    key3: "Entrances and open plazas",
    key4: "Sealed body with active cooling and a high brightness panel",
  },
  {
    key1: "Wall recessed unit",
    key2: "32 to 55 inch",
    key3: "Fit out and new build projects",
    key4: "Needs a wall pocket agreed with the main contractor",
  },
],
cta: { 
  title: "Need custom enclosure formats suited to your space?",
  description:"Share your floor plans or installation requirements with our technical team to plan the right hardware deployment for your facility.",
  button:'Book a consultation',
  background:"bg-[#F5F9FC]", 
}
};

export const partnersHeaderData = {
  tag: "Our Partners",
  heading: "Brands We Integrate ",
  highlightLast: 1,
}
export const partnerslogoData = [
  { src: "/assets/images/bgm-solutions/partner1.svg", alt: "" },
  { src: "/assets/images/bgm-solutions/partner2.svg", alt: "" },
  { src: "/assets/images/bgm-solutions/partner3.svg", alt: "" },
  { src: "/assets/images/bgm-solutions/partner4.svg", alt: "" },
  { src: "/assets/images/bgm-solutions/partner5.svg", alt: "" },  
  { src: "/assets/images/bgm-solutions/partner6.svg", alt: "" },  
  { src: "/assets/images/bgm-solutions/partner7.svg", alt: "" },
  { src: "/assets/images/bgm-solutions/partner8.svg", alt: "" },
  { src: "/assets/images/bgm-solutions/partner9.svg", alt: "" },   
];





export const recomData = {
  backgroundImage: "/assets/images/bgm-solutions/ctabanner.jpeg",
  mobbanner: "/assets/images/bgm-solutions/ctabanner.jpeg",
  tag: "",
  heading: "Start your BGM project with \n complete engineering support and \n custom design.",
  highlightLast: 13,
  description: "Talk to our technical specialists to align zone requirements, coverage needs, and installation schedules.",
  points:["Site Walkthrough at No Cost","Existing Cabling Assessed for Reuse","Room Left for Future Upgrades","Extended Support through AMC"],
  cta: "Book a consultaton ",
};

 

 
 
export const faqHeaderData = {
  tag: "FAQs",
  heading: "Common Questions on BGM Solutions",
  highlightLast: 6,
  faqData: [
  {
    question: "How many BGM zones does our building actually need?",
    answer: "The total number of BGM zones is determined by how many areas require independent volume controls and distinct music sources. Small retail floors typically operate on two or three zones, whereas hotels may require ten or more. We confirm this count during our floor plan walkthrough to set the precise amplifier channel requirements for your background music & multi-zone audio solutions.",
  },
  {
    question: "Can a BGM system be installed in a building that is already trading?",
    answer: "Yes, a BGM system can be installed while your building remains fully operational. Cable runs and ceiling work are scheduled outside business hours or completed in phased sections to keep trading active. If ceilings are fully sealed, surface or pendant units are specified to preserve finished interiors without disruption.",
  },
  {
    question: "Do you supply music content or handle licensing?",
    answer: "No, we function solely as a background music service provider focused on hardware supply, installation, and system configuration. Licensing duties and content subscriptions remain the client's responsibility. We make sure your BGM sound system easily accepts inputs from local media devices, radio tuners, or dedicated hardware for streaming.",
  },
  {
    question: "Can maximum and minimum volume limits be set per zone?",
    answer: "Yes, volume limits can be locked within a predefined range on each control panel to prevent accidental adjustments. Source selection is restricted per zone, so staff cannot pull audio from adjacent areas. Our BGM solutions are delivered with these boundary controls already programmed into your presets.",
  },
  {
    question: "Will the BGM systems run over our existing office network?",
    answer: "Yes, a background music system for office use typically runs over standard IT cabling alongside existing network traffic. We review switch capacity and PoE availability during the initial survey to set up required VLAN and QoS parameters. If your current network handles heavy data traffic, the audio distribution is separated into its own network segment.",
  },
  {
    question: "Which manufacturers do you work with?",
    answer: "As an experienced background music provider, GS IT partners with leading brands like Biamp, Bose, QSC, Crestron, and Yamaha to supply reliable BGM systems. Selection depends on your specific acoustic needs and physical mounting space. Equipment choices are finalized only after the coverage design is fully approved.",
  },
  {
    question: "How long does an installation usually take?",
    answer: "Single-zone installations are completed within a few days of hardware delivery. Larger multi-floor projects typically span several weeks to align with broader fit-out schedules. You receive a structured timetable once coverage plans are finalized, with every major milestone confirmed in advance.",
  },
  {
    question: "What happens if a speaker or amplifier fails after a handover?",
    answer: "Hardware issues fall under the standard manufacturer warranty. On-site labor and hardware replacement by our engineers are included for clients with an active GS IT AMC contract. Non-contract sites can request pay-as-you-go service calls, though remote monitoring is only provided under the AMC.",
  },
  {
    question: "Can we add zones later without replacing the system?",
    answer: "Yes, future expansion is simple when the headroom is factored into the initial design. We provision extra amplifier channels and cable pathways from the start, so new zones connect smoothly. Networked systems make adding coverage straightforward via your existing cabling following a brief site assessment.",
  },
  {
    question: "Do you deliver BGM projects outside Dubai?",
    answer: "Yes, we provide background music services across the entire UAE, including Abu Dhabi, Sharjah, and the Northern Emirates. Headquartered in Dubai Silicon Oasis, our team handles commercial installations for all business background music setups. Mobilization timelines are outlined clearly during the quotation phase.",
  },
],
};


 
 
export const WifiServicesData = {
  tag: "Speaker Types",  
  heading: "Versatile Speaker Options",
  highlightLast: 2 ,
  subhead:
    "BGM system design incorporates specialized speaker profiles to handle varying ceiling heights and room acoustics.",
 items: [
  {
    image: "/assets/images/bgm-solutions/speaker1.jpeg",
    title: "In-Ceiling Audio Systems",
    description: "Flush-mounted units install cleanly into suspended or plastered ceiling surfaces.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker2.jpeg",
    title: "Surface-Mount Wall Speakers",
    description: "Slim indoor models attach directly to walls where ceiling access is restricted.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker3.jpeg",
    title: "Weatherproof Wall Speakers",
    description: "Sealed wall enclosures provide full-range music across outdoor patios and decks.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker4.jpeg",
    title: "Pendant & Open-Ceiling Loudspeakers",
    description: "Suspended hardware projects audio downward via high, open plenum structures.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker5.jpeg",
    title: "Column & Slim Line-Array Speakers",
    description: "Narrow sound beams reduce echo across tall, hard-surfaced lobby environments.",
  },
  {
    image: "/assets/images/bgm-solutions/speaker6.jpeg",
    title: "Weatherproof & High-Output Horns",
    description: "Durable enclosures carry voice and audio across wide outdoor service areas.",
  },
],
};
export const IndustriesHeaderData = {
  tag: "Who We Support",
  heading: "BGM Solutions \n Adapted to Your Space",
  highlightLast: 4,
  subhead:
    "Unique room acoustics and occupancy patterns decide how each BGM system is laid out on site.",
  data: [
  {
    icon: "HouseHeart",
    title: "Hotels & Resorts",
    description: "Balanced audio streams adjust sound across lobbies, bars, and pools.",
    href: "",
  },
  {
    icon: "Building2",
    title: "Shopping Malls",
    description: "Central amplifier racks power concourses, dining, and parking zones.",
    href: "",
  },
  {
    icon: "ShoppingCart",
    title: "Supermarkets & Hypermarkets",
    description: "Wide-dispersion ceiling units project even sound down high-shelf aisles.",
    href: "",
  },
  {
    icon: "Building",
    title: "Corporate Offices & IT Parks",
    description: "Lobbies play ambient music while open desk spaces remain undisturbed.",
    href: "",
  },
  {
    icon: "Warehouse",
    title: "Showrooms & Galleries",
    description: "Discreet wall speakers integrate seamlessly into tall exhibition spaces.",
    href: "",
  },
  {
    icon: "Hospital",
    title: "Healthcare Facilities",
    description: "Soft music calms waiting areas without bleeding into clinical rooms.",
    href: "",
  },
  {
    icon: "Landmark",
    title: "Theme Parks & Attractions",
    description: "Targeted outdoor and indoor zones run distinct themed music profiles.",
    href: "",
  },
],
industryCTA: {
  title: "Your Environment",
  description: `Trusted by ${portfolioFormatted.clients}+ clients, we can adapt the BGM setups to your venue.`,
  href: "/",
},
};
export const postdevelopmentData = {
  tag: "Deployment Procedure ",
  heading: "BGM System Rollout: \n Executed Across Stages",
  highlightLast: 3,
  subhead:
    "System implementation follows an organized process, aligning hardware rollouts with venue operating schedules.",
 data: [
  {
    number: "01",
    title: "Site Survey",
    description: "Assess ceiling construction, structural access, and room volume on location.",
  },
  {
    number: "02",
    title: "Zone & Coverage Design",
    description: "Map speaker coordinates and zone boundaries directly onto floor CAD layouts.",
  },
  {
    number: "03",
    title: "Equipment Specification",
    description: "Calculate the load capacity to specify matching amp channels and speaker models.",
  },
  {
    number: "04",
    title: "Infrastructure Pre-Wiring",
    description: "Pull plenum-rated speaker wire and Cat6 network runs through open ceiling voids.",
  },
  {
    number: "05",
    title: "Installation & Tuning",
    description: "Mount hardware, set gain staging, and program DSP curves to match ambient SPL.",
  },
  {
    number: "06",
    title: "Handover & Training",
    description: "Save control presets on local touch panels and train the staff in daily operation.",
  },
],
};


