import LucideIcon from "@/app/components/common/LucideIcon";
import type { IconItem } from "./types";
import { CAP } from "./ui";

// Solutions list from the large home Wi-Fi handoff: a large tinted square with the icon beside a blue title and text,
// three to a row from 1001px; the row tints on hover. The square shrinks on phones.
export default function PicFeatures({ items, className = "mt-52" }: { items: IconItem[]; className?: string }) {
  return (
    <div className={`grid grid-cols-1 gap-x-7 gap-y-5 min-[1001px]:grid-cols-3 ${className}`}>
      {items.map((s) => (
        <article key={s.title} className="flex min-w-0 gap-[18px] rounded-xl p-5 transition-colors duration-200 hover:bg-[#f7f9fc]">
          <span className="grid size-[72px] shrink-0 place-items-center rounded-lg bg-[linear-gradient(140deg,#E8EDF6,#cfdcf0)] text-primary min-[701px]:h-[104px] min-[701px]:w-[118px]">
            <LucideIcon name={s.icon} className="size-10" strokeWidth={1.8} />
          </span>
          <div>
            <h3 className="mb-2 text-[20px] leading-[1.4] tracking-[-0.02em] text-primary lg:text-[22px] 3xl:text-[24px]">{s.title}</h3>
            <p className={CAP}>{s.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
