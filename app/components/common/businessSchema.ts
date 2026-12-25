import { SITE, CANONICAL_SITE } from "./site";
import { contactData } from "./data";

// The single source for the GS IT business entity (ProfessionalService) in every page's JSON-LD.
// Change the company's details here, not in the pages.

// The business ID and homepage are on the live domain (same as the canonical links); images stay on SITE, where the files are served
export const BUSINESS_ID = `${CANONICAL_SITE}/#organization`;

// Points another schema item (Service.provider, VideoObject.publisher, ...) at the business entity on the same page
export const businessRef = { "@id": BUSINESS_ID };

/**
 * The site-wide GS IT ProfessionalService block. The shared layout prints it once on every page as its own
 * JSON-LD script (BusinessJsonLd), so pages don't add it to their own schema; they point at it with businessRef.
 */
export const professionalServiceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: "GS IT",
  legalName: "Global Surf IT Infrastructure",
  alternateName: "GS IT (Global Surf IT Infrastructure)",
  url: `${CANONICAL_SITE}/`,
  logo: { "@type": "ImageObject", url: `${SITE}/assets/images/gs-it-logo.png`, width: 200, height: 61 },
  image: `${SITE}/assets/images/gs-it-logo.png`,
  telephone: contactData.phoneTel,
  email: contactData.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
    postOfficeBoxNumber: "13653",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  geo: { "@type": "GeoCoordinates", latitude: 25.117789, longitude: 55.390675 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:30",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  sameAs: [
    "https://x.com/gsituae",
    "https://www.facebook.com/gsituae/",
    "https://www.linkedin.com/company/gsituae/",
    "https://www.instagram.com/gsituae/",
    "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
  ],
};

// Pages that don't get the site-wide ProfessionalService block: blogs, careers, Contact Us, and the store / product pages
export const BUSINESS_SCHEMA_EXCLUDED = ["/blogs", "/careers", "/contact-it-services-dubai", "/store"];

