import { CAP, CARD_T } from "./ui";

// Why GS IT from the web hosting handoff: large figures with a line each in a bordered band (2×2 from 768px, split by rules)
// beside a navy card with a title, text and ticked lines (side by side from 1280px).
interface Props {
  metrics: { value: string; text: string }[];
  aside: { title: string; text: string; checks: string[] };
  className?: string;
}

export default function MetricsAside({ metrics, aside, className = "mt-52" }: Props) {
  return (
    <div className={`grid grid-cols-1 gap-4 xl:grid-cols-[1.5fr_1fr] xl:gap-5 ${className}`}>
      <div className="grid grid-cols-1 rounded-2xl border border-[#efefef] bg-[#fcfcfc] md:grid-cols-2">
        {metrics.map((m, i) => (
          <div
            key={m.value}
            className={`border-[#efefef] p-6 ${i < metrics.length - 1 ? "border-b" : ""} ${i % 2 === 0 ? "md:border-r" : ""} ${
              i >= metrics.length - 2 ? "md:border-b-0" : "md:border-b"
            }`}
          >
            <p className="text-[32px] font-medium leading-[1.2] tracking-[-0.03em] text-primary 3xl:text-[40px]">{m.value}</p>
            <p className={`${CAP} mt-2.5`}>{m.text}</p>
          </div>
        ))}
      </div>
      <aside className="flex flex-col gap-3.5 rounded-2xl bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#4578ff_94.24%)] p-7 text-white">
        <h3 className={`${CARD_T} text-white`}>{aside.title}</h3>
        <p className="text-[16px] leading-[1.625] text-white/78 3xl:text-[18px]">{aside.text}</p>
        <ul className="mt-1.5 grid list-none gap-2.5 p-0">
          {aside.checks.map((c) => (
            <li key={c} className="flex items-center gap-2.5 text-[16px] text-white 3xl:text-[18px]">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-5 shrink-0">
                <path d="m5 12 4.5 4.5L19 7" />
              </svg>
              {c}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
