import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface CompanyItem {
  logo: { src: string; alt: string; width: number; height: number };
  color: string; // left border colour
  title: string;
  description: string;
}

export interface CompaniesData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  items: CompanyItem[];
}

interface GroupCompaniesProps {
  data: CompaniesData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
}

export default function GroupCompanies({ data, variant = "subtitle" }: GroupCompaniesProps) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-[742fr_877fr] xl:gap-0">
          <div className="xl:pr-10">
            <SectionHeader data={data} variant={variant} subtitleClass="max-w-[600px] 3xl:mt-8" />
          </div>

          <div className="grid grid-cols-1 gap-x-10.5 gap-y-8 sm:grid-cols-2 lg:gap-y-10.5">
            {data.items.map((item) => (
              <div
                key={item.title}
                className="border-l-2 py-4 pl-5 lg:pl-8 pr-2"
                style={{ borderColor: item.color }}
              >
                <div className="h-8">
                  <Image
                    src={item.logo.src}
                    alt={item.logo.alt}
                    width={item.logo.width}
                    height={item.logo.height}
                    className="h-auto max-w-full"
                  />
                </div>
                <h3 className="text-24 tracking-[-3%] mt-6 lg:mt-[42px] max-w-[320px] font-medium !leading-8 text-primary">
                  {item.title}
                </h3>
                <p className="text-18 mt-4 text-paragraph">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
