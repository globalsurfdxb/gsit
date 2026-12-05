import type { LucideIcon } from "lucide-react";
import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

interface WifiSituationsData {
  header: SectionHeaderData;
  actionLabel: string;
  items: readonly { icon: LucideIcon; title: string; description: string; action: string }[];
}

/** "Every Access Point Needs a Route Back to the Network" — six situation cards. */
export default function WifiSituations({ data }: { data: WifiSituationsData }) {
  return (
    <section id="when" className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="default" subtitleClass="max-w-[604px]" />

        <ul className="mt-52 grid gap-3 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-[42px] xl:grid-cols-3">
          {data.items.map(({ icon: Icon, title, description, action }) => (
            <li
              key={title}
              className="flex flex-col gap-4 py-4 sm:p-6 xl:row-span-4 xl:grid xl:grid-rows-subgrid xl:content-start xl:px-5"
            >
              <span className="mb-4 grid size-[58px] place-items-center rounded-lg bg-[#EEF5FF] text-primary">
                <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="text-24-medium text-primary">{title}</h3>
              <p className="text-18 text-paragraph">{description}</p>
              <p className="text-18 text-primary">
                <b className="font-bold">{data.actionLabel}</b> {action}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
