// Pieces shared by the IT infrastructure pages (Network & Connectivity: switching & routing, managed Wi-Fi, SD-WAN;
// Unified Communications: IP phone, cloud PBX, call center). They use the same design as the network security pages.
export { ROBOTS, SITE_NAME, CLIENT_LOGOS, CONTACTS, partnerLogo } from "./network-security-shared";

// "Trusted By" strip on the managed Wi-Fi page
export const WIFI_CLIENT_LOGOS = [
  { src: "/assets/images/clients/inb-logo.png", alt: "INB logo" },
  { src: "/assets/images/clients/american-school-logo.png", alt: "American School logo" },
  { src: "/assets/images/clients/multibank-group-logo.png", alt: "MultiBank Group logo" },
  { src: "/assets/images/clients/emaar-logo.png", alt: "Emaar logo" },
  { src: "/assets/images/clients/asgc-logo.png", alt: "ASGC logo" },
];

// Live gs-it.ae URLs in the handoff → routes on this site. A path missing here has no page yet, so its text is left unlinked.
export const ROUTES = {
  switching: "/switching-and-routing-solutions",
  managedWifi: "/managed-wifi-solutions-dubai",
  sdWan: "/sd-wan-branch-connectivity-dubai",
  ipPhone: "/ip-phone-solutions",
  cloudPbx: "/cloud-pbx-dubai",
  callCenter: "/integrated-call-center-solutions", // new design; the older page stays at /call-center-solutions
  networkSolutions: "/network-solutions", // live /network-solutions
  wifi: "/wifi-solutions", // live /wifi-solutions
  cabling: "/structured-cabling-company", // live /structured-cabling-company
  videoConferencing: "/video-conferencing-solutions", // live /video-conferencing-solutions
  yeastarPbx: "/yeastar-partner-dubai", // live /yeastar-p-series-pbx-system (redirects there)
  itAmc: "/it-amc-dubai",
  ngfw: "/next-generation-firewall",
  microsoft365: "/microsoft-365",
  ciscoRouters: "/cisco-network-routers",
  ciscoSwitches: "/cisco-network-switches",
  ciscoPartner: "/cisco-partner-dubai",
  fortinetPartner: "/fortinet-partner-in-dubai",
  yealinkPhones: "/yealink-ip-phones",
  yealinkPartner: "/yealink-partner-dubai",
  yeastarPartner: "/yeastar-partner-dubai",
} as const;
