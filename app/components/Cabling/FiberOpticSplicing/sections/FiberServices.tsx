import Image from "next/image";
import { CircleCheck } from "lucide-react";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

interface FiberServicesData {
  header: SectionHeaderData;
  jobsLabel: string;
  services: readonly {
    image: string;
    imageAlt: string;
    title: string;
    description: string;
    jobs: readonly string[];
  }[];
}

/** "Our fiber services" (Figma 151:4613) — 2×2 cards: photo left, copy + typical jobs right. */
export default function FiberServices({ data }: { data: FiberServicesData }) {
  return (
    <section id="services" className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="default" subtitleClass="max-w-[489px]" />

        <div className="mt-52 grid gap-10 lg:grid-cols-2 lg:gap-[42px]">
          {data.services.map((service) => (
            <article key={service.title} className="flex min-w-0 flex-col gap-4 sm:flex-row">
              <div className="relative aspect-[312/320] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-[clamp(180px,16.8vw,312px)] sm:self-stretch">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 640px) 312px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-4">
                <div className="flex flex-col gap-4">
                  <h3 className="text-24-medium text-primary">{service.title}</h3>
                  <p className="text-18 text-paragraph">{service.description}</p>
                </div>
                <div className="flex flex-col gap-4">
                  <p className="text-18 uppercase text-[#A9A9A9]">{data.jobsLabel}</p>
                  <ul className="flex flex-col gap-4">
                    {service.jobs.map((job) => (
                      <li key={job} className="flex items-start gap-4 text-18-medium text-paragraph">
                        <span aria-hidden="true" className="flex h-7 w-6 shrink-0 items-center justify-center">
                          <CircleCheck size={20} strokeWidth={2} className="fill-[#E3EDFC] text-primary" />
                        </span>
                        {job}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
