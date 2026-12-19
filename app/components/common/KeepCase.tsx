import type { ReactNode } from "react";
import { CASE_WORDS_RE } from "./caseWords";

const isWordChar = (c: string | undefined) => !!c && /[A-Za-z0-9]/.test(c);

/** The text with every word from CASE_WORDS wrapped in a `normal-case` span, so a parent's uppercase/lowercase
 *  styling skips it. Returns the plain string when nothing matches. */
export function keepCaseWords(text: string): ReactNode {
  if (!text) return text;
  const out: ReactNode[] = [];
  let last = 0;
  const re = new RegExp(CASE_WORDS_RE); // own copy: a shared /g regex keeps state between calls
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (isWordChar(text[m.index - 1])) continue; // part of a longer word, e.g. "IP" in "VoIP"
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(
      <span key={m.index} className="normal-case">
        {m[0]}
      </span>,
    );
    last = m.index + m[0].length;
  }
  if (!out.length) return text;
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export default function KeepCase({ text }: { text: string }) {
  return <>{keepCaseWords(text)}</>;
}
