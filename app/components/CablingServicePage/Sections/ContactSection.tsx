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
      <div className="relative h-[220px] sm:h-[280px] md:hidden">
        <Image
          src={data.mobileImage ?? data.image}
          alt={data.imageAlt}
          fill
          sizes="100vw"
          className={data.mobileImage ? "object-cover object-center" : "object-cover object-right"}
        />
        <div className="absolute inset-x-0 top-0 -bottom-2 bg-[linear-gradient(180deg,rgba(255,255,255,0)_35%,rgba(255,255,255,0.5)_62%,rgba(255,255,255,0.88)_82%,#fff_94%)]" />
      </div>

      <div className="absolute inset-0 hidden md:block">
        <Image
          src={data.image}
          alt={data.imageAlt}
          fill
          sizes="100vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/10" />
      </div>

      {/* grid-cols-1 (minmax(0,1fr)) + min-w-0: stop wide content such as the
          304px reCAPTCHA from stretching the column past the screen on mobile.
          From lg the form column never drops below 380px (two field columns and a
          full-size reCAPTCHA fit); on narrow desktops (1024–1200px) the copy column
          gives up the width instead. Wider screens keep the 1.3fr / 0.7fr split. */}
      <div className="container relative z-[1] grid grid-cols-1 gap-10 py-8 md:grid-cols-[minmax(0,1.3fr)_minmax(380px,0.7fr)] md:items-center lg:gap-8 lg:py-82 xl:gap-10">
        <div className="min-w-0">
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
          <Link href={data.phoneHref} className={`${data.callLabel ? "mt-3" : "mt-7"} inline-flex min-h-[58px] max-w-full items-center gap-3 rounded-full border border-primary px-8 py-4 text-[18px] leading-none text-primary sm:px-[52px] sm:text-[20px]`}>
            <Phone size={22} strokeWidth={1.5} />{data.phone}
          </Link>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-[542px] rounded-2xl border border-[#E8E8E8] bg-white p-4 sm:p-6 shadow-[0_3px_14px_rgba(0,0,0,0.08)] lg:border-white/80 lg:bg-white/90 lg:shadow-[0_8px_30px_rgb(0_0_0_/_0.12)] lg:backdrop-blur-md">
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
