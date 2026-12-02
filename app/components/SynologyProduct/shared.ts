// Content shared by the Synology NAS product pages (/store/nas/synology/*)

export const SY_IMG = "/assets/images/synology";
export const SY_STORE = "/store/nas/synology";
export const SY_CATEGORY = "/synology-partner-dubai";
// Synology datasheet PDFs, under their original file names
export const SY_DATASHEETS = "/assets/datasheets/synology";

export const syCrumbs = (model: string) => [
  { label: "GS IT Store", href: "" },
  { label: "NAS" },
  { label: "Synology", href: SY_CATEGORY },
  { label: model },
];

export const syHeroButtons = [
  { text: "View Specifications", icon: "ArrowRight", bgButton: "bg-primary", dark: true, href: "#specs" },
  { text: "Enquire Now", icon: "", bgButton: "bg-white", dark: false, href: "#enquiry" },
];

// Upgrade card icons (inner SVG markup from the page design)
export const syIcons = {
  hdd: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3.5"/><path d="M8 17h8"/>',
  drives: '<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3.5"/><path d="M8 17h3M15 17h1"/>',
  bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  ssd: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M7 10h6M7 14h3M17 10v4"/>',
  card: '<rect x="3" y="14" width="18" height="6" rx="1.5"/><path d="M7 17h.01M11 17h.01M12 14V4M8 8l4-4 4 4"/>',
  memory: '<rect x="3" y="7" width="18" height="10" rx="1.5"/><path d="M7 17v3M11 17v3M15 17v3M7 10h2M11 10h2M15 10h2"/>',
  expansion: '<rect x="3" y="4" width="8" height="16" rx="1.5"/><rect x="13" y="4" width="8" height="16" rx="1.5"/><path d="M6 8h2M6 12h2M16 8h2M16 12h2"/>',
  shield: '<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
  fibre: '<rect x="3" y="7" width="18" height="10" rx="2"/><path d="M7 11h4M7 14h2"/><circle cx="16" cy="12" r="2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
};

export const syEnquiryDefaults = {
  tag: "Enquiry",
  submitText: "Send Enquiry",
  messageLabel: "Storage needs",
  messagePlaceholder: "Users, data to store, backup plans, timeline",
};

export const syFootNote =
  "Synology, DiskStation, RackStation, FlashStation and DSM are trademarks or registered trademarks of Synology Inc.";
