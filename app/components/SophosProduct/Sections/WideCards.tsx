/* eslint-disable @next/next/no-img-element */
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface WideCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: { image: string; alt: string; title: string; text: string; points: string[] }[];
}

// Two wide cards side by side: image on the left, title, text and a short list on the right (e.g. "Cloud & Virtual Firewall Options")
export default function WideCards({ data }: { data: WideCardsData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant="defaultBorder" subtitleClass="max-w-[52ch]" />
        <div className="mt-52 grid gap-4 min-[1201px]:grid-cols-2">
          {data.items.map((c) => (
            <article
              key={c.title}
              className="group grid overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white transition-colors duration-400 hover:border-[#c7d9fb] min-[621px]:grid-cols-[minmax(0,44%)_1fr]"
            >
              <div className="relative aspect-[825/540] overflow-hidden border-b border-[#e5e5e5] bg-[#eeedfb] min-[621px]:aspect-auto min-[621px]:min-h-[240px] min-[621px]:border-b-0 min-[621px]:border-r">
                <img
                  src={c.image}
                  alt={c.alt}
                  width={825}
                  height={540}
                  loading="lazy"
                  className="absolute inset-0 block h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                />
              </div>
              <div className="flex flex-col gap-2.5 p-6">
                <h3 className="text-[20px] font-medium tracking-[-0.03em] text-[#111]">{c.title}</h3>
                <p className="text-[15.5px] leading-[1.5] text-paragraph">{c.text}</p>
                <ul className="mt-1 grid list-none gap-1.5 p-0">
                  {c.points.map((pt) => (
                    <li key={pt} className="grid grid-cols-[12px_1fr] gap-2 text-[14.5px] leading-[1.45] text-paragraph">
                      <i aria-hidden="true" className="mt-[7px] size-1.5 rounded-[1px] bg-primary" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
