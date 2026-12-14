import { portfolioData, portfolioFormatted } from "@/app/components/common/data";

// Fixed text for the careers pages. The jobs themselves come from the admin
// Careers page (published jobs only), see app/lib/careers.ts.

const IMG = "/assets/images/careers";

export const CAREERS_EMAIL = "careers@globalsurf.ae";

export const seo = {
  title: "Careers at GS IT | IT & AV Jobs in Dubai",
  description:
    "Join GS IT in Dubai. See current openings in IT and AV sales, engineering and delivery, and send us your CV.",
  url: "https://www.gs-it.ae/careers",
  image: `${IMG}/banner.jpeg`,
};

export const heroData = {
  tag: "Careers at GS IT",
  heading: "Work with GS IT. \n Join our team in Dubai.",
  highlightLast: 5,
  description:
    "Our engineers, consultants and sales team deliver IT, AV, cloud and security projects for businesses across the UAE. See the current openings below.",
  cta: "See open roles",
  ctaHref: "#open-roles",
  image: `${IMG}/banner.webp`,
  imageAlt: "GS IT engineers at work in the Dubai office",
};

const NUMBER_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];

/** "Two roles in Dubai." from the number of published jobs. */
export function openingsHeading(count: number) {
  if (count === 0) return { heading: "Current openings. \n None open right now.", highlightLast: 4 };
  const number = NUMBER_WORDS[count] ?? String(count);
  return { heading: `Current openings. \n ${number} ${count === 1 ? "role" : "roles"} in Dubai.`, highlightLast: 4 };
}

export const openingsData = {
  tag: "Open roles",
  subhead:
    "Every role is based at our Dubai office. Open a role to read the full description and apply with your CV.",
  emptyText: "We have no openings right now, but we still read every CV we receive.",
};

export const noRoleData = {
  title: "No role that fits?",
  description: "Send us your CV and we'll contact you if a suitable role opens.",
  email: CAREERS_EMAIL,
};

export const whyData = {
  tag: "Why GS IT",
  heading: "One team. \n Every layer of IT.",
  highlightLast: 4,
  subhead: `You'll work alongside ${portfolioFormatted.employees}+ specialists who design, install and support IT, AV, cloud and security systems for UAE businesses.`,
  stats: [
    { value: `${portfolioData.years}+`, unit: "Years", label: "years serving UAE businesses" },
    { value: `${portfolioFormatted.employees}+`, label: "specialists across IT, AV, cloud and security" },
    { value: `${portfolioFormatted.clients}+`, label: "clients, from single offices to government sites" },
    { value: "98%", label: "client retention" },
  ],
  image: `${IMG}/team.jpeg`,
  imageAlt: "Audience at a GS IT event",
};

// Job detail page
export const detailData = {
  tag: "Careers at GS IT",
  descriptionHeading: "Job description",
  summaryHeading: "About the role",
  responsibilitiesHeading: "Key responsibilities",
  defaultNote: "NB: Apply if this description matches your experience.",
  backLabel: "All open roles",
  backgroundImage: `${IMG}/creer-details-banner.jpeg`,
};

// Shown in place of the application form when the admin sets a job to Closed.
export const closedData = {
  badge: "Role closed",
  heading: "This role is no longer open",
  description: "We are not taking applications for this role. See our current openings, or send us your CV for future roles.",
  openRolesText: "See open roles",
  openRolesHref: "/careers#open-roles",
};

export const applyData = {
  jobTypeLabel: "Job type",
  locationLabel: "Location",
  heading: "Apply for this role",
  subhead: "Send us your details and CV.",
  fileHint: "PDF or Word document, up to 4 MB",
  submitText: "Apply Now",
  afterText: "Thank you for your interest. If your experience matches the role, our hiring team will be in touch.",
};
