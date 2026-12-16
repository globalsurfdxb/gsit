import { ArrowDown } from "lucide-react";

interface Props {
  title?: string;
  items: { kicker: string; title: string; text: string }[];
  className?: string;
}

// Stages joined by arrows, the last tinted (e.g. "Today" → "Hybrid" → "Internet-first"): stacked on phones, in a row from 768px
export default function StagePath({ title, items, className = "mt-8" }: Props) {
  return (
    <div className={className}>
      {title && <p className="mb-3 text-16 font-medium text-[#111]">{title}</p>}
      <ol className="m-0 grid list-none rounded-2xl border border-[#e8e8e8] bg-white p-0 md:grid-cols-3">
        {items.map((s, i) => {
          const last = i === items.length - 1;
          return (
            <li
              key={s.title}
              className={`relative px-5 py-[18px] md:px-[26px] md:py-[22px] ${i > 0 ? "border-t border-[#e8e8e8] md:border-l md:border-t-0" : ""} ${
                last ? "rounded-b-2xl bg-[#f3f7fc] md:rounded-l-none md:rounded-r-2xl" : ""
              }`}
            >
              <small className="block text-[13px] font-medium uppercase tracking-[0.06em] text-primary">{s.kicker}</small>
              <b className="mt-1 block text-18 font-medium leading-[1.4] tracking-[-0.02em] text-[#111]">{s.title}</b>
              <span className="mt-0.5 block text-[15px] leading-[1.5] text-paragraph">{s.text}</span>
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-3 left-6 z-1 grid size-[22px] place-items-center rounded-full border border-[#e3e8f0] bg-white text-primary md:-right-3 md:bottom-auto md:left-auto md:top-[22px]"
                >
                  <ArrowDown strokeWidth={2.2} className="size-3 md:-rotate-90" />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
