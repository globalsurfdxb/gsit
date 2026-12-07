import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import HeadingTag from "@/app/components/common/HeadingTag";
import SectionTag from "@/app/components/common/SectionTag";
import type { ContactSectionData } from "../types";
import CablingContactForm from "./CablingContactForm";

export default function ContactSection({ data }: { data: ContactSectionData }) {
  return (
    <section
      id="request"
      className="relative overflow-hidden rounded-2xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
    >
      <div className="relative h-[220px] sm:h-[280px] lg:hidden">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="max-md: block absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white" />
      </div>

      <div className="absolute inset-0 hidden lg:block">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10" />
      </div>

      <div className="container relative z-[1] grid gap-10 py-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-10 lg:py-82">
        <div>
          <SectionTag text={data.tag} />
          <div className="mt-4 xl:mt-6.5">
            <HeadingTag
              as="h2"
              text={data.heading}
              highlightLast={data.highlightLast ?? 14}
              className="text-heading"
              titlebrake="hidden"
            />
          </div>
          <p className="mt-6 max-w-[65ch] text-[18px] leading-[1.45] text-paragraph">{data.description}</p>
          <ol className="mt-7 space-y-4">
            {data.steps.map(([title, copy], index) => (
              <li key={title} className="flex gap-5">
                <span className="text-[24px] leading-[1.25] text-primary">0{index + 1}</span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-medium leading-[1.45] text-primary">{title}</h3>
                  <p className="mt-1 text-[18px] leading-[1.45] text-paragraph">{copy}</p>
                </div>
              </li>
            ))}
          </ol>
          {data.callLabel && (
            <p className="mt-7 text-[18px] leading-[1.45] text-paragraph">{data.callLabel}</p>
          )}
          <Link href={data.phoneHref} className={`${data.callLabel ? "mt-3" : "mt-7"} inline-flex min-h-[58px] items-center gap-3 rounded-full border border-primary px-[52px] py-4 text-[20px] leading-none text-primary`}>
            <Phone size={22} strokeWidth={1.5} />{data.phone}
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[542px] rounded-2xl border border-[#E8E8E8] bg-white p-6 shadow-[0_3px_14px_rgba(0,0,0,0.08)] lg:border-white/80 lg:bg-white/90 lg:shadow-[0_8px_30px_rgb(0_0_0_/_0.12)] lg:backdrop-blur-md">
          <h3 className="text-[24px] font-medium leading-[1.35] tracking-[-0.03em] text-primary">{data.formTitle}</h3>
          {data.formSubtitle && (
            <p className="mt-1 text-[18px] leading-[1.45] text-paragraph">{data.formSubtitle}</p>
          )}
          <CablingContactForm data={data} />
        </div>
      </div>
    </section>
  );
}
