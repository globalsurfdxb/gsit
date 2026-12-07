import Link from "next/link";
import LucideIcon from "@/app/components/common/LucideIcon";
import ClientTestimonials from "./ClientTestimonials";
import type { WhyChooseSectionData } from "../types";

/** "Why choose GS IT" reasons grid + the shared client testimonials. */
export default function WhyChoose({ data }: { data: WhyChooseSectionData }) {
  return (
    <ClientTestimonials data={data}>
      <div className="grid gap-x-[30px] gap-y-12 border-b border-[#D3D3D3] pb-4 sm:grid-cols-2 2xl:grid-cols-4">
        {data.reasons.map((reason) => (
          <article key={reason.title} className="flex min-w-0 flex-col">
            <span className="grid size-[58px] place-items-center rounded-lg bg-[#EEF5FF] text-primary">
              <LucideIcon name={reason.icon} className="size-8" strokeWidth={1} />
            </span>
            <h3 className="mt-6 text-24-medium leading-[1.5] text-primary">{reason.title}</h3>
            <p className="mt-6 text-[clamp(16px,0.97vw,18px)] leading-[26px] text-[#A9A9A9]">
              {reason.link && reason.description.includes(reason.link.text) ? (
                <>
                  {reason.description.split(reason.link.text)[0]}
                  <Link href={reason.link.href} className="font-bold underline underline-offset-2">
                    {reason.link.text}
                  </Link>
                  {reason.description.split(reason.link.text).slice(1).join(reason.link.text)}
                </>
              ) : (
                reason.description
              )}
            </p>
          </article>
        ))}
      </div>
    </ClientTestimonials>
  );
}
