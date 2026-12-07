import Link from "next/link";
import LucideIcon from "@/app/components/common/LucideIcon";
import ClientTestimonials from "./ClientTestimonials";
import type { WhyChooseSectionData, WhyReason } from "../types";

/** Description text with each linked phrase (from `link` and/or `links`) turned into a link. */
function ReasonDescription({ reason }: { reason: WhyReason }) {
  const links = [...(reason.link ? [reason.link] : []), ...(reason.links ?? [])].filter((link) =>
    reason.description.includes(link.text),
  );
  if (links.length === 0) return <>{reason.description}</>;

  const pattern = new RegExp(`(${links.map((l) => l.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`);
  return (
    <>
      {reason.description.split(pattern).map((part, index) => {
        const link = links.find((l) => l.text === part);
        return link ? (
          <Link key={index} href={link.href} className="font-bold underline underline-offset-2">
            {part}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}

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
              <ReasonDescription reason={reason} />
            </p>
          </article>
        ))}
      </div>
    </ClientTestimonials>
  );
}
