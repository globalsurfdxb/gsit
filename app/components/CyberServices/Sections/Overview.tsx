/* eslint-disable @next/next/no-img-element */
import { Linked } from "@/app/components/common/TextLinks";
import Band from "./Band";
import type { Section } from "../types";

type Data = Extract<Section, { type: "overview" }>;

const tint =
  "rounded-2xl border border-[#efefef] bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff]";
const chip =
  "grid size-9 flex-none place-items-center rounded-lg bg-[#eef5ff] text-[14px] font-semibold text-primary";

// "What we do": copy, numbered points and a lifecycle strip or callout on the left; a photo on the right
export default function Overview({ data }: { data: Data }) {
  return (
    <Band id={data.id} head={data.head} note={data.note}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
        <div className="flex flex-col gap-5">
          {data.paragraphs.map((p) => (
            <p key={p} className="text-18 !leading-[1.5] text-paragraph">
              {data.paragraphLinks ? (
                <Linked
                  value={{ text: p, links: data.paragraphLinks }}
                  className="text-primary underline underline-offset-[3px] hover:no-underline"
                />
              ) : (
                p
              )}
            </p>
          ))}
          {data.list && (
            <ul className="grid list-none gap-3 p-0">
              {data.list.map((it) => (
                <li
                  key={it.title}
                  className={`flex gap-3.5 px-5 py-[18px] ${tint}`}
                >
                  <span className={chip} aria-hidden="true">
                    {it.n}
                  </span>
                  <div>
                    {it.kicker && (
                      <small className="mb-0.5 block text-[13px] uppercase tracking-[0.04em] text-primary">
                        {it.kicker}
                      </small>
                    )}
                    <b className="mb-1 block text-[18px] font-medium text-[#2e2e2e]">
                      {it.title}
                    </b>
                    <p className="text-16 !leading-[1.5] text-paragraph">
                      {it.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          {data.cycle && (
            <div>
              <p className="text-[14px] font-medium text-primary">
                {data.cycle.title}
              </p>
              <ol className="mt-6 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-4">
                {data.cycle.steps.map((st, i) => (
                  <li
                    key={st.title}
                    className="rounded-2xl border border-[#efefef] bg-white p-4"
                  >
                    <span
                      className="mb-1.5 block text-[13px] font-semibold text-primary"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <b className="block text-[17px] font-medium text-[#2e2e2e]">
                      {st.title}
                    </b>
                    <span className="mt-1 block text-[14px] leading-[1.45] text-paragraph">
                      {st.text}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}
          {data.callout && (
            <p className="rounded-r-xl border-l-[3px] border-primary bg-[#eef5ff] px-5 py-[18px] text-16 !leading-[1.55] text-[#2e2e2e]">
              {data.callout.strong && (
                <>
                  <strong className="font-semibold">
                    {data.callout.strong}
                  </strong>{" "}
                </>
              )}
              {data.callout.text}
            </p>
          )}
        </div>
        <div
          className={`relative overflow-hidden rounded-2xl
  border border-[#efefef]
  shadow-[0_18px_40px_rgba(17,74,159,0.10)]
  max-lg:aspect-[4/3]
  ${data.centered ? "lg:aspect-[4/3] lg:self-center" : "lg:min-h-[400px]"}
`}
        >
          <img
            src={data.image.src}
            alt={data.image.alt}
            width={data.image.width}
            height={data.image.height}
            loading="lazy"
            className={`absolute inset-0 size-full object-cover ${data.imageTop ? "object-top" : data.centered ? "object-center" : "object-left"}`}
          />
        </div>
      </div>
    </Band>
  );
}
