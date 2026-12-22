// Content of the header menus: Solutions (mega menu), Product & licensing (mega menu) and Company (dropdown).
// href is optional: an item whose page does not exist yet is shown as plain text, not a link.

export interface MenuLink {
  label: string;
  href?: string;
}

// A titled list of links, shown as one column block (square + uppercase title, then the links)
export interface MenuGroup {
  label: string;
  items: MenuLink[];
}

// ---------- Solutions ----------

export interface SolutionCategory {
  label: string; // left list, e.g. "Managed IT"
  icon: string; // lucide icon name
  subtitle: string; // line under the title in the right panel
  overview: MenuLink; // e.g. "Managed IT overview", top right of the panel
  groups: MenuGroup[]; // up to three columns
  featured?: FeaturedPackage; // optional card at the bottom of the panel; add one to any category
}

export interface FeaturedPackage {
  kicker: string;
  title: string;
  text: string;
  button: MenuLink;
}

export const solutionsMenu = {
  searchPlaceholder: "Search any services",
  noResults: "No services match your search.",
  help: { text: "Not sure which service you need?", link: { label: "Talk to an expert", href: "/contact-it-services-dubai" } },
  categories: [
    {
      label: "Audio Visual",
      icon: "Monitor",
      subtitle: "Rooms, displays and sound, designed and supported",
      overview: { label: "Audio Visual overview", href: "/audio-video-solutions" },
      groups: [
        {
          label: "By Space",
          items: [
            { label: "Auditoriums", href: "/auditorium-solutions" },
            { label: "Ballrooms", href: "/ballroom-av-solutions" },
            { label: "Command & Control Centres", href: "/command-and-control-center-solutions" },
            { label: "Crisis Rooms", href: "/crisis-room-av-solutions" },
            { label: "Executive Boardrooms", href: "/boardroom-av-solutions" },
            { label: "Experience Centres", href: "/experience-centre-av-solutions" },
            { label: "Home Cinemas", href: "/home-cinema-solution" },
            { label: "Immersive Rooms", href: "/immersive-room-av-solutions" },
            { label: "Meeting Rooms", href: "/meeting-room-solutions" },
            { label: "Podcast Studios", href: "/podcast-room-av-solutions" },
            { label: "Smart Classrooms", href: "/smart-classroom-av-solutions" },
            { label: "Town Halls", href: "/townhall-av-solutions" },
          ],
        },
        {
          label: "By Technology",
          items: [
            { label: "AV Control & Room Automation", href: "/av-control-room-automation" },
            { label: "Background Music (BGM)", href: "/bgm-solutions" },
            { label: "Digital Kiosks", href: "/digital-kiosks" },
            { label: "Digital Signage", href: "/digital-signage-solutions" },
            { label: "Interactive Displays", href: "/interactive-display-solutions" },
            { label: "IPTV", href: "/iptv-dubai" },
            { label: "LED & LCD Video Walls", href: "/video-wall-solutions" },
            { label: "Professional Audio & PA Systems", href: "/professional-audio-pa-systems" },
            { label: "Projection Mapping", href: "/projection-mapping" },
            { label: "Room Booking & Scheduling", href: "/yealink-room-scheduling" },
            { label: "Video Conferencing", href: "/video-conferencing-solutions" },
            { label: "Wireless Presentation", href: "/wireless-presentation" },
          ],
        },
        {
          label: "Services",
          items: [
            { label: "AV Design & Consulting", href: "/av-design-and-consulting" },
            { label: "AV Installation & Integration", href: "/av-installation-and-integration" },
            { label: "AV Programming", href: "/av-programming" },
            { label: "AV AMC", href: "/av-annual-maintenance-contract" },
          ],
        },
      ],
    },
    {
      label: "Cloud & AI",
      icon: "Cloud",
      subtitle: "Microsoft 365, Azure and AI for modern work",
      overview: { label: "Cloud & AI overview", href: "/cloud-and-ai-solutions" },
      groups: [
        {
          label: "Microsoft",
          items: [
            { label: "Microsoft 365", href: "/microsoft-365" },
            { label: "Microsoft Security", href: "/microsoft-365-security" },
          ],
        },
        {
          label: "AI & Automation",
          items: [
            { label: "Microsoft Copilot", href: "/microsoft-copilot" },
            { label: "AI Agents & Automation" },
          ],
        },
        {
          label: "Cloud",
          items: [
            { label: "Azure Cloud", href: "/azure-cloud-solutions" },
            { label: "Cloud Migration", href: "/cloud-migration" },
            { label: "Desktop as a Service", href: "/desktop-as-a-service" },
            { label: "Web Hosting", href: "/web-hosting" },
          ],
        },
      ],
    },
    {
      label: "Cybersecurity",
      icon: "ShieldCheck",
      subtitle: "Protect users, devices, data and applications",
      overview: { label: "Cybersecurity overview", href: "/cyber-security-solutions-dubai" },
      featured: {
        kicker: "Compliance enquiry",
        title: "Which regulations apply to your business?",
        text: "UAE IA, DESC ISR, ADHICS, PDPL or ISO 27001. Find out what applies to you in one short review.",
        button: { label: "Check my regulations", href: "/contact-it-services-dubai" },
      },
      groups: [
        {
          label: "Network & Application Security",
          items: [
            { label: "Next-Generation Firewall", href: "/next-generation-firewall" },
            { label: "Cloud Firewall", href: "/cloud-firewall" },
            { label: "Web Application Firewall (WAF)", href: "/web-application-firewall-dubai" },
            { label: "AI Application Security", href: "/ai-application-security-dubai" },
          ],
        },
        {
          label: "Endpoint & Email Security",
          items: [
            { label: "Endpoint Security & EDR", href: "/endpoint-security" },
            { label: "Email Security", href: "/email-security" },
            { label: "Device Management (MDM / UEM)", href: "/device-management-solutions" },
          ],
        },
        {
          label: "Identity & Access",
          items: [
            { label: "IAM & MFA", href: "/microsoft-entra" },
            { label: "Privileged Access (PAM)" },
            { label: "Secure Remote Access (VPN / ZTNA)", href: "/fortinet-zero-trust-access" },
          ],
        },
        {
          label: "Detect & Respond",
          items: [
            { label: "Managed SOC & MDR", href: "/soc-as-a-service" },
            { label: "XDR Solutions", href: "/xdr-solutions-dubai" },
            { label: "Security Testing (VAPT)", href: "/vapt-testing-services" },
            { label: "Vulnerability Management", href: "/vulnerability-management" },
          ],
        },
        {
          label: "Data Protection & Recovery",
          items: [
            { label: "Data Loss Prevention (DLP)", href: "/safetica-dlp-solutions" },
            { label: "Device & Data Encryption" },
            { label: "Backup as a Service", href: "/acronis-advanced-backup" },
            { label: "Disaster Recovery & Business Continuity", href: "/acronis-disaster-recovery" },
          ],
        },
        // {
        //   label: "Compliance & Governance",
        //   items: [
        //     { label: "Cybersecurity Compliance & GRC" },
        //     { label: "AI Governance & Compliance" },
        //     { label: "Privacy & Data Protection" },
        //     { label: "Virtual CISO (vCISO)" },
        //   ],
        // },
      ],
    },
    {
      label: "ELV & Surveillance",
      icon: "Video",
      subtitle: "Surveillance, access and building systems",
      overview: { label: "ELV & Surveillance overview", href: "/elv-company-in-dubai" },
      groups: [
        {
          label: "Surveillance",
          items: [
            { label: "CCTV Installation", href: "/cctv-installation-and-maintenance" },
            { label: "SIRA CCTV Solutions", href: "/cctv-solutions" },
            { label: "AI Video Analytics & ANPR", href: "/ai-video-analytics-anpr" },
            { label: "CCTV AMC", href: "/cctv-amc-services-dubai" },
          ],
        },
        {
          label: "Access & Building Systems",
          items: [
            { label: "Access Control", href: "/access-control-systems" },
            { label: "Biometric Time & Attendance" },
            { label: "Intercom Systems", href: "/intercom-systems" },
            { label: "Visitor Management", href: "/visitor-management-system" },
            { label: "Queue Management", href: "/queue-management-system" },
          ],
        },
      ],
    },
    {
      label: "IT Infrastructure",
      icon: "Network",
      subtitle: "Networks, servers and business communications",
      overview: { label: "IT Infrastructure overview", href: "/it-infrastructure" },
      groups: [
        {
          label: "Network & Connectivity",
          items: [
            { label: "Structured Cabling", href: "/structured-cabling-company" },
            { label: "Switching & Routing", href: "/switching-routing" },
            { label: "Business & Managed Wi-Fi", href: "/managed-wi-fi-solutions" },
            { label: "SD-WAN & Branch Connectivity", href: "/sd-wan-branch-connectivity-dubai" },
            { label: "IoT Solutions" },
          ],
        },
        {
          label: "Servers & Storage",
          items: [
            { label: "Server Solutions", href: "/server-and-storage" },
            { label: "NAS & SAN Storage", href: "/nas-solutions" },
            { label: "Virtualization" },
          ],
        },
        {
          label: "Unified Communications",
          items: [
            { label: "IP Telephony & PBX", href: "/ip-phone-solutions" },
            { label: "Cloud PBX", href: "/cloud-pbx-dubai" },
            { label: "Call & Contact Center Solutions", href: "/call-center-solutions" },
          ],
        },
      ],
    },
    {
      label: "Managed IT",
      icon: "Headphones",
      subtitle: "Support, maintenance and IT projects",
      overview: { label: "Managed IT overview", href: "/it-services-dubai" },
      featured: {
        kicker: "Featured package",
        title: "Combined AMC - IT + AV + CCTV",
        text: "One maintenance contract that covers your IT, AV and CCTV systems.",
        button: { label: "See the package", href: "/it-amc-dubai" },
      },
      groups: [
        {
          label: "Support & Maintenance",
          items: [
            { label: "Managed IT Services", href: "/it-services-dubai" },
            { label: "IT AMC", href: "/it-amc-dubai" },
            { label: "IT Support - On-Call & 24/7", href: "/oncall-it-support-dubai" },
            { label: "24/7 IT Monitoring (NOC)" },
            { label: "IT Outsourcing" },
            { label: "Resident & On-Site Engineers", href: "/resident-onsite-engineers-dubai" },
          ],
        },
        {
          label: "Projects & Advisory",
          items: [
            { label: "New Office IT Setup", href: "/new-office-it-setup-dubai" },
            { label: "IT Relocation", href: "/it-relocation" },
            { label: "IT Consulting" },
          ],
        },
      ],
    },
  ] as SolutionCategory[],
};

// ---------- Product & licensing ----------

export interface ProductType {
  label: string; // e.g. "Video Conferencing Systems"
  href?: string; // the product type's own page
  description: string;
  brands: MenuLink[]; // "Shop by Brand" tiles
}

export interface ProductGroup {
  label: string; // e.g. "Meeting rooms & displays"
  icon: string; // lucide icon name
  types: ProductType[];
}

export const productsMenu = {
  title: "Products & licensing",
  subtitle: "Choose a product type to see the brands we supply",
  brandsTitle: "Shop by Brand",
  // line under the brands on every product type
  otherBrand: { text: "Looking for another brand?", link: { label: "Ask for a quote", href: "/contact-it-services-dubai" } },
  // groups in two columns, top to bottom
  columns: [
    [
      {
        label: "Security",
        icon: "ShieldCheck",
        types: [
          {
            label: "Next Gen Firewall",
            href: "/next-generation-firewall",
            description: "Protects a network by blocking unauthorized access while allowing approved communications.",
            brands: [
              { label: "Sophos", href: "/sophos-firewall-products" },
              { label: "Fortinet FortiGate", href: "/fortinet-firewall-products" },
              { label: "Fortinet Virtual & Cloud", href: "/fortinet-virtual-cloud-firewalls" },
              { label: "Cisco", href: "/cisco-firewall-products" },
              { label: "Huawei", href: "/huawei-network-security-products" },
            ],
          },
          {
            label: "Endpoint Security",
            href: "/endpoint-security",
            description: "Endpoints include devices like computers and smartphones that connect to and communicate over a network.",
            brands: [
              { label: "Sophos", href: "/sophos-endpoint-security" },
              { label: "Acronis", href: "/acronis-security-edr" },
              { label: "Fortinet", href: "/fortinet-endpoint-sase" },
            ],
          },
          {
            label: "Zero Trust Access",
            href: "/fortinet-zero-trust-access",
            description: "Verifies every user and device before granting access to applications, wherever people work.",
            brands: [
              { label: "Fortinet", href: "/fortinet-zero-trust-access" },
            ],
          },
          {
            label: "Security Management & Analytics",
            href: "/fortinet-management-analytics",
            description: "Centralized management, logging and analytics for your security devices.",
            brands: [
              { label: "Fortinet", href: "/fortinet-management-analytics" },
            ],
          },
          {
            label: "Email Security",
            href: "/email-security",
            description: "Ensures the protection of email communication from threats like phishing and malware.",
            brands: [
              { label: "Sophos", href: "/sophos-email-security" },
              { label: "Acronis", href: "/acronis-advanced-email-security" },
            ],
          },
        ],
      },
      {
        label: "Networking & storage",
        icon: "Network",
        types: [
          {
            label: "Network Switches",
            href: "/switching-routing",
            description: "Enable uninterrupted communication between devices by efficiently directing data traffic within a network.",
            brands: [
              { label: "Cisco", href: "/cisco-network-switches" },
              { label: "Fortinet", href: "/fortinet-fortiswitch-products" },
              { label: "Huawei", href: "/huawei-network-switches" },
              { label: "Sophos", href: "/sophos-switch" },
              { label: "Ubiquiti", href: "/ubiquiti-switches" },
            ],
          },
          {
            label: "Wireless Access Points",
            href: "/wifi-solutions",
            description: "Extend consistent Wi-Fi coverage, guaranteeing reliable connectivity across all devices and locations.",
            brands: [
              { label: "Cisco", href: "/cisco-wireless-access-points" },
              { label: "Fortinet", href: "/fortinet-fortiap-products" },
              { label: "Huawei", href: "/huawei-wlan-solutions" },
              { label: "Sophos", href: "/sophos-access-points" },
              { label: "Ubiquiti", href: "/ubiquiti-scalable-wi-fi" },
            ],
          },
          {
            label: "Network Routers",
            href: "/switching-routing",
            description: "Direct internet traffic between networks while prioritizing security and performance of connected devices.",
            brands: [
              { label: "Cisco", href: "/cisco-network-routers" },
              { label: "Huawei", href: "/huawei-network-routers" },
            ],
          },
          {
            label: "NAS",
            href: "/nas-solutions",
            description: "Provides centralized storage accessible by multiple users and devices within a network.",
            brands: [
              { label: "Synology", href: "/synology-partner-dubai" },
              { label: "QNAP", href: "/qnap-partner-dubai" },
              { label: "Huawei", href: "/huawei-data-storage-solutions" },
            ],
          },
        ],
      },
      {
        label: "Phones & calling",
        icon: "PhoneCall",
        types: [
          {
            label: "IP Phones",
            href: "/ip-telephone-solutions-dubai",
            description: "Enable voice communication over the internet, providing a reliable and cost-effective alternative to traditional phones.",
            brands: [
              { label: "Yealink", href: "/yealink-ip-phones" },
              { label: "Cisco", href: "/cisco-ip-phones" },
              { label: "HP Poly", href: "/hp-poly-phones" },
            ],
          },
          {
            label: "IP PBX",
            href: "/yeastar-partner-dubai",
            description: "Manages and routes voice calls over an organization's IP network for efficient communication.",
            brands: [
              { label: "Yeastar", href: "/yeastar-partner-dubai" },
            ],
          },
          {
            label: "Headset & Speaker Phones",
            href: "/yealink-headsets-and-speakerphones",
            description: "Deliver high-quality audio for clear communication in calls and virtual meetings.",
            brands: [
              { label: "Yealink", href: "/yealink-headsets-and-speakerphones" },
            ],
          },
        ],
      },
    ],
    [
      {
        label: "Meeting rooms & displays",
        icon: "Monitor",
        types: [
          {
            label: "Video Conferencing Systems",
            href: "/video-conferencing-solutions",
            description: "Facilitate face-to-face communication and collaboration through high-definition video calls.",
            brands: [
              { label: "Yealink", href: "/yealink-video-conferencing-systems" },
              { label: "Logitech", href: "/logitech-meeting-room-devices" },
              { label: "Cisco", href: "/cisco-video-conferencing" },
              { label: "HP Poly", href: "/hp-poly-video-conferencing" },
              { label: "MAXHUB", href: "/maxhub-partner-dubai" },
              { label: "Barco", href: "/barco-clickshare-hub" },
              { label: "Jabra", href: "/jabra-partner-dubai" },
              { label: "AVer", href: "/aver-partner-dubai" },
            ],
          },
          {
            label: "Wireless Presentation",
            href: "/wireless-presentation",
            description: "Enable seamless sharing of content from devices to display screens without the need for cables.",
            brands: [
              { label: "Barco", href: "/barco-clickshare-wireless-presentation-system" },
              { label: "Yealink", href: "/yealink-wireless-presentation-system" },
            ],
          },
          {
            label: "Wireless Conferencing",
            href: "/barco-clickshare-wireless-conferencing-systems",
            description: "Allow hassle-free, high-quality audio and video conferencing without physical connections.",
            brands: [
              { label: "Barco", href: "/barco-clickshare-wireless-conferencing-systems" },
            ],
          },
          {
            label: "Meeting Room Scheduler",
            href: "/yealink-room-scheduling",
            description: "Manages the booking and usage of meeting spaces efficiently.",
            brands: [
              { label: "Yealink", href: "/yealink-room-scheduling" },
              { label: "Yeastar", href: "/meeting-room-solutions" },
            ],
          },
          {
            label: "Intelligent Room Devices",
            href: "/yealink-touch-consoles",
            description: "Enhance meeting experiences with smart features like automated controls and real-time collaboration tools.",
            brands: [
              { label: "Yealink", href: "/yealink-touch-consoles" },
              { label: "MAXHUB", href: "/maxhub-partner-dubai" },
              { label: "Extron", href: "/extron-partner-dubai" },
            ],
          },
          {
            label: "Display Interactive Panels",
            href: "/interactive-display-solutions",
            description: "Offer touchscreen interfaces for dynamic presentations and interactive collaboration.",
            brands: [
              { label: "Huawei", href: "/huawei-ideahub-interactive-display-products" },
              { label: "MAXHUB", href: "/maxhub-partner-dubai" },
              { label: "OneScreen" },
              { label: "Clevertouch", href: "/clevertouch-interactive-display-products" },
            ],
          },
          {
            label: "Commercial Displays",
            href: "/store/commercial-tvs",
            description: "Commercial-grade TVs and displays built for hotels, offices and public spaces.",
            brands: [
              { label: "Samsung & LG", href: "/store/commercial-tvs" },
              { label: "Absen", href: "/absen-partner-dubai" },
              { label: "MAXHUB", href: "/maxhub-partner-dubai" },
            ],
          },
        ],
      },
      {
        label: "CCTV & access",
        icon: "Video",
        types: [
          {
            label: "CCTV Cameras",
            href: "/cctv-installation-and-maintenance",
            description: "IP cameras and recorders for offices, sites and buildings.",
            brands: [],
          },
          {
            label: "Biometric Devices",
            description: "Fingerprint and face recognition terminals for attendance and door access.",
            brands: [],
          },
          {
            label: "Intercom Systems",
            href: "/intercom-systems",
            description: "Door and building intercoms to see and speak with visitors.",
            brands: [],
          },
        ],
      },
      {
        label: "Other",
        icon: "ShieldCheck",
        types: [
          {
            label: "Accessories",
            href: "/yealink-accessories",
            description: "Include essential tools and peripherals that enhance the functionality of a technology setup.",
            brands: [
              { label: "Yealink", href: "/yealink-accessories" },
            ],
          },
        ],
      },
    ],
  ] as ProductGroup[][],
};

// ---------- Company ----------

// partners: true opens the Technology partners panel instead of linking to a page
export interface CompanyLink extends MenuLink {
  partners?: boolean;
}

export const companyMenu = {
  title: "Company",
  subtitle: "Who we are and who we work with",
  links: [
    { label: "About us", href: "/about-us" },
    { label: "Technology partners", partners: true },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blogs" },
  ] as CompanyLink[],
};

// ---------- Technology partners (opened from the Company menu) ----------

export const partnersMenu = {
  title: "Technology partners",
  subtitle: "Brands we supply, install and support in the UAE",
  all: { label: "All technology partners", href: "/technology-partners" } as MenuLink,
  // four columns; a column can hold more than one group
  columns: [
    [
      {
        label: "Cybersecurity",
        items: [
          { label: "Fortinet", href: "/fortinet-partner-in-dubai" },
          { label: "Sophos", href: "/sophos-partner-dubai" },
          { label: "Palo Alto Networks", href: "/palo-alto-networks-partner-dubai" },
          { label: "CrowdStrike", href: "/crowdstrike-partner-dubai" },
          { label: "SentinelOne", href: "/sentinelone-partner-dubai" },
          { label: "ESET", href: "/eset-partner-dubai" },
          { label: "Mimecast", href: "/mimecast-partner-dubai" },
          { label: "Safetica", href: "/safetica-partner-dubai" },
        ],
      },
    ],
    [
      {
        label: "Cloud, backup & storage",
        items: [
          { label: "Microsoft", href: "/microsoft-partner-dubai" },
          { label: "Acronis", href: "/acronis-partner-dubai" },
          { label: "Veeam", href: "/veeam-partner-dubai" },
          { label: "Synology", href: "/synology-partner-dubai" },
          { label: "QNAP", href: "/qnap-partner-dubai" },
        ],
      },
      {
        label: "Networking & phones",
        items: [
          { label: "Cisco", href: "/cisco-partner-dubai" },
          { label: "Huawei", href: "/huawei-partner-dubai" },
          { label: "Ubiquiti", href: "/ubiquiti-partner-dubai" },
          { label: "Yeastar", href: "/yeastar-partner-dubai" },
        ],
      },
    ],
    [
      {
        label: "Meeting rooms & displays",
        items: [
          { label: "Yealink", href: "/yealink-partner-dubai" },
          { label: "Logitech", href: "/logitech-meeting-room-devices" },
          { label: "HP Poly", href: "/poly-partner-dubai" },
          { label: "Barco", href: "/barco-partner-dubai" },
          { label: "Crestron", href: "/crestron-partner-dubai" },
          { label: "MAXHUB", href: "/maxhub-partner-dubai" },
          { label: "Clevertouch", href: "/clevertouch-partner-dubai" },
          { label: "OneScreen" },
          { label: "Absen", href: "/absen-partner-dubai" },
          { label: "Jabra", href: "/jabra-partner-dubai" },
          { label: "AVer", href: "/aver-partner-dubai" },
          { label: "Extron", href: "/extron-partner-dubai" },
        ],
      },
    ],
    [
      {
        label: "Pro audio",
        items: [
          { label: "Biamp", href: "/biamp-partner-dubai" },
          { label: "Bose Professional", href: "/bose-professional-partner-dubai" },
          { label: "JBL", href: "/jbl-partner-dubai" },
          { label: "QSC", href: "/qsc-partner-dubai" },
          { label: "Shure" },
          { label: "Sennheiser" },
          { label: "Yamaha Audio", href: "/yamaha-audio-partner-dubai" },
        ],
      },
    ],
  ] as MenuGroup[][],
};
