/* eslint-disable @next/next/no-img-element */
import HashButton from "@/app/components/common/HashButton";
import { Linked } from "@/app/components/common/TextLinks";
import type { PlacementItem, Rich } from "./types";

// Design option cards with a diagram (e.g. hotel access point placement): a pill, the diagram, title, text and
// label / value lines under a rule. featured: blue border and a solid blue pill (the recommended option).
// key: optional signal legend under the cards (a gradient from strong to weak); foot: a line under it, where a
// "#…" link jumps on the same page without showing an address on hover.
export default function PlacementCards({
  items,
  keyLabels,
  foot,
}: {
  items: PlacementItem[];
  keyLabels?: { strong: string; weak: string; note?: string };
  foot?: Rich & { hashLink?: { text: string; href: string } };
}) {
  return (
    <>
      <div className="mt-52 grid gap-4 md:grid-cols-2 xl:grid-cols-3 lg:gap-6">
        {items.map((it) => (
          <article
            key={it.title}
            className={`flex min-w-0 flex-col rounded-2xl bg-white p-5 ${it.featured ? "border-2 border-primary" : "border border-[#e4e9f2]"}`}
          >
            <span
              className={`mb-4 self-start rounded-full px-3 py-1 text-[14px] leading-[1.4] ${it.featured ? "bg-primary text-white" : "bg-[#eef4fd] text-[#3d5480]"}`}
            >
              {it.badge}
            </span>
            <img
              src={it.image.src}
              alt={it.image.alt}
              width={it.image.width}
              height={it.image.height}
              loading="lazy"
              className="block h-auto w-full rounded-[10px]"
            />
            <h3 className="mt-5 mb-2.5 text-20 font-normal leading-[1.4] tracking-[-0.02em] text-primary lg:text-24">{it.title}</h3>
            <p className="mb-[18px] text-16 leading-[1.625] text-paragraph">{it.text}</p>
            <dl className="m-0 mt-auto grid gap-3 border-t border-[#e3e8f0] pt-4 text-[15px]">
              {it.rows.map((r) => (
                <div key={r.label}>
                  <dt className="text-[14px] text-[#6d6d6d]">{r.label}</dt>
                  <dd className="m-0 text-[#111]">{r.text}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>

      {keyLabels && (
        <div className="mt-6 flex flex-wrap items-center gap-2.5 text-[14px] text-paragraph">
          <span>{keyLabels.strong}</span>
          <i aria-hidden="true" className="block h-2.5 w-[120px] rounded-[9px] border border-[#dbe4f2] bg-linear-to-r from-[#8fb4ec] via-[#dfeafb] via-60% to-white" />
          <span>{keyLabels.weak}</span>
          {keyLabels.note && <span>{keyLabels.note}</span>}
        </div>
      )}

      {foot && (
        <p className="mt-6 text-16 leading-[1.625] text-paragraph lg:text-18">
          <Linked value={foot} />
          {foot.hashLink && (
            <>
              {" "}
              <HashButton href={foot.hashLink.href} className="inline text-primary underline underline-offset-[3px] hover:no-underline">
                {foot.hashLink.text}
              </HashButton>
              .
            </>
          )}
        </p>
      )}
    </>
  );
}
