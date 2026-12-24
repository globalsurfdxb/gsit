import type { ReactNode } from "react";
import { CASE_AND_NAME_WORDS_RE, CASE_WORDS_RE } from "./caseWords";

const isWordChar = (c: string | undefined) => !!c && /[A-Za-z0-9]/.test(c);

// Model numbers and codes keep their case without being listed: SIP-T88W, IP67, RJ45, DS925+, CX-50, 4K, 1080p,
// 802.3bt. A code mixes letters and digits; hyphenated words with a number ("10-minute", "2-in-1", "65-Inch") are not
// codes, so a part that is a plain word (all lowercase, or one capital then lowercase) rules it out.
const CODE_RE = /[A-Za-z0-9]+(?:[-/.][A-Za-z0-9]+)*\+?/g;
const isCode = (t: string) =>
  /[0-9]/.test(t) && /[A-Za-z]/.test(t) && !t.split(/[-/.]/).some((p) => /^[A-Z]?[a-z]+$/.test(p));

// Email addresses, web addresses and domains are written exactly as given: hello@gs-it.ae, https://…, www.gs-it.ae,
// gs-it.ae. A trailing full stop ends the sentence, not the address.
const ADDRESS_RE =
  /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|(?:https?:\/\/|www\.)[^\s<>"]*[^\s<>".,;:!?)]|\b[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.(?:ae|com|net|org|io)\b(?:\/[^\s<>"]*[^\s<>".,;:!?)])?/g;

type Range = [number, number];

function keptRanges(text: string, names: boolean): Range[] {
  const ranges: Range[] = [];
  const overlaps = (start: number, end: number) => ranges.some(([s, e]) => start < e && end > s);
  for (const m of text.matchAll(ADDRESS_RE)) ranges.push([m.index!, m.index! + m[0].length]);
  const re = new RegExp(names ? CASE_AND_NAME_WORDS_RE : CASE_WORDS_RE); // own copy: a /g regex keeps state
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (isWordChar(text[m.index - 1])) continue; // part of a longer word, e.g. "IP" in "VoIP"
    const end = m.index + m[0].length;
    if (!overlaps(m.index, end)) ranges.push([m.index, end]);
  }
  for (const m of text.matchAll(CODE_RE)) {
    const start = m.index!;
    const end = start + m[0].length;
    if (isCode(m[0]) && !overlaps(start, end)) ranges.push([start, end]);
  }
  return ranges.sort((a, b) => a[0] - b[0]);
}

/** True when the text opens with a word that keeps its own case (an email or web address, or a listed word such as
 *  macOS or iPhone). A label styled `first-letter:uppercase` must then drop that class: `::first-letter` would
 *  otherwise capitalize it even inside a `normal-case` span ("Hello@gs-it.ae"). `<uppercase>` tags are ignored. */
export function startsWithKeptCase(text: string, { names = false }: { names?: boolean } = {}): boolean {
  if (!text) return false;
  const plain = text.replace(/<\/?uppercase>/g, "");
  const lead = plain.length - plain.trimStart().length;
  const first = keptRanges(plain, names)[0];
  return !!first && first[0] === lead;
}

/** The text with every word from CASE_WORDS, every model code and every email/web address wrapped in a `normal-case`
 *  span, so a parent's uppercase/lowercase styling skips it. Returns the plain string when nothing matches.
 *  `names`: also keep NAME_WORDS (Cisco, Dubai). Only for text forced to lowercase (buttons), never ALL CAPS tags.
 *  A parent with `first-letter:uppercase` should also check `startsWithKeptCase`. */
export function keepCaseWords(text: string, { names = false }: { names?: boolean } = {}): ReactNode {
  if (!text) return text;
  const ranges = keptRanges(text, names);
  if (!ranges.length) return text;

  const out: ReactNode[] = [];
  let last = 0;
  for (const [start, end] of ranges) {
    if (start > last) out.push(text.slice(last, start));
    out.push(
      <span key={start} className="normal-case">
        {text.slice(start, end)}
      </span>,
    );
    last = end;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function KeepCase({ text }: { text: string }) {
  return <>{keepCaseWords(text)}</>;
}
