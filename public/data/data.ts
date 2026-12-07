export const footerData = {
  logo: "/assets/images/logo.svg",
  address: ["P.O.Box 13653, 901 – SIT Tower", "Dubai Silicon Oasis", "Dubai, UAE"],
  contact: {
    email: "hello@gs-it.ae",
    phone: "+971 4 578 6518",
  },
  social: [
    { icon: "/assets/images/icons/twitter-x.svg", alt: "X", href: "https://x.com/gsituae", h: "h-[20px]" },
    { icon: "/assets/images/icons/linkedin.svg", alt: "LinkedIn", href: "https://www.linkedin.com/company/gsituae/?originalSubdomain=ae", h: "h-[20px]" },
    { icon: "/assets/images/icons/facebook.svg", alt: "Facebook", href: "https://www.facebook.com/gsituae/", h: "h-[20px]" },
    { icon: "/assets/images/icons/youtube.svg", alt: "YouTube", href: "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg", h: "h-[15px]" },
  ],
  navColumns: [
    {
      title: "About GS IT",
      links: [
        { label: "About Us", href: "/" },
        { label: "Careers", href: "/" },
        { label: "Blogs", href: "/" },
        { label: "Case Studies", href: "/" },
        { label: "Events & Webinars", href: "/" },
      ],
    },
    {
      title: "Our Service",
      links: [
        { label: "Structured Cabling", href: "/structured-cabling" },
        { label: "Switching Routing", href: "/switching-routing" },
        { label: "Managed WiFI", href: "/managed-wi-fi-solutions" },
        { label: "VPN Solutions", href: "/" },
        { label: "Proxy Services", href: "/" },
        { label: "Work From Home", href: "/" },
      ],
    },
    {
      title: "Solutions By Area ",
      links: [
        { label: "AV Solutions", href: "/av-solutions" },
        { label: "ICT Solutions", href: "/" },
        { label: "Cloud Solutions", href: "/cloud-solutions" },
      ],
    },
  ],
  groupCompanies: [
    { logo: "/assets/images/gs-digital.svg", alt: "GS.Digital", href: "#" },
    { logo: "/assets/images/gs-it-security.svg", alt: "GS.IT Security", href: "#" },
    { logo: "/assets/images/gs-av.svg", alt: "GS.AV", href: "#" },
  ],
  legal: [
    { label: "Legal Page", href: "/" },
    { label: "Privacy", href: "/" },
    { label: "Modern Slavery Statement", href: "/" },
  ],
  copyright: "©2026 GS.IT. All rights reserved",
};
// data/headerData.ts
export const headerData = {
  logo: "/assets/images/logo.svg",
  // dropdown: shows a chevron; its panel lists children (empty until the menu items are supplied)
  nav: [
    { label: "Solutions", href: "/", dropdown: true, children: [] as { label: string; href: string }[] },
    { label: "Product & licensing", href: "/", dropdown: true, children: [] as { label: string; href: string }[] },
    { label: "Case studies", href: "/", dropdown: false, children: [] as { label: string; href: string }[] },
    { label: "Company", href: "/", dropdown: true, children: [] as { label: string; href: string }[] },
    { label: "Contact", href: "/contact-it-services-dubai", dropdown: false, children: [] as { label: string; href: string }[] },
  ],
  cta: {
    label: "Book a free IT assessment",
    href: "/contact-it-services-dubai",
  },
};