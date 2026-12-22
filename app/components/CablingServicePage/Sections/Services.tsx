import Image from "next/image";
import { CircleCheck } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import type { ServiceItem, ServicesSectionData } from "../types";

/** Compact card: thumbnail, title, description and an "Includes" line (AV cabling design). */
function IncludesCard({ service }: { service: ServiceItem }) {
  return (
    <article className="flex min-w-0 flex-col gap-5 rounded-2xl border-b border-[#D3D3D3] pb-8 last:border-b-0 last:pb-0 sm:border-b-0 sm:pb-0 lg:gap-6 lg:p-6">
      <div className="relative h-[133px] w-[150px] shrink-0 overflow-hidden">
        <Image src={service.image} alt={service.imageAlt} fill sizes="150px" className="object-cover" />
      </div>
      <div className="flex flex-col gap-3 lg:gap-4">
        <h3 className="text-24-medium text-primary">{service.title}</h3>
        <p className="text-18 text-paragraph sm:min-h-[3lh]">{service.description}</p>
        <p className="text-18 text-primary">
          <strong className="font-bold">Includes</strong> : {service.includes}
        </p>
      </div>
    </article>
  );
}

/** Large image card with "What we do" checklist and CTA. */
function ListCard({ service, hideUrl }: { service: ServiceItem; hideUrl?: boolean }) {
  return (
    <article className="flex min-w-0 flex-col">
      <div className="relative aspect-[13/8] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="mt-4">
        <p className="text-[15px] uppercase leading-[26px] text-primary">{service.kind}</p>
        <h3 className="mt-1.5 text-24 font-normal leading-[1.5] tracking-[-0.03em] text-primary">
          {service.title}
        </h3>
        <p className="mt-4 min-h-[52px] text-18 leading-[1.445] text-paragraph">{service.description}</p>
      </div>
      {service.list && service.list.length > 0 && (
        <div className="mt-4 border-y border-[#D3D3D3] py-[15px]">
          <p className="text-18 uppercase leading-[26px] text-paragraph">What we do</p>
          <ul className="mt-6 space-y-6">
            {service.list.map((item) => (
              <li key={item} className="flex items-start gap-4 text-18-medium text-paragraph">
                <span className="flex h-7 w-6 shrink-0 items-center justify-center">
                  <CircleCheck aria-hidden="true" size={20} strokeWidth={2.5} className="fill-primary text-white" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
      {service.cta && (
        <div className="mt-4">
          <CustomButton
            text={service.cta}
            href="#request"
            icon="/assets/images/icons/fullarrow.svg"
            bgButton="bg-white"
            dark={false}
            hideUrl={hideUrl}
          />
        </div>
      )}
    </article>
  );
}

export default function Services({ data }: { data: ServicesSectionData }) {
  const compact = data.services.some((service) => service.includes);

  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader
          data={data.header}
          variant="default"
          subtitleClass={compact ? "max-w-[664px]" : "max-w-[40ch]"}
        />
        {compact ? (
          <div
            id="services"
            className="mt-52 grid gap-x-[30px] gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-3 lg:gap-y-[42px]"
          >
            {data.services.map((service) => (
              <IncludesCard key={service.title} service={service} />
            ))}
          </div>
        ) : (
          <div id="services" className="mt-52 grid gap-6 lg:grid-cols-3 lg:gap-[30px]">
            {data.services.map((service) => (
              <ListCard key={service.title} service={service} hideUrl={data.hideUrl} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
