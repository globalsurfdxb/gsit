import Image from "next/image";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

interface CablingStandardsData {
  header: SectionHeaderData;
  description?: string;
  image: string;
  imageAlt: string;
  caption?: string;
  items: { icon: string; title: string; description: string }[];
}

export default function CablingStandards({ data }: { data: CablingStandardsData }) {
  const header = data.description ? { ...data.header, subhead: data.description } : data.header;

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-stretch gap-10 2xl:grid-cols-[1.22fr_1fr] 2xl:gap-[82px]">
        <div className="flex flex-col gap-[42px]">
          <SectionHeader data={header} variant="subtitle" subtitleClass="max-w-[846px]" />
          <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2">
            {data.items.map((item) => (
              <article key={item.title} className="flex items-start gap-4">
                <span className="grid size-[42px] shrink-0 place-items-center rounded-lg bg-[#F8F9FD] text-primary">
                  <LucideIcon name={item.icon} className="size-6" strokeWidth={1.5} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[18px] font-medium leading-[32px] tracking-[-0.03em] text-paragraph">{item.title}</h3>
                  <p className="mt-2 text-[18px] leading-[1.4] text-[#A9A9A9]">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <figure className="flex h-full min-h-0 flex-col">
          <div className="relative aspect-[16/9] max-h-[280px] w-full overflow-hidden rounded-2xl sm:max-h-[320px] md:max-h-[360px] 2xl:aspect-auto 2xl:min-h-0 2xl:max-h-none 2xl:flex-1">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1715px) 37.3vw, 100vw" className="object-cover" />
          </div>
          {data.caption && <figcaption className="mt-4 shrink-0 text-[18px] leading-[26px] text-[#A9A9A9]">{data.caption}</figcaption>}
        </figure>
      </div>
    </section>
  );
}
