import {
  CASE_WORDS_RE,
  TITLE_ABBREVIATIONS,
  TITLE_MINOR_WORDS,
  TITLE_PHRASES,
  TITLE_UNITS,
} from "./caseWords";

// Title case for section headings (Chicago Manual of Style). Word lists live in ./caseWords.
//
// Kept exactly as written: words with a capital after the first letter (PoE, iPhone, PCs, AV), words with a digit
// (4K, X50, 1080p, 24/7), CASE_WORDS, domains/emails (gs-it.ae), and headings with no lowercase letter at all.
// Kept in the output: spacing, "\n" line breaks and the {{…}} highlight markers HeadingTag reads.
// Pure and deterministic, so server and browser render the same text.

const MINOR = new Set(TITLE_MINOR_WORDS);
const UNITS = new Set(TITLE_UNITS);
const ABBR = new Set(TITLE_ABBREVIATIONS);

const LETTER = "A-Za-z\\u00C0-\\u024F";
// A word: letters/digits, optionally with apostrophe parts (Didn't, It's, You're, GS IT’s).
const WORD_RE = new RegExp(`[${LETTER}0-9]+(?:['’][${LETTER}]+)*`, "g");
// Whitespace-separated chunks never touched: domains, emails, URLs, dotted abbreviations (e.g., i.e.).
const LITERAL_RE = new RegExp(`\\S*(?:[${LETTER}0-9]\\.[${LETTER}0-9]|@|:\\/\\/)\\S*`, "g");
const PHRASE_RE = new RegExp(
  `(${TITLE_PHRASES.map((p) => p.replace(/\s+/g, "\\s+")).join("|")})(?![${LETTER}0-9])`,
  "gi",
);
const PHRASE_FORM = new Map(TITLE_PHRASES.map((p) => [p.toLowerCase().replace(/\s+/g, " "), p]));

const isNumber = (w: string) => /^[0-9][0-9.,]*$/.test(w);
const hasInnerCapital = (w: string) => /^.+[A-Z\u00C0-\u00DE]/.test(w);
const capitalize = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);

type Span = { start: number; end: number; text: string };

export function toTitleCase(input: string): string;
export function toTitleCase(input: string | undefined): string | undefined; // optional fields pass through
export function toTitleCase(input: string | undefined): string | undefined {
  if (!input || !/[a-z]/.test(input)) return input; // empty, or written all caps on purpose

  // Ranges that keep their text as written (or as the list writes them).
  const fixed: Span[] = [];
  const addFixed = (start: number, end: number, text: string) => {
    if (!fixed.some((f) => start < f.end && end > f.start)) fixed.push({ start, end, text });
  };
  for (const m of input.matchAll(LITERAL_RE)) addFixed(m.index!, m.index! + m[0].length, m[0]);
  const caseRe = new RegExp(CASE_WORDS_RE);
  for (const m of input.matchAll(caseRe)) {
    if (/[A-Za-z0-9]/.test(input[m.index! - 1] ?? "")) continue; // inside a longer word
    addFixed(m.index!, m.index! + m[0].length, m[0]);
  }
  if (TITLE_PHRASES.length) {
    for (const m of input.matchAll(PHRASE_RE)) {
      if (/[A-Za-z0-9]/.test(input[m.index! - 1] ?? "")) continue; // no lookbehind: older Safari cannot parse it
      addFixed(m.index!, m.index! + m[0].length, PHRASE_FORM.get(m[0].toLowerCase().replace(/\s+/g, " ")) ?? m[0]);
    }
  }
  const fixedAt = (i: number) => fixed.find((f) => i >= f.start && i < f.end);

  const words = [...input.matchAll(WORD_RE)].map((m) => ({ start: m.index!, end: m.index! + m[0].length, text: m[0] }));
  if (!words.length) return input;

  // Text between two words, without highlight markers or part joins: tells hyphen compounds and phrase breaks apart.
  const gap = (a: number, b: number) => input.slice(a, b).replace(/\{\{|\}\}|\u0001/g, "");
  const breaksPhrase = (g: string, prevWord?: string) => {
    const t = g.trim();
    if (!t) return false;
    if (t.startsWith(".") && prevWord && ABBR.has(prevWord.toLowerCase())) return /[:?!—–]/.test(t);
    return /[:.?!—–]/.test(t) || /(^|\s)-(\s|$)/.test(g); // also a spaced hyphen used as a dash
  };

  const out: string[] = [];
  let last = 0;
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const prev = words[i - 1];
    const next = words[i + 1];
    const before = prev ? gap(prev.end, w.start) : "";
    const after = next ? gap(w.end, next.start) : "";

    const f = fixedAt(w.start);
    if (f) {
      // Emit a fixed range once, at its first word.
      if (f.start >= last) {
        out.push(input.slice(last, f.start), f.text);
        last = f.end;
      }
      continue;
    }

    const phraseStart = !prev || breaksPhrase(before, prev.text);
    const phraseEnd = !next || breaksPhrase(after, w.text);
    const joinedBefore = before === "-";
    const joinedAfter = after === "-";
    const lower = w.text.toLowerCase();

    let text: string;
    if (/[0-9]/.test(w.text) || hasInnerCapital(w.text)) text = w.text;
    else if (prev && isNumber(prev.text) && UNITS.has(lower) && !phraseStart) text = lower;
    else if (ABBR.has(lower) && !phraseStart) text = lower;
    else if (joinedBefore && joinedAfter) text = MINOR.has(lower) ? lower : capitalize(w.text); // Step-*by*-Step
    else if (joinedBefore) text = capitalize(w.text); // last part of a compound: Go-Live, Move-In, Built-In
    else if (MINOR.has(lower) && !phraseStart && !phraseEnd) text = lower;
    else text = capitalize(w.text);

    out.push(input.slice(last, w.start), text);
    last = w.end;
  }
  out.push(input.slice(last));
  return out.join("");
}

const JOIN = "\u0001"; // never in content; gap() above treats it as nothing

/** Title case for a heading rendered in separately styled parts (lead + highlight, one span per line): the parts
 *  are cased as one title, so "to" opening the second part stays lowercase. Returns the parts in the same order. */
export function toTitleCaseParts(parts: string[]): string[] {
  return toTitleCase(parts.join(JOIN)).split(JOIN);
}
