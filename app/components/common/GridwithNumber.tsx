"use client";

import Link from "next/link";
import type { ReactNode } from "react";

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  links?: { text: string; href: string }[]; // phrases in the description that link to another page (first match of each)
}

// Turns the first match of each link phrase into a link
function linked(text: string, links?: ProcessStep["links"]): ReactNode {
  if (!links?.length) return text;
  const out: ReactNode[] = [];
  let rest = text;
  links.forEach((l, i) => {
    const at = rest.indexOf(l.text);
    if (at < 0) return;
    out.push(rest.slice(0, at), <Link key={i} href={l.href} className="text-primary underline underline-offset-2 hover:no-underline">{l.text}</Link>);
    rest = rest.slice(at + l.text.length);
  });
  out.push(rest);
  return out;
}

interface ProcessStepsProps {
  data: ProcessStep[];
  gridclass?:string;
  boxheight?:string;
  plain?: boolean; // no box: the large number above the title (IoT approach steps)
}

export default function GridwithNumber({ data, gridclass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3  ",boxheight, plain }: ProcessStepsProps) {
  if (plain)
    return (
      <section className="pt-52">
        <ol className={`m-0 grid list-none p-0 ${gridclass} gap-x-8 gap-y-10 xl:gap-x-12`}>
          {data.map((step) => (
            <li key={step.number}>
              <span className="mb-4 block text-[40px] font-bold leading-none tracking-[-0.02em] text-[#DAE7F0] select-none md:text-[50px] lg:mb-5 lg:text-[62px]">{step.number}</span>
              <h3 className="mb-2.5 text-24 font-medium tracking-[-0.03em] text-primary">{step.title}</h3>
              <p className="text-18 text-paragraph">{linked(step.description, step.links)}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  return (
    <section className="pt-52">
      <div className="">
        <div className={`grid ${gridclass} gap-x-4 xl:gap-x-7.5 gap-y-10 md:gap-y-13`}>
          {data.map((step, i) => (
            <div key={i} className="relative ">
              <span className="absolute z-10 bg-white -top-4 md:-top-5 lg:-top-8 left-0 text-[40px] md:text-[50px] lg:text-[62px] leading-none font-semibold text-[#DAE7F0] select-none">
                {step.number}
              </span>
              <div className={`relative ${boxheight} border border-[#D3D3D3] rounded-lg p-6    h-full`}>
                <span className="absolute -top-px left-16 right-0 " />
                <div className="flex flex-col justify-start md:pt-10 xl:pt-0  h-full">
                    <h3 className="text-primary text-24 tracking-[-3%] font-medium mb-4 lg:mb-5">
                  {step.title}
                </h3>
                <p className="text-paragraph text-18">
                  {linked(step.description, step.links)}
                </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}