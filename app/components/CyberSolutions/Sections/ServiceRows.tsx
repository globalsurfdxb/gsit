import Image from "next/image";
import CustomButton from "@/app/components/common/CustomButton";
import type { ServiceRow } from "../types";
import { CheckCircle, Checklist } from "./ui";

// Service rows from the BCDR handoff ("Services we provide"): a photo beside a panel with the title, text, an optional
// "Best for" note and a button, then a two-column list of titled items (or a plain checklist). Stacked below 1024px.
// Panel and type follow the existing Platform section (text-24 title, text-18 text, text-primary / text-paragraph)
export default function ServiceRows({ items }: { items: ServiceRow[] }) {
  return (
    <div className="mt-52 grid gap-6">
      {items.map((s) => (
        <div key={s.title} className="grid gap-3 lg:grid-cols-[.8fr_1.5fr] lg:gap-6">
          <figure className="relative min-h-[280px] overflow-hidden rounded-2xl">
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
          </figure>
          <div className="flex flex-col gap-8 rounded-2xl border border-[#e9e9e9] bg-[linear-gradient(90deg,rgba(255,255,255,.85),rgba(248,250,255,.6))] p-6 md:p-8 xl:p-10">
            <div className="flex max-w-[620px] flex-col gap-8">
              <div>
                <h3 className="text-24 font-medium leading-[1.4] tracking-[-0.03em] text-primary">{s.title}</h3>
                {s.paragraphs.map((p) => (
                  <p key={p} className="mt-4 text-18 leading-[1.6] text-paragraph">
                    {p}
                  </p>
                ))}
                {s.note && (
                  <p className="mt-3 text-18 leading-[1.6] text-paragraph">
                    <b className="font-medium text-primary">{s.note.label}</b> {s.note.text}
                  </p>
                )}
              </div>
              <div>
                <CustomButton text={s.button.text} shortText={s.button.shortText} href={s.button.href} dark icon="/assets/images/icons/fullarrow.svg" />
              </div>
            </div>
            {s.list && (
              <ul className="m-0 grid w-full list-none grid-cols-1 gap-[18px] p-0 md:grid-cols-2 md:gap-x-7 md:gap-y-[22px]">
                {s.list.map((it) => (
                  // below 500px no tick: title and text run from the left edge; from 500px the tick sits beside them
                  <li key={it.title} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3.5">
                    <CheckCircle className="mt-0.5 hidden size-7 shrink-0 text-primary min-[500px]:block" />
                    <b className="col-span-2 block text-18 font-medium leading-[1.4] text-primary min-[500px]:col-span-1">{it.title}</b>
                    <span className="col-span-2 mt-1 block text-17 max-sm:leading-[1.6]! text-paragraph min-[500px]:col-span-1 min-[500px]:col-start-2">{it.text}</span>
                  </li>
                ))}
              </ul>
            )}
            {s.checks && <Checklist items={s.checks} className="w-full" />}
          </div>
        </div>
      ))}
    </div>
  );
}
