/* eslint-disable @next/next/no-img-element */
import Band from "./Band";
import type { Section } from "../types";

type Data = Extract<Section, { type: "providers" }>;

// Vendor / provider cards: logo with a vendor pill, product name, "what it does" and "when to consider it"
export default function ProviderCards({ data }: { data: Data }) {
  return (
    <Band id={data.id} head={data.head} note={data.note}>
      <ul className={`grid list-none items-stretch gap-4 p-0 md:grid-cols-2 md:gap-5 3xl:gap-6 ${data.cols === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4"}`}>
        {data.cards.map((c) => (
          <li
            key={`${c.vendor}-${c.title}`}
            className="relative flex flex-col gap-3.5 rounded-2xl border border-[#efefef] bg-white px-[22px] py-6 transition-[border-color,box-shadow] duration-300 hover:border-[#cfdcf2] hover:shadow-[0_10px_30px_rgba(17,74,159,0.07)] 3xl:p-7"
          >
            <div className="mb-1 flex items-center justify-between gap-4 xl:block">
              <img
                src={c.logo.src}
                alt={c.logo.alt}
                width={c.logo.width}
                height={c.logo.height}
                loading="lazy"
                className="block h-10 w-[132px] object-contain object-left"
              />
              <span className="whitespace-nowrap rounded-full bg-[#eef5ff] px-2.5 py-[3px] text-[12px] leading-[1.4] text-primary xl:absolute xl:right-3.5 xl:top-3.5">
                {c.vendor}
              </span>
            </div>
            <h3 className="text-[20px] font-medium leading-[1.35] tracking-[-0.02em] text-[#2e2e2e]">{c.title}</h3>
            {c.sub && <p className="-mt-1.5 text-[14px] text-paragraph">{c.sub}</p>}
            {c.blocks.map((b) => (
              <div key={b.label ?? b.text}>
                {b.label && <b className="mb-1.5 block text-[13px] font-semibold uppercase tracking-[0.05em] text-primary">{b.label}</b>}
                <p className="text-[15px] leading-[1.55] text-paragraph 3xl:text-16">{b.text}</p>
              </div>
            ))}
            {c.links && (
              <div className="mt-auto flex flex-wrap gap-x-[18px] gap-y-2 pt-1.5">
                {c.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-[14px] text-primary hover:underline">
                    {l.text}
                  </a>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </Band>
  );
}
