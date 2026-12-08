import type { ReactNode } from "react";
import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

// A point, or a point that starts with a few bold words, e.g. { strong: "Without an AMC", text: ", our scope ends..." }
export type ListPoint = string | { strong: string; text: string };

export interface ListCardItem {
  kicker?: string; // small blue label, e.g. "During migration"
  title: string;
  items?: ListPoint[]; // square-bullet list
  dark?: boolean; // navy gradient card, e.g. the AMC option
}

export interface ListCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  data: ListCardItem[];
  // optional light band under the cards: short notes side by side, each starting bold, with an optional link at the end
  notes?: { strong: string; text: string; link?: { text: string; href: string } }[];
}

// Card with a kicker, a title and a square-bullet list (who does what, support scope, a source system...)
export function ListCard({ item, white, children }: { item: ListCardItem; white?: boolean; children?: ReactNode }) {
  const dark = !!item.dark;
  return (
    <div
      className={`flex min-w-0 flex-col gap-3 rounded-2xl p-[22px] ${
        dark
          ? "bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#2f5fd6_94.24%)] text-white/80"
          : `border border-[#efefef] ${white ? "bg-white" : "bg-[#fcfcfc]"}`
      }`}
    >
      {item.kicker && (
        <span className={`text-[12px] font-medium uppercase tracking-[0.06em] ${dark ? "text-white" : "text-primary"}`}>{item.kicker}</span>
      )}
      <h3 className={`text-[19px] font-medium leading-[1.35] tracking-[-0.02em] ${dark ? "text-white" : "text-[#111]"}`}>{item.title}</h3>
      {item.items && (
        <ul className={`grid list-none gap-2 p-0 text-[15px] ${dark ? "" : "text-paragraph"}`}>
          {item.items.map((p, i) => (
            <li key={i} className="relative pl-5">
              <span aria-hidden="true" className={`absolute left-0 top-[9px] size-1.5 ${dark ? "bg-white" : "bg-primary"}`} />
              {typeof p === "string" ? (
                p
              ) : (
                <>
                  <b className={`font-medium ${dark ? "text-white" : "text-[#111]"}`}>{p.strong}</b>
                  {p.text}
                </>
              )}
            </li>
          ))}
        </ul>
      )}
      {children}
    </div>
  );
}

// Two or three list cards side by side, e.g. responsibilities or support scope
export function ListCardRow({ items, white, className = "" }: { items: ListCardItem[]; white?: boolean; className?: string }) {
  return (
    <div className={`grid gap-3 ${items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"} ${className}`}>
      {items.map((item) => (
        <ListCard key={item.title} item={item} white={white} />
      ))}
    </div>
  );
}

interface Props {
  data: ListCardsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

export default function ListCards({ data, variant, subtitleClass }: Props) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <ListCardRow items={data.data} className="mt-52" />

        {data.notes && (
          <div className="mt-3 grid gap-1.5 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-[22px] py-[18px] text-[15px] text-paragraph lg:grid-cols-2 lg:gap-6">
            {data.notes.map((n) => (
              <p key={n.strong}>
                <b className="font-medium text-[#111]">{n.strong}</b> {n.text}
                {n.link && (
                  <>
                    {" "}
                    <Link href={n.link.href} className="text-primary underline underline-offset-[3px] hover:no-underline">
                      {n.link.text}
                    </Link>
                  </>
                )}
              </p>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
