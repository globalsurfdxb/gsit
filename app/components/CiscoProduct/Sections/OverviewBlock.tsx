/* eslint-disable @next/next/no-img-element */
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import { Check } from "lucide-react";

export interface OverviewFact {
  value: string;
  label: string;
  dark?: boolean;
}

export interface OverviewData {
  tag: string;
  heading: string;
  highlightLast: number;
  paragraphs: string[];
  image?: string;
  alt?: string;
  facts?: OverviewFact[];
  checks?: string[]; // tick list under the copy (MAXHUB pages); the photo then fills an equal-width column
  imagePhoto?: boolean; // with imageMaxHeight: the photo fills that panel edge to edge (cropped, centre 30%) instead of sitting whole on it
  imageMaxHeight?: number; // optional: the photo beside the tick list sits whole on a gradient panel this many px tall at most (62vh on short screens), as in the OneScreen handoff (LED Digital Poster)
  imagePosition?: string; // object-position of that photo, e.g. "45% center"
  factsFirst?: boolean; // stat grid on the left on wide screens, still under the copy on phones (Sophos pages)
}

// Copy on the left; on the right either a stat grid (facts) or a product-in-room photo
export default function OverviewBlock({ data }: { data: OverviewData }) {
  const hasFacts = !!data.facts?.length;
  const split = !!data.checks?.length;

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div
        className={`container grid gap-7 xl:gap-12 ${data.factsFirst ? "items-center" : "items-start"} ${
          hasFacts
            ? "lg:grid-cols-2 lg:gap-14"
            : split
              ? "lg:grid-cols-2   2xl:gap-16"
              : "xl:grid-cols-[minmax(0,1fr)_minmax(0,460px)]"
        }`}
      >
        <div className="grid min-w-0 gap-4">
          <SectionTag text={data.tag} />
          <HeadingTag
            as="h2"
            text={data.heading}
            highlightLast={data.highlightLast}
            className={`home-banner-heading !text-[clamp(26px,1.7vw_+_12px,44px)] !leading-[1.2] ${data.factsFirst ? "text-balance" : ""}`}
          />
          {data.paragraphs.map((p) => (
            <p key={p} className="max-w-[78ch] text-18 text-paragraph">
              {p}
            </p>
          ))}
          {split && (
            <ul className="mt-1 grid gap-3">
              {data.checks!.map((c) => (
                <li key={c} className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-2.5 text-18 text-[#111]">
                  <span className="grid size-5 lg:size-7 place-items-center rounded-full bg-[#eef5ff] text-primary">
                    <Check strokeWidth={1} className="size-4" aria-hidden />
                  </span>
                  <span >{c}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {hasFacts ? (
          <div className={`grid grid-cols-2 gap-3 ${data.factsFirst ? "lg:order-first" : ""}`}>
            {data.facts!.map((fact) => (
              <div
                key={fact.label}
                className={`rounded-2xl p-4 lg:p-[22px] ${
                  fact.dark ? "bg-primary" : "bg-bgF5F9FC"
                }`}
              >
                <p
                  className={`text-24-medium   !leading-[1.15] ${
                    fact.dark ? "text-white" : "text-primary"
                  }`}
                >
                  {fact.value}
                </p>
                <p
                  className={`mt-2 text-16 !leading-[1.5] ${
                    fact.dark ? "text-[#BFD9FF]" : "text-paragraph"
                  }`}
                >
                  {fact.label}
                </p>
              </div>
            ))}
          </div>
        ) : split && data.image ? (
          <div
            className={`overflow-hidden rounded-2xl bg-gradient-to-b from-[#f2f2f9] to-[#f3f6ff] ${
              data.imageMaxHeight
                ? `flex items-center justify-center self-center ${data.imagePhoto ? "w-full" : "p-[clamp(18px,2.4vw,32px)]"}`
                : "aspect-[4/3] lg:aspect-[6/7] xl:aspect-[7/6]  2xl:aspect-auto  lg:min-h-[420px]"
            }`}
            style={data.imageMaxHeight ? { height: `min(${data.imageMaxHeight}px, 62vh)` } : undefined}
          >
            <img
              src={data.image}
              alt={data.alt ?? ""}
              loading="lazy"
              className={
                data.imageMaxHeight && !data.imagePhoto
                  ? "h-auto max-h-full w-auto max-w-full object-contain mix-blend-multiply"
                  : "h-full w-full object-cover"
              }
              style={{ objectPosition: data.imagePosition ?? (data.imagePhoto ? "center 30%" : "center") }}
            />
          </div>
        ) : (
          data.image && (
            <img
              src={data.image}
              alt={data.alt ?? ""}
              loading="lazy"
              className="h-auto w-full max-w-[532px] rounded-2xl xl:justify-self-end"
            />
          )
        )}
      </div>
    </section>
  );
}