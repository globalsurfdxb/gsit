import { SITE, CANONICAL_SITE } from "./site";
import { contactData, portfolioData } from "./data";

// The single source for the GS IT business entity (LocalBusiness / ProfessionalService) in every page's JSON-LD.
// Change the company's details here, not in the pages.

// The business ID and homepage are on the live domain (same as the canonical links); images stay on SITE, where the files are served
export const BUSINESS_ID = `${CANONICAL_SITE}/#organization`;

// Points another schema item (Service.provider, VideoObject.publisher, ...) at the business entity on the same page
export const businessRef = { "@id": BUSINESS_ID };

// ProfessionalService is a more specific kind of LocalBusiness; each page uses the type its SEO handoff asks for
type BusinessType = "LocalBusiness" | "ProfessionalService";

const details = {
  name: "GS IT",
  legalName: "Global Surf IT Infrastructure",
  slogan: "One Partner. Every Layer of Your IT.",
  description:
    "We are a leading professional IT solutions company in Dubai, offering a wide range of IT services and solutions.",
  url: `${CANONICAL_SITE}/`,
  logo: `${SITE}/assets/images/logo.svg`,
  image: `${SITE}/assets/images/logo.svg`,
  telephone: contactData.phone,
  email: contactData.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    postOfficeBoxNumber: "13653",
    addressCountry: "AE",
  },
  geo: { "@type": "GeoCoordinates", latitude: 25.117789, longitude: 55.390675 },
  hasMap:
    "https://www.google.com/maps/place/GS+IT/@25.117789,55.390675,15z/data=!4m6!3m5!1s0x3e5f5cde90620b7d:0xa24385ca7c1fab07!8m2!3d25.1177885!4d55.3906747",
  areaServed: [
    { "@type": "City", name: "Dubai" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:30",
    closes: "17:30",
  },
  sameAs: [
    "https://www.linkedin.com/company/gsituae/",
    "https://www.facebook.com/gsituae/",
    "https://x.com/gsituae",
    "https://www.instagram.com/gsituae/",
    "https://www.youtube.com/channel/UCu6xx446e6CV8QnIcLX-Ewg",
  ],
};

// Google rating and a customer review, shown only on pages whose handoff includes them
const rating = {
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: Number(portfolioData.google_score),
    ratingCount: 81,
    reviewCount: 81,
  },
  review: [
    {
      "@type": "Review",
      author: {
        "@type": "Person",
        name: "Sreejesh Sasikumar",
        jobTitle: "IT Manager",
        worksFor: { "@type": "Organization", name: "Chesterton" },
      },
      reviewBody:
        "GS IT has proven to be an invaluable partner, far beyond the role of a mere vendor. They proactively address potential issues before they escalate, and swiftly manage any arising problems with remarkable efficiency. Special recognition goes to onsite support and the entire support engineering team for their outstanding responsiveness and meticulous attention to detail. Their unwavering dedication ensures smooth operations and exceptional service. Highly recommended.",
      reviewRating: { "@type": "Rating", bestRating: 5, ratingValue: 5 },
    },
  ],
};

type Options = {
  withRating?: boolean;
  // Page-only additions, e.g. hasOfferCatalog on the home page
  extra?: Record<string, unknown>;
};

/** The business entity for a "@graph" (no "@context" of its own). */
export const businessNode = (type: BusinessType = "LocalBusiness", { withRating = false, extra = {} }: Options = {}) => ({
  "@type": type,
  "@id": BUSINESS_ID,
  ...details,
  ...(withRating ? rating : {}),
  ...extra,
});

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
  logo: { "@type": "ImageObject", url: `${SITE}/assets/images/logo.svg`, width: 200, height: 61 },
  image: `${SITE}/assets/images/logo.svg`,
  telephone: contactData.phone,
  email: contactData.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "901, SIT Tower, Dubai Silicon Oasis",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    postalCode: "13653",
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

// Pages that don't get the site-wide ProfessionalService block: blogs, Contact Us, and the store / product pages
export const BUSINESS_SCHEMA_EXCLUDED = ["/blogs", "/contact-it-services-dubai", "/store"];

/** The business entity as a standalone JSON-LD item (with "@context"), for pages that print an array of items. */
export const businessSchema = (type: BusinessType = "LocalBusiness", options: Options = {}) => ({
  "@context": "https://schema.org",
  ...businessNode(type, options),
});
