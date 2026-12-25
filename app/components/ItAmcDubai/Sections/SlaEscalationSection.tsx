import React from "react";
import Link from "next/link";
import { ArrowRight, CircleAlert, Headset } from "lucide-react";
import SectionHeader from "../../common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import { Linked, type TextWithLinks } from "@/app/components/common/TextLinks";

type SlaEscalationSectionProps = {
  data: {
    header: { tag: string; heading: string; subhead: string; highlightLast: number };
    topBanner?: { icon?: string; time: string; description: string }; // icon: Lucide name or SVG markup (default headset)
    labels?: { metric: string; approach: string }; // default "On-site support" / "Target Resolution approach"
    alignBottom?: boolean; // pin the last block of each card to the bottom, so it lines up across cards of different length
    labelPill?: boolean; // opt-in: each priorityLabel as a pill on the card's top edge, gold on the last card and primary on the others (default: white tag inside the card)
    priorityLevels: {
      id: string; // high-priority | medium-priority | low-priority sets the card colour
      priorityLabel?: string; // optional: empty or missing shows no label
      title: string;
      description: string;
      onsiteSupportTime: string;
      resolutionApproachTitle?: string; // optional: with no title and no desc the bottom block is left out
      resolutionApproachDesc?: string;
      features?: { label: string; value: string }[]; // optional label/value rows under the description
      titleLinks?: TextWithLinks["links"]; // optional: phrases in the title that link to another page, styled as plain heading text (SEO links)
    }[];
    disclaimer: string; // empty: no disclaimer line
    disclaimerLink?: { text: string; href: string }; // appended to the disclaimer
    disclaimerLinks?: { text: string; href: string; after?: string }[]; // more links after disclaimerLink, each followed by its "after" text
    escalationHeader?: { tag: string; heading: string; subhead: string }; // optional: levels can show without it
    // titleLinks: phrases in the title that link to another page, styled as plain heading text (SEO links)
    escalationLevels?: { id: string; level: string; role: string; title: string; description: string; titleLinks?: TextWithLinks["links"] }[];
  };
  id?: string;
  children?: React.ReactNode; // extra blocks after the disclaimer, inside the same section
};

/* Colour tokens per priority (mirrors .sla-card.high/.med/.low and .sla-badge.*) */
const PRIORITY_STYLES: Record<string, { card: string; badge: string }> = {
  "high-priority": {
    card: "bg-[linear-gradient(180deg,_#FFFFFF_-28.98%,_#FBEAEA_100%)]",
    badge: "text-[#FF383C]",
  },
  "medium-priority": {
    card: "bg-[linear-gradient(180.44deg,_#FFFFFF_-122.39%,_#FEFAF4_99.62%)]",
    badge: "text-[#FD8747]",
  },
  "low-priority": {
    card: "bg-[linear-gradient(178.46deg,_#FFFFFF_-169.25%,_#F6FBFE_98.69%)]",
    badge: "text-primary",
  },
};

export const SlaEscalationSection: React.FC<SlaEscalationSectionProps> = ({
  data,
  id,
  children,
}) => {
  const {
    header,
    topBanner,
    priorityLevels,
    disclaimer,
    escalationHeader,
    escalationLevels,
  } = data;
  const labels = data.labels ?? { metric: "On-site support", approach: "Target resolution approach" };

  return (
    <section id={id} className="w-full scroll-mt-8 bg-white rounded-2xl py-82">
      <div className="container mx-auto px-4 md:px-8">
        {/* ───────────── SLA ───────────── */}

        <SectionHeader
          data={{
            tag: header.tag,
            heading: header.heading,
            subhead: header.subhead,
            highlightLast: header.highlightLast,
          }}
          variant="subtitle"
          className="!pt-[22px] lg:!pt-[26px]"
          subtitleClass="w-full !mt-4"
        />

        <div className="pt-52">
          {/* Top banner */}
          {topBanner && (
          <div className="mb-6 flex flex-col gap-2 rounded-[16px] bg-[#EEFAEE] p-4 md:p-6 lg:p-[42px] md:flex-row md:flex-wrap md:items-center md:gap-[18px]">
            <div className="flex items-center gap-4 md:gap-6">
              {topBanner.icon ? (
                <LucideIcon
                  name={topBanner.icon}
                  strokeWidth={1}
                  className="h-[32px] w-[32px] lg:h-[44px] lg:w-[44px] shrink-0 text-primary"
                />
              ) : (
                <Headset
                  aria-hidden="true"
                  strokeWidth={1}
                  className="h-[32px] w-[32px] lg:h-[44px] lg:w-[44px] shrink-0 text-primary"
                />
              )}
              <span className="whitespace-nowrap text-[28px] leading-[34px] sm:text-[34px] sm:leading-[41px] lg:text-[42px] lg:leading-[50px] font-bold text-primary">
                {topBanner.time}
              </span>
            </div>
            <p className="m-0 text-18 text-primary max-sm:leading-[1.44] md:relative md:top-[5px]">
              {topBanner.description}
            </p>
          </div>
          )}

          {/* Priority cards */}
          <div className={`grid grid-cols-1 gap-[24px] lg:gap-[30px] ${priorityLevels.length === 4 ? "lg:grid-cols-2" : "lg:grid-cols-3"} ${data.labelPill ? "pt-[18px] max-lg:gap-y-[42px]" : ""}`}>
            {priorityLevels.map((item, idx) => {
              const style =
                PRIORITY_STYLES[item.id] ?? PRIORITY_STYLES["low-priority"];
              return (
                <article
                  key={item.id}
                  className={`relative rounded-[16px] p-4 flex flex-col gap-4 lg:gap-6  md:p-6 lg:pt-10  ${style.card}`}
                >
                  {data.labelPill && item.priorityLabel && (
                    <span
                      className={`absolute z-10 -top-[18px] left-4 md:left-6 lg:left-6 rounded-full px-4 py-1 text-18-medium ${
                        idx === priorityLevels.length - 1
                          ? "bg-[linear-gradient(180deg,_#FEE5B4_0%,_#CEB600_95.19%)] shadow-[0px_8px_16px_0px_#F9D47733] text-[#6B5834]"
                          : "bg-primary text-white"
                      }`}
                    >
                      {item.priorityLabel}
                    </span>
                  )}
                  <div>
                    {!data.labelPill && item.priorityLabel && (
                    <span
                      className={`mb-3 py-1 lg:py-2 px-3 inline-block rounded-[8px] bg-white  text-16 lg:font-medium  ${style.badge}`}
                    >
                      {item.priorityLabel}
                    </span>
                    )}

                    <h3 className=" pt-3 lg:pt-0 text-[22px] font-medium leading-[1.2] lg:leading-[1.59] text-primary">
                      {item.titleLinks ? <Linked value={{ text: item.title, links: item.titleLinks }} className="" /> : item.title}
                    </h3>
                    <p className="text-18  text-paragraph">
                      {item.description}
                    </p>
                    {item.features && (
                      <dl className="mt-4 lg:mt-6 flex flex-col gap-2">
                        {item.features.map((f) => (
                          <div key={f.label} className="flex justify-between gap-4 border-b border-white pb-2 text-[16px] leading-[1.5]">
                            <dt className="text-paragraph">{f.label}</dt>
                            <dd className="m-0 text-right font-medium text-primary">{f.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                  {item.onsiteSupportTime && (
                  <div>
                    <div className="mb-4 text-18  font-semibold leading-[1.777] text-paragraph">
                      {labels.metric}
                    </div>
                    <div className="text-[48px] wrap-break-word font-extrabold !leading-[1] text-primary md:text-[48px]">
                      {item.onsiteSupportTime}
                    </div>
                  </div>
                  )}

                  {(item.resolutionApproachTitle || item.resolutionApproachDesc) && (
                  <div className={data.alignBottom ? "mt-auto" : undefined}>
                    {labels.approach && (
                      <div className="mb-2 text-[14px] leading-[1.2] text-paragraph">
                        {labels.approach}
                      </div>
                    )}
                    {item.resolutionApproachTitle && (
                    <h4 className="mb-2 text-18-medium text-primary">
                      {item.resolutionApproachTitle}
                    </h4>
                    )}
                    {item.resolutionApproachDesc && (
                    <p className="m-0 text-[16px] leading-[1.625] text-paragraph">
                      {item.resolutionApproachDesc}
                    </p>
                    )}
                  </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {disclaimer && (
        <p className="flex gap-2 lg:gap-4 items-center mt-52 inline-flex font-light text-16 italic leading-[1.444] text-[#A9A9A9] ">
          <CircleAlert className="shrink-0 self-start w-5 h-5 md:w-8 md:h-8 text-[#FF5900]" />
          <span>
            {disclaimer}
            {data.disclaimerLink && (
              <>
                {" "}
                <Link href={data.disclaimerLink.href} className="underline underline-offset-2 hover:text-primary">
                  {data.disclaimerLink.text}
                </Link>
              </>
            )}
            {data.disclaimerLinks?.map((l) => (
              <React.Fragment key={l.href}>
                {" "}
                <Link href={l.href} className="underline underline-offset-2 hover:text-primary">
                  {l.text}
                </Link>
                {l.after}
              </React.Fragment>
            ))}
          </span>
        </p>
        )}

        {children}

        {/* ───────────── Escalation ───────────── */}
        {escalationLevels && (
        <>
        {escalationHeader && (
        <div className="pt-52">
          <SectionHeader
            data={{
              tag: escalationHeader.tag,
              heading: escalationHeader.heading,
              subhead: escalationHeader.subhead,
              highlightLast: 2,
            }}
            variant="subtitle"
            className="!pt-6"
            subtitleClass="w-full !mt-4 lg:!mt-6"
          />
        </div>
        )}

        <ol className="flex flex-col pt-52 gap-y-[82px] lg:flex-row lg:items-stretch lg:gap-x-16 xl:gap-x-[82px]">
          {escalationLevels.map((item, index) => {
            const isLast = index === escalationLevels.length - 1;
            return (
              <li key={item.id} className="relative flex-1 lg:basis-0">
                <div className="flex flex-col gap-5">
                  {/* Level tag */}
                  <span className="w-fit rounded-[4px] bg-[#F5F9FC] p-2 text-16 !leading-[1] font-medium tracking-[0.03em] text-primary">
                    {item.level}
                  </span>

                  {/* Role + title */}
                  <div>
                    <div className="text-18 leading-[1.444] text-primary">
                      {item.role}
                    </div>
                    <h3 className="text-24-medium leading-[1.5] text-primary">
                      <Linked value={{ text: item.title, links: item.titleLinks }} className="" />
                    </h3>
                  </div>

                  <p className="m-0 max-w-[485px] text-18 !leading-[1.444] text-[#A9A9A9]">
                    {item.description}
                  </p>
                </div>

                {/* Arrow: sibling of the content wrapper, positioned against the <li> */}
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute z-10 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white shadow-[0px_3px_14px_0px_#1A3FA64D]
              left-1/2 -translate-x-1/2 -bottom-[65px] rotate-90
              lg:left-auto lg:right-[-56px] lg:bottom-auto lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2 lg:rotate-0
              xl:right-[-65px]"
                  >
                    <ArrowRight className="h-5 w-5" />
                  </span>
                )}
              </li>
            );
          })}
        </ol>
        </>
        )}
      </div>
    </section>
  );
};

export default SlaEscalationSection;
