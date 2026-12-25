import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Shell } from "@/app/components/common/Sections/Solution/ui";

export interface ServiceMatchData {
  tag: string;
  heading: string; // two lines split by "\n"; the last `highlightLast` words are blue
  highlightLast: number;
  subhead?: string;
  rows: { problem: string; link: { text: string; href: string }; note: string }[];
}

// "Where to start" from the network solutions design: each row pairs a problem with the service page that fixes it
// and a short note. Rows sit between thin rules; from 1024px the problem is on the left (6 / 5 split, as in the design)
// and the link with its note on the right. No shared section has this layout, so it lives with the page.
export default function ServiceMatch({ data, id }: { data: ServiceMatchData; id?: string }) {
  return (
    <Shell id={id} head={data}>
      <ul className="mt-52 grid list-none border-t border-[#D3D3D3] p-0">
        {data.rows.map((r) => (
          <li
            key={r.problem}
            className="grid items-start gap-2 border-b border-[#D3D3D3] py-5 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-10 lg:py-6"
          >
            <strong className="text-[18px] font-medium leading-[1.4] tracking-[-0.02em] text-[#111] lg:text-[20px]">{r.problem}</strong>
            <div className="grid gap-1">
              <Link
                href={r.link.href}
                className="group/more inline-flex items-center gap-1.5 self-start text-18 font-medium text-primary hover:underline hover:underline-offset-4"
              >
                {r.link.text}
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-4 transition-transform duration-300 group-hover/more:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
              <p className="text-18 text-paragraph">{r.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </Shell>
  );
}
