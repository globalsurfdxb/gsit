import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";

export interface UpgradeData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  cards: { icon: string; kicker: string; title: string; text: string; parts: string[] }[];
  note?: { icon: string; label: string; text: string }; // highlight box under the cards
}

// Add-on cards: icon and kicker, a short description, then the Synology part numbers as chips
export default function UpgradeCards({ data }: { data: UpgradeData }) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader
          data={data}
          variant="defaultBorder"
          subtitleClass="max-w-[52ch]"
        />

        <div
          className={`mt-52 grid gap-3 min-[640px]:grid-cols-2 ${data.cards.length === 3 ? "min-[1200px]:grid-cols-3" : "min-[1200px]:grid-cols-4"}`}
        >
          {data.cards.map((c) => (
            <article
              key={c.title}
              className="row-span-4 grid min-w-0 grid-rows-subgrid gap-3 rounded-2xl border border-[#efefef] bg-white p-6 transition-colors duration-300 hover:border-[#c7d9fb]"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-lg border border-[#ebf2fd] bg-[#eef5ff] text-primary">
                  <SvgIcon markup={c.icon} className="size-5.5" />
                </span>
                <span className="text-[12px] uppercase tracking-[0.06em] text-paragraph">
                  {c.kicker}
                </span>
              </div>
              <h3 className="text-[21px] font-medium leading-[1.3] tracking-[-0.03em] text-[#111]">
                {c.title}
              </h3>
              <p className="flex-1 text-[15px] text-paragraph">{c.text}</p>
              <ul className="flex flex-wrap content-start gap-1.5 border-t border-[#e3e8f0] pt-3.5">
                {c.parts.map((p) => (
                  <li
                    key={p}
                    className="rounded-md border border-[#ebf2fd] bg-[#eef5ff] px-2.5 py-0.5 text-[13px] font-medium text-primary"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {data.note && (
          <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-6 py-5">
            <span className="grid size-11 place-items-center rounded-lg border border-[#ebf2fd] bg-white text-primary">
              <SvgIcon markup={data.note.icon} className="size-5.5" />
            </span>
            <p className="self-center text-[15px] leading-[1.65] text-paragraph">
              {data.note.label && (
                <b className="font-medium text-[#111]">{data.note.label}: </b>
              )}
              {data.note.text}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
