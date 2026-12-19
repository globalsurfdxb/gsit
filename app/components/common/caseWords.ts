// Words that always display exactly as written here, even inside text the design forces into another case
// (ALL CAPS section tags, sentence-case buttons). Add a word once and every page follows.
//
// - Matching is exact: "IT" protects "IT" but never the ordinary word "it"; write each word as it appears in the content.
// - Whole words only: "AV" matches "AV" and "AV-over-IP", not "AVAILABLE"; "IP" does not match inside "IPTV".
// - Display only: the HTML text is unchanged, so SEO is not affected.
// - A component that forces case (uppercase / lowercase / capitalize) on content text should render it with
//   <KeepCase text={…} /> from "./KeepCase" so these words survive. Already done in CustomButton,
//   AdminCustomButton, SectionTag, EnquiryTabs, DarkCta and the Sophos heroes.
export const CASE_WORDS: string[] = [
  "AV",
  "PCs",
  "CCTV",
  "GS IT",
  "IT",
  "AMC",
  "DSP",
  "IP",
  "Wi-Fi",
  "ELV",
  "NAS",
  "IPTV",
  "VMS",
  "UAE",
  "SLA",
];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Longest first, so "GS IT" wins over "IT". The "no letter before" check is done in KeepCase (no regex lookbehind:
// older Safari cannot parse it).
export const CASE_WORDS_RE = new RegExp(
  `(${[...CASE_WORDS].sort((a, b) => b.length - a.length).map(escape).join("|")})(?![A-Za-z0-9])`,
  "g",
);
