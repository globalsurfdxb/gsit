// Pieces shared by the network & application security pages (NGFW, cloud firewall, WAF, AI application security)
import type { CrumbItem } from "@/app/components/common/Banner/BannerMain";
import { contactData } from "@/app/components/common/data";

export const ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const SITE_NAME = "GS IT - IT Solutions Company Dubai";

// Home › Cybersecurity › page
export const CRUMBS = (page: string): CrumbItem[] => [{ label: "Home", href: "/" }, { label: "Cybersecurity", href: "/cyber-security-solutions-dubai" }, { label: page }];

// "Trusted By" strip
export const CLIENT_LOGOS = [
  { src: "/assets/images/clients/united-foods-logo-large.png", alt: "United Foods logo" },
  { src: "/assets/images/clients/tiger-group-logo-large.png", alt: "Tiger Group logo" },
  { src: "/assets/images/clients/tasleeh-facilities-management-logo-large.png", alt: "Tasleeh Facilities Management logo" },
  { src: "/assets/images/clients/mirfa-logo-large.png", alt: "Mirfa logo" },
  { src: "/assets/images/clients/seara-logo-large.png", alt: "Seara logo" },
  { src: "/assets/images/clients/bayara-logo-large.png", alt: "Bayara logo" },
  { src: "/assets/images/clients/odoo-logo-large.png", alt: "Odoo logo" },
];

export const partnerLogo = (file: string, alt: string) => ({ src: `/assets/images/partners/${file}`, alt });

// Call and email links beside the closing enquiry form
export const CONTACTS = [
  { label: "Call", text: contactData.phone, href: contactData.phoneHref },
  { label: "Email", text: contactData.email, href: `mailto:${contactData.email}` },
];
