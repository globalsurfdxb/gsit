import Image from "next/image";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";
import SectionTag from "@/app/components/common/Heading/SectionTag";

interface CablingOverviewData {
  header: SectionHeaderData;
  image: string;
  imageAlt: string;
  /** Optional: caption shown under the image. */
  imageCaption?: string;
  services: { title: string; description: string }[];
  outcomesLabel?: string;
  outcomes: { title: string; description: string }[];
}

export default function CablingOverview({
  data,
  id = "what-we-provide",
  columnOrder = "row",
}: {
  data: CablingOverviewData;
  id?: string;
  columnOrder?: "row" | "column";
}) {
  const half = Math.ceil(data.services.length / 2);
  const leftItems = columnOrder === "column" ? data.services.slice(0, half) : data.services.filter((_, index) => index % 2 === 0);
  const rightItems = columnOrder === "column" ? data.services.slice(half) : data.services.filter((_, index) => index % 2 === 1);

  return (
    <section id={id} className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="defaultBorder" subtitleClass="max-w-[489px]" />
        <div className="mt-[52px] grid items-stretch gap-6 lg:grid-cols-3">
          <div className="grid gap-6 lg:col-start-1 lg:row-start-1">
            {leftItems.map((item) => (
              <article key={item.title} className="flex min-h-[188px] flex-col justify-center rounded-2xl bg-[linear-gradient(237deg,#f6f6f6_0%,#fff_100%)] p-6">
                <h3 className="text-[24px] font-medium leading-[1.5] tracking-[-0.03em] text-primary">{item.title}</h3>
                <p className="mt-4 text-[18px] leading-[26px] text-[#A9A9A9]">{item.description}</p>
              </article>
            ))}
          </div>
          {data.imageCaption ? (
            <figure className="flex flex-col lg:col-start-2 lg:row-start-1">
              <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-[32px] sm:min-h-[420px] lg:min-h-0">
                <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-4 shrink-0 text-[18px] leading-[26px] text-[#A9A9A9]">{data.imageCaption}</figcaption>
            </figure>
          ) : (
            <div className="relative min-h-[320px] overflow-hidden rounded-[32px] sm:min-h-[420px] lg:col-start-2 lg:row-start-1 lg:min-h-0">
              <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </div>
          )}
          <div className="grid gap-6 lg:col-start-3 lg:row-start-1">
            {rightItems.map((item) => (
              <article key={item.title} className="flex min-h-[188px] flex-col justify-center rounded-2xl bg-[linear-gradient(237deg,#f6f6f6_0%,#fff_100%)] p-6">
                <h3 className="text-[24px] font-medium leading-[1.5] tracking-[-0.03em] text-primary">{item.title}</h3>
                <p className="mt-4 text-[18px] leading-[26px] text-[#A9A9A9]">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
        {data.outcomesLabel && (
          <div className="mt-[52px]">
            <SectionTag text={data.outcomesLabel} />
          </div>
        )}
        <div className={`${data.outcomesLabel ? "mt-6" : "mt-[52px]"} grid gap-6 border-t border-[#D3D3D3] pt-6 md:grid-cols-3 md:gap-[42px]`}>
          {data.outcomes.map((outcome) => (
            <article key={outcome.title}>
              <h3 className="text-[24px] font-medium leading-[1.5] tracking-[-0.03em] text-paragraph">{outcome.title}</h3>
              <p className="mt-4 text-[18px] leading-[26px] text-paragraph">{outcome.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
