import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { Linked } from "@/app/components/common/TextLinks";

type TextLink = { text: string; href: string };

export interface BackupCard {
  title: string;
  accent?: boolean; // light blue card, e.g. the protection side
  text: string;
  points: string[];
  note?: string; // closing line under the points
  more?: { text: string; links: TextLink[] }; // closing line with linked phrases
}

export interface BackupData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  cards: BackupCard[];
}

const linkCls = "text-primary underline underline-offset-[3px] hover:no-underline";

// Two cards side by side: what sync does, and how the data is protected
export default function SyncVsBackup({ data, subtitleClass }: { data: BackupData; subtitleClass?: string }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass={subtitleClass} />
        <div className="mt-52 grid gap-4 lg:grid-cols-2">
          {data.cards.map((card) => (
            <article
              key={card.title}
              className={`rounded-2xl border p-4 lg:p-6 ${card.accent ? "border-[#ebf2fd] bg-[#eef5ff]" : "border-[#efefef] bg-[#fcfcfc]"}`}
            >
              <h3 className={`text-[20px] font-medium leading-[1.4] tracking-[-0.03em] ${card.accent ? "text-primary" : "text-paragraph"}`}>
                {card.title}
              </h3>
              <p className="mt-2.5 text-18 text-paragraph">{card.text}</p>
              <ul className="mt-3.5 lg:mt-5 list-disc pl-[18px] text-18 text-paragraph marker:text-primary">
                {card.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              {(card.note || card.more) && (
                <p className="mt-2.5 lg:mt-5 text-18 text-paragraph">
                  {card.note}
                  {card.note && card.more && " "}
                  {card.more && <Linked value={card.more} className={linkCls} />}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
