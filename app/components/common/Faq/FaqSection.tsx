"use client";

import { useState } from "react";
import FaqAccordionItem from "./FaqAccordionItem";
import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import FaqContact from "./FaqContact";
interface FaqItem {
  question: string;
  answer: string;
  links?: { text: string; href?: string }[]; // phrases in the answer that link to another page
}

interface FaqHeaderProps {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead?: string; // short line beside the heading, e.g. "Can't find your question? Call …"
  contact?: boolean; // show the shared "Can’t find your question? Call … or email …" line (FaqContact) as the subhead
}
interface FaqProps {
  faqData: FaqItem[];
  faqHeaderData: FaqHeaderProps;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  rundborder?: boolean;
  containertopline?: boolean;
  numberOfListLeft?: number;
  related?: { label: string; links: { text: string; href: string }[] }; // row of link chips under the questions
  subtitleClass?: string; // optional width of the description (default: the variant's)
  questionHeading?: boolean; // opt-in: each question button sits in an <h3> (same look, question text unchanged)
  showAllOnMobile?: boolean; // opt-in: phones show every question, with no "See All" button
}
export default function FaqSection({
  faqHeaderData,
  faqData,
  variant,
  rundborder,
  containertopline,
  numberOfListLeft,
  related,
  subtitleClass,
  questionHeading = false,
  showAllOnMobile = false,
}: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const MOBILE_LIMIT = showAllOnMobile ? faqData.length : 5;

  const half = Math.ceil(faqData.length / 2);
  const sliceList = numberOfListLeft ?? half;
  const leftColumn = faqData.slice(0, sliceList);
  const rightColumn = faqData.slice(sliceList);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const alwaysVisible = faqData.slice(0, MOBILE_LIMIT);
  const hiddenItems = faqData.slice(MOBILE_LIMIT);

  return (
    <section
      className={`w-full bg-white ${rundborder !== false ? "rounded-xl" : ""}`}
      style={{ overflowAnchor: "none" }}
    >
      <div className="container">
        <div
          className={`py-82   ${
            containertopline == true ? "border-t border-[#d3d3d3]" : ""
          }`}
        >
          <SectionHeader data={faqHeaderData} variant={variant} {...(subtitleClass ? { subtitleClass } : {})} {...(faqHeaderData.contact ? { subheadNode: <FaqContact /> } : {})} />
          {/* Mobile layout */}
          <div className="lg:hidden">
            {/* Always visible first 5 */}
            {alwaysVisible.map((item, i) => (
              <FaqAccordionItem
                key={i}
                number={String(i + 1).padStart(2, "0")}
                question={item.question}
                answer={item.answer}
                links={item.links}
                heading={questionHeading}
                isOpen={openIndex === i}
                onToggle={() => toggle(i)}
              />
            ))}

            {/* Animated hidden items */}
            {hiddenItems.length > 0 && (
              <>
                <div
                  style={{
                    display: "grid",
                    gridTemplateRows: showAll ? "1fr" : "0fr",
                    transition: showAll
                      ? "grid-template-rows 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
                      : "grid-template-rows 0.4s cubic-bezier(0.4, 0, 1, 1)",
                  }}
                >
                  <div
                    style={{
                      overflow: "hidden",
                      opacity: showAll ? 1 : 0,
                      transform: showAll ? "translateY(0)" : "translateY(-8px)",
                      transition: showAll
                        ? "opacity 0.4s ease 0.1s, transform 0.5s cubic-bezier(0.4, 0, 0.2, 1) 0.05s"
                        : "opacity 0.2s ease, transform 0.3s cubic-bezier(0.4, 0, 1, 1)",
                    }}
                  >
                    {hiddenItems.map((item, i) => {
                      const globalIndex = MOBILE_LIMIT + i;
                      return (
                        <FaqAccordionItem
                          key={globalIndex}
                          number={String(globalIndex + 1).padStart(2, "0")}
                          question={item.question}
                          answer={item.answer}
                links={item.links}
                          heading={questionHeading}
                          isOpen={openIndex === globalIndex}
                          onToggle={() => toggle(globalIndex)}
                        />
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-center pt-2 relative bottom-[1px] bg-white">
                  <button
                    onClick={() => setShowAll((prev) => !prev)}
                    className="flex items-center gap-4   text-16      transition-all duration-300   "
                  >
                    {showAll ? "See Less" : "See All"}
                    <svg
                      width="24"
                      height="24"
                      className={`${showAll ? "rotate-180" : "rotate-0"}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M6 9L12 15L18 9"
                        stroke="black"
                        strokeWidth="0.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
              </>
            )}
          </div>

          {/* Desktop layout */}
          <div className="hidden lg:grid grid-cols-2 gap-x-10 lg:gap-x-[70px] lg:pt-6.5">
            <div className="fistsec">
              {leftColumn.map((item, i) => (
                <FaqAccordionItem
                  key={i}
                  number={String(i + 1).padStart(2, "0")}
                  question={item.question}
                  answer={item.answer}
                links={item.links}
                  heading={questionHeading}
                  isOpen={openIndex === i}
                  onToggle={() => toggle(i)}
                />
              ))}
            </div>
            <div>
              {rightColumn.map((item, i) => {
                const globalIndex = sliceList + i;
                return (
                  <FaqAccordionItem
                    key={globalIndex}
                    number={String(globalIndex + 1).padStart(2, "0")}
                    question={item.question}
                    answer={item.answer}
                links={item.links}
                    heading={questionHeading}
                    isOpen={openIndex === globalIndex}
                    onToggle={() => toggle(globalIndex)}
                  />
                );
              })}
            </div>
          </div>
          {related && (
            <nav aria-label={related.label} className="mt-8 flex flex-wrap items-center gap-2.5 lg:mt-10">
              <span className="mr-2 text-[15px] font-medium text-[#111]">{related.label}</span>
              {related.links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="rounded-full border border-[#dce5f5] px-4 py-1.5 text-[14px] text-primary transition-colors duration-300 hover:border-primary"
                >
                  {l.text}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </section>
  );
}
