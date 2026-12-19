import { portfolioData } from "@/app/components/common/data";

// Biometric attendance page (/biometric-attendance-solutions-dubai), moved from the CMS as static content.
// Images: the page folder is public/assets/images/biometric-attendance/ (see the file names below).

export const bannerData = {
  tag: "Biometric Attendance Solutions · Dubai, UAE",
  heading: "Every Hour, Accurately Tracked \nBiometric Attendance for Dubai",
  highlightLast: 4,
  description: "Fingerprint, face, iris and voice verification unified into one attendance platform built to stop buddy-punching and put every branch on one clean record, wherever you operate in the UAE. ",
  bannercta: "",
  backgroundImage: "/assets/images/biometric-attendance/banner.jpeg",
  mobbanner: "/assets/images/biometric-attendance/banner.jpeg",
  buttons: [
    {
      text: "Explore the solutions",
      href: "#",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-primary",
      dark: true,
    },
    {
      text: "Talk to an expert",
      href: "#",
      icon: "/assets/images/icons/fullarrow.svg",
      bgButton: "bg-white",
      dark: false,
    },
  ],
  points: [
    {
      value: `${portfolioData.years}+ Years`,
      desc: "UAE Industry Experience",
    },
    {
      value: "Multi Biometric",
      desc: "Verification Methods",
    },
    {
      value: "Multi Location",
      desc: "Attendance Management",
    },
    {
      value: "HR & Payroll ",
      desc: "System Integration ",
    },
  ],
};

export const methodsData = {
  tag: "Biometric Methods",
  heading: "One Solution, \nMultiple Biometric Methods",
  highlightLast: 3,
  subhead: "Choose the biometric method that fits your workplace, from busy entrances to high security locations, based on your specific needs.",
  items: [
    {
      image: "/assets/images/biometric-attendance/method-facial.jpeg",
      imageAlt: "",
      title: "Facial Recognition",
      description: "Contactless capture at the door for shared, high traffic entrances. There is no surface to touch and no card to remember.",
    },
    {
      image: "/assets/images/biometric-attendance/method-fingerprint.jpeg",
      imageAlt: "",
      title: "Fingerprint Recognition",
      description: "A popular choice because it is fast, affordable per user and difficult for someone else to use on your behalf.",
    },
    {
      image: "/assets/images/biometric-attendance/method-iris.jpeg",
      imageAlt: "",
      title: "Iris Recognition",
      description: "Each person has a unique iris pattern that can be read from a short distance. It is ideal for high security sites where accuracy matters.",
    },
    {
      image: "/assets/images/biometric-attendance/method-hand-geometry.jpeg",
      imageAlt: "",
      title: "Hand Geometry Recognition",
      description: "Measures palm size, finger length, and hand shape. It works well in dusty or gloved environments such as warehouses and work sites.",
    },
    {
      image: "/assets/images/biometric-attendance/method-voice.jpeg",
      imageAlt: "",
      title: "Voice Recognition",
      description: "Verifies a person through their voice, including pitch, tone, and speaking pattern. It is useful for authenticating employees who clock in remotely.",
    },
    {
      image: "/assets/images/biometric-attendance/method-retina.jpeg",
      imageAlt: "",
      title: "Retina Recognition",
      description: "Reads the unique blood vessel pattern at the back of the eye. It is non invasive and offers a highly secure form of biometric authentication.",
    },
  ],
};

export const solutionsData = {
  tag: "Solution Capabilities",
  heading: "Everything You \nNeed to Manage Attendance",
  highlightLast: 4,
  subhead: "Explore smart features that make attendance tracking faster, more accurate and easier to manage across teams, locations, and everyday operations.",
  servicesData: [
    {
      icon: "Fingerprint",
      title: "Multiple Biometric Options",
      description: "Choose from fingerprint, facial, iris and other verification methods to suit different workplace needs.",
      featured: false,
      href: "#",
    },
    {
      icon: "Radar",
      title: "Liveness Detection",
      description: "Helps prevent attendance fraud by identifying fake attempts using photos, videos, or artificial fingerprints.",
      featured: false,
      href: "#",
    },
    {
      icon: "Rocket",
      title: "Fast Employee Recognition",
      description: "Quickly verifies employees during clock in, helping reduce queues during busy shift changes.",
      featured: false,
      href: "#",
    },
    {
      icon: "ListChecks",
      title: "Real Time Attendance Tracking",
      description: "Gives managers quick access to attendance records, late arrivals, absences, and working hours.\n",
      featured: false,
      href: "#",
    },
    {
      icon: "CircleDollarSign",
      title: "Payroll and HR Integration",
      description: "Connects attendance data with HR and payroll systems to reduce manual work and improve accuracy.\n",
      featured: false,
      href: "#",
    },
    {
      icon: "UserCheck",
      title: "Offline Attendance Recording",
      description: "Keeps recording attendance even when the internet is unavailable and syncs the data once connectivity returns.",
      featured: false,
      href: "#",
    },
  ],
};

export const processData = {
  tag: "How We Deliver Your Solution",
  heading: "From Site Survey \nto First Payroll Run",
  highlightLast: 4,
  subhead: "We size the deployment to your workforce and locations, fit it to your existing payroll, and stay on for the life of the system.",
  data: [
    {
      number: "01",
      title: "Consult",
      description: "Review headcount, branches, shift patterns, and whichever HR or payroll system attendance needs to feed.",
    },
    {
      number: "02",
      title: "Design",
      description: "Choose the credential mix per site, map device placement, and draft the attendance and leave policies to enforce.",
    },
    {
      number: "03",
      title: "Install",
      description: "Mount and network the devices, connect them to the cloud or an on-premises server, and enroll every employee.",
    },
    {
      number: "04",
      title: "Test",
      description: "Run a live pilot across a full pay cycle to confirm match accuracy and payroll integration before go-live.",
    },
    {
      number: "05",
      title: "Support",
      description: "Ongoing calibration, firmware updates, and a technical team on call as headcount and branches grow.",
    },
  ],
};

export const benefitsData = {
  tag: "Benefits",
  heading: "What Changes \nOnce Buddy-Punching Stops",
  highlightLast: 3,
  subhead: "The right system keeps attendance simple and accurate, reducing disputes while giving organizations clearer records and less administrative work.",
  servicesData: [
    {
      icon: "ShieldPlus",
      title: "Fraud Proof Records",
      description: "A credential cannot be easily shared with a colleague, helping ensure each clock in is linked to the right employee.",
      href: "#",
      featured: false,
    },
    {
      icon: "Rocket",
      title: "Faster Payroll Close",
      description: "Hours, overtime and leave can flow directly into payroll, reducing the need for manual timesheet checks.",
      href: "#",
      featured: false,
    },
    {
      icon: "BookCheck",
      title: "One Policy, Every Branch",
      description: "Set common rules for late arrivals, shifts and absences and apply them consistently across all locations.",
      href: "#",
      featured: false,
    },
    {
      icon: "HandCoins",
      title: "Cost Flexibility",
      description: "Choose cloud, on premises or hybrid hosting based on your budget, IT setup and business needs.",
      href: "#",
      featured: false,
    },
    {
      icon: "ShieldCheck",
      title: "Better Data Security",
      description: "Secure biometric data with encryption and controlled access to help protect sensitive employee information.",
      href: "#",
      featured: false,
    },
    {
      icon: "Scaling",
      title: "Scalable Investment",
      description: "Add more devices, locations or employees as your organization grows without having to replace the entire system.",
      href: "#",
      featured: false,
    },
  ],
};

export const industriesData = {
  tag: "Use Case",
  heading: "Built Around \nHow Each Industry Works",
  highlightLast: 4,
  subhead: "Attendance solutions configured around the workforce, shifts and operating needs of different industries and locations.",
  data: [
    {
      icon: "GraduationCap", // Schools
      title: "Schools",
      description: "Track staff and student attendance together, with parent notifications on arrival.",
      href: "",
    },
    {
      icon: "Hospital", // Hospitals & Clinics
      title: "Hospitals & Clinics",
      description: "Contactless face verification keeps hygiene standards intact on clinical floors.",
      href: "",
    },
    {
      icon: "Landmark", // Government & Banks
      title: "Government & Banks",
      description: "High-security credentials and full audit trails for regulated environments.\n",
      href: "",
    },
    {
      icon: "Hotel", // Hotels & Hospitality
      title: "Hotels & Hospitality",
      description: "Flexible shift management for round-the-clock, rotating-roster operations.\n",
      href: "",
    },
    {
      icon: "Factory", // Manufacturing & Construction
      title: "Manufacturing & Construction",
      description: "Rugged devices and hand-geometry options that hold up to gloves and dust.\n",
      href: "",
    },
    {
      icon: "Store", // Multi-Branch Retail
      title: "Multi-Branch Retail",
      description: "One dashboard for every outlet, so head office sees attendance across the chain in real time.",
      href: "",
    },
    {
      icon: "Building2", // Corporate Offices
      title: "Corporate Offices",
      description: "Integrates with existing HRMS and ERP tools for a single employee record.\n",
      href: "",
    },
  ],
  industryCTA: {
    title: "Your Environment",
    description: "Share your workforce details to plan the right attendance solution.",
    href: "#",
  },
};

export const whyChooseUsData = {
  tag: "Why GS IT",
  heading: "Built Around Your \nWorkforce and Locations",
  highlightLast: 3,
  subhead: `With ${portfolioData.years}+ years of UAE experience, GS IT provides dependable attendance solutions that fit your workforce, simplify operations, improve accuracy, and support long term business growth.`,
  points: [
    {
      title: "Multi Credential by Design",
      description: "Choose the right biometric combination for each location, workforce and security needs.",
    },
    {
      title: "Cloud or On Premises",
      description: "Run your system in the cloud or on site, whichever works best.",
    },
    {
      title: "Local Expertise",
      description: "Solutions planned around UAE buildings, connectivity, workforce needs and local requirements.",
    },
    {
      title: "Transparent Pricing",
      description: "Know your costs upfront, with no unexpected charges added later on.",
    },
    {
      title: "Real Payroll Integration",
      description: "Connect attendance directly with HRMS, ERP and payroll systems for easier processing.",
    },
    {
      title: "Dedicated Technical Support",
      description: "Get ongoing help with device setup, updates, calibration and everyday technical issues.",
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
    src: "/assets/images/biometric-attendance/partner-suprema.svg",
    alt: "",
  },
  {
    src: "/assets/images/biometric-attendance/partner-2n.svg",
    alt: "",
  },
  {
    src: "/assets/images/biometric-attendance/partner-zkteco.svg",
    alt: "",
  },
  {
    src: "/assets/images/biometric-attendance/partner-anviz.svg",
    alt: "",
  },
  {
    src: "/assets/images/biometric-attendance/partner-essl.svg",
    alt: "",
  },
];

export const recomData = {
  backgroundImage: "/assets/images/biometric-attendance/cta-banner.jpeg",
  mobbanner: "/assets/images/biometric-attendance/cta-banner.jpeg",
  tag: "",
  heading: "Ready to Simplify Attendance \nManagement?",
  highlightLast: 6,
  description: "Partner with GS IT for biometric attendance solutions built around your workforce, branches, budget, and timeline.",
  cta: "Get Consultation",
  points: [],
};

export const faqHeaderData = {
  tag: "Faqs",
  heading: "Frequently Asked Questions ",
  highlightLast: 3,
  faqData: [
    {
      question: "What are biometric attendance solutions? ",
      answer: "Biometric attendance solutions use unique physical traits such as fingerprints, facial features, iris patterns or voice to verify employees and record attendance accurately. ",
    },
    {
      question: "What are the benefits of biometric attendance solutions? ",
      answer: "They improve attendance accuracy, reduce proxy punching, simplify administration and provide reliable working hour records for payroll, workforce planning and employee management. ",
    },
    {
      question: "How do biometric attendance solutions work? ",
      answer: "Employees register their biometric details, which are securely stored as digital templates. During clock in, captured data is compared and attendance is recorded. ",
    },
    {
      question: "Which industries can use biometric attendance solutions? ",
      answer: "Biometric attendance solutions support offices, schools, hospitals, banks, hotels, manufacturing, construction, government organizations and retail businesses with different workforce and attendance requirements. ",
    },
    {
      question: "Can biometric attendance solutions support remote employees? ",
      answer: "Yes, cloud based solutions can support remote and hybrid employees through approved mobile verification methods, allowing attendance records to remain accessible across locations. ",
    },
    {
      question: "How can I implement biometric attendance solutions in Dubai? ",
      answer: "\n\nGS IT reviews your workforce, locations, shifts and existing systems before recommending, configuring, installing and integrating a biometric attendance solution suited to your requirements. ",
    },
    {
      question: "Can biometric attendance solutions integrate with HR and payroll software? ",
      answer: "Yes, biometric attendance solutions can connect with HRMS, ERP and payroll platforms, allowing attendance data to synchronize automatically and reducing manual processing and errors. ",
    },
    {
      question: " Can biometric attendance solutions support multiple locations? ",
      answer: "\n\nYes, scalable solutions can manage employees and devices across multiple branches through centralized administration, giving businesses consistent attendance policies and visibility across different locations. ",
    },
    {
      question: "Which biometric method is best for my business? ",
      answer: "The right method depends on your workforce, location, security requirements and operating conditions. GS IT can recommend fingerprint, facial, iris or other options.  ",
    },
    {
      question: "How does GS IT support biometric attendance solutions? ",
      answer: "GS IT provides installation, configuration, calibration, updates and ongoing technical support to help businesses maintain accurate attendance tracking as their workforce and locations grow. ",
    },
  ],
};
