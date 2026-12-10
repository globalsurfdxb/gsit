import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import CustomButton from "@/app/components/common/CustomButton";

export interface ServiceItem {
  icon?: string; // lucide icon name; text-only card without it
  title: string;
  description: string;
  highlight?: boolean; // tinted card, e.g. the lead trait
  links?: TextLink[]; // phrases in the description that link to another page (first match of each)
  link?: TextLink; // the card's own page: links the title and adds e.g. "Learn more" at the bottom
  moreLinks?: TextLink[]; // small arrow links at the bottom of the card, e.g. related pages
  cost?: { label: string; text: string }; // line under a rule at the bottom, e.g. "What it means day to day: ..."
}

export interface TextLink {
  text: string;
  href: string;
}

export interface ServicesDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  data: ServiceItem[];
  buttons?: { text: string; href: string; dark?: boolean }[]; // optional actions under the grid
  note?: { label: string; text: string }; // optional info box under the grid, e.g. "Please note: ..."
  aside?: string; // optional short line under the grid with a blue rule on its left
  related?: { text: string; links: TextLink[] }; // optional line of links under the grid, e.g. related partner pages
  // optional chip band under the grid, e.g. where a product works; a chip with an href is a link
  platforms?: { strong?: string; text: string; links?: TextLink[]; chips: (string | TextLink)[] };
}

const linkClass = "text-primary underline underline-offset-[3px] hover:no-underline";

// Text with some phrases linked, each at its first match, in order
function linkify(text: string, links?: TextLink[]): ReactNode {
  if (!links?.length) return text;
  const out: ReactNode[] = [];
  let rest = text;
  links.forEach((l, i) => {
    const at = rest.indexOf(l.text);
    if (at < 0) return;
    out.push(<Fragment key={`t${i}`}>{rest.slice(0, at)}</Fragment>);
    out.push(
      <Link key={`l${i}`} href={l.href} className={linkClass}>
        {l.text}
      </Link>,
    );
    rest = rest.slice(at + l.text.length);
  });
  out.push(<Fragment key="end">{rest}</Fragment>);
  return out;
}

// One icon card; also used on its own under other sections (e.g. the architecture diagram)
export function ServiceCard({ item, tint }: { item: ServiceItem; tint?: boolean }) {
  return (
    <article
      className={`flex min-w-0 flex-col gap-3.5 rounded-2xl border border-[#efefef] p-4 lg:p-6 transition-colors duration-300 ${
        tint ? "bg-[#fafafd]" : "bg-[#fcfcfc]"
      }`}
    >
      {item.icon && (
        <span className="grid size-11 place-items-center rounded-lg border border-[#ebf2fd] bg-[#eef5ff] text-primary">
          <LucideIcon name={item.icon} className="size-5.5 text-primary" strokeWidth={1} />
        </span>
      )}
      <h3 className="text-[20px] font-medium leading-[1.35] tracking-[-0.03em] text-[#111]">
        {item.link ? (
          <Link href={item.link.href} className="transition-colors hover:text-primary">
            {item.title}
          </Link>
        ) : (
          item.title
        )}
      </h3>
      <p className="text-18 text-paragraph">{linkify(item.description, item.links)}</p>
      {item.cost && (
        <p className="mt-auto border-t border-[#e3e8f0] pt-3 text-16 text-paragraph">
          <b className="font-medium text-[#111]">{item.cost.label}</b> {item.cost.text}
        </p>
      )}
      {item.link && (
        <Link
          href={item.link.href}
          className="group/more mt-auto inline-flex items-center gap-1.5 self-start pt-1 text-18 font-medium text-primary hover:underline"
        >
          {item.link.text}
          <ArrowRight aria-hidden="true" strokeWidth={1} className="size-4 transition-transform duration-300 group-hover/more:translate-x-1" />
        </Link>
      )}
      {item.moreLinks && (
        <span className="mt-auto grid gap-1.5">
          {item.moreLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="group/more inline-flex items-center gap-1.5 self-start text-[14.5px] font-medium text-primary hover:underline"
            >
              {l.text}
              <ArrowRight aria-hidden="true" strokeWidth={1.5} className="size-4 transition-transform duration-300 group-hover/more:translate-x-1" />
            </Link>
          ))}
        </span>
      )}
    </article>
  );
}

interface Props {
  data: ServicesDataType;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  columns?: 3 | 4;
  tint?: boolean; // faint blue-grey cards, e.g. business problems
  children?: ReactNode; // extra content at the end, e.g. a call-to-action band or figures
}

export default function ServicesGrid({ data, variant, subtitleClass, columns = 4, tint, children }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className={`mt-52 grid gap-3 md:grid-cols-2 ${columns === 3 ? "xl:grid-cols-3" : "xl:grid-cols-4"}`}>
          {data.data.map((item, i) => (
            <ServiceCard key={i} item={item} tint={tint} />
          ))}
        </div>

        {data.aside && (
          <p className="mt-4 border-l-2 border-primary py-1 pl-4 text-[14.5px] text-paragraph">{data.aside}</p>
        )}

        {data.platforms && (
          <div className="mt-5 grid gap-4 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] p-5 lg:grid-cols-[260px_1fr] lg:items-center lg:px-7 lg:py-6">
            <p className="text-18 text-paragraph">
              {data.platforms.strong && <strong className="font-medium text-[#111]">{data.platforms.strong} </strong>}
              {linkify(data.platforms.text, data.platforms.links)}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {data.platforms.chips.map((c) =>
                typeof c === "string" ? (
                  <span key={c} className="rounded-lg bg-white px-4 py-2.5 text-18 font-medium tracking-[-0.01em] text-[#111]">
                    {c}
                  </span>
                ) : (
                  <Link
                    key={c.href}
                    href={c.href}
                    className="rounded-lg border border-transparent bg-white px-4 py-2.5 text-18 font-medium tracking-[-0.01em] text-primary transition-colors duration-300 hover:border-primary"
                  >
                    {c.text}
                  </Link>
                ),
              )}
            </div>
          </div>
        )}

        {data.related && (
          <p className="mt-5 text-[15px] text-paragraph">{linkify(data.related.text, data.related.links)}</p>
        )}

        {data.note && (
          <div className="mt-3 flex items-start gap-3 rounded-2xl border border-[#e3e8f0] bg-[#f3f6ff] px-5 py-4">
            <span className="grid size-8 flex-none place-items-center rounded-full bg-white text-primary">
              <LucideIcon name="Info" className="size-4 text-primary" strokeWidth={1.8} />
            </span>
            <p className="text-[15px] leading-[1.6] text-paragraph">
              <b className="font-medium text-[#111]">{data.note.label}</b> {data.note.text}
            </p>
          </div>
        )}

        {data.buttons && (
          <div className="mt-5 flex flex-wrap items-center gap-3 md:gap-4">
            {data.buttons.map((b) => (
              <CustomButton
                key={b.text}
                text={b.text}
                href={b.href}
                dark={!!b.dark}
                bgButton={b.dark ? "bg-primary" : "bg-white"}
                icon={b.dark ? "/assets/images/icons/fullarrow.svg" : ""}
              />
            ))}
          </div>
        )}

        {children}
      </div>
    </section>
  );
}
