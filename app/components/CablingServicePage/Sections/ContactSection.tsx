import Image from "next/image";
import Link from "next/link";
import { Phone, Upload } from "lucide-react";
import HeadingTag from "@/app/components/common/HeadingTag";
import SectionTag from "@/app/components/common/SectionTag";
import type { ContactSectionData } from "../types";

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
          <Link href={data.phoneHref} className="mt-7 inline-flex min-h-[58px] items-center gap-3 rounded-full border border-primary px-[52px] py-4 text-[20px] leading-none text-primary">
            <Phone size={22} strokeWidth={1.5} />{data.phone}
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[542px] rounded-2xl border border-[#E8E8E8] bg-white p-6 shadow-[0_3px_14px_rgba(0,0,0,0.08)] lg:border-white/80 lg:bg-white/90 lg:shadow-[0_8px_30px_rgb(0_0_0_/_0.12)] lg:backdrop-blur-md">
          <h3 className="text-[24px] font-medium leading-[1.35] tracking-[-0.03em] text-primary">{data.formTitle}</h3>
          <p className="mt-1 text-[18px] leading-[1.45] text-paragraph">{data.formSubtitle}</p>
          <form className="mt-6">
            <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
              {(data.formFields ?? [
                { label: "Name*", type: "text" },
                { label: "Company*", type: "text" },
                { label: "Phone*", type: "tel" },
                { label: "Email*", type: "email" },
              ]).map(({ label, type }) => (
                <label key={label} className="block text-[16px] leading-6 text-paragraph">
                  {label}
                  <input
                    type={type}
                    required
                    className="mt-2 h-12 w-full rounded-xl border border-[#D3D3D3] bg-[#F8F9FB] px-3 text-[16px] outline-none focus:border-primary"
                  />
                </label>
              ))}
            </div>
            <label className="mt-4 block text-[16px] leading-6 text-paragraph">
              {data.messageLabel}
              <textarea
                placeholder={data.messagePlaceholder}
                rows={3}
                className="mt-2 h-[76px] w-full resize-none rounded-xl border border-[#D3D3D3] bg-[#F8F9FB] p-3 text-[16px] outline-none focus:border-primary"
              />
            </label>
            <label className="mt-4 block text-[16px] leading-6 text-paragraph">
              {data.uploadLabel}
              <span className="mt-2 flex h-12 items-center justify-between rounded-xl border border-[#D3D3D3] bg-[#F8F9FB] px-3 text-[16px] text-paragraph">
                <span>{data.emptyFileText ?? "No file chosen"}</span>
                <span className="relative inline-flex h-10 items-center gap-2 overflow-hidden rounded-lg border border-primary px-4 text-primary">
                  <Upload size={18} strokeWidth={1.5} />{data.uploadButtonText ?? "Upload file"}
                  <input
                    type="file"
                    className="absolute inset-0 cursor-pointer opacity-0"
                    aria-label="Upload floor plan"
                  />
                </span>
              </span>
            </label>
            <Link
              href={data.submitHref}
              className="mt-6 flex h-[52px] w-full items-center justify-center rounded-2xl bg-primary text-[18px] leading-none text-white"
            >
              {data.submitText}
            </Link>
          </form>
        </div>
      </div>
    </section>
  );
}
