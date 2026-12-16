/* eslint-disable @next/next/no-img-element */
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import PillLink from "./PillLink";

export interface RangeFamily {
  id: string;
  image: { src: string; alt: string };
  tag: string;
  title: string;
  lead: string;
  cats: { title: string; text: string }[];
  foot: { label: string; text: string };
  view: { text: string; href: string };
  ask: { text: string; href: string }; // opens the quote form with this family picked
}

export interface RangeData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  families: RangeFamily[];
}

// Product families: image beside the copy (sides alternate), sub-ranges, a footer line and two buttons
export default function Range({ data, id }: { data: RangeData; id?: string }) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <div className="mt-52 grid gap-3">
          {data.families.map((f, i) => (
            <article
              key={f.id}
              id={f.id}
              className="mt-10 grid scroll-mt-24 items-stretch first:mt-0   gap-[clamp(28px,3.4vw,64px)] rounded-2xl border border-[#efefef] bg-[#fcfcfc] p-[clamp(16px,1.4vw,24px)] min-[1001px]:grid-cols-2"
            >
              <div
                className={`grid aspect-[4/3] place-items-center overflow-hidden rounded-xl bg-linear-to-b from-[#eef4ff] to-[#f7fafe] min-[1001px]:aspect-auto min-[1001px]:min-h-[320px] ${
                  i % 2 ? "min-[1001px]:order-2" : ""
                }`}
              >
                <img src={f.image.src} alt={f.image.alt} width={1320} height={998} loading="lazy" className="block h-auto max-h-[440px] w-[92%] object-contain" />
              </div>
              <div className="self-center p-1 min-[1001px]:py-2 min-[1001px]:pl-0 min-[1001px]:pr-2">
                <span className="inline-block rounded-3xl border border-[#d7e6fb] bg-[#eef5ff] px-3 py-0.5 text-[13px] leading-5 text-primary">{f.tag}</span>
                <h3 className="mt-3.5 text-[clamp(24px,1.8vw,32px)] font-normal leading-[1.2] tracking-[-0.01em] text-[#111]">{f.title}</h3>
                <p className="mt-2.5 max-w-[620px] text-[17px] leading-[1.55] text-paragraph">{f.lead}</p>
                <ul className="mt-[22px] list-none p-0">
                  {f.cats.map((c) => (
                    <li key={c.title} className="border-t border-[#eaeaea] py-3.5">
                      <h4 className="text-[16px] font-medium leading-[1.4] text-[#111]">{c.title}</h4>
                      <p className="mt-1 text-[15px] leading-[1.5] text-paragraph">{c.text}</p>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 border-t border-[#eaeaea] pt-3.5 text-[14px] text-paragraph">
                  <b className="font-medium text-[#111]">{f.foot.label}</b>
                  <span>{f.foot.text}</span>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <PillLink href={f.view.href} text={f.view.text} arrow className="max-[760px]:w-full" />
                  <PillLink href={f.ask.href} text={f.ask.text} kind="light" className="max-[760px]:w-full" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
