// Technology partners page: copy, partner directory and SEO, from the handoff (gsit-technology-partners-pages-handoff)

export interface Partner {
  name: string;
  description: string;
  status?: string; // partner status shown in the dialog, e.g. "Gold Partner"
  categories: number[]; // indexes into partnerCategories (first one = main category)
  logo: string;
  square?: boolean; // squarer logo: shown taller
  href?: string; // the brand's page on this site; omitted when there is no page yet
  keywords?: string; // extra search words
}

// index 0 is "All partners"
export const partnerCategories = ["All partners", "Cybersecurity", "Cloud & AI", "IT Infrastructure", "AV & Workplace"];

// what to share when enquiring, by category
export const partnerAsk = [
  "",
  "Tell us how many users, devices and sites you need to protect.",
  "Share your current subscriptions, user count and migration plans.",
  "Share your office locations, device count and existing hardware.",
  "Share your room dimensions, seating capacity and conferencing platform.",
];

// A to Z
export const partners: Partner[] = [
  {
    name: "Absen",
    description: "LED video walls and fine-pitch LED displays.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/absen.webp",
    href: "/absen-partner-dubai",
  },
  {
    name: "Acronis",
    description: "Cloud backup, recovery and endpoint protection.",
    status: "Gold Service Provider",
    categories: [1, 2],
    logo: "/assets/images/technology-partners/logos/acronis.webp",
    href: "/acronis-partner-dubai",
  },
  {
    name: "AVer",
    description: "PTZ cameras and video bars for larger rooms.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/aver.webp",
    href: "/aver-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Barco",
    description: "ClickShare wireless presentation and conferencing.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/barco.webp",
    href: "/barco-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Biamp",
    description: "Networked audio processing and conferencing.",
    status: "Authorised Dealer",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/biamp.webp",
    href: "/biamp-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Bose Professional",
    description: "Installed loudspeakers and amplifiers.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/bose-professional.webp",
    square: true,
    href: "/bose-professional-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Cisco",
    description: "Switches, routers, Wi-Fi, firewalls, IP phones and video conferencing.",
    categories: [3, 1, 4],
    logo: "/assets/images/technology-partners/logos/cisco.webp",
    href: "/cisco-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Clevertouch",
    description: "Interactive touchscreens for meeting rooms and classrooms.",
    status: "Authorized Partner",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/clevertouch.webp",
    href: "/clevertouch-partner-dubai",
  },
  {
    name: "Crestron",
    description: "Room control, AirMedia and DM NVX AV-over-IP.",
    status: "Certified Integrated Partner",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/crestron.webp",
    href: "/crestron-partner-dubai",
    keywords: "audio",
  },
  {
    name: "CrowdStrike",
    description: "Falcon endpoint protection, cloud security and threat detection.",
    categories: [1, 2],
    logo: "/assets/images/technology-partners/logos/crowdstrike.webp",
    href: "/crowdstrike-partner-dubai",
  },
  {
    name: "ESET",
    description: "Lightweight endpoint security for mixed device fleets.",
    categories: [1],
    logo: "/assets/images/technology-partners/logos/eset.webp",
    href: "/eset-partner-dubai",
  },
  {
    name: "Extron",
    description: "Signal switching, distribution and control.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/extron.webp",
    href: "/extron-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Fortinet",
    description: "FortiGate firewalls, FortiSwitch and FortiAP Wi-Fi.",
    status: "Authorized Partner",
    categories: [1, 3],
    logo: "/assets/images/technology-partners/logos/fortinet.webp",
    href: "/fortinet-partner-in-dubai",
  },
  {
    name: "HP Poly",
    description: "Video bars, room kits and desk phones.",
    categories: [4, 3],
    logo: "/assets/images/technology-partners/logos/hp-poly.webp",
    href: "/poly-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Huawei",
    description: "HiSecEngine firewalls, enterprise networking, storage, backup and IdeaHub meeting room displays.",
    status: "Authorized Enterprise Partner",
    categories: [3, 1, 4],
    logo: "/assets/images/technology-partners/logos/huawei.webp",
    href: "/huawei-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Jabra",
    description: "PanaCast meeting room video cameras.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/jabra.webp",
    href: "/jabra-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "JBL",
    description: "Installed speakers, PA and amplification.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/jbl.webp",
    square: true,
    href: "/jbl-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Logitech",
    description: "Room video kits for Microsoft Teams and Zoom.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/logitech.webp",
    href: "/logitech-meeting-room-devices",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "MAXHUB",
    description: "Interactive displays and all-in-one meeting boards.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/maxhub.webp",
    href: "/maxhub-partner-dubai",
  },
  {
    name: "Microsoft",
    description: "Microsoft 365, Teams, Azure, Copilot, Defender, Entra and Intune.",
    status: "Solutions Partner: Modern Work, Security",
    categories: [2, 1, 3, 4],
    logo: "/assets/images/technology-partners/logos/microsoft.webp",
    href: "/microsoft-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Mimecast",
    description: "Email security, continuity and archiving.",
    categories: [1],
    logo: "/assets/images/technology-partners/logos/mimecast.webp",
    href: "/mimecast-partner-dubai",
  },
  {
    name: "Neat",
    description: "All-in-one video devices for Teams and Zoom Rooms.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/neat.webp",
    href: "/neat-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "OneScreen",
    description: "Interactive displays for collaboration.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/onescreen.webp",
  },
  {
    name: "Palo Alto Networks",
    description: "Next-generation firewalls and cloud security.",
    categories: [1, 2],
    logo: "/assets/images/technology-partners/logos/palo-alto-networks.webp",
    href: "/palo-alto-networks-partner-dubai",
  },
  {
    name: "QNAP",
    description: "NAS, cloud storage and immutable backups.",
    categories: [3, 2, 1],
    logo: "/assets/images/technology-partners/logos/qnap.webp",
    href: "/qnap-partner-dubai",
  },
  {
    name: "QSC",
    description: "Q-SYS audio, video and control platform.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/qsc.webp",
    href: "/qsc-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Safetica",
    description: "Data loss prevention and insider risk control.",
    categories: [1],
    logo: "/assets/images/technology-partners/logos/safetica.webp",
    href: "/safetica-partner-dubai",
  },
  {
    name: "Sennheiser",
    description: "TeamConnect ceiling and wireless microphones.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/sennheiser.webp",
    keywords: "audio",
  },
  {
    name: "SentinelOne",
    description: "Endpoint and cloud protection with automated response.",
    categories: [1, 2],
    logo: "/assets/images/technology-partners/logos/sentinelone.webp",
    href: "/sentinelone-partner-dubai",
  },
  {
    name: "Shure",
    description: "Ceiling array and wireless microphones.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/shure.webp",
    keywords: "audio",
  },
  {
    name: "Sophos",
    description: "Firewalls, endpoint and email security, Wi-Fi and switches.",
    status: "Gold Partner",
    categories: [1, 3],
    logo: "/assets/images/technology-partners/logos/sophos.webp",
    href: "/sophos-partner-dubai",
  },
  {
    name: "Synology",
    description: "NAS storage, backup and recovery.",
    categories: [3, 1],
    logo: "/assets/images/technology-partners/logos/synology.webp",
    href: "/synology-partner-dubai",
  },
  {
    name: "Ubiquiti",
    description: "UniFi switches, Wi-Fi and gateways with firewall protection.",
    categories: [3, 1],
    logo: "/assets/images/technology-partners/logos/ubiquiti.webp",
    square: true,
    href: "/ubiquiti-partner-dubai",
  },
  {
    name: "Veeam",
    description: "Backup and recovery for servers, cloud workloads and Microsoft 365.",
    categories: [1, 2, 3],
    logo: "/assets/images/technology-partners/logos/veeam.webp",
    href: "/veeam-partner-dubai",
  },
  {
    name: "Yamaha",
    description: "Pro audio mixing and conferencing audio.",
    categories: [4],
    logo: "/assets/images/technology-partners/logos/yamaha.webp",
    href: "/yamaha-audio-partner-dubai",
    keywords: "audio",
  },
  {
    name: "Yealink",
    description: "Video bars, room systems and IP phones.",
    status: "Gold Video Conferencing Partner",
    categories: [4, 3],
    logo: "/assets/images/technology-partners/logos/yealink.webp",
    href: "/yealink-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
  {
    name: "Yeastar",
    description: "IP phone systems, chat and video meetings.",
    categories: [3, 4],
    logo: "/assets/images/technology-partners/logos/yeastar.webp",
    href: "/yeastar-partner-dubai",
    keywords: "meeting rooms video conferencing",
  },
];

const IMG = "/assets/images/technology-partners";

export const technologyPartnersPage = {
  slug: "technology-partners",
  seo: {
    title: "Technology Partners in Dubai: IT, Security and AV | GS IT",
    description:
      "Explore GS IT’s technology partners in Dubai. Find brands for cybersecurity, cloud, infrastructure and AV, and discuss your project with our engineers.",
    image: `${IMG}/og-technology-partners.jpg`,
    imageAlt: "GS IT technology partners in Dubai for cybersecurity, cloud, IT infrastructure and AV",
  },
  hero: {
     
    tag: "Technology partners · Dubai",
    heading: "Technology Partners in Dubai",
    highlightLast: 3,
    description:
      "Our engineers help you choose technology that fits your existing systems, then install and support it across your Dubai offices.",
    image: `${IMG}/cover.webp`,
    mobileImage: `${IMG}/cover-900.webp`,
    imageAlt: "Technology partner logos for IT, security and AV",
    buttons: [
      { text: "Explore partners", href: "#directory" },
      { text: "Talk to an expert", href: "#contact", outline: true },
    ],
  },
  directory: {
    head: { tag: "Directory", heading: "Partner directory", highlightLast: 1 },
    searchLabel: "Search by brand or product",
    noResults: "No matching partners. Try another brand or product.",
    initial: 8, // cards shown under "All partners" before "View all partners"
  },
  faq: {
    head: {
      tag: "Choosing a brand",
      heading: "Choosing the right brand",
      highlightLast: 2,
      subhead:
        "Tell us what you already use, where it falls short and what you want to spend. Our engineers can compare options and explain how each one fits your existing systems.",
    },
    items: [
      {
        question: "Can I combine products from different brands?",
        answer:
          "Yes. For a meeting room, for example, we check how the camera, microphones and displays work with your conferencing platform and network before recommending a setup.",
      },
      {
        question: "Is GS IT an authorised partner for every brand?",
        answer:
          "Partner status varies by manufacturer. Open a brand in the directory to see listed credentials. If your tender requires a specific authorisation, ask us for current documentation before you order.",
      },
      {
        question: "What should I compare beyond the purchase price?",
        answer:
          "Include licensing renewals, installation, training, warranty terms and ongoing support. Ask for a breakdown over the period you expect to use the system.",
      },
      {
        question: "Can GS IT support equipment I already own?",
        answer:
          "Share your models, locations and warranty details so we can confirm coverage and response times for your equipment. Explore our IT maintenance contracts.",
        links: [{ text: "IT maintenance contracts", href: "/it-amc-dubai" }],
      },
    ],
  },
  contact: {
    image: `${IMG}/contact.webp`,
    tag: "Contact",
    heading: "Talk to an engineer",
    highlightLast: 2,
    description: "Share your project requirements or a shortlist of brands. We’ll help you compare your options.",
    button: { text: "Request a consultation", href: "/contact-it-services-dubai" },
  },
};
