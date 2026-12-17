// Pieces shared by the ELV & Surveillance pages (access control, visitor management, queue management, AI video analytics & ANPR)

// Live gs-it.ae URLs in the handoff → routes on this site
export const ELV_ROUTES = {
  elv: "/elv-company-in-dubai", // live /elv-company-in-dubai
  cctv: "/cctv-solutions", // live /sira-approved-cctv-company-dubai
  cctvInstallation: "/cctv-installation-and-maintenance",
  cctvAmc: "/cctv-amc-services-dubai",
  accessControl: "/access-control-systems",
  visitor: "/visitor-management-system",
  queue: "/queue-management-system",
  aiAnalytics: "/ai-video-analytics-anpr",
  intercom: "/intercom-systems",
  biometric: "/biometric-attendance-solutions-dubai", // live /biometric-attendance-system
  itAmc: "/it-amc-dubai",
} as const;

export const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

// Call-back form fields: name, work email and phone, then the page's "What do you need?" select
export const callbackFields = (options: string[], placeholder = "Select a solution") => [
  { name: "name", label: "Name", type: "text" as const, required: true, autoComplete: "name" },
  { name: "email", label: "Work email", type: "email" as const, required: true, autoComplete: "email", half: true },
  { name: "phone", label: "Phone number", type: "tel" as const, required: true, autoComplete: "tel", half: true },
  { name: "service", label: "What do you need?", type: "select" as const, required: true, placeholder, options },
];
