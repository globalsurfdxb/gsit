/* eslint-disable @next/next/no-img-element */
import { CircleCheck } from "lucide-react";
import CustomButton from "@/app/components/common/CustomButton";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import type { ProcData } from "../types";

// Photo with a caption beside a call-to-action panel: title, text, two buttons and a checklist.
// Optional (IAM "Still Sending MFA Codes by SMS?"): a section heading in place of the title, no caption, no checklist;
// flush: no top margin when the panel is a section of its own
export default function ProcPanel({ data, flush }: { data: ProcData; flush?: boolean }) {
  return (
    <div className={`${flush ? "" : "mt-52 "}grid items-stretch gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]${data.heading ? " lg:gap-[30px]" : ""}`}>
      <figure className="m-0 flex flex-col overflow-hidden rounded-2xl bg-[#eef4fd]">
        <img
          src={data.image.src}
          alt={data.image.alt}
          width={data.image.width}
          height={data.image.height}
          loading="lazy"
          className="block min-h-[240px] w-full flex-1 object-cover"
        />
        {data.caption && <figcaption className="px-5 py-3.5 text-16 text-primary">{data.caption}</figcaption>}
      </figure>
      <div
        className={`flex flex-col gap-8 rounded-2xl border border-[#e9e9e9] bg-linear-to-r from-[#f4f4f433] to-[#f0f0f033] p-6${data.heading ? " justify-center lg:p-10" : ""}`}
      >
        <div className="flex max-w-[557px] flex-col gap-8">
          <div>
            {data.heading ? (
              <HeadingTag as="h2" text={data.heading.text} highlightLast={data.heading.highlightLast} />
            ) : (
              <h3 className="text-24 font-medium !leading-[1.5] tracking-[-0.03em] text-primary">{data.title}</h3>
            )}
            <p className="mt-4 text-18 !leading-[1.445] text-paragraph">{data.text}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            {data.buttons.map((b) => (
              <CustomButton
                key={b.text}
                text={b.text}
                shortText={b.shortText}
                icon="ArrowRight"
                bgButton={b.outline ? "bg-white" : "bg-primary"}
                dark={!b.outline}
                href={b.href}
                hideUrl={b.hideUrl}
              />
            ))}
          </div>
        </div>
        {data.checks && (
        <ul className="grid list-none gap-x-8 gap-y-6 p-0 md:grid-cols-2">
          {data.checks.map((c) => (
            <li key={c} className="flex gap-4 text-16 !leading-[1.445] text-paragraph 3xl:text-18">
              <CircleCheck strokeWidth={1.5} className="size-8 flex-none text-primary" aria-hidden="true" />
              <span className="self-center">{c}</span>
            </li>
          ))}
        </ul>
        )}
      </div>
    </div>
  );
}
