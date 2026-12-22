import type { RangeItem } from "./types";
import { CAP } from "./ui";

// Coverage benchmarks from the large home Wi-Fi handoff: a coloured meter (one part per range) with a scale under it,
// then one card per range: a coloured top rule, a small uppercase label in that colour, a large value and a line.
export default function SignalRanges({ scale, items, className = "mt-52" }: { scale: string[]; items: RangeItem[]; className?: string }) {
  return (
    <div className={className}>
      <div aria-hidden="true" className="mb-2.5 mt-2 flex h-3 overflow-hidden rounded-full">
        {items.map((r) => (
          <i key={r.label} className="block" style={{ width: `${r.percent}%`, background: r.color }} />
        ))}
      </div>
      <div aria-hidden="true" className="mb-9 flex justify-between text-[12.5px] text-[#6b6b6b]">
        {scale.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-6 min-[901px]:grid-cols-3">
        {items.map((r) => (
          <div key={r.label} className="rounded-xl border-t-4 bg-[#f7f8fa] px-[26px] py-7" style={{ borderColor: r.color }}>
            <small className="text-[12px] font-medium uppercase tracking-[0.02em]" style={{ color: r.labelColor ?? r.color }}>
              {r.label}
            </small>
            <strong className="mb-3.5 mt-2.5 block whitespace-nowrap text-[clamp(32px,3vw,42px)] font-light tracking-[-0.02em] text-[#2b2b2b]">{r.value}</strong>
            <p className={CAP}>{r.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
