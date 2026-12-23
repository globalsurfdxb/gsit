/* eslint-disable @next/next/no-img-element */
import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface MediaBlockData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  image: string;
  alt: string;
  text: string;
  links?: { text: string; href: string }[]; // phrases in the text that link to another page (first match of each)
  chips?: { text: string; href?: string }[]; // tags under the text; with href they link to a page
  buttons?: { text: string; icon: string; bgButton: string; dark: boolean; href: string; hideUrl?: boolean }[]; // hideUrl: same-page href ("#…") as a button, no address on hover
}

interface Props {
  data: MediaBlockData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  id?: string;
}

// Text with some phrases linked, each at its first match, in order
function linkify(text: string, links?: { text: string; href: string }[]): ReactNode {
  if (!links?.length) return text;
  const out: ReactNode[] = [];
  let rest = text;
  links.forEach((l, i) => {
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

const chip = "rounded-lg bg-[#f1f3f8] px-4 py-2.5 text-16 tracking-[-0.01em]";

// Photo beside a paragraph, a row of tags (some linking to pages) and buttons (e.g. "Moving to Microsoft 365")
export default function MediaBlock({ data, variant, subtitleClass, id }: Props) {
  return (
    <section id={id} className="scroll-mt-4 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid items-center gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:gap-10">
          <img
            src={data.image}
            alt={data.alt}
            width={696}
            height={441}
            loading="lazy"
            className="block h-auto w-full rounded-2xl border border-[#efefef] object-cover"
          />
          <div>
            <p className="text-16 text-paragraph lg:text-[17px]">{linkify(data.text, data.links)}</p>
            {data.chips && (
              <div className="mt-4 flex flex-wrap gap-2.5">
                {data.chips.map((c) =>
                  c.href ? (
                    <Link key={c.text} href={c.href} className={`${chip} text-primary transition-colors duration-200 hover:bg-[#e6ebf5]`}>
                      {c.text}
                    </Link>
                  ) : (
                    <span key={c.text} className={`${chip} text-[#111]`}>
                      {c.text}
                    </span>
                  ),
                )}
              </div>
            )}
            {data.buttons && (
              <div className="mt-6 flex flex-wrap gap-4">
                {data.buttons.map((b) => (
                  <CustomButton key={b.text} text={b.text} icon={b.icon} bgButton={b.bgButton} dark={b.dark} href={b.href} hideUrl={b.hideUrl} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
