import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import { toTitleCaseParts } from "@/app/components/common/titleCase";

export interface RelatedListData {
  tag: string;
  heading: { first: string; highlight: string }; // "Connected Systems" + "Beyond the Command Center" (blue)
  items: { title: string; text: string; href: string }[];
}

// Related services as a compact list of text links (three columns, two on tablets, one on phones, where the
// one-line descriptions are hidden), as in the page design
export default function RelatedList({ data }: { data: RelatedListData }) {
  const [first, highlight] = toTitleCaseParts([data.heading.first, data.heading.highlight]);
  return (
    <section id="related" className="rounded-2xl bg-white py-8 md:py-12">
      <div className="container">
        <SectionTag text={data.tag} />
        <h2 className="mt-3 text-[clamp(22px,2vw,28px)] font-normal leading-[1.3] tracking-[-0.01em] text-paragraph">
          {first} <span className="text-primary">{highlight}</span>
        </h2>
        <ul className="mt-5 grid gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
          {data.items.map((r) => (
            <li key={r.href}>
              <Link
                href={r.href}
                className="group flex h-full items-center justify-between gap-4 rounded-xl border border-[#D3D3D3] px-3.5 py-3 text-primary transition-colors duration-200 hover:border-primary hover:bg-[#F6F6F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:px-[18px] md:py-3.5"
              >
                <span>
                  <b className="block text-[17px] font-medium leading-[1.35] tracking-[-0.02em]">{r.title}</b>
                  <small className="mt-0.5 hidden text-[14px] leading-[1.45] text-paragraph md:block">{r.text}</small>
                </span>
                <ArrowRight aria-hidden="true" strokeWidth={1.6} className="size-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
