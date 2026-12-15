import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { Head } from "../types";
import { DARK } from "./ui";

interface Props {
  id?: string;
  head: Head;
  items: { value: string; label: string; source: string; dark?: boolean }[];
  subtitleClass?: string; // width of the section description (default max-w-[52ch]; the BaaS page uses 46ch)
}

// Large figures with a label and their source, three to a row; the first card is navy
export default function StatCards({ id, head, items, subtitleClass = "max-w-[52ch]" }: Props) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={head} variant="defaultBorder" subtitleClass={subtitleClass} />
        <div className="mt-52 grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {items.map((s) => (
            <article
              key={s.label}
              className={`flex flex-col rounded-2xl p-5 transition-[border-color,box-shadow] duration-300 md:p-6 ${
                s.dark
                  ? DARK
                  : "border border-[#efefef] bg-[linear-gradient(256.69deg,#f6f6f6_-142.56%,#fff_108.03%)] hover:border-[#c7d9fb] hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,.2)]"
              }`}
            >
              <p className={`text-[44px] font-medium leading-none tracking-[-0.03em] lg:text-[56px] 3xl:text-[64px] ${s.dark ? "" : "text-primary"}`}>{s.value}</p>
              <h3 className={`mt-3 text-[20px] font-medium leading-[1.4] tracking-[-0.03em] lg:text-24 lg:leading-[1.5] ${s.dark ? "" : "text-paragraph"}`}>{s.label}</h3>
              <div className="mt-auto pt-6">
                <p className={`border-l-2 pl-3 text-[16px] leading-[1.625] 3xl:text-[18px] 3xl:leading-[1.445] ${s.dark ? "border-white/50" : "border-primary text-paragraph"}`}>
                  {s.source}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
