import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface AccessoryItem {
  image: string;
  alt: string;
  sku?: string; // part number chip above the title (shown when set)
  title: string;
  text: string;
  button?: { text: string; href: string }; // usually an enquiryHref() link that opens the quote form
}

export interface AccessoriesData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: AccessoryItem[];
}

interface Props {
  data: AccessoriesData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

// Full literal class strings so Tailwind picks them up
const grid: Record<number, string> = { 2: "sm:grid-cols-2", 3: "sm:grid-cols-2 lg:grid-cols-3" };

// Optional accessories for a product: one wide card for a single item, otherwise a grid of image cards
export default function Accessories({ data, variant = "defaultBorder", subtitleClass }: Props) {
  const single = data.items.length === 1;

  const body = (a: AccessoryItem) => (
    <div className="flex min-w-0 flex-col items-start gap-2.5">
      {a.sku && <span className="rounded bg-bgF5F9FC px-2 py-0.5 text-[12.5px] text-primary">{a.sku}</span>}
      <h3 className={`${single ? "text-24" : "text-[19px] leading-[1.3]"} font-medium tracking-[-2%] text-[#1a1a1a]`}>{a.title}</h3>
      <p className={`${single ? "max-w-[70ch] text-16 lg:text-18" : "text-[14.5px] leading-[1.55]"} text-paragraph`}>{a.text}</p>
      {a.button && <CustomButton text={a.button.text} icon="" bgButton="bg-white" dark={false} href={a.button.href} className="mt-1" />}
    </div>
  );

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
        {single ? (
          <article className="mt-52 grid items-center gap-5 overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white p-4 md:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-8 lg:p-6">
            <div className="relative aspect-[593/352] overflow-hidden rounded-xl bg-[#f6f7f9]">
              <Image src={data.items[0].image} alt={data.items[0].alt} fill sizes="(min-width: 768px) 380px, 100vw" className="object-contain p-4" />
            </div>
            {body(data.items[0])}
          </article>
        ) : (
          <div className={`mt-52 grid gap-4 lg:gap-6 ${grid[data.items.length] ?? "sm:grid-cols-2 xl:grid-cols-4"}`}>
            {data.items.map((a) => (
              <article key={a.title} className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white">
                <div className="relative aspect-[4/3] border-b border-[#e5e5e5] bg-[#f6f7f9]">
                  <Image src={a.image} alt={a.alt} fill sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-contain p-5" />
                </div>
                <div className="flex flex-1 flex-col px-5 pb-6 pt-4">{body(a)}</div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
