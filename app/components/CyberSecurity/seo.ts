import { SITE } from "@/app/components/common/site";
import { schemaFilter } from "@/app/components/common/schemaFilter";
import { faqHeaderData } from "./data";

// JSON-LD for /cyber-security-solutions-dubai, from the SEO handoff.
// www.gs-it.ae and staging addresses in the handoff are written with SITE, like the other pages.
const PATH = "/cyber-security-solutions-dubai";
const URL = `${SITE}${PATH}`;

const blocks = [
  // Questions come from the visible FAQ so the two always match
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${URL}#faq`,
    url: URL,
    inLanguage: "en",
    mainEntity: faqHeaderData.faqData.map((f) => ({
      "@type": "Question",
      name: f.question.trim(),
      acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
    })),
  },
];

export const cyberSecurityJsonLd = () => JSON.stringify(blocks, schemaFilter).replace(/</g, "\\u003c");
