import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import type { SectionOf } from "../sections/pick";
import { AI_APPS } from "./AiArt";

// 24×24 icons beside the four integration points, from the handoff (link, sync, database, key)
const POINT_ICONS = [
  '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  '<path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/><path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/>',
  '<ellipse cx="12" cy="6" rx="8" ry="3"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6"/><path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',
];

// "Integrations" as in the handoff: icon points on the left, application categories on a tinted panel on the right
export default function AiIntegrations({ s }: { s: SectionOf<"intro"> }) {
  return (
    <section id={s.id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={s.head} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <div className="mt-52 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
          <ul className="m-0 grid list-none gap-5 p-0">
            {s.paragraphs.map((p, i) => (
              <li key={p} className="grid grid-cols-[28px_minmax(0,1fr)] gap-3.5 text-16 leading-[1.6] text-paragraph xl:text-18">
                <LucideIcon name={POINT_ICONS[i % POINT_ICONS.length]} className="mt-px size-6 text-primary" strokeWidth={1.6} />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-2xl bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff] px-3 py-6 sm:px-6 sm:py-7 lg:p-8">
            <p className="text-[13px] uppercase tracking-[0.08em] text-paragraph">Common application categories</p>
            <ul className="m-0 mt-[18px] grid list-none grid-cols-2 gap-2 p-0 sm:gap-3">
              {AI_APPS.map((a) => (
                <li key={a.text} className="flex min-w-0 items-center gap-2 rounded-xl border border-[#e3e8f0] bg-white px-2.5 py-3 text-[13px] sm:gap-3 sm:px-4 sm:py-3.5 sm:text-[15px] leading-[1.35] text-[#242e37] xl:text-[17px]">
                  <LucideIcon name={a.icon} className="size-[18px] shrink-0 sm:size-[22px] text-primary" strokeWidth={1.6} />
                  <span className="min-w-0 hyphens-auto">{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
