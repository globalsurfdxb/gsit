import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import Image from "next/image";

type ProtectionData = typeof import("../data").warehouseCablingData.protection;

export function WarehouseProtection({ data }: { data: ProtectionData }) {
  const header = { ...data.header, subhead: data.description };

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container grid items-center gap-10 2xl:grid-cols-[1.22fr_1fr] 2xl:gap-[82px]">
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
        <figure>
          <div className="relative w-full aspect-[16/9] max-h-[280px] overflow-hidden rounded-2xl sm:max-h-[320px] md:max-h-[360px] 2xl:aspect-[692/567] 2xl:max-h-none">
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1715px) 37.3vw, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-4 text-[18px] leading-[26px] text-[#A9A9A9]">{data.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
