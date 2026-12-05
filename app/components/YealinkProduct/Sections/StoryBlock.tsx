/* eslint-disable @next/next/no-img-element */
import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";

export interface StoryDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  paragraphs: string[];
  links?: { text: string; href: string }[]; // phrases in the paragraphs that link to another page (first match of each)
  image: string;
  alt: string;
}

// Paragraph text with the given phrases linked
function linkify(text: string, links?: { text: string; href: string }[]): ReactNode {
  const used = links?.filter((l) => text.includes(l.text));
  if (!used?.length) return text;
  const out: ReactNode[] = [];
  let rest = text;
  used.forEach((l, i) => {
    const at = rest.indexOf(l.text);
    if (at < 0) return;
    out.push(<Fragment key={`t${i}`}>{rest.slice(0, at)}</Fragment>);
    out.push(
      <Link key={`l${i}`} href={l.href} className="text-primary underline underline-offset-[3px] hover:no-underline">
        {l.text}
      </Link>,
    );
    rest = rest.slice(at + l.text.length);
  });
  out.push(<Fragment key="end">{rest}</Fragment>);
  return out;
}

// Copy on the left, a room photo on the right
export default function StoryBlock({ data }: { data: StoryDataType }) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
        <div>
          <SectionTag text={data.tag} />
          <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} className="home-banner-heading mt-4 !text-[clamp(26px,1.6vw_+_14px,40px)] !leading-[1.2]" />
          {data.paragraphs.map((p) => (
            <p key={p} className="mt-4 text-18 text-paragraph">{linkify(p, data.links)}</p>
          ))}
        </div>
        <img src={data.image} alt={data.alt} loading="lazy" className="aspect-video h-auto w-full rounded-2xl object-cover" />
      </div>
    </section>
  );
}
