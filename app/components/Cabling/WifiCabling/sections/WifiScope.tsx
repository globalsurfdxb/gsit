import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

interface WifiScopeData {
  header: SectionHeaderData;
  items: readonly { number: string; icon: LucideIcon; title: string; description: string }[];
  covers: { title: string; description: string };
  related: {
    title: string;
    description: string;
    link: { text: string; href: string };
  };
}

/** "From the Access Point Back to the Network Room" — 4 numbered scope steps + scope note. */
export default function WifiScope({ data }: { data: WifiScopeData }) {
  const [before, ...after] = data.related.description.split(data.related.link.text);

  return (
    <section id="service-scope" className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="subtitle" subtitleClass="max-w-none" />

        <ol className="relative mt-52 grid gap-7 md:grid-cols-2 md:gap-[52px] xl:grid-cols-4">
          {/* dashed connector between the icon tiles (desktop row only) */}
          <span
            aria-hidden="true"
            className="absolute left-[79px] right-[calc(25%-13px)] top-10 hidden border-t-2 border-dashed border-[#C9D6EA] xl:block"
          />
          {data.items.map(({ number, icon: Icon, title, description }) => (
            <li key={number} className="relative z-10 flex flex-col gap-5">
              <span className="relative grid size-20 place-items-center rounded-lg bg-gradient-to-b from-[#F1F7FF] to-[#F3F7FC] text-primary">
                <Icon className="size-8" strokeWidth={1.5} aria-hidden="true" />
                <em className="absolute -top-[7px] left-[66px] grid size-9 place-items-center rounded-[4px] bg-primary text-[16px] not-italic leading-none text-white">
                  {number}
                </em>
              </span>
              <h3 className="text-24-medium text-primary">{title}</h3>
              <p className="text-18 text-[#A9A9A9]">{description}</p>
            </li>
          ))}
        </ol>

        <div className="mt-52 border-t border-[#D3D3D3] pt-6">
          <div className="grid gap-4 rounded-2xl bg-[#F2F7FE] md:grid-cols-[1fr_minmax(0,771px)] md:gap-[52px]">
            <div className="flex flex-col gap-4 p-4">
              <h3 className="text-24-medium text-primary">{data.covers.title}</h3>
              <p className="text-18 text-paragraph">{data.covers.description}</p>
            </div>
            <div className="flex flex-col gap-4 p-4">
              <h3 className="text-24-medium text-primary">{data.related.title}</h3>
              <p className="text-18 text-paragraph">
                {before}
                <Link href={data.related.link.href} className="font-bold text-paragraph underline underline-offset-2">
                  {data.related.link.text}
                </Link>
                {after.join(data.related.link.text)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
