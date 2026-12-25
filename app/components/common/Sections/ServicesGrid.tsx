import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";
import CustomButton from "@/app/components/common/CustomButton";
import HashButton from "@/app/components/common/HashButton";

export interface ServiceItem {
  icon?: string; // lucide icon name; text-only card without it
  title: string;
  description: string;
  highlight?: boolean; // tinted card, e.g. the lead trait
  links?: TextLink[]; // phrases in the description that link to another page (first match of each)
  link?: TextLink & { hideUrl?: boolean }; // the card's own page: links the title and adds e.g. "Learn more" at the bottom; hideUrl: optional, same-page "#…" target as a button, no address on hover (default off)
  moreLinks?: TextLink[]; // small arrow links at the bottom of the card, e.g. related pages
  cost?: { label: string; text: string }; // line under a rule at the bottom, e.g. "What it means day to day: ..."
  badge?: { text: string; tone?: "neutral" | "blue" | "green" }; // small status pill at the bottom, e.g. "Usually included"
  kicker?: string; // small uppercase line above the icon, e.g. "AI features"
  dark?: boolean; // navy card, e.g. the lead card of a row or a closing call to action
  heading?: "h3" | "h4"; // opt-in: heading level of the title (default h3, same look)
}

const BADGE = {
  neutral: "bg-[#f1f2f5] text-paragraph",
  blue: "bg-[#eaf1fd] text-primary",
  green: "bg-[#e7f6ec] text-[#0a7a1e]",
};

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
  buttons?: { text: string; href: string; dark?: boolean; hideUrl?: boolean }[]; // optional actions under the grid; hideUrl: optional, same-page "#…" target as a button, no address on hover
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
  const Title = item.heading ?? "h3";
  return (
    <article
      className={`flex min-w-0 flex-col gap-3.5 rounded-2xl border p-4 lg:p-6 transition-colors duration-300 ${
        item.dark
          ? "border-transparent bg-[linear-gradient(143.49deg,#1a2e6e_3.29%,#4578ff_94.24%)] text-white"
          : `border-[#efefef] ${tint ? "bg-[#fafafd]" : "bg-[#fcfcfc]"}`
      }`}
    >
      {item.kicker && <span className={`text-[13px] uppercase tracking-[0.06em] ${item.dark ? "text-white/75" : "text-paragraph"}`}>{item.kicker}</span>}
      {item.icon && (
        <span
          className={`grid size-11 place-items-center rounded-lg border ${
            item.dark ? "border-white/10 bg-white/14 text-white" : "border-[#ebf2fd] bg-[#eef5ff] text-primary"
          }`}
        >
          <LucideIcon name={item.icon} className={`size-5.5 ${item.dark ? "text-white" : "text-primary"}`} strokeWidth={1} />
        </span>
      )}
      <Title className={`text-[20px] font-medium leading-[1.35] tracking-[-0.03em] ${item.dark ? "text-white" : "text-[#111]"}`}>
        {item.link?.hideUrl && item.link.href.startsWith("#") && item.link.href.length > 1 ? (
          <HashButton href={item.link.href} className="transition-colors hover:text-primary">
            {item.title}
          </HashButton>
        ) : item.link ? (
          <Link href={item.link.href} className="transition-colors hover:text-primary">
            {item.title}
          </Link>
        ) : (
          item.title
        )}
      </Title>
      <p className={`text-18 ${item.dark ? "text-white/80" : "text-paragraph"}`}>{linkify(item.description, item.links)}</p>
      {item.badge && (
        <span className={`mt-auto inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-[13px] font-medium ${item.dark ? "bg-white/14 text-white" : BADGE[item.badge.tone ?? "neutral"]}`}>
          <i aria-hidden="true" className="size-1.5 rounded-full bg-current" />
          {item.badge.text}
        </span>
      )}
      {item.cost && (
        <p className="mt-auto border-t border-[#e3e8f0] pt-3 text-16 text-paragraph">
          <b className="font-medium text-[#111]">{item.cost.label}</b> {item.cost.text}
        </p>
      )}
      {item.link &&
        (() => {
          const cls = `group/more mt-auto inline-flex items-center gap-1.5 self-start pt-1 text-18 font-medium hover:underline ${item.dark ? "text-white" : "text-primary"}`;
          const inner = (
            <>
              {item.link.text}
              <ArrowRight aria-hidden="true" strokeWidth={1} className="size-4 transition-transform duration-300 group-hover/more:translate-x-1" />
            </>
          );
          // hideUrl on a same-page "#…" target: a button, so no address shows on hover
          return item.link.hideUrl && item.link.href.startsWith("#") && item.link.href.length > 1 ? (
            <HashButton href={item.link.href} className={cls}>
              {inner}
            </HashButton>
          ) : (
            <Link href={item.link.href} className={cls}>
              {inner}
            </Link>
          );
        })()}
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
                  <span key={c} className="rounded-lg bg-white px-2.5 md:px-4 py-1 md:py-2.5 text-[14px] md:text-18 lg:font-medium tracking-[-0.01em] text-[#111]">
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
                hideUrl={b.hideUrl}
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
