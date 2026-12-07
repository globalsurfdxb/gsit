/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface SophosRelatedData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: { title: string; text: string; image: string; href: string }[];
}

// Three image cards linking to other Sophos services
export default function Related({ data }: { data: SophosRelatedData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <ul className="mt-52 grid list-none gap-4 p-0 min-[621px]:grid-cols-2 min-[1001px]:grid-cols-3">
          {data.items.map((r) => (
            <li key={r.href} className="flex">
              <Link
                href={r.href}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-white shadow-[0_0_0_0_rgba(17,74,159,0)] transition-[border-color,box-shadow,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:border-[#c7d9fb] hover:shadow-[0_18px_32px_-8px_rgba(17,74,159,0.18)] motion-reduce:hover:translate-y-0"
              >
                <div className="aspect-[825/540] overflow-hidden border-b border-[#e5e5e5] bg-[#e3e6ea]">
                  <img
                    src={r.image}
                    alt={r.title}
                    width={825}
                    height={540}
                    loading="lazy"
                    className="block h-full w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 motion-reduce:group-hover:scale-100"
                  />
                </div>
                <div className="px-5 pb-5 pt-[18px]">
                  <h3 className="flex items-center gap-2.5 text-[19px] font-medium leading-[1.3] tracking-[-0.01em] text-[#111]">
                    {r.title}
                    <span aria-hidden="true" className="inline-grid size-7 flex-none place-items-center rounded-full bg-[#eef5ff] text-[15px] text-primary transition-transform duration-200 group-hover:translate-x-[3px]">
                      →
                    </span>
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.5] text-paragraph">{r.text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
