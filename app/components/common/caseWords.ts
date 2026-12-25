// Words that always display exactly as written here, even inside text the design forces into another case
// (ALL CAPS section tags, sentence-case buttons) and in title-case headings. Add a word once and every page follows.
//
// - Matching is exact: "IT" protects "IT" but never the ordinary word "it"; write each word in its standard form
//   (PoE, iSCSI, macOS), the way it should appear in the content.
// - Whole words only: "AV" matches "AV" and "AV-over-IP", not "AVAILABLE"; "IP" does not match inside "IPTV".
// - Plurals come free: "VLAN" also keeps "VLANs", "FortiGate" also keeps "FortiGates".
// - Display only: the HTML text is unchanged, so SEO is not affected.
// - Only words with a fixed spelling belong here: acronyms, units and brand/product names with their own casing.
//   Not ordinary capitalized names (Dubai, Cisco): they would stay "Dubai" inside an ALL CAPS tag; they go in
//   NAME_WORDS below. Model codes (SIP-T88W, IP67) need no entry: KeepCase keeps them automatically.
// - A component that forces case (uppercase / lowercase / capitalize) on content text should render it with
//   <KeepCase text={…} /> from "./KeepCase" so these words survive. Already done in CustomButton,
//   AdminCustomButton, SectionTag, EnquiryTabs, DarkCta and the Sophos heroes.
export const CASE_WORDS: string[] = [
  // Company and region
  "GS IT", "GS AV", "UAE", "SIRA", "TDRA", "DIFC", "ADGM", "CBUAE", "NESA", "PDPL",

  // Services and business
  "IT", "AV", "MEP", "AMC", "ELV", "SLA", "AI", "GenAI", "ML", "LLM", "NLP", "SOC", "NOC", "MSP", "ISP", "SME", "SMB",
  "CEO", "CIO", "vCIO", "HR", "ERP", "CRM", "KPI", "OEM", "RMA", "BOQ", "POC", "BYOD", "BYOM", "VAPT", "CapEx", "OpEx", "DevOps",
  "SaaS", "BaaS", "DaaS", "DRaaS", "CCaaS", "FGaaS", "RTO", "RPO", "RMM", "HVAC", "BMS", "PMS", "POS", "ATM", "GIS",
  "SCADA", "CAD", "ISO", "IEEE", "FCC", "CE", "UL", "RoHS", "WEEE", "UKCA", "ETL", "CB", "VCCI", "BSMI", "RCM", "ISED", "SGCC", "KC", "NOM", "OT",
  "ID", "PIN", "QR", "CMS", "LMS", "KG", "STEM", "SCU", "TechMagic", "MultiBank", "SPC", "SVG", "DWG", "ICU", "AED",

  // Audio-visual and display
  "CCTV", "IPTV", "VMS", "NVR", "PTZ", "ANPR", "ANP", "CTS", "AVIXA", "LPR", "DSP", "AEC", "AGC", "ANC", "EQ", "SPL", "MEMS", "XLR",
  "HDMI", "HDBaseT", "SDVoE", "AVoIP", "AV-over-IP", "NDI", "Q-SYS", "QSC", "AMX", "JBL", "DisplayPort",
  "DisplayLink", "AirPlay", "LED", "LCD", "TFT", "HD", "UHD", "HDR", "CMOS", "RGB", "TV", "PC", "VESA", "KVM",
  "HFOV", "DFOV", "VFOV", "FoV", "DFoV", "HFoV", "WDR", "LiDAR", "tVOC", "EDLA", "MAXHUB", "SMART", "ClickShare", "IR", "CEC",
  "RCA", "OPS", "AVC", "MP", "AR", "BSS", "HAC", "DLED", "NTSC", "VGA", "DP", "SPDIF", "TVOC", "SD", "COB", "RSS", "MPEG", "WMV", "MKV", "FLV", "TS", "MP3", "JPG", "JPEG",
  "HDCP", "RS-232", "AVB", "BGM", "PA", "VuWall",
  "BMP", "PNG", "GIF", "GOB", "SMD",

  // Networking and connectivity
  "IP", "IPsec", "ANSI", "TIA", "EIA", "ICT", "Wi-Fi", "PoE", "UPOE", "GbE", "LAN", "WAN", "WLAN", "VLAN", "VXLAN", "EVPN", "VRF", "SD-WAN",
  "SD-RED", "SD-Access", "MPLS", "BGP", "OSPF", "EIGRP", "RIP", "IS-IS", "LACP", "LLDP-MED", "IGMP", "DHCP", "DNS",
  "NAT", "ARP", "TCP", "UDP", "QUIC", "HTTPS", "SNMP", "SNTP", "STUN", "RTSP", "DSCP", "QoS", "ToS", "ACL", "MAC",
  "MACsec", "RadSec", "RADIUS", "SSID", "BSSID", "PPSK", "MIMO", "MU-MIMO", "OFDMA", "DFS", "WPA3", "LTE", "RF",
  "NFC", "RFID", "BLE", "GPS", "LoRaWAN", "IoT", "SFP", "SFP+", "QSFP+", "QSFP-DD", "RJ-45", "UTP", "CWDM", "OTDR",
  "PSE", "PSU", "UPS", "PHY", "DIN", "EtherChannel", "StackPower", "StackWise", "CleanAir", "UniFi", "CloudKey",
  "GE", "AP", "HA", "RPS", "ISR", "MX", "XG", "VDOM", "CLI", "MGMT", "DSL", "MAB", "REST", "RFC", "GPIO", "AC", "DC",
  "PD", "TX", "RX", "UBB", "FortiSwitches", "OTA", "OTG",

  // Unified communications
  "VoIP", "PBX", "SIP", "SRTP", "PSTN", "ISDN", "EuroISDN", "BRI", "FXO", "FXS", "DECT", "IVR", "SMS", "SBC",
  "UC", "MTRoW", "BroadWorks", "BroadSoft", "GoToMeeting", "GoToRoom", "BlueJeans", "RingCentral", "CXone",
  "DingTalk", "WeLink", "VooV", "WhatsApp", "iLBC", "RDP", "PCMU", "PCMA", "AMR-WB", "AMR-NB", "DND", "DSS", "KEM",
  "VVX", "RoomMate",

  // Security
  "VPN", "ZTNA", "SASE", "CASB", "NGFW", "WAF", "IPS", "XDR", "EDR", "MDR", "NDR", "SIEM", "DLP", "PAM", "IAM",
  "MFA", "SSO", "SAML", "LDAP", "PKI", "TPM", "OTP", "TOTP", "HOTP", "TLS", "SSL", "SSH", "AES", "DMARC", "DKIM",
  "SPF", "BEC", "DoS", "DDoS", "MDM", "MAM", "UEM", "EMS", "EPP", "LAPS", "AMSI", "DSPM", "KQL", "MITRE", "OpenID",
  "reCAPTCHA", "eDiscovery", "BitLocker", "FileVault", "TrustZone", "SnortML", "ESET", "CrowdStrike",
  "SentinelOne", "NinjaOne", "KuppingerCole", "SpiderLabs", "InsightVM", "TruRisk", "SecPod", "X-Ops", "VBSpam",

  // Compute, storage and cloud
  "NAS", "SAN", "RAID", "SSD", "HDD", "NVMe", "PCIe", "SATA", "iSCSI", "eMMC", "ECC", "RAM", "DRAM", "CPU", "vCPU", "GPU",
  "NPU", "IOPS", "NTFS", "OS", "VM", "VMware", "vSphere", "ESXi", "Hyper-V", "XenServer", "AHV", "AWS", "vWAN",
  "ExpressRoute", "SQL", "MySQL", "MariaDB", "SAP", "HANA", "RHEL", "CentOS", "SDK", "API", "UI", "URL", "XML",
  "PDF", "cPanel", "IMAP", "PST", "SoC", "IBM", "AMD", "HP", "LG", "USB", "USB-A", "USB-B", "USB-C", "Type-A", "Type-B",
  "Type-C", "PnP", "GB", "TB", "MB", "SIM", "TOPS", "ARM", "VPS",

  // Units (letters only; numbers stay with them: "5 GHz", "48 dB")
  "GHz", "MHz", "kHz", "dB", "dBA", "dBi", "dBm", "kV", "kW", "mA", "mAh", "Hz", "VAC", "RH", "Wh",

  // Operating systems and software
  "macOS", "iOS", "iPadOS", "IOS", "ChromeOS", "webOS", "RoomOS", "CollabOS", "HarmonyOS", "VideoOS", "iPhone", "iPad",
  "MacBook", "SharePoint", "OneDrive", "PowerPoint", "YouTube", "ChatGPT", "InfoPath",

  // Fortinet
  "FortiGate", "FortiAP", "FortiSwitch", "FortiSwitchOS", "FortiOS", "FortiAnalyzer", "FortiManager", "FortiClient",
  "FortiCare", "FortiEdge", "FortiGuard", "FortiSASE", "FortiPAM", "FortiEDR", "FortiXDR", "FortiToken",
  "FortiAuthenticator", "FortiNAC", "FortiAI", "FortiFlex", "FortiDLP", "FortiLink", "FortiExtender",
  "FortiCloud", "FortiPoints", "FortiSandbox",

  // Sophos and Huawei
  "XGS", "SFOS", "CloudEngine", "AirEngine", "NetEngine", "HiSecEngine", "OceanStor", "OceanProtect", "IdeaHub",
  "IdeaShare", "IdeaManager", "eKit", "eKitEngine", "iMaster",

  // Yealink, Logitech, Clevertouch and other AV brands
  "MeetingBar", "MeetingBoard", "SmartVision", "DeskVision", "RoomCast", "RoomSensor", "RoomPanel", "RoomConnect",
  "YeaCast", "MCore", "MTouch", "MShare", "MSpeaker", "MVC", "BaseStation", "MeetUp", "RightSight", "RightSound",
  "RightLight", "RightSense", "TeamConnect", "ConferenceCam", "CleverShare", "CleverLive", "CleverMDM",
  "IntelliFocus", "IntelliFrame", "PanaCast", "AVer", "AVHub", "XBar", "XBoard", "XCore", "SkyWave",
  "ControlSpace", "IntelliMix", "SpeechLine", "MobileConnect", "ProVisionaire", "TouchFlow", "DesignMax", "EdgeMax",
  "FreeSpace", "ArenaMatch", "ShowMatch", "PowerShare", "VoiceLift", "PoleVault", "WallVault", "TouchLink",
  "ShareLink", "RealPresence", "SoundStation", "BeaconHD", "AirMedia", "XProtect", "OneScreen", "EShare", "GoBright", "QuizWiz", "SuprNotes", "SnapCam", "LearningHub",
  "NoiseBlockAI", "DirectorAI", "CryptoGuard", "VideoGuard", "ActiveProtection", "BreakingPoint",

  // Synology
  "DiskStation", "RackStation", "FlashStation",
];

// Brand, product and place names written with one capital (Cisco, Dubai). Kept only where the design forces text to
// lowercase (CustomButton, AdminCustomButton): "Book a Cisco demo" stays "Book a Cisco demo", not "Book a cisco demo".
// Not kept in ALL CAPS tags, where "CISCO PARTNER IN DUBAI" is the right form; that is why they are not in CASE_WORDS.
// Same matching as CASE_WORDS (exact, whole words, plurals). Leave out names that are also everyday words written
// with a capital in title-case labels (Teams, Zoom, Edge, Core, Hub): "Support for IT Teams" must still become
// "Support for IT teams". Use the full name instead ("Microsoft Teams", "Zoom Rooms").
export const NAME_WORDS: string[] = [
  // Places
  "Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "Al Ain", "Jebel Ali",
  "Emirates", "Middle East", "Saudi Arabia", "Oman", "Qatar", "Bahrain", "Kuwait",

  // Brands (partner directory and product pages)
  "Absen", "Acronis", "Barco", "Biamp", "Bose", "Bose Professional", "Cisco", "Meraki", "Webex", "Clevertouch",
  "Crestron", "Extron", "Fortinet", "Huawei", "Jabra", "Logitech", "Microsoft", "Microsoft Teams", "Microsoft 365",
  "Teams Rooms", "Azure", "Intune", "Entra", "Copilot", "Mimecast", "Palo Alto Networks", "Safetica", "Sennheiser",
  "Shure", "Sophos", "Synology", "Ubiquiti", "Veeam", "Yamaha", "Yealink", "Yeastar", "HP Poly", "Poly", "Neat",
  "Zoom Rooms", "Google Meet", "Google", "Android", "Apple", "Samsung", "Hikvision", "Dahua", "Bosch",
  "Honeywell", "Genetec", "Avigilon", "Kramer", "Dell", "Lenovo", "Wandr", "Lessn", "Scrybe", "Amplifyr", "Schoology", "Moodle", "Google Classroom", "Chromebook",
  "Hubware", "Mali", "Facebook", "Instagram", "Canva", "Bluetooth", "Cortex", "Dante",
  "Zimbra", "Zoho", "Zoho Mail", "Plesk", "Gmail", "Google Workspace", "Exchange Online", "Sony", "Polywall", "Panoptec",

  // Product names made of everyday words, kept as whole phrases only ("Plan Teams calling", "Get a Cyber Protect
  // Cloud proposal"); the single words stay ordinary
  "Teams calling", "Teams Phone", "Cyber Protect Cloud", "Advanced Backup", "Power Automate", "Power Apps",
  "Microsoft Forms",
];

// ---------------------------------------------------------------------------------------------------------------
// Title case (used by toTitleCase in ./titleCase). Chicago Manual of Style rules. All entries lowercase.
// Words with a capital after the first letter (PoE, iPhone, FortiGate, PCs) and words with a digit (4K, X50, 24/7)
// are never changed by title case even when they are missing from CASE_WORDS; CASE_WORDS is still where they belong,
// because tags and buttons need the list.
// ---------------------------------------------------------------------------------------------------------------

/** Lowercase inside a title (never as the first or last word, or right after ":" "." "?" "!" "—"). */
export const TITLE_MINOR_WORDS: string[] = [
  // articles
  "a", "an", "the",
  // coordinating conjunctions
  "and", "but", "or", "nor", "for",
  // prepositions
  "as", "at", "by", "in", "of", "off", "on", "per", "to", "via", "vs",
  "from", "into", "onto", "over", "upon", "with",
  // infinitive "to" is covered above; "up", "out", "down" are left out on purpose: in titles they are almost always
  // part of a verb ("Set Up", "Stand Out", "Shut Down"), which Chicago capitalizes.
];

/** Verb + particle phrases: the particle is part of the verb, so it is capitalized even though it looks like a
 *  preposition. Write each one as it should appear. Leave out phrases whose first word is often a noun:
 *  "Log In" would turn "Every Log in One Place" into "Every Log In One Place". */
export const TITLE_PHRASES: string[] = [
  "Sign In",
  "Check In",
  "Plug In",
  "Opt In",
  "Dial In",
  "Turn On",
  "Switch On",
  "Turn Off",
  "Switch Off",
  "Sign Off",
  "Take Over",
  "Hand Over",
];

/** Stay lowercase right after a number: "400 mm", "30 fps". */
export const TITLE_UNITS: string[] = ["mm", "cm", "m", "km", "kg", "g", "ms", "fps", "ft", "in", "sq", "lm"];

/** A "." after these does not end a sentence, and they stay lowercase. */
export const TITLE_ABBREVIATIONS: string[] = ["vs", "etc", "approx"];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Longest first, so "GS IT" wins over "IT". The "no letter before" check is done in KeepCase (no regex lookbehind:
// older Safari cannot parse it). "s?": plurals (VLANs, FortiGates) keep their case too.
const wordsRe = (words: string[]) =>
  new RegExp(
    `(${[...words]
      .sort((a, b) => b.length - a.length)
      .map(escape)
      .join("|")})s?(?![A-Za-z0-9])`,
    "g",
  );

export const CASE_WORDS_RE = wordsRe(CASE_WORDS);
/** CASE_WORDS and NAME_WORDS in one pass, so the longest wins where they overlap ("HP Poly" over "HP"). */
export const CASE_AND_NAME_WORDS_RE = wordsRe([...CASE_WORDS, ...NAME_WORDS]);
