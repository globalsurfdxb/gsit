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
      label: "Managed IT",
      icon: "Headphones",
      subtitle: "Support, maintenance and IT projects",
      overview: { label: "Managed IT overview", href: "/it-services" },
      featured: {
        kicker: "Featured package",
        title: "Combined AMC - IT + AV + CCTV",
        text: "One maintenance contract that covers your IT, AV and CCTV systems.",
        button: { label: "See The Package", href: "/it-amc-dubai" },
      },
      groups: [
        {
          label: "Support & Maintenance",
          items: [
            { label: "Managed IT Services", href: "/it-services" },
            { label: "IT AMC", href: "/it-amc-dubai" },
            { label: "IT Support - On-Call & 24/7", href: "/remote-it-support-amc" },
            { label: "24/7 IT Monitoring (NOC)" },
            { label: "IT Outsourcing" },
            { label: "Resident & On-Site Engineers", href: "/resident-It-engineer-amc" },
          ],
        },
        {
          label: "Projects & Advisory",
          items: [
            { label: "New Office IT Setup", href: "/new-office-it-setup" },
            { label: "Email Security", href: "/email-security" },
            { label: "Device Management (MDM / UEM)", href: "/device-management-solutions" },
          ],
        },
        {
          label: "Identity & Access",
          items: [
            { label: "IAM & MFA" },
            { label: "Privileged Access (PAM)" },
            { label: "Secure Remote Access (VPN / ZTNA)" },
          ],
        },
      ],
    },
    {
      label: "Cloud & AI",
      icon: "Cloud",
      subtitle: "Microsoft 365, Azure and moves to the cloud",
      overview: { label: "Cloud & AI overview", href: "/cloud-solutions" },
      groups: [
        {
          label: "Microsoft 365 & AI",
          items: [
            { label: "Microsoft 365", href: "/microsoft-365" },
            { label: "Microsoft 365 Plans & Pricing", href: "/microsoft-365-pricing-plans" },
            { label: "Microsoft Copilot", href: "/microsoft-copilot" },
            { label: "SharePoint Consultancy", href: "/microsoft-sharepoint-consultancy" },
            { label: "Windows 365 Cloud PC", href: "/microsoft-windows-365-cloud-pc" },
          ],
        },
        {
          label: "Cloud & Azure",
          items: [
            { label: "Azure Cloud Solutions", href: "/azure-cloud-solutions" },
            { label: "Cloud Migration", href: "/cloud-migration" },
            { label: "Microsoft Partner in Dubai", href: "/microsoft-partner-dubai" },
          ],
        },
        {
          label: "Microsoft 365 Migration",
          items: [
            { label: "Microsoft 365 Migration", href: "/microsoft-365-migration-service" },
            { label: "Google Workspace to Microsoft 365", href: "/gsuite-microsoft365-migration" },
            { label: "Exchange Migration", href: "/migrate-to-exchange" },
            { label: "Tenant-to-Tenant Migration", href: "/tenant-to-tenant-migration-services" },
            { label: "OneDrive & SharePoint File Migration", href: "/onedrive-sharepoint-file-migration" },
            { label: "Public Folder Migration", href: "/office-365-public-folder-migration" },
          ],
        },
      ],
    },
    {
      label: "Cybersecurity",
      icon: "ShieldCheck",
      subtitle: "Protection, detection and testing",
      overview: { label: "Cybersecurity overview", href: "/cyber-security" },
      groups: [
        {
          label: "Managed Security",
          items: [
            { label: "SOC as a Service", href: "/soc-as-a-service" },
            { label: "XDR Solutions", href: "/xdr-solutions-dubai" },
            { label: "VAPT Testing", href: "/vapt-testing-services" },
            { label: "Vulnerability Management", href: "/vulnerability-management" },
          ],
        },
        {
          label: "Network & Application Security",
          items: [
            { label: "Next-Generation Firewall", href: "/next-generation-firewall" },
            { label: "Cloud Firewall", href: "/cloud-firewall" },
            { label: "Web Application Firewall", href: "/web-application-firewall-dubai" },
            { label: "AI Application Security", href: "/ai-application-security-dubai" },
          ],
        },
        {
          label: "Protection",
          items: [
            { label: "Endpoint Security", href: "/endpoint-security" },
            { label: "Email Security", href: "/email-security" },
            { label: "Data Loss Prevention (DLP)", href: "/safetica-dlp-solutions" },
            { label: "Backup & Disaster Recovery", href: "/acronis-disaster-recovery" },
          ],
        },
        {
          label: "Microsoft Security",
          items: [
            { label: "Microsoft 365 Security", href: "/microsoft-365-security" },
            { label: "Microsoft Defender", href: "/microsoft-defender" },
            { label: "Microsoft Sentinel", href: "/microsoft-sentinel" },
            { label: "Microsoft Entra", href: "/microsoft-entra" },
            { label: "Microsoft Intune", href: "/microsoft-intune" },
            { label: "Microsoft Purview", href: "/microsoft-purview" },
          ],
        },
      ],
    },
    {
      label: "IT Infrastructure",
      icon: "Network",
      subtitle: "Networks, cabling, servers and storage",
      overview: { label: "IT Infrastructure overview", href: "/it-infrastructure" },
      groups: [
        {
          label: "Networking",
          items: [
            { label: "Network Infrastructure", href: "/network-infrastructure" },
            { label: "Switching & Routing", href: "/switching-routing" },
            { label: "Wi-Fi Solutions", href: "/wi-fi-solutions" },
            { label: "Managed Wi-Fi", href: "/managed-wi-fi-solutions" },
            { label: "Campus Wi-Fi", href: "/campus-wi-fi-solutions" },
          ],
        },
        {
          label: "Cabling & Data Centre",
          items: [
            { label: "Structured Cabling", href: "/structured-cabling" },
            { label: "Server & Storage", href: "/server-and-storage" },
            { label: "NAS Storage", href: "/nas-storage" },
            { label: "Synchronized Data Storage", href: "/synchronized-data-storage" },
          ],
        },
        {
          label: "Projects",
          items: [
            { label: "New Office IT Setup", href: "/new-office-it-setup" },
            { label: "IT Relocation", href: "/it-relocation" },
            { label: "Call Center Solutions", href: "/call-center-solutions" },
          ],
        },
      ],
    },
    {
      label: "Audio Visual",
      icon: "Monitor",
      subtitle: "Meeting rooms, venues and AV services",
      overview: { label: "Audio Visual overview", href: "/av-solutions" },
      groups: [
        {
          label: "Meeting Spaces",
          items: [
            { label: "Video Conferencing", href: "/video-conferencing" },
            { label: "Boardroom AV", href: "/boardroom-av" },
            { label: "Wireless Presentation", href: "/wireless-presentation" },
            { label: "Interactive Displays", href: "/interactive-display" },
            { label: "Smart Classroom", href: "/smart-classroom-solutions" },
          ],
        },
        {
          label: "Venues & Experiences",
          items: [
            { label: "Auditorium Solutions", href: "/auditorium-solutions" },
            { label: "Ballroom AV", href: "/ballroom-av-solutions" },
            { label: "Townhall Solutions", href: "/townhall-solutions" },
            { label: "Professional Audio & PA", href: "/professional-audio-pa-systems" },
            { label: "Command & Control Centres", href: "/command-and-control-center-solutions" },
            { label: "Video Walls", href: "/videowall-solutions" },
            { label: "Immersive Rooms", href: "/immersive-room-solutions" },
          ],
        },
        {
          label: "AV Services",
          items: [
            { label: "AV Consulting & Design", href: "/av-consulting-design" },
            { label: "AV Installation & Integration", href: "/av-installation-integration" },
            { label: "AV Programming", href: "/av-programming" },
            { label: "AV Control & Room Automation", href: "/av-control-room-automation" },
            { label: "AV AMC", href: "/av-annual-maintenance-contract" },
          ],
        },
      ],
    },
    {
      label: "ELV & Surveillance",
      icon: "Video",
      subtitle: "CCTV, IPTV and building systems",
      overview: { label: "ELV & Surveillance overview", href: "/elv" },
      groups: [
        {
          label: "CCTV",
          items: [
            { label: "CCTV Solutions", href: "/cctv-solutions" },
            { label: "CCTV Installation & Maintenance", href: "/cctv-installation-and-maintenance" },
            { label: "CCTV AMC", href: "/cctv-amc-services-dubai" },
            { label: "Office CCTV", href: "/office-cctv-installation-dubai" },
            { label: "Outdoor CCTV", href: "/outdoor-cctv-camera-setup-dubai" },
          ],
        },
        {
          label: "IPTV & Signage",
          items: [
            { label: "IPTV Solutions", href: "/iptv-solutions" },
            { label: "IPTV for Hospitality", href: "/iptv-for-hospitality" },
            { label: "Digital Signage", href: "/digital-signage-solutions" },
            { label: "Digital Kiosks", href: "/digital-kiosk-solutions" },
            { label: "Background Music (BGM)", href: "/bgm-solutions" },
          ],
        },
        {
          label: "CCTV by Sector",
          items: [
            { label: "Hotels", href: "/hotel-cctv-system-for-hospitality" },
            { label: "Hospitals", href: "/hospital-cctv-camera-system" },
            { label: "Retail Stores", href: "/retail-store-cctv-solutions-dubai" },
            { label: "Warehouses", href: "/warehouse-cctv-surveillance-system" },
            { label: "Schools", href: "/cctv-for-schools-and-educational-institutions" },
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
            description: "Firewalls that inspect traffic, block threats and connect your sites securely.",
            brands: [
              { label: "Fortinet", href: "/fortinet-firewall-products" },
              { label: "Cisco", href: "/cisco-firewall-products" },
              { label: "Sophos", href: "/sophos-firewall-products" },
              { label: "Huawei", href: "/huawei-network-security-products" },
              { label: "Palo Alto Networks", href: "/palo-alto-networks-partner-dubai" },
            ],
          },
          {
            label: "Endpoint Security",
            href: "/endpoint-security",
            description: "Protect laptops, desktops and servers against malware and ransomware.",
            brands: [
              { label: "Sophos", href: "/sophos-endpoint-security" },
              { label: "CrowdStrike", href: "/crowdstrike-partner-dubai" },
              { label: "SentinelOne", href: "/sentinelone-partner-dubai" },
              { label: "ESET", href: "/eset-partner-dubai" },
              { label: "Acronis", href: "/acronis-security-edr" },
              { label: "Microsoft Defender", href: "/microsoft-defender" },
            ],
          },
          {
            label: "Zero Trust Access",
            href: "/fortinet-zero-trust-access",
            description: "Give users secure access to apps based on who they are and the device they use.",
            brands: [
              { label: "Fortinet", href: "/fortinet-zero-trust-access" },
              { label: "Microsoft Entra", href: "/microsoft-entra" },
            ],
          },
          {
            label: "Security Management & Analytics",
            href: "/fortinet-management-analytics",
            description: "Manage security devices centrally and analyse logs and threats in one place.",
            brands: [
              { label: "Fortinet", href: "/fortinet-management-analytics" },
              { label: "Microsoft Sentinel", href: "/microsoft-sentinel" },
            ],
          },
          {
            label: "Email Security",
            href: "/email-security",
            description: "Stop phishing, spam and malware before they reach your users' inboxes.",
            brands: [
              { label: "Mimecast", href: "/mimecast-partner-dubai" },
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
            description: "Managed switches for offices, campuses and data centres.",
            brands: [
              { label: "Cisco", href: "/cisco-network-switches" },
              { label: "Huawei", href: "/huawei-network-switches" },
              { label: "Fortinet", href: "/fortinet-fortiswitch-products" },
              { label: "Ubiquiti", href: "/ubiquiti-switches" },
              { label: "Sophos", href: "/sophos-switch" },
            ],
          },
          {
            label: "Wireless Access Points",
            href: "/wi-fi-solutions",
            description: "Wi-Fi access points for reliable coverage across offices and venues.",
            brands: [
              { label: "Cisco", href: "/cisco-wireless-access-points" },
              { label: "Huawei", href: "/huawei-wlan-solutions" },
              { label: "Fortinet", href: "/fortinet-fortiap-products" },
              { label: "Ubiquiti", href: "/ubiquiti-scalable-wi-fi" },
              { label: "Sophos", href: "/sophos-access-points" },
            ],
          },
          {
            label: "Network Routers",
            href: "/switching-routing",
            description: "Branch and enterprise routers that connect your sites and the internet.",
            brands: [
              { label: "Cisco", href: "/cisco-network-routers" },
              { label: "Huawei", href: "/huawei-network-routers" },
            ],
          },
          {
            label: "NAS",
            href: "/nas-storage",
            description: "Network storage for file sharing, backup and surveillance recording.",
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
            href: "/ip-phone",
            description: "Desk and conference phones for clear business calls.",
            brands: [
              { label: "Yealink", href: "/yealink-ip-phones" },
              { label: "Cisco", href: "/cisco-ip-phones" },
              { label: "Poly", href: "/hp-poly-phones" },
            ],
          },
          {
            label: "IP PBX",
            href: "/yeastar-partner-dubai",
            description: "Phone systems that route calls, voicemail and extensions for your business.",
            brands: [{ label: "Yeastar", href: "/yeastar-partner-dubai" }],
          },
          {
            label: "Headset & Speaker Phones",
            href: "/yealink-headsets-and-speakerphones",
            description: "Headsets and speakerphones for calls and online meetings.",
            brands: [
              { label: "Yealink", href: "/yealink-headsets-and-speakerphones" },
              { label: "Jabra", href: "/jabra-partner-dubai" },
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
            href: "/video-conferencing",
            description: "Facilitate face-to-face communication and collaboration through high-definition video calls.",
            brands: [
              { label: "Yealink", href: "/yealink-video-conferencing-systems" },
              { label: "Logitech", href: "/logitech-meeting-room-devices" },
              { label: "Cisco", href: "/cisco-video-conferencing" },
              { label: "Poly", href: "/hp-poly-video-conferencing" },
              { label: "Yeastar", href: "/yeastar-partner-dubai" },
              { label: "Barco", href: "/barco-partner-dubai" },
              { label: "Maxhub", href: "/maxhub-partner-dubai" },
              { label: "Aver", href: "/aver-partner-dubai" },
              { label: "Jabra", href: "/jabra-partner-dubai" },
            ],
          },
          {
            label: "Wireless Presentation",
            href: "/wireless-presentation",
            description: "Share a laptop screen to the room display in one click, without cables.",
            brands: [
              { label: "Barco", href: "/barco-clickshare-wireless-presentation-system" },
              { label: "Yealink", href: "/yealink-wireless-presentation-system" },
            ],
          },
          {
            label: "Wireless Conferencing",
            href: "/barco-clickshare-wireless-conferencing-systems",
            description: "Start video meetings from your own laptop with the room's camera and audio.",
            brands: [{ label: "Barco", href: "/barco-clickshare-wireless-conferencing-systems" }],
          },
          {
            label: "Meeting Room Scheduler",
            href: "/yealink-room-scheduling",
            description: "Door-side panels to book rooms and show who has them.",
            brands: [
              { label: "Yealink", href: "/yealink-room-scheduling" },
              { label: "Yeastar", href: "/meeting-room" },
            ],
          },
          {
            label: "Intelligent Room Devices",
            href: "/logitech-meeting-room-devices",
            description: "Room controllers, cameras and touch consoles for modern meeting rooms.",
            brands: [
              { label: "Logitech", href: "/logitech-meeting-room-devices" },
              { label: "Neat", href: "/neat-video-conferencing" },
              { label: "Yealink", href: "/yealink-touch-consoles" },
            ],
          },
          {
            label: "Display Interactive Panels",
            href: "/interactive-display",
            description: "Touch displays for meeting rooms and classrooms.",
            brands: [
              { label: "Clevertouch", href: "/clevertouch-interactive-display-products" },
              { label: "Huawei IdeaHub", href: "/huawei-ideahub-interactive-display-products" },
              { label: "Maxhub", href: "/maxhub-partner-dubai" },
            ],
          },
          {
            label: "Commercial Displays",
            href: "/store/commercial-tvs",
            description: "Commercial screens built for long hours in offices, retail and hospitality.",
            brands: [{ label: "Samsung" }, { label: "LG" }, { label: "Sony" }],
          },
        ],
      },
      {
        label: "CCTV & access",
        icon: "Video",
        types: [
          {
            label: "CCTV Cameras",
            href: "/cctv-solutions",
            description: "IP cameras and recorders for offices, sites and buildings.",
            brands: [{ label: "Axis" }, { label: "Hanwha" }, { label: "Dahua" }, { label: "Bosch" }, { label: "Hikvision" }],
          },
          {
            label: "Biometric Devices",
            href: "/biometric-attendance-solutions-dubai",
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
            description: "Mounts, cables, expansion modules and other add-ons for your devices.",
            brands: [{ label: "Yealink", href: "/yealink-accessories" }],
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
    { label: "About us" },
    { label: "Technology Partners", partners: true },
    { label: "Careers" },
    { label: "Blog" },
  ] as CompanyLink[],
};

// ---------- Technology partners (opened from the Company menu) ----------

export const partnersMenu = {
  title: "Technology partners",
  subtitle: "Brands we supply, install and support in the UAE",
  all: { label: "All technology partners" } as MenuLink, // no page yet
  // four columns; a column can hold more than one group
  columns: [
    [
      {
        label: "Cybersecurity",
        items: [
          { label: "CrowdStrike", href: "/crowdstrike-partner-dubai" },
          { label: "ESET", href: "/eset-partner-dubai" },
          { label: "Fortinet", href: "/fortinet-partner-in-dubai" },
          { label: "Mimecast", href: "/mimecast-partner-dubai" },
          { label: "Palo Alto Networks", href: "/palo-alto-networks-partner-dubai" },
          { label: "Safetica", href: "/safetica-partner-dubai" },
          { label: "SentinelOne", href: "/sentinelone-partner-dubai" },
          { label: "Sophos", href: "/sophos-partner-dubai" },
        ],
      },
    ],
    [
      {
        label: "Cloud, backup & storage",
        items: [
          { label: "Acronis", href: "/acronis-partner-dubai" },
          { label: "Microsoft", href: "/microsoft-partner-dubai" },
          { label: "QNAP", href: "/qnap-partner-dubai" },
          { label: "Synology", href: "/synology-partner-dubai" },
          { label: "Veeam", href: "/veeam-partner-dubai" },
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
          { label: "Absen", href: "/absen-partner-dubai" },
          { label: "AVer", href: "/aver-partner-dubai" },
          { label: "Barco", href: "/barco-partner-dubai" },
          { label: "Crestron", href: "/crestron-partner-dubai" },
          { label: "Extron", href: "/extron-partner-dubai" },
          { label: "HP Poly", href: "/poly-partner-dubai" },
          { label: "Jabra", href: "/jabra-partner-dubai" },
          { label: "Logitech", href: "/logitech-meeting-room-devices" },
          { label: "MAXHUB", href: "/maxhub-partner-dubai" },
          { label: "OneScreen" },
          { label: "Yealink", href: "/yealink-partner-dubai" },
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
          { label: "Sennheiser" },
          { label: "Shure" },
          { label: "Yamaha Audio", href: "/yamaha-audio-partner-dubai" },
        ],
      },
    ],
  ] as MenuGroup[][],
};
