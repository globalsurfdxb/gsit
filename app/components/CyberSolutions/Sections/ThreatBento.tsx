import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import type { Head, Section } from "../types";
import { CheckCircle, Chip, DARK, Squares, TINT } from "./ui";

type Item = Extract<Section, { type: "bento" }>["items"][number];

// Four threat cards around a tall navy "Our Solution" card (third column on desktop)
export default function ThreatBento({ id, head, items }: { id?: string; head: Head; items: Item[] }) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={head} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <div className="mt-52 grid gap-3 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {items.map((it) => {
            const dark = !!it.dark;
            return (
              <article
                key={it.tag}
                className={`relative flex min-h-[180px] flex-col justify-between gap-6 overflow-hidden rounded-2xl p-4 md:min-h-[220px] md:p-6 ${
                  dark ? `${DARK} md:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1` : TINT
                }`}
              >
                {dark && <Squares />}
                <div className="relative flex items-center justify-between gap-3">
                  <Chip icon={it.icon} dark={dark} />
                  <span
                    className={`whitespace-nowrap rounded-full px-3 py-1 text-[13px] font-medium uppercase leading-[1.4] tracking-[0.04em] ${
                      dark ? "bg-white/14 text-white" : "bg-white text-primary"
                    }`}
                  >
                    {it.tag}
                  </span>
                </div>
                {"solution" in it ? (
                  <div className="relative">
                    <h3 className="text-[20px] font-medium leading-[1.4] tracking-[-0.03em] lg:text-24 lg:leading-[1.5]">
                      <span className="block">{it.title}</span>
                      <span className="block text-white/70">{it.muted}</span>
                    </h3>
                    <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.5] 3xl:text-[18px] 3xl:leading-[1.445]">{it.text}</p>
                    <ul className="mt-5 flex list-none flex-col gap-2.5 p-0">
                      {it.list.map((l) => (
                        <li key={l} className="flex items-start gap-2.5 text-[16px] leading-[1.5] 3xl:text-[18px] 3xl:leading-[1.445]">
                          <CheckCircle className="mt-[3px] size-[18px]" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div>
                    <h3 className={`text-[20px] font-medium leading-[1.4] tracking-[-0.03em] lg:text-24 lg:leading-[1.5] ${dark ? "" : "text-paragraph"}`}>{it.title}</h3>
                    <p className={`mt-2 text-[16px] leading-[1.55] 3xl:text-[18px] 3xl:leading-[1.445] ${dark ? "" : "text-paragraph"}`}>{it.text}</p>
                    <p
                      className={`mt-4 border-t pt-3 text-[15px] leading-[1.5] ${
                        dark ? "border-white/20 text-white" : "border-primary/14 text-paragraph"
                      }`}
                    >
                      <strong className={`font-medium ${dark ? "" : "text-primary"}`}>{it.fix.label}</strong> {it.fix.text}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
