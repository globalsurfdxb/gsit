import SectionHeader from "./SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface CardItem {
  icon: string;
  title: string;
  description: string;
}

export interface VisionItem {
  icon: string;
  title: string; // wrap the blue word in {{ }}
  description: string;
}

export interface AboutSectionData<T> {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead?: string; // wrap the blue sentence in {{ }}
  items: T[];
}

type Variant = "default" | "defaultBorder" | "subtitle" | "subtitleBorder";

interface SectionProps<T> {
  data: AboutSectionData<T>;
  variant?: Variant;
}

/* Turns "a {{b}} c" into text with "b" in the primary colour */
const highlight = (text: string) =>
  text.split(/\{\{(.*?)\}\}/g).map((part, i) =>
    i % 2 ? (
      <span key={i} className="text-primary">
        {part}
      </span>
    ) : (
      part
    )
  );

function IconBox({ name }: { name: string }) {
  return (
    <div className="flex h-14.5 w-14.5 items-center justify-center rounded-lg bg-[#EEF5FF]">
      <LucideIcon name={name} className="w-[24px] h-[24px] 2xl:w-[32px] 2xl:h-[32px]  text-primary" strokeWidth={1} />
    </div>
  );
}

function ValueCard({ item, className = "" }: { item: CardItem; className?: string }) {
  return (
    <div className={className}>
      <IconBox name={item.icon} />
      <h3 className="text-27-medium mt-6 3xl:mt-6   text-primary">{item.title}</h3>
      <p className="text-18 mt-4 text-paragraph">{item.description}</p>
    </div>
  );
}

export function WhatDrivesUs({ data, variant = "default" }: SectionProps<CardItem>) {
  return (
    <section className="bg-white pt-82 3xl:pt-[85px]">
      <div className="container">
        <div className="border-b border-[#E7E7E7] pb-52">
          <SectionHeader
            data={{ ...data, subhead: data.subhead && highlight(data.subhead) }}
            variant={variant}
            subtitleClass="lg:max-w-[420px] xl:max-w-[520px] 3xl:max-w-[640px] lg:-translate-y-6.5"
          />

          <div className="mt-52 3xl:mt-[72px] grid grid-cols-1 gap-x-6.5 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {data.items.map((item) => (
              <div key={item.title} className="lg:p-4">
                <IconBox name={item.icon} />
                <h3 className="text-24 mt-6 3xl:mt-10.5 font-medium tracking-[-3%] text-primary">{item.title}</h3>
                <p className="text-18 mt-4 max-w-[365px] text-paragraph">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function VisionMission({ data, variant = "subtitle" }: SectionProps<VisionItem>) {
  return (
    <section className="bg-white pt-52">
      <div className="container">
        <div className="border-b border-[#E7E7E7] pb-10 lg:pb-[52px]">
          <SectionHeader data={data} variant={variant} />

          <div className="mt-6 grid grid-cols-1 gap-x-6.5 gap-y-10 md:grid-cols-2">
            {data.items.map((item) => (
              <div key={item.title}>
                <IconBox name={item.icon} />
                <h3 className="text-32 mt-6 font-medium text-paragraph">{highlight(item.title)}</h3>
                <p className="text-18 mt-4 lg:mt-6 text-paragraph">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function OurValues({ data, variant = "subtitle" }: SectionProps<CardItem>) {
  return (
    <section className="bg-white pt-10 pb-82 lg:pt-[55px] 3xl:pb-[85px]">
      <div className="container">
        <SectionHeader data={data} variant={variant} />

        <div className="mt-52 grid grid-cols-1 gap-5 xl:gap-10.5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item) => (
            <ValueCard key={item.title} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}