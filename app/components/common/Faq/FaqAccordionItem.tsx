"use client";

import { Linked } from "@/app/components/common/TextLinks";
import { holdInPlace } from "@/app/components/common/holdInPlace";

interface FaqAccordionItemProps {
  number: string;
  question: string;
  answer: string;
  links?: { text: string; href?: string; occurrence?: number }[]; // phrases in the answer that link to another page (see common/TextLinks)
  isOpen: boolean;
  onToggle: () => void;
  heading?: boolean; // opt-in: wrap the question button in an <h3>
}

export default function FaqAccordionItem({ number, question, answer, links, isOpen, onToggle, heading = false }: FaqAccordionItemProps) {
  const button = (
    <button
      onClick={(e) => {
        if (!isOpen) holdInPlace(e.currentTarget);
        onToggle();
      }}
      className={`w-full flex items-center justify-between gap-4 py-4 md:py-4 cursor-pointer text-left cst ${isOpen ? "pb-2 md:pb-4" : "pb-4 md:pb-4"}`}
    >
      <div className="flex items-start gap-[14px] md:gap-3 lg:py-[5px] ">
        <span className="text-primary text-18 flex-shrink-0">
          {number}
        </span>
        <span className="text-primary text-18">
          {question}
        </span>
      </div>
      <svg width="13" height="7" viewBox="0 0 13 7" fill="none" xmlns="http://www.w3.org/2000/svg"
        className={`flex-shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
        <path d="M0.5 0.5L6.5 6.5L12.5 0.5" stroke="black" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );

  return (
    <div className="border-b border-[#D3D3D3] ptfst ">
      {heading ? <h3>{button}</h3> : button}

      <div
        className="grid transition-all duration-300 ease-in-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          {/* A line break ("\n") in the answer starts a new paragraph */}
          {answer.split("\n").map((para, i, all) => (
            <p
              key={i}
              className={`text-paragraph text-[14px] md:text-[16px]  leading-[1.86] md:leading-[1.625] pl-7  3xl:pl-8 max-w-[66ch] ${i === all.length - 1 ? "pb-4" : "pb-3"}`}
            >
              <Linked value={{ text: para, links }} />
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}