import { Fragment } from "react";
import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string; // the last crumb (current page) has none
}

// Site breadcrumb: muted links, "/" separators, current page in blue (white on dark heroes)
export default function Breadcrumb({ crumbs, dark = false, className = "p-4 border-t border-[#F3F3F3]" }: { crumbs: Crumb[]; dark?: boolean; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-2 text-16">
        {crumbs.map((c, i) => (
          <Fragment key={`${c.label}-${i}`}>
            {i > 0 && (
              <li aria-hidden="true" className={dark ? "text-white/50" : "text-paragraph/40"}>
                /
              </li>
            )}
            <li>
              {c.href ? (
                <Link href={c.href} className={`transition-colors duration-300 ${dark ? "text-white/70 hover:text-white" : "text-paragraph/60 hover:text-primary"}`}>
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page" className={dark ? "text-white" : "text-primary"}>
                  {c.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
