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
  defaultActive?: boolean; // linked card that looks hovered at rest, until another linked card is hovered, focused or pressed
  cue?: string; // arrow line under the text of a linked card, e.g. "Learn more"; kept out of the description so it stays out of the schema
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
  "relative isolate flex h-full flex-col overflow-hidden rounded-[16px] bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-4 lg:p-6";

// Rest state of a linked card, and of the default active one. The default card gives up its
// active look while another linked card in the list is hovered, focused or pressed (CSS only).
const restCard = "shadow-[0_0_0_rgba(17,74,159,0)]";
const activeCard =
  "-translate-y-1.5 shadow-[0_16px_32px_rgba(17,74,159,0.14)] " +
  "group-has-[a:not([data-default]):is(:hover,:focus-visible,:active)]/cards:translate-y-0 " +
  "group-has-[a:not([data-default]):is(:hover,:focus-visible,:active)]/cards:shadow-[0_0_0_rgba(17,74,159,0)]";
const activeLayer =
  "opacity-100 group-has-[a:not([data-default]):is(:hover,:focus-visible,:active)]/cards:opacity-0";
// Touch feedback for the other linked cards, only in lists that have a default active card
const pressCard = "active:-translate-y-1.5 active:shadow-[0_16px_32px_rgba(17,74,159,0.14)]";

// Tag of a linked card in such a list: dark while its card is active, light otherwise
const tagText = {
  active: "text-white group-has-[a:not([data-default]):is(:hover,:focus-visible,:active)]/cards:text-primary",
  rest: "text-primary group-hover:text-white group-focus-visible:text-white group-active:text-white",
};
const tagLayer = {
  active: activeLayer,
  rest: "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100",
};

const CardBody: React.FC<{
  item: CoverageModelItem;
  linked: boolean;
  activeTag?: "active" | "rest"; // set in lists with a default active card: the tag follows the active state
}> = ({ item, linked, activeTag }) => {
  // On linked cards the whole card is the link, so "Learn more." becomes a
  // plain cue with an arrow instead of a separate inline link.
  const match = linked ? item.description.match(/^(.*?)\s*(Learn more|See how it works)\.?$/) : null;
  const cue = match?.[2] ?? (linked ? item.cue : undefined);

  return (
    <>
      <span
        className={`mb-2 md:mb-6 inline-flex w-fit items-center rounded-[4px] p-2 py-0 lg:p-2 text-[14px]  lg:text-[16px] leading-[1.625]   ${
          activeTag
            ? `relative isolate overflow-hidden bg-[#F1F5FB] transition-colors duration-300 motion-reduce:transition-none ${tagText[activeTag]}`
            : item.isDarkTag
            ? "bg-[linear-gradient(135deg,_#1A2E6E_0%,_#1A3FA0_100%)] text-white"
            : "bg-[#F1F5FB] text-primary"
        }`}
      >
        {activeTag && (
          <span
            aria-hidden="true"
            className={`absolute inset-0 -z-10 bg-[linear-gradient(135deg,_#1A2E6E_0%,_#1A3FA0_100%)] transition-opacity duration-300 motion-reduce:transition-none ${tagLayer[activeTag]}`}
          />
        )}
        {item.tag}
      </span>

      <h3 className="mb-4 text-24 font-medium leading-[1.5] tracking-[-0.03em] text-primary ">
        {linked ? item.title : <Linked value={{ text: item.title, links: item.titleLinks }} className="" />}
      </h3>

      <p className="m-0 text-18 leading-[1.4444] text-paragraph ">
        {match ? match[1] : linked ? item.description : <Linked value={{ text: item.description, links: item.links }} />}
      </p>

      {cue && (
        <span className="mt-4 inline-flex items-center gap-2 text-18 font-medium text-primary">
          {cue}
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
  const hasDefault = models.some((m) => m.href && m.defaultActive);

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
        <ul className="group/cards pt-52 grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-[30px] lg:grid-cols-3">
          {models.map((item) => {
            const href = item.href;
            return (
              <li key={item.id} className="flex">
                {href ? (
                  // Hover uses only transform, opacity and box-shadow on this one
                  // card: no layout shifts, no JavaScript.
                  <Link
                    href={href}
                    data-default={item.defaultActive ? "" : undefined}
                    className={`${cardClass} group w-full ${item.defaultActive ? activeCard : hasDefault ? `${restCard} ${pressCard}` : restCard} transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1.5 hover:shadow-[0_16px_32px_rgba(17,74,159,0.14)] focus-visible:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none motion-reduce:hover:translate-y-0`}
                  >
                    {/* Colour change: a light-blue layer that fades in behind the content. */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 -z-10 bg-[linear-gradient(256.69deg,#E3ECFA_0%,#F4F8FE_100%)] ${item.defaultActive ? activeLayer : hasDefault ? "opacity-0 group-active:opacity-100" : "opacity-0"} transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none`}
                    />
                    <CardBody item={item} linked activeTag={hasDefault ? (item.defaultActive ? "active" : "rest") : undefined} />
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
