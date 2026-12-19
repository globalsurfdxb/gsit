import type { ReactNode } from "react";
import { CASE_AND_NAME_WORDS_RE, CASE_WORDS_RE } from "./caseWords";

const isWordChar = (c: string | undefined) => !!c && /[A-Za-z0-9]/.test(c);

// Model numbers and codes keep their case without being listed: SIP-T88W, IP67, RJ45, DS925+, CX-50, 4K, 1080p,
// 802.3bt. A code mixes letters and digits; hyphenated words with a number ("10-minute", "2-in-1", "65-Inch") are not
// codes, so a part that is a plain word (all lowercase, or one capital then lowercase) rules it out.
const CODE_RE = /[A-Za-z0-9]+(?:[-/.][A-Za-z0-9]+)*\+?/g;
const isCode = (t: string) =>
  /[0-9]/.test(t) && /[A-Za-z]/.test(t) && !t.split(/[-/.]/).some((p) => /^[A-Z]?[a-z]+$/.test(p));

/** The text with every word from CASE_WORDS, and every model code, wrapped in a `normal-case` span, so a parent's
 *  uppercase/lowercase styling skips it. Returns the plain string when nothing matches.
 *  `names`: also keep NAME_WORDS (Cisco, Dubai). Only for text forced to lowercase (buttons), never ALL CAPS tags. */
export function keepCaseWords(text: string, { names = false }: { names?: boolean } = {}): ReactNode {
  if (!text) return text;
  const ranges: [number, number][] = [];
  const overlaps = (start: number, end: number) => ranges.some(([s, e]) => start < e && end > s);
  const re = new RegExp(names ? CASE_AND_NAME_WORDS_RE : CASE_WORDS_RE); // own copy: a /g regex keeps state
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (isWordChar(text[m.index - 1])) continue; // part of a longer word, e.g. "IP" in "VoIP"
    ranges.push([m.index, m.index + m[0].length]);
  }
  for (const m of text.matchAll(CODE_RE)) {
    const start = m.index!;
    const end = start + m[0].length;
    if (isCode(m[0]) && !overlaps(start, end)) ranges.push([start, end]);
  }
  if (!ranges.length) return text;
  ranges.sort((a, b) => a[0] - b[0]);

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
