import { contactData, portfolioData } from "@/app/components/common/data";
import { CAREERS_EMAIL } from "@/app/components/Careers/data";

// Contact page (/contact-it-services-dubai). Phone and the main email come from the shared contactData,
// the careers email from the careers pages.

export const PAGE_PATH = "/contact-it-services-dubai";

export const seo = {
  title: "Contact GS IT in Dubai | IT, AV & Security Services",
  description:
    `Contact GS IT in Dubai Silicon Oasis. Call ${contactData.phone} or send an enquiry, and a specialist for your network, AV or security project will call you back.`,
};

export const intro = {
  heading: "Contact Us",
  text: "New office, a network that keeps dropping, or a system we already run for you: one message reaches the right GS IT team in Dubai, and a specialist calls you back.",
  phone: { label: "Phone", number: contactData.phone, href: contactData.phoneHref },
  emails: [
    { label: "New enquiries", email: contactData.email },
    { label: "Existing clients", email: "support@gs-it.ae" },
    { label: "Careers", email: CAREERS_EMAIL },
  ],
  hours: {
    title: "Working Hours",
    items: [
      { label: "Mon - Fri", value: "8:30am to 5:30pm" },
      { label: "Remote Support", value: "Available 24/7" },
    ],
  },
};

export const formCopy = {
  messagePlaceholder: "Tell us what you need: sites, users, systems or products",
  submit: "Send Enquiry",
  nextTitle: "What happens next",
  steps: ["We route your message.", "A specialist calls you.", "Together, we confirm next steps."],
};

// Place from https://maps.app.goo.gl/m5ho5BUsLpRtA3r48
const MAP_QUERY = "GS IT (Global Surf IT Infrastructure)";
const MAP_LATLNG = "25.1177885,55.3906747";

export const office = {
  heading: "Visit our",
  highlight: "Dubai office",
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&ll=${MAP_LATLNG}&z=18&output=embed`,
  label: "Office",
  address: ["901, SIT Tower,", "Dubai Silicon Oasis", "P.O. Box 13653, Dubai, UAE."],
  note: "Visiting? Call ahead so the right specialist is free to meet you.",
  stats: [
    { value: `${portfolioData.google_score}/5`, label: "Google rating", google: true },
    { value: "98%", label: "Client Retention" },
  ],
};

// Social profiles. Not used on the page now (no Social section; the ContactPage schema that listed them was removed).
// Brand marks as inner SVG markup (24×24), in each brand's colour
export const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/gsituae/",
    color: "#0A66C2",
    icon: '<rect x="3" y="9" width="4" height="12"/><circle cx="5" cy="5" r="2.2"/><path d="M10 9h3.8v1.8c.6-1.1 2-2.1 4-2.1 3.6 0 4.2 2.3 4.2 5.4V21h-4v-6c0-1.5 0-3.3-2-3.3s-2.3 1.6-2.3 3.2V21H10z"/>',
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/gsituae/",
    color: "#1877F2",
    icon: '<path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',
  },
  {
    name: "X",
    href: "https://x.com/gsituae",
    color: "#111111",
    icon: '<path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"/>',
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
    color: "#FF0000",
    icon: '<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>',
  },
];
