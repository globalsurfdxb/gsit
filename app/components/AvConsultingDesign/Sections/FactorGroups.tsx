/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";

export interface FactorGroupsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  groups: { label: string; items: { title: string; text: string }[] }[];
  logos?: { strong?: string; text: string; brands: { name: string; logo: string; href?: string }[] }; // platform logo strip under the columns (AV programming page); strong: bold words before the text; href links a logo to its partner page
  related?: { label: string; links: { text: string; href: string }[] }; // row of pill links to related services, last in the section
  note?: { title?: string; text: string; button?: { text: string; href: string; shortText?: string } }; // shortText: shown instead when the text would wrap; tinted band under the columns (AV installation page)
}

interface Props {
  id?: string; // anchor for in-page links, e.g. a hero button
  data: FactorGroupsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  hideUrls?: boolean; // same-page note button target ("#…") as a button, so no address shows on hover (see CustomButton)
  groupHeadings?: boolean; // SEO heading order (AV programming page): group label as H3, item titles as H4. Looks the same.
}

// Design factors in columns: a group label chip, then each factor's title and one line
export default function FactorGroups({ id, data, variant, subtitleClass, hideUrls = false, groupHeadings = false }: Props) {
  const LabelTag = groupHeadings ? "h3" : "span";
  const TitleTag = groupHeadings ? "h4" : "h3";
  return (
    <section id={id} className="scroll-mt-4 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {data.groups.map((g) => (
            <div key={g.label} className="flex min-w-0 flex-col gap-4 lg:gap-5 rounded-2xl bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-4">
              <LabelTag className={`self-start uppercase rounded-sm bg-[#eef5ff] px-2 py-1 text-[15px] text-primary${groupHeadings ? " font-normal" : ""}`}>{g.label}</LabelTag>
              {g.items.map((it) => (
                <div key={it.title} className="grid gap-3 lg:gap-5 lg:mt-5.5">
                  <TitleTag className="text-24-medium   tracking-[-0.02em] text-primary">{it.title}</TitleTag>
                  <p className="text-18 text-paragraph">{it.text}</p>
                </div>
              ))}
            </div>
          ))}
        </div>

        {data.logos && (
          <div className="mt-52 grid items-center gap-6 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:gap-10">
            <p className="max-w-[60ch] text-18 text-paragraph">
              {data.logos.strong && <b className="font-medium text-[#111]">{data.logos.strong} </b>}
              {data.logos.text}
            </p>
            <div className="grid grid-cols-2 items-center gap-x-6 gap-y-4 sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none">
              {data.logos.brands.map((b) => {
                const logo = <img src={b.logo} alt={b.name} loading="lazy" className="h-auto max-h-10 w-auto max-w-full" />;
                return b.href ? (
                  <Link
                    key={b.name}
                    href={b.href}
                    className="grid h-14 place-items-center rounded-lg transition-opacity hover:opacity-70"
                  >
                    {logo}
                  </Link>
                ) : (
                  <div key={b.name} className="grid h-14 place-items-center">
                    {logo}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {data.note && (
          <div className="mt-52 flex flex-col items-start gap-5 rounded-2xl bg-bgF5F9FC p-4 md:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="grid max-w-[80ch] gap-3">
              {data.note.title && <h3 className="text-24 font-normal tracking-[-0.02em] text-primary">{data.note.title}</h3>}
              <p className="text-18 text-paragraph">{data.note.text}</p>
            </div>
            {data.note.button && (
              <CustomButton text={data.note.button.text} shortText={data.note.button.shortText} icon="ArrowRight" bgButton="bg-primary" dark href={data.note.button.href} className="shrink-0" hideUrl={hideUrls} />
            )}
          </div>
        )}

        {data.related && (
          <nav aria-label={data.related.label} className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2.5">
            <span className="mr-1 text-[14px] font-medium text-[#111]">{data.related.label}</span>
            {data.related.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-full border border-[#c7d9fb] px-3.5 py-[7px] text-[14px] text-primary transition-colors hover:bg-[#f3f6ff]"
              >
                {l.text}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
