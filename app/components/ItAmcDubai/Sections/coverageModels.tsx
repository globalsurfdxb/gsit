import React from "react";
import Link from "next/link";
import SectionHeader from "../../common/Heading/SectionHeader";
import { Linked, type TextWithLinks } from "@/app/components/common/TextLinks";

type CoverageModelsSectionProps = {
  data: {
    header: { tag: string; heading: string; subhead: string; highlightLast: number };
    models: (CoverageModelItem & { href?: string })[];
  };
  id?: string;
  children?: React.ReactNode; // extra blocks under the cards, inside the same section
};

export interface CoverageModelItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  isDarkTag?: boolean;
  links?: TextWithLinks["links"]; // phrases in the description that link to another page (not on cards with href: the whole card is the link)
  titleLinks?: TextWithLinks["links"]; // same for the title, but styled as plain heading text (SEO links)
}

const splitHeading = (heading: string, highlightLast: number) => {
  const words = heading.trim().split(/\s+/);
  const n = Math.min(Math.max(highlightLast, 0), words.length);
  return {
    plain: words.slice(0, words.length - n).join(" "),
    accent: words.slice(words.length - n).join(" "),
  };
};

const cardClass =
  "relative isolate flex h-full flex-col overflow-hidden rounded-[16px] bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-6";

const CardBody: React.FC<{ item: CoverageModelItem; linked: boolean }> = ({
  item,
  linked,
}) => {
  // On linked cards the whole card is the link, so "Learn more." becomes a
  // plain cue with an arrow instead of a separate inline link.
  const match = linked ? item.description.match(/^(.*?)\s*(Learn more|See how it works)\.?$/) : null;

  return (
    <>
      <span
        className={`mb-4 md:mb-6 inline-flex w-fit items-center rounded-[4px] p-2 text-[16px] leading-[1.625]   ${
          item.isDarkTag
            ? "bg-[linear-gradient(135deg,_#1A2E6E_0%,_#1A3FA0_100%)] text-white"
            : "bg-[#F1F5FB] text-primary"
        }`}
      >
        {item.tag}
      </span>

      <h3 className="mb-4 text-24 font-medium leading-[1.5] tracking-[-0.03em] text-primary ">
        {linked ? item.title : <Linked value={{ text: item.title, links: item.titleLinks }} className="" />}
      </h3>

      <p className="m-0 text-18 leading-[1.4444] text-paragraph ">
        {match ? match[1] : linked ? item.description : <Linked value={{ text: item.description, links: item.links }} />}
      </p>

      {match && (
        <span className="mt-4 inline-flex items-center gap-2 text-18 font-medium text-primary">
          {match[2]}
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transition-none"
          >
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
    </>
  );
};

export const CoverageModelsSection: React.FC<CoverageModelsSectionProps> = ({
  data,
  id,
  children,
}) => {
  const { header, models } = data;

  return (
    <section id={id} className="w-full scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container ">
        {/* Header */}
        <SectionHeader
          data={{
            tag: header.tag,
            heading: header.heading,
            subhead: header.subhead,
            highlightLast: header.highlightLast,
          }}
          variant="defaultBorder"
          className="!pt-[26px]"
          subtitleClass="max-w-[53ch]"
        />

        {/* Cards */}
        <ul className="pt-52 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-[30px] lg:grid-cols-3">
          {models.map((item) => {
            const href = item.href;
            return (
              <li key={item.id} className="flex">
                {href ? (
                  // Hover uses only transform, opacity and box-shadow on this one
                  // card: no layout shifts, no JavaScript.
                  <Link
                    href={href}
                    className={`${cardClass} group w-full shadow-[0_0_0_rgba(17,74,159,0)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(17,74,159,0.14)] focus-visible:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                  >
                    {/* Colour change: a light-blue layer that fades in behind the content. */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 bg-[linear-gradient(256.69deg,#E3ECFA_0%,#F4F8FE_100%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                    />
                    <CardBody item={item} linked />
                  </Link>
                ) : (
                  <div className={`${cardClass} w-full`}>
                    <CardBody item={item} linked={false} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {children}
      </div>
    </section>
  );
};

export default CoverageModelsSection;
