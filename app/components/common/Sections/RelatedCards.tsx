import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { ArrowRight } from "lucide-react";

export interface RelatedCardsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  linkLabel: string;
  // alt (optional): the photo becomes a real <img> with this alt text, same crop and hover; without it the photo stays decorative
  items: { image?: string; alt?: string; title: string; text: string; href: string }[];
}

interface Props {
  data: RelatedCardsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  gridClass?: string;
}

export default function RelatedCards({ data, variant, subtitleClass, gridClass = "lg:grid-cols-3" }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className={`mt-52 grid gap-[30px] md:grid-cols-2 ${gridClass}`}>
          {data.items.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex flex-col rounded-2xl bg-[#F6F6F6] p-4 lg:p-6 transition-[background,box-shadow] duration-300 hover:bg-white hover:shadow-[inset_0_0_0_1px_#114A9F]"
            >
              {item.image && (
                <div className="mb-5 aspect-video overflow-hidden rounded-xl bg-[#F6F6F6]">
                  {item.alt ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-[1.04]"
                      style={{ backgroundImage: `url('${item.image}')` }}
                    />
                  )}
                </div>
              )}
              <h3 className="text-24 font-medium leading-[1.5] tracking-[-0.03em] text-primary">{item.title}</h3>
              <p className="mt-3 text-18 text-paragraph/50">{item.text}</p>
              <span className="mt-[18px] inline-flex items-center gap-1.5 text-16 text-primary">{data.linkLabel}
               <ArrowRight
                      strokeWidth={1}
                      aria-hidden
                      className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                    />
                    </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
