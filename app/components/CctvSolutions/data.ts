// CCTV Solutions page (/cctv-solutions) content, used by Index.tsx and the page route (metadata and FAQ schema)
const data = {
  bannerData: {
    tag: "CCTV solutions provider · Dubai & UAE",
    heading: "CCTV Company in Dubai for\n Commercial & Residential Sites",
    highlightLast: 4,
    description: "GS IT designs, supplies and installs CCTV systems across the UAE, with camera coverage and recording planned for your site. We also manage SIRA compliance for regulated facilities in Dubai.",
    backgroundImage: "/assets/images/cctv-solutions/banner.jpg",
    mobbanner: "/assets/images/cctv-solutions/mob-banner.jpg",
    backgroundImageAlt: "Outdoor CCTV cameras mounted on a pole",
    buttons: [
      {
        text: "See solutions by environment",
        icon: "ArrowRight",
        bgButton: "bg-primary",
        dark: true,
        href: "#environments",
        hideUrl: true,
      },
      {
        text: "Get a quote",
        icon: "ArrowRight",
        bgButton: "bg-white",
        dark: false,
        href: "#contact",
        hideUrl: true,
      },
    ],
    points: [
      {
        value: "{years}+ years",
        desc: "Delivering security systems in the UAE",
      },
      {
        value: "SIRA",
        desc: "Compliance support in Dubai",
      },
      {
        value: "{clients_formatted}+",
        desc: "UAE businesses served",
      },
      {
        value: "One partner",
        desc: "Cameras, network and access control",
      },
    ],
  },
  solutionData: {
    tag: "The Solution",
    heading: "Integrated CCTV systems\n for complete site visibility",
    highlightLast: 4,
    subhead: "Cameras, recording, network and software work best when they are planned together. GS IT designs them as one CCTV system, giving your team clear footage that is stored for the right period and easy to find after an incident.",
    image: "/assets/images/cctv-solutions/solution.jpg",
    imageAlt: "Sample office floor plan with three cameras and their coverage over the reception, open office and server room",
    imageCard: {
      label: "Sample camera layout",
      chip: "Illustrative example",
    },
    items: [
      {
        title: "Survey & Design",
        subtitle: "For the Right Camera Placement",
        description: "Site walk, risk zones and a coverage plan that shows what every camera sees.",
      },
      {
        title: "Cameras",
        subtitle: "Matched to Each Zone",
        description: "Bullet, dome, PTZ, ANPR, thermal and multi-sensor, chosen by distance, light and detail needed.",
      },
      {
        title: "Recording & Storage",
        subtitle: "Sized to Your Retention",
        description: "NVRs and storage planned for the days of footage you must keep, with failover where it matters.",
      },
      {
        title: "VMS, Network & Integration",
        subtitle: "One View of Every Site",
        description: "Video management, a secure camera network and links to access control, intercom and alarms.",
      },
    ],
  },
  environmentData: {
    tag: "Solutions by environment",
    heading: "Every site is different.\n We design for yours.",
    highlightLast: 4,
    subhead: "Risks, lighting and privacy needs vary by building type. Select your environment to see typical coverage areas and suitable cameras.",
    items: [
      {
        id: "commercial",
        tab: "Commercial Buildings",
        label: "Multi-tenant towers and business centers",
        title: "Commercial Building CCTV",
        description: "Shared lobbies, busy car parks and many tenants make commercial buildings hard to cover evenly. We design one system for the whole building, monitored from your security room.",
        points: [
          "Lobbies, reception and lift cars",
          "Car park ramps and entries with ANPR",
          "Loading docks and service corridors",
          "Roof, plant rooms and perimeter",
        ],
        cameras: [
          "Dome",
          "Bullet",
          "ANPR",
          "PTZ",
        ],
        note: "A central VMS gives the security room live and recorded views across the building.",
        button: {
          text: "Explore commercial building CCTV",
          shortText: "Explore commercial CCTV",
          href: "/commercial-building-cctv-surveillance-system",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-commercial.webp",
        imageAlt: "Modern commercial office buildings",
      },
      {
        id: "offices",
        tab: "Corporate Offices",
        label: "Single floors to multi-site headquarters",
        title: "Office CCTV",
        description: "Offices need protection at the edges: who comes in, who reaches the server room, what leaves the building. We cover those points and keep cameras focused on entrances and shared areas.",
        points: [
          "Main entrance and reception",
          "Server, comms and records rooms",
          "Emergency exits and stairwells",
          "Asset stores and shared areas",
        ],
        cameras: [
          "Dome",
          "Fisheye",
          "Bullet",
        ],
        note: "Linked with access control, so every door event comes with video.",
        button: {
          text: "Explore office CCTV",
          href: "/office-cctv-installation-dubai",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-offices.webp",
        imageAlt: "Open-plan corporate office",
      },
      {
        id: "retail",
        tab: "Retail Stores",
        label: "Single stores to multi-branch chains",
        title: "Retail Store CCTV",
        description: "Shrinkage happens at the till, the high-value shelf and the back door. Cameras monitor those points in enough detail to help settle disputes, and head office can view every branch.",
        points: [
          "Tills and POS, with clear views of transactions",
          "High-value shelves and display cases",
          "Stockrooms and back-of-house doors",
          "Store entrance, framed for faces",
        ],
        cameras: [
          "Fisheye",
          "Dome",
          "Bullet",
        ],
        note: "People counting and heat mapping available to show footfall and busy zones.",
        button: {
          text: "Explore retail CCTV",
          href: "/retail-store-cctv-solutions-dubai",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-retail.webp",
        imageAlt: "Retail checkout counter",
      },
      {
        id: "warehouses",
        tab: "Warehouses",
        label: "Logistics, storage and industrial sites",
        title: "Warehouse CCTV",
        description: "Large floors, high racking and 24-hour operations need long-range cameras and clear night coverage. We cover goods from the gate to the rack and back out again.",
        points: [
          "Loading bays and dock doors",
          "Racking aisles and pick zones",
          "Yard, gate and vehicle entry with ANPR",
          "Perimeter fence, day and night",
        ],
        cameras: [
          "Bullet",
          "PTZ",
          "ANPR",
          "Thermal",
        ],
        note: "Footage from loading bays tied to vehicle records, so a missing pallet is quick to trace.",
        button: {
          text: "Explore warehouse CCTV",
          href: "/warehouse-cctv-surveillance-system",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-warehouses.webp",
        imageAlt: "Warehouse racking and floor",
      },
      {
        id: "residential",
        tab: "Residential Buildings",
        label: "Apartment buildings and gated communities",
        title: "Residential Building CCTV",
        description: "Residents expect safety without being watched. Coverage focuses on entrances, parking and shared amenities, and keeps cameras away from private spaces.",
        points: [
          "Building entrances and lobbies",
          "Car parks with ANPR at entry",
          "Lifts, corridors and stairwells",
          "Pool, gym and common areas",
        ],
        cameras: [
          "Dome",
          "Bullet",
          "ANPR",
        ],
        note: "Building management views every block from one platform.",
        button: {
          text: "Explore residential CCTV",
          href: "/residential-building-cctv-system",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-residential.webp",
        imageAlt: "Residential apartment buildings",
      },
      {
        id: "healthcare",
        tab: "Hospitals & Clinics",
        label: "Hospitals, clinics and pharmacies",
        title: "Hospital CCTV",
        description: "Healthcare sites must protect patients, staff and medicines without recording where privacy matters most. The design prioritizes entrances, pharmacies and restricted zones, and keeps cameras out of treatment areas.",
        points: [
          "Entrances, emergency and reception",
          "Pharmacies and medicine stores",
          "Restricted zones and records rooms",
          "Car parks and ambulance bays",
        ],
        cameras: [
          "Dome",
          "Bullet",
          "Fisheye",
          "ANPR",
        ],
        note: "Regulated healthcare facilities in Dubai receive a system designed to SIRA requirements.",
        button: {
          text: "Explore hospital CCTV",
          href: "/hospital-cctv-camera-system",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-healthcare.webp",
        imageAlt: "Patients waiting in a healthcare reception area",
      },
      {
        id: "education",
        tab: "Educational Institutions",
        label: "Schools, colleges and universities",
        title: "School & Campus CCTV",
        description: "Campuses need to know who comes through the gate and keep students safe, without watching classrooms. Key coverage areas include entry points, corridors and outdoor grounds.",
        points: [
          "Gates, entrances and visitor reception",
          "Corridors, stairwells and common areas",
          "Playgrounds, sports areas and grounds",
          "Bus bays and car parks",
        ],
        cameras: [
          "Dome",
          "Bullet",
          "PTZ",
          "ANPR",
        ],
        note: "Footage access is limited to staff approved by the school.",
        button: {
          text: "Explore school CCTV",
          href: "/cctv-for-schools-and-educational-institutions",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-education.webp",
        imageAlt: "Students working on a laptop in a school library",
      },
      {
        id: "hospitality",
        tab: "Hotels & Restaurants",
        label: "Hotels, restaurants, resorts and serviced apartments",
        title: "Hotel CCTV",
        description: "Front desks, guest entrances and service areas all need clear monitoring without intruding on guests. Our hotel CCTV designs protect guest privacy and, for properties in Dubai, meet SIRA approval requirements.",
        points: [
          "Front desk and lobby",
          "Guest entrances and lift lobbies",
          "Back-of-house and vendor entry",
          "Car park and drop-off",
        ],
        cameras: [
          "Dome",
          "Fisheye",
          "Bullet",
          "ANPR",
        ],
        note: "SIRA drawings, submission and inspection support for hotels in Dubai.",
        button: {
          text: "Explore hotel CCTV",
          href: "/hotel-cctv-system-for-hospitality",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-hospitality.webp",
        imageAlt: "Hotel reception desk with guests",
      },
      {
        id: "outdoor",
        tab: "Outdoor & Perimeter",
        label: "Perimeters, gates and open ground",
        title: "Outdoor CCTV",
        description: "Outdoor cameras face heat, dust, glare and darkness. We choose housings, mounts and camera types for those conditions, so coverage holds at night and in summer.",
        points: [
          "Fence lines and boundary walls",
          "Gates and vehicle entries",
          "Open yards and parking",
          "Building facades and roofs",
        ],
        cameras: [
          "Bullet",
          "PTZ",
          "Thermal",
          "ANPR",
        ],
        note: "Intrusion zones and line crossing raise alerts before someone reaches the building.",
        button: {
          text: "Explore outdoor CCTV",
          href: "/outdoor-cctv-camera-setup-dubai",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-outdoor.webp",
        imageAlt: "Outdoor CCTV camera on a building corner",
      },
      {
        id: "temporary",
        tab: "Temporary Sites",
        label: "Construction sites, exhibitions and events",
        title: "Temporary Site CCTV",
        description: "Construction projects and events need coverage at short notice, often on sites that keep changing. We plan systems that install quickly, adapt to layout changes and are simple to remove.",
        points: [
          "Site gates and vehicle entry",
          "Material stores and plant",
          "Perimeter hoarding and fences",
          "Event entrances and high-value displays",
        ],
        cameras: [
          "Bullet",
          "PTZ",
          "Thermal",
        ],
        note: "Remote viewing lets project managers check the site out of hours.",
        button: {
          text: "Explore temporary site CCTV",
          href: "/temporary-site-surveillance-cctv",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-temporary.webp",
        imageAlt: "Construction site with cranes",
      },
      {
        id: "homes",
        tab: "Villas & Homes",
        label: "Villas and private residences",
        title: "Home CCTV",
        description: "At home you want to see who is at the gate and know the property is secure when you travel. We install a discreet system you can check from your phone.",
        points: [
          "Gate and driveway",
          "Front door and deliveries",
          "Garden, pool and back entrances",
          "Garage and parking",
        ],
        cameras: [
          "Bullet",
          "Dome",
        ],
        note: "Live and recorded video on your phone, with access for family members you choose.",
        button: {
          text: "Explore home CCTV",
          href: "/home-cctv-camera",
        },
        image: "/assets/images/cctv-solutions/environments/cctv-homes.webp",
        imageAlt: "Delivery at a villa front door",
      },
    ],
    footer: {
      text: "Site not listed here?",
      link: {
        text: "Tell us about it",
        href: "#contact",
      },
      after: "and we will design coverage around how it is used.",
    },
  },
  cameraRange: {
    tag: "Camera range",
    heading: "Selected for distance,\n light & detail",
    highlightLast: 3,
    subhead: "We select cameras by the detail they must capture, including faces at entrances, number plates at gates and movement along dark perimeters.",
    types: [
      {
        title: "Bullet",
        description: "Entrances, facades, car parks",
        image: "/assets/images/cctv-solutions/bullet.webp",
        alt: "Bullet CCTV camera",
        width: 86,
      },
      {
        title: "Dome",
        description: "Lobbies, corridors, offices",
        image: "/assets/images/cctv-solutions/dome.webp",
        alt: "Dome CCTV camera with infrared LEDs",
        width: 74,
      },
      {
        title: "PTZ",
        description: "Yards and large open areas",
        image: "/assets/images/cctv-solutions/ptz.webp",
        alt: "Wall-mounted PTZ surveillance camera",
        width: 65,
      },
      {
        title: "ANPR",
        description: "Gates, barriers, basements",
        image: "/assets/images/cctv-solutions/anpr.webp",
        alt: "Number plate recognition camera with infrared illumination",
        width: 116,
      },
      {
        title: "Thermal",
        description: "Perimeters and unlit areas",
        image: "/assets/images/cctv-solutions/thermal.webp",
        alt: "Dual-sensor thermal surveillance camera",
        width: 120,
      },
      {
        title: "Fisheye & Multi-Sensor",
        description: "Retail floors, halls, junctions",
        image: "/assets/images/cctv-solutions/fisheye.webp",
        alt: "Ceiling-mounted fisheye surveillance camera",
        width: 96,
      },
    ],
    detail: {
      title: "The Right Level of Detail for Each View",
      description: "Resolution alone does not show how much detail a camera captures at a distance. We design views to detail levels from the international standard IEC 62676-4:2025, measured in pixels per meter at the target.",
      levels: [
        {
          value: "40 px/m",
          title: "Outline",
          description: "Detect movement in open yards.",
        },
        {
          value: "80 px/m",
          title: "Discern",
          description: "See clothing and actions in car parks.",
        },
        {
          value: "125 px/m",
          title: "Perceive",
          description: "Recognize familiar people in lobbies.",
        },
        {
          value: "500 px/m",
          title: "Validate",
          description: "Identify faces at doors and tills.",
        },
      ],
    },
  },
  beyondCamera: {
    tag: "Monitoring & analytics",
    heading: "Footage your team\n can find & act on",
    highlightLast: 4,
    subhead: "The right software helps your team find footage quickly, respond to alerts early and manage multiple sites through one platform.",
    features: [
      {
        icon: "SquarePlay",
        title: "Central Video Management",
        description: "One VMS for every camera, building and branch, with role-based access for security, facilities and management.",
        outcome: "Every site, one screen.",
      },
      {
        icon: "Database",
        title: "Resilient Recording",
        description: "Redundant storage and backup power help critical recorders keep recording through disk faults and short outages.",
        outcome: "Footage available for review.",
      },
      {
        icon: "ChartNoAxesCombined",
        title: "Video Analytics",
        description: "Line crossing, intrusion zones, people counting and heat mapping, configured to the alerts your team will act on.",
        outcome: "Faster attention to important events.",
      },
      {
        icon: "CarFront",
        title: "Vehicle Recognition",
        description: "ANPR at gates and car parks, logged and searchable, and linkable to barriers and visitor lists.",
        outcome: "Searchable records of detected vehicles.",
      },
      {
        icon: "HouseWifi",
        title: "Secure Remote Viewing",
        description: "Live and recorded video on desktop and mobile, set up with named users and controlled permissions.",
        outcome: "Check any site from anywhere.",
      },
      {
        icon: "ShieldCheck",
        title: "Integrated Security",
        description: "CCTV linked to {{access control}}, intercom and alarm events, so a door alarm opens the right camera.",
        link: "/elv-company-in-dubai",
        outcome: "Events and video in one place.",
      },
    ],
    aiAddons: {
      title: "AI add-ons",
      items: [
        {
          title: "Person & Vehicle Detection",
          description: "Helps reduce false alerts caused by shadows, animals and moving trees.",
        },
        {
          title: "Smart Video Search",
          description: "Find clips by person, vehicle or event.",
        },
        {
          title: "Queue Monitoring",
          description: "Flags queues longer than a set length.",
        },
        {
          title: "Loitering Detection",
          description: "Flags people who stay too long in an area.",
        },
      ],
      note: "Availability depends on the cameras and video management software chosen for your site.",
    },
    partners: {
      title: "Technology Partners",
      items: [
        {
          name: "Dahua",
          logo: "/assets/images/cctv-solutions/partners/dahua.svg",
        },
        {
          name: "Hanwha Vision",
          logo: "/assets/images/cctv-solutions/partners/partner-hanwha-vision.svg",
        },
        {
          name: "Axis Communications",
          logo: "/assets/images/cctv-solutions/partners/partner-axis.svg",
        },
        {
          name: "avigilon",
          logo: "/assets/images/cctv-solutions/partners/avigilon.svg",
        },
        {
          name: "hikvision",
          logo: "/assets/images/cctv-solutions/partners/hikvision-logo.svg",
        },
        {
          name: "Bosch",
          logo: "/assets/images/cctv-solutions/partners/partner-bosch.svg",
        },
        {
          name: "Pelco",
          logo: "/assets/images/cctv-solutions/partners/partner-pelco.svg",
        },
        {
          name: "Milestone Systems",
          logo: "/assets/images/cctv-solutions/partners/partner-milestone-systems.svg",
        },
      ],
    },
    platform: {
      title: "How We Choose Your Platform",
      items: [
        {
          title: "Regulatory Compliance",
          description: "For regulated sites in Dubai, we shortlist only models on SIRA's approved list.",
        },
        {
          title: "System Scale",
          description: "A single site may need only a recorder. Several buildings or branches need a central VMS.",
        },
        {
          title: "Product Lifespan",
          description: "We compare firmware support, security record, spare-part availability and price.",
        },
      ],
      note: "We work across several brands and recommend equipment that suits your site.",
    },
  },
  elvBand: {
    text: "Part of our",
    link: {
      text: "ELV services in Dubai",
      href: "/elv-company-in-dubai",
    },
    chips: [
      {
        text: "CCTV",
      },
      {
        text: "Access control",
      },
      {
        text: "Intercom",
      },
      {
        text: "CCTV cabling",
        href: "/structured-cabling-company",
      },
    ],
  },
  securityPrivacy: {
    tag: "Security & privacy",
    heading: "Protected to the same\n standard as your servers",
    highlightLast: 4,
    subhead: "Network cameras need the same protection as other business systems. Our cybersecurity specialists help secure device access, network connections and recorded footage.",
    columns: [
      {
        title: "Cybersecurity",
        items: [
          {
            title: "Separate camera network:",
            description: "Cameras sit on their own VLAN, isolated from your office systems.",
          },
          {
            title: "No default passwords:",
            description: "Unique credentials on every device, handed over to you.",
          },
          {
            title: "Firmware updated at commissioning:",
            description: "Known vulnerabilities are patched before the system goes live.",
          },
          {
            title: "Controlled remote access:",
            description: "Named users, set permissions, and no open ports to the internet.",
          },
        ],
      },
      {
        title: "Privacy",
        items: [
          {
            title: "Privacy masking:",
            description: "Windows, neighboring property and private areas blocked out of view.",
          },
          {
            title: "Audio off by default:",
            description: "Recording audio is restricted in Dubai, so it stays disabled unless authorized.",
          },
          {
            title: "Access by role:",
            description: "Security, facilities and management each see only what they need.",
          },
          {
            title: "Defined retention:",
            description: "Footage kept for the period you need, then overwritten.",
          },
        ],
      },
    ],
  },
  siraBand: {
    tag: "SIRA regulated sites",
    heading: "Need SIRA approval?\n We handle it end to end.",
    highlightLast: 6,
    subhead: "Many hotels, hospitals, malls and warehouses in Dubai need SIRA-compliant CCTV. Check out our SIRA CCTV services to learn more about who needs approval, how certification works and which technical standards apply.",
    button: {
      text: "SIRA approved CCTV company in Dubai",
      shortText: "SIRA approved CCTV",
      href: "/sira-approved-cctv-company-dubai",
    },
  },
  upgrade: {
    tag: "Already have CCTV?",
    heading: "Modernize your system\n without starting over",
    highlightLast: 3,
    subhead: "A full replacement is not always necessary. We assess your existing system and direct the budget to the areas that need improvement.",
    button: {
      text: "Get a quote",
      href: "#contact",
    },
    steps: [
      {
        title: "Audit",
        description: "We check every camera, recorder and cable run against what you need today.",
      },
      {
        title: "Retain",
        description: "Cabling, mounts and cameras that still meet the brief stay in place.",
      },
      {
        title: "Replace in Stages",
        description: "Weak views and old recorders are upgraded first. Analog systems can move to IP step by step, with recording kept running.",
      },
    ],
  },
  whatWeFix: {
    tag: "What we fix",
    heading: "The CCTV gaps that surface\n during an incident review",
    highlightLast: 4,
    subhead: "CCTV problems often begin with design gaps that go unnoticed until footage is needed. We identify these risks early and address them in the system design.",
    headers: {
      problem: "The problem",
      solution: "How we solve it",
    },
    rows: [
      {
        problem: {
          title: "Blind spots where incidents happen",
          description: "Cameras were placed for easy cabling, leaving doors, tills and loading bays between views.",
        },
        solution: {
          title: "Coverage planned zone by zone",
          description: "Every critical point is mapped and assigned a camera before anything is mounted.",
        },
      },
      {
        problem: {
          title: "Footage too poor to identify anyone",
          description: "Wide shots, backlit entrances and dark car parks give you shapes, not faces or plates.",
        },
        solution: {
          title: "Detail specified per camera",
          description: "We set the detail each view must deliver, then choose resolution, lens and low-light performance to match.",
        },
      },
      {
        problem: {
          title: "Recordings missing when you look",
          description: "Storage fills early, or recorders stop working without alerting anyone, and the gap goes unnoticed.",
        },
        solution: {
          title: "Retention and resilience by design",
          description: "We size storage to your retention period and add health alerts and redundancy for critical recorders.",
        },
      },
      {
        problem: {
          title: "Internal theft or misconduct",
          description: "Losses at the till, in the stockroom or after hours, with no clear record of who was there.",
        },
        solution: {
          title: "Cameras on the points that matter",
          description: "Cameras cover cash points, stock areas and restricted rooms, and footage exports are limited to approved users.",
        },
      },
      {
        problem: {
          title: "Power cuts that stop recording",
          description: "A short outage switches recorders and switches off, leaving a gap exactly when something happens.",
        },
        solution: {
          title: "UPS on the recording chain",
          description: "Recorders and network switches connected to UPS backup, so short interruptions do not stop recording.",
        },
      },
      {
        problem: {
          title: "Too many apps, no single view",
          description: "Each building or branch runs its own recorder, login and app. Managers have no central view.",
        },
        solution: {
          title: "Centralized site management",
          description: "A central VMS brings all cameras, users and alerts together, giving managers easier oversight of each site.",
        },
      },
    ],
  },
  quoteFactors: {
    tag: "Your quote",
    heading: "What shapes\n your CCTV quote.",
    highlightLast: 3,
    subhead: "Camera count is only one part of the cost. Our site survey records the technical and regulatory factors that influence your proposal.",
    items: [
      {
        title: "Number \nof Views",
        description: "Determined by the areas and entry points you need to monitor.",
      },
      {
        title: "Detail \nLevel",
        description: "Identifying faces at a door needs more resolution or a tighter lens than watching a car park.",
      },
      {
        title: "Retention \nPeriod",
        description: "Keeping 90 days of footage needs about three times the storage of 30 days.",
      },
      {
        title: "Cabling \n& Distances",
        description: "Long runs, ceiling access and outdoor routes add materials and labor.",
      },
      {
        title: "Software \n& Analytics",
        description: "VMS licenses, ANPR and analytics are priced per camera or per feature.",
      },
      {
        title: "Regulatory \nRequirements",
        description: "SIRA approval, equipment and inspections affect regulated Dubai sites.",
      },
    ],
    note: "Every proposal is itemised by these factors, so you can compare it line by line with any other quote.",
  },
  delivery: {
    tag: "How we deliver",
    heading: "From site survey\n to handover.",
    highlightLast: 2,
    subhead: "You review and approve a clear output at each stage, which keeps the design, installation and final system aligned.",
    items: [
      {
        title: "Site Survey",
        description: "We walk the site, map risk zones and note lighting, distances and cable routes.",
      },
      {
        title: "Design & Proposal",
        description: "Camera layout, coverage plan and storage sizing, shared as drawings for your approval.",
      },
      {
        title: "Supply",
        description: "Cameras, recorders, VMS licenses and network hardware from our technology partners.",
      },
      {
        title: "Cabling & Installation",
        description: "We lay and Fluke test cabling to ANSI/TIA standards, and mount and align the cameras.",
      },
      {
        title: "Configuration & Integration",
        description: "We set up recording, analytics, access and remote viewing, and link related systems.",
      },
      {
        title: "Testing & Handover",
        description: "Our engineers check views against the design, hand over documents and train your team.",
      },
    ],
    note: "Each stage is run by the specialists for that stage: design engineers, installation crews and system configuration engineers, under one project lead.",
    timeline: {
      title: "Project timeline factors",
      items: [
        {
          title: "Building Size",
          description: "Floors, area and the number of zones to cover.",
        },
        {
          title: "Building Type",
          description: "An occupied office, a live warehouse and a new fit-out each need different access and sequencing.",
        },
        {
          title: "Camera Quantity",
          description: "Set by coverage needs and SIRA's facility rules for regulated sites in Dubai.",
        },
        {
          title: "Regulatory Review",
          description: "SIRA approval and inspection add time to regulated projects in Dubai.",
        },
      ],
      note: "Your proposal includes a project schedule based on the survey, with a planned handover date for your team. We can phase installation or work after hours where your operations need it.",
    },
  },
  handover: {
    tag: "Handover",
    heading: "Full documentation,\n training & system ownership",
    highlightLast: 3,
    subhead: "The system belongs to your team at handover, and the documentation gives them and any future engineer a clear record of it.",
    tested: {
      title: "Tested with You Before Sign-Off",
      items: [
        "Live view of every camera reviewed together",
        "A recording found and a clip exported by your team",
        "Remote viewing tested on an authorized phone",
        "Handover record signed with camera locations and test results",
      ],
    },
    deliverables: [
      {
        title: "As-built drawings:",
        description: "Final camera positions and cable routes.",
      },
      {
        title: "Camera schedule:",
        description: "Each camera's location, view, detail level and retention.",
      },
      {
        title: "Admin credentials:",
        description: "Full ownership transferred to your team.",
      },
      {
        title: "Configuration backup:",
        description: "Allows faster restoration after a failure.",
      },
      {
        title: "User training:",
        description: "Your team learns to search, export and share footage.",
      },
      {
        title: "Test report:",
        description: "Recorded results for each camera and system function.",
      },
    ],
    amc: {
      title: "CCTV AMC",
      description: "Starts at handover, alongside the warranty. Preventive visits, firmware updates, cleaning and repairs under one annual contract, with remote response within 0–10 minutes.",
      button: {
        text: "View CCTV AMC services",
        shortText: "View CCTV AMC",
        href: "/cctv-amc-services-dubai",
      },
    },
  },
  projects: {
    tag: "Recent projects",
    heading: "CCTV delivered for\n warehouses, hotels & retail",
    highlightLast: 4,
    subhead: "GS IT has completed 120+ CCTV projects across the UAE for single stores and multi-building sites, including SIRA-regulated facilities in Dubai.",
    items: [
      {
        category: "Warehouse & logistics",
        title: "A Logistics Company",
        scope: "48 cameras · ANPR at gate · thermal perimeter · 31 days retention",
        result: "Stock disputes traced to the loading bay in minutes, with gate movements and perimeter events centrally searchable.",
        image: "/assets/images/cctv-solutions/warehouse-logistics.jpg",
        imageAlt: "Logistics warehouse with racking and pallets",
      },
      {
        category: "Hotel · SIRA approved",
        title: "A Hospitality Group",
        scope: "64 cameras · SPC to NOC · VideoGuard · central VMS",
        result: "Security plan certified and SIRA inspection passed first time, with VideoGuard connectivity and central VMS handover.",
        image: "/assets/images/cctv-solutions/sira-approved.jpg",
        imageAlt: "Hotel reception desk with guests checking in",
      },
      {
        category: "Retail chain",
        title: "A Retail Chain",
        scope: "12 stores · 180 cameras · one VMS for head office",
        result: "Head office can view footage from all 12 stores, manage access by role and review incidents centrally through one VMS.",
        image: "/assets/images/cctv-solutions/retail-chain.jpg",
        imageAlt: "Glass-fronted retail store on a shopping street",
      },
    ],
  },
  whyUs: {
    tag: "Why GS IT",
    heading: "CCTV backed by network\n & cybersecurity specialists",
    highlightLast: 3,
    subhead: "GS IT also manages the network, access control and IT systems connected to your cameras, giving you one point of contact for the complete setup.",
    features: [
      {
        icon: "ShieldCheck",
        title: "SIRA Approved",
        description: "Certified technicians deliver SIRA-compliant CCTV for regulated Dubai sites.",
      },
      {
        icon: "Handshake",
        title: "One Partner, Every Layer",
        description: "CCTV, network, access control and IT specialists behind one point of contact.",
      },
      {
        icon: "GraduationCap",
        title: "{years}+ Years in the UAE",
        description: "IT and security services delivered to {clients_formatted}+ UAE businesses since 2013.",
      },
      {
        icon: "Cable",
        title: "Tested Cabling",
        description: "Installed to ANSI/TIA standards and Fluke tested before handover.",
      },
      {
        icon: "SquareArrowDownLeft",
        title: "Designed to Scale",
        description: "Add cameras, users and locations as your business grows.",
      },
      {
        icon: "ShieldUser",
        title: "98% Client Retention",
        description: "Clients stay with GS IT for responsive support across every service.",
      },
    ],
  },
  reviewsHeader: {
    tag: "Client reviews",
    heading: "Trusted by\n {clients_formatted}+ UAE businesses",
    highlightLast: 3,
  },
  faqHeaderData: {
    tag: "FAQs",
    heading: "Common questions\n about CCTV solutions",
    highlightLast: 3,
    faqData: [
      {
        question: "How much does a CCTV system cost in Dubai?",
        answer: "CCTV system cost in Dubai varies with the number of views, image detail, retention period, cabling, software and any SIRA requirements. We don't publish fixed prices because two \"16-camera\" systems can be very different. After a site survey you get an itemized proposal you can compare line by line.",
      },
      {
        question: "How many cameras do I need?",
        answer: "The count follows from what you must cover, not the other way round. We map each area you need to watch and the detail level it needs, then place the fewest cameras that achieve it. The survey gives you a coverage plan showing what every camera will see.",
      },
      {
        question: "Does my business need SIRA approval for CCTV?",
        answer: "Your trade activity and building type determine whether you need SIRA approval. Many hotels, hospitals, malls, warehouses and commercial buildings in Dubai fall under SIRA requirements. As a SIRA approved CCTV company in Dubai, we can check the requirements for your site and guide you through the process.",
        links: [
          {
            text: "SIRA approved CCTV company in Dubai",
            href: "/sira-approved-cctv-company-dubai",
          },
        ],
      },
      {
        question: "Can you upgrade our existing CCTV without replacing it?",
        answer: "Yes. We audit what you have, keep the cabling, mounts and cameras that still meet your needs, and replace only what falls short. Analog systems can be moved to IP in stages while recording keeps running.",
      },
      {
        question: "How long does installation take?",
        answer: "It depends on the size and type of the building, the number of cameras, and whether SIRA approval is needed. On SIRA sites, the camera quantity follows SIRA's requirements for the facility type, and approval and inspection add to the schedule. After the survey, your proposal includes a project schedule with a handover date. Installation can also be scheduled in phases or outside working hours.",
      },
      {
        question: "What warranty and support do we get?",
        answer: "Equipment carries the manufacturer's product warranty. For ongoing support, our 12-month CCTV AMC covers workmanship along with preventive maintenance and repairs, and our team responds remotely within 0–10 minutes. We recommend starting the AMC at handover.",
      },
      {
        question: "Can CCTV cameras be hacked?",
        answer: "Any networked device can be, if it is set up carelessly. We put cameras on a separate network, replace every default password, update firmware at commissioning and avoid opening ports to the internet. Remote access is limited to named users with set permissions.",
      },
      {
        question: "Who can see our footage?",
        answer: "Only the people you authorize. Access is set by role, admin credentials are handed over to you, and privacy masking blocks out areas that should not be recorded. Audio recording stays disabled unless it is authorized.",
      },
      {
        question: "How long is CCTV footage stored?",
        answer: "Footage is stored for the period your business or regulator requires. SIRA-regulated facilities in Dubai keep at least 31 days, and high-risk sites such as banks keep 90. We size storage to that period and to the number and resolution of cameras.",
      },
      {
        question: "Which CCTV brands do you work with?",
        answer: "We supply cameras and recorders from Dahua, Hanwha Vision, Axis Communications, Avigilon, Bosch and Pelco, and video management from Milestone. We work across several brands: on regulated sites we shortlist SIRA-approved models first, then match the platform to your scale, features and budget.",
      },
      {
        question: "What can thermal cameras, ANPR and video analytics do?",
        answer: "Thermal cameras detect people and vehicles by heat, which helps on dark perimeters, but they cannot identify faces or read plates, so we pair them with standard cameras. ANPR reads number plates best when the camera is placed and angled for a specific lane. Video analytics raise alerts for events such as line crossing or intrusion, and are tuned on site to limit false alarms.",
        links: [
          {
            text: "Video analytics",
            href: "/ai-video-analytics-anpr",
          },
        ],
      },
    ],
  },
  getStarted: {
    tag: "Get started",
    heading: "See your coverage plan\n before installation begins",
    highlightLast: 3,
    description: "Tell us about your site. We will survey it, design the coverage and show you the plan before you commit to anything.",
    backgroundImage: "/assets/images/cctv-solutions/cta-banner.jpg",
    mobileImage: "/assets/images/cctv-solutions/cta-banner-mobile.jpg",
    steps: [
      {
        title: "Share Your Site",
        description: "Location, size and what you need to protect.",
      },
      {
        title: "Survey & Coverage Plan",
        description: "Our engineers visit and map every camera view.",
      },
      {
        title: "Proposal You Can Compare",
        description: "Itemized design, equipment and timeline.",
      },
    ],
    buttons: [
      {
        text: "hello@gs-it.ae",
        href: "mailto:hello@gs-it.ae",
        icon: "Mail",
      },
      {
        text: "Call {phone}",
        href: "{phone_href}",
        icon: "Phone",
      },
    ],
    form: {
      title: "Request a CCTV quote",
      subtitle: "Tell us what you need to cover. An engineer will review it and prepare an itemized quote.",
      labels: {
        name: "Name*",
        namePlaceholder: "your name",
        company: "Company*",
        companyPlaceholder: "company name",
        email: "Email*",
        emailPlaceholder: "your email address",
        phone: "Phone*",
        phonePlaceholder: "+971",
        message: "Tell us more",
        messagePlaceholder: "Site type, areas to cover, existing cameras",
      },
      submitText: "Submit request",
      sendingText: "Sending...",
      successText: "Thanks. An engineer will be in touch shortly.",
      errorText: "Something went wrong. Please try again or call us.",
    },
  },
};

export default data;
