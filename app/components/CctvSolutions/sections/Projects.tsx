import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface ProjectsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: {
    category: string;
    title: string;
    scope: string;
    result: string;
    image: string;
    imageAlt: string;
  }[];
}

// "Recent CCTV projects": three anonymised case studies with scope and outcome.
export default function Projects({ data }: { data: ProjectsData }) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} subtitleClass="max-w-[52ch]" />

        <ul className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6 2xl:mt-14">
          {data.items.map((p) => (
            <li key={p.title} className="flex flex-col">
              <div className="relative aspect-[1.625] w-full overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-4 text-[12px] uppercase text-primary lg:text-[14px]">{p.category}</p>
              <h3 className="mt-1 text-24 font-medium tracking-[-3%] text-primary lg:mt-2">{p.title}</h3>
              {/* flex-1 keeps the divider level across the row */}
              <p className="mt-2 flex-1 border-b border-[#D3D3D3] pb-4 text-18 text-paragraph lg:mt-3">{p.scope}</p>
              <p className="mt-4 text-18 text-paragraph">{p.result}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
