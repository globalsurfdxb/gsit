/* eslint-disable @next/next/no-img-element */
import { Check } from "lucide-react";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";

export interface OverviewChecksData {
  tag: string;
  heading: string;
  highlightLast: number;
  text: string;
  checks: string[];
  image: string;
  alt: string;
}

interface Props {
  data: OverviewChecksData;
  // Any CSS background (colour or gradient), e.g. "linear-gradient(180deg,#f2f2f9 0%,#f3f6ff 100%)". White when not set.
  background?: string;
}

// Photo on the left, intro and a tick list on the right
export default function OverviewChecks({ data, background }: Props) {
  return (
    <section className={`py-82 rounded-2xl ${background ? "" : "bg-white"}`} style={background ? { background } : undefined}>
      <div className="container grid items-center gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
        <img
          src={data.image}
          alt={data.alt}
          loading="lazy"
          width={1000}
          height={961}
          className="h-auto w-full rounded-2xl bg-[#f6fbff] object-cover"
        />
        <div>
          <SectionTag text={data.tag} />
          <HeadingTag
            as="h2"
            text={data.heading}
            highlightLast={data.highlightLast}
            className="home-banner-heading mt-4 !text-[clamp(26px,1.6vw_+_14px,40px)] !leading-[1.2]"
          />
          <p className="mt-4 text-18 text-paragraph">{data.text}</p>
          <ul className="mt-6 grid gap-3">
            {data.checks.map((c) => (
              <li key={c} className="flex items-start gap-3 text-16 text-[#111]">
                <span className="mt-0.5 grid size-6 flex-none place-items-center rounded-full bg-[#eef4ff] text-primary">
                  <Check className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                </span>
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
