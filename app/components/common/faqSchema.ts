// FAQPage schema that follows the visible FAQ: the handoff's FAQPage block keeps its other fields, and its questions
// and answers are filled from the FAQ shown on the page, so editing the FAQ updates the schema too.

type FaqItem = { question: string; answer: string };

export const faqQuestions = (faqData: FaqItem[]) =>
  faqData.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } }));

/** The page's JSON-LD blocks with every top-level FAQPage's mainEntity rebuilt from the visible FAQ. */
export const withVisibleFaq = <T extends Record<string, unknown>>(blocks: T[], faqData: FaqItem[]): T[] =>
  blocks.map((b) => (b["@type"] === "FAQPage" ? { ...b, mainEntity: faqQuestions(faqData) } : b));
