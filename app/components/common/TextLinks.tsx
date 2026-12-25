import { Fragment, type ReactNode } from "react";
import Link from "next/link";

export interface TextWithLinks {
  text: string;
  // Phrases in the text that link somewhere (first match of each, in order). A phrase without href is set in bold.
  // occurrence (optional, default 1): link a later match instead, counted after the previous link, when the
  // phrase appears more than once (e.g. 2 = the second "boardrooms").
  links?: { text: string; href?: string; occurrence?: number }[];
}

const linkCls = "text-primary underline underline-offset-[3px] hover:no-underline";
const boldCls = "font-medium text-primary";

// Renders text with the given phrases turned into links (external hrefs open in a new tab)
export function Linked({ value, className = linkCls, boldClassName = boldCls }: { value: TextWithLinks; className?: string; boldClassName?: string }) {
  const links = value.links?.filter((l) => value.text.includes(l.text));
  if (!links?.length) return <>{value.text}</>;
  const out: ReactNode[] = [];
  let rest = value.text;
  links.forEach((l, i) => {
    let at = rest.indexOf(l.text);
    for (let n = 1; at >= 0 && n < (l.occurrence ?? 1); n++) at = rest.indexOf(l.text, at + l.text.length);
    if (at < 0) return;
    out.push(<Fragment key={`t${i}`}>{rest.slice(0, at)}</Fragment>);
    if (!l.href) {
      out.push(
        <b key={`l${i}`} className={boldClassName}>
          {l.text}
        </b>,
      );
    } else if (/^(https?:|tel:|mailto:)/.test(l.href)) {
      out.push(
        <a key={`l${i}`} href={l.href} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className={className}>
          {l.text}
        </a>,
      );
    } else {
      out.push(
        <Link key={`l${i}`} href={l.href} className={className}>
          {l.text}
        </Link>,
      );
    }
    rest = rest.slice(at + l.text.length);
  });
  out.push(<Fragment key="end">{rest}</Fragment>);
  return <>{out}</>;
}
