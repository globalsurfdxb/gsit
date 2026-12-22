import type { IconItem } from "./types";
import { CAP, IconChip } from "./ui";

// Outdoor protection row from the large home Wi-Fi handoff: icon chip beside a blue title and text, four to a row with
// thin vertical rules between them; two to a row below 1400px, one below 601px (no rules).
export default function DividedFeatures({ items, className = "mt-52" }: { items: IconItem[]; className?: string }) {
  return (
    <div className={`grid grid-cols-1 gap-y-7 min-[601px]:grid-cols-2 min-[1400px]:grid-cols-4 min-[1400px]:gap-y-0 ${className}`}>
      {items.map((o, i) => (
        <article
          key={o.title}
          className={`flex min-w-0 gap-4 py-2 pr-[26px] ${
            i % 2 === 1 ? "min-[601px]:border-l min-[601px]:border-[#e7e7e7] min-[601px]:pl-[26px]" : ""
          } ${i > 0 && i % 2 === 0 ? "min-[1400px]:border-l min-[1400px]:border-[#e7e7e7] min-[1400px]:pl-[26px]" : ""}`}
        >
          <IconChip icon={o.icon} />
          <div>
            <h3 className="mb-2.5 text-[20px] leading-[1.4] tracking-[-0.02em] text-primary lg:text-[22px] 3xl:text-[24px]">{o.title}</h3>
            <p className={CAP}>{o.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
