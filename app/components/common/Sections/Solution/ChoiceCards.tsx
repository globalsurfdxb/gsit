/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Linked } from "@/app/components/common/TextLinks";
import HashButton from "@/app/components/common/HashButton";
import type { Choice } from "./types";
import { Chip, DARK, Tick } from "./ui";

const COLS = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 xl:grid-cols-3",
  4: "md:grid-cols-2 xl:grid-cols-4",
  5: "md:grid-cols-2 lg:grid-cols-6 3xl:grid-cols-5", // see SPAN5
};

// Five cards: two to a row (the last full width), then three over two from 1024px, then one row on 3xl
const SPAN5 = (i: number, n: number) =>
  `${i === n - 1 ? "md:col-span-2" : ""} ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} 3xl:col-span-1`;

// One option, brand or comparison card: icon or logo, pills, title, text, label / value rows and a link or button
function ChoiceCard({ c, className = "" }: { c: Choice; className?: string }) {
  const d = !!c.dark;
  const Title = c.titleAs ?? "h3";
  return (
    <article
      className={`flex min-w-0 flex-col gap-3.5 overflow-hidden rounded-2xl border p-5 lg:p-6 ${
        d ? `border-transparent ${DARK} shadow-[0_24px_40px_-20px_rgba(17,74,159,.5)]` : "border-[#e8ecf4] bg-[#f8f9fd]"
      } ${className}`}
    >
      {c.image && (
        <img
          src={c.image.src}
          alt={c.image.alt}
          width={c.image.width}
          height={c.image.height}
          loading="lazy"
          className="-mx-5 -mt-5 mb-1 aspect-[3/2] w-[calc(100%+2.5rem)] max-w-none object-cover lg:-mx-6 lg:-mt-6 lg:w-[calc(100%+3rem)]"
        />
      )}
      {c.logo && (
        <div className="flex h-[58px] items-center rounded-xl bg-white px-4">
          <img src={c.logo.src} alt={c.logo.alt} loading="lazy" className="h-7 w-auto max-w-[150px] object-contain object-left" />
        </div>
      )}
      {(c.icon && !c.iconInline) || c.badge ? (
        <div className="flex items-start justify-between gap-3">
          {c.icon && !c.iconInline ? <Chip icon={c.icon} dark={d} size="sm" /> : <span />}
          {c.badge && (
            <span className={`rounded-full px-3 py-1 text-[12.5px] font-medium ${d ? "bg-white/14 text-white" : "bg-[#eaf1fd] text-primary"}`}>{c.badge}</span>
          )}
        </div>
      ) : null}
      {/* {c.partner && (
        <span className={`self-start rounded-full px-3 py-0.5 text-[12px] ${d ? "bg-white/14 text-white" : "bg-[#eaf1fd] text-primary"}`}>{c.partner}</span>
      )} */}
      <Title
        className={`flex items-center gap-3 text-20 font-medium leading-[1.35] tracking-[-0.03em] lg:text-[22px] ${d ? "text-white" : "text-primary"} ${
          c.iconInline ? "border-b pb-4 " + (d ? "border-white/16" : "border-[#e3e8f0]") : ""
        }`}
      >
        {c.icon && c.iconInline && <Chip icon={c.icon} dark={d} size="sm" />}
        {c.title}
      </Title>
      {c.text && (
        <p className={`text-18 ${d ? "text-white/80" : "text-paragraph"}`}>
          <Linked value={c.text} className={d ? "text-white underline underline-offset-[3px]" : undefined} />
        </p>
      )}
      {c.rows && (
        <dl className="m-0 grid">
          {c.rows.map((r) => (
            <div key={r.label} className={`grid gap-1 border-t py-3.5 ${d ? "border-white/16" : "border-[#e3e8f0]"}`}>
              <dt className={`text-[12.5px] uppercase tracking-[0.06em] ${d ? "text-white/70" : "text-[#6d6d6d]"}`}>{r.label}</dt>
              {r.text && (
                <dd className={`m-0 text-16 ${r.blue ? (d ? "font-medium text-white" : "font-medium text-primary") : d ? "text-white/90" : "text-[#111]"}`}>
                  {r.text}
                </dd>
              )}
              {r.checks && (
                <dd className="m-0">
                  <ul className="mt-1.5 grid list-none gap-2 p-0">
                    {r.checks.map((t) => (
                      <Tick key={t} dark={d}>
                        {t}
                      </Tick>
                    ))}
                  </ul>
                </dd>
              )}
            </div>
          ))}
        </dl>
      )}
      {c.checks && (
        <ul className={`m-0 grid list-none gap-2 border-t p-0 pt-3.5 ${d ? "border-white/16" : "border-[#e3e8f0]"}`}>
          {c.checks.map((t) => (
            <Tick key={t.text} dark={d}>
              <Linked value={t} className={d ? "text-white underline underline-offset-[3px]" : undefined} />
            </Tick>
          ))}
        </ul>
      )}
      {c.link &&
        (() => {
          const cls = `group/more mt-auto inline-flex items-center gap-1.5 self-start pt-2 text-16 font-medium hover:underline ${d ? "text-white" : "text-primary"}`;
          const inner = (
            <>
              {c.link.text}
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4 transition-transform duration-300 group-hover/more:translate-x-1" />
            </>
          );
          // hideUrl on a same-page "#…" target: a button, so no address shows on hover
          return c.link.hideUrl && c.link.href.startsWith("#") && c.link.href.length > 1 ? (
            <HashButton href={c.link.href} className={cls}>
              {inner}
            </HashButton>
          ) : (
            <Link href={c.link.href} className={cls}>
              {inner}
            </Link>
          );
        })()}
      {c.chips && (
        <div className="flex flex-wrap gap-2">
          {c.chips.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full border px-3.5 py-1.5 text-[14px] transition-colors duration-300 ${
                d ? "border-white/30 text-white hover:bg-white/10" : "border-[#d3d3d3] bg-white text-primary hover:border-primary hover:bg-[#eef5ff]"
              }`}
            >
              {l.text}
            </Link>
          ))}
        </div>
      )}
      {c.button &&
        (() => {
          const cls = `group/more mt-auto inline-flex items-center gap-2 self-start rounded-full border px-5 py-2.5 text-16 font-medium transition-colors duration-300 ${
            d ? "border-white bg-white text-primary hover:bg-white/90" : "border-primary bg-white text-primary hover:bg-primary hover:text-white"
          }`;
          const inner = (
            <>
              {c.button.text}
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4 transition-transform duration-300 group-hover/more:translate-x-1" />
            </>
          );
          // hideUrl on a same-page "#…" target: a button, so no address shows on hover
          return c.button.hideUrl && c.button.href.startsWith("#") && c.button.href.length > 1 ? (
            <HashButton href={c.button.href} className={cls}>
              {inner}
            </HashButton>
          ) : (
            <Link href={c.button.href} className={cls}>
              {inner}
            </Link>
          );
        })()}
      {c.buttons && (
        <div className="mt-auto grid gap-3 pt-2">
          {c.buttons.map((b) => (
            <Link
              key={b.href + b.text}
              href={b.href}
              className={`group/more inline-flex items-center justify-center gap-2 rounded-full border px-4 py-2 text-center text-[15px] font-medium transition-colors duration-300 ${
                d ? "border-white bg-white text-primary hover:bg-white/90" : "border-primary bg-white text-primary hover:bg-primary hover:text-white"
              }`}
            >
              {b.text}
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4 shrink-0 transition-transform duration-300 group-hover/more:translate-x-1" />
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}

// Photo card (BaaS "What GS IT Manages"): 16:9 photo, then a plain number, title and text on a light tint
function PhotoCard({ c }: { c: Choice }) {
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#efefef] bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]">
      {c.image && (
        <img
          src={c.image.src}
          alt={c.image.alt}
          width={c.image.width}
          height={c.image.height}
          loading="lazy"
          className="block aspect-video w-full object-cover"
        />
      )}
      <div className="px-6 pb-[26px] pt-5">
        {c.badge && <span className="block text-14 font-medium text-primary">{c.badge}</span>}
        <h3 className="mt-1.5 text-20 font-medium leading-[1.4] tracking-[-0.03em] text-primary">{c.title}</h3>
        {c.text && (
          <p className="mt-2 text-16 leading-[1.55] text-paragraph">
            <Linked value={c.text} />
          </p>
        )}
      </div>
    </article>
  );
}

// Option, brand or comparison cards in a grid, optionally under a small group title
export default function ChoiceCards({
  items,
  title,
  columns,
  className = "",
  photo,
}: {
  items: Choice[];
  title?: string;
  columns?: 2 | 3 | 4 | 5;
  className?: string;
  photo?: boolean; // optional: photo cards with wider gaps (BaaS)
}) {
  const cols = columns ?? (items.length >= 4 ? 4 : items.length === 2 ? 2 : 3);
  return (
    <div className={className}>
      {title && <h3 className="mb-4 text-[19px] font-medium tracking-[-0.02em] text-[#111]">{title}</h3>}
      <div className={`grid items-stretch ${photo ? "gap-5 xl:gap-6" : "gap-3 lg:gap-4"} ${COLS[cols]}`}>
        {items.map((c, i) =>
          photo ? <PhotoCard key={c.title} c={c} /> : <ChoiceCard key={c.title} c={c} className={cols === 5 ? SPAN5(i, items.length) : ""} />
        )}
      </div>
    </div>
  );
}
