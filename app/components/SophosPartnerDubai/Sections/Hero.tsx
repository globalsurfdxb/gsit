/* eslint-disable @next/next/no-img-element */
import PillLink from "./PillLink";
import { keepCaseWords } from "@/app/components/common/KeepCase";

export interface PartnerHeroData {
  art: string; // product art on the right, faded at the edges
  // wide photo instead of the centred product art (Sophos category pages): its width/height ratio and
  // the point of the photo (0 to 1 across and down) placed at the centre of the art box
  artFocus?: { ratio: string; x: number; y: number };
  badge?: { src: string; alt: string }; // partner badge above the tag; category pages show crumbs instead
  crumbs?: { label: string; href?: string }[]; // href only where the page exists; the last one is white
  tag: string;
  heading: [string, string]; // white line, light-blue line
  sub: string;
  primary: { text: string; href: string };
  secondary: { text: string; href: string };
  stats: { value: string; label: string }[];
}

// Navy hero: partner badge (or crumbs), two-line heading, intro, two buttons and a row of stats; art on the right
// (behind the copy, dimmed, up to 1000px; a strip above the copy on phones)
export default function PartnerHero({ data }: { data: PartnerHeroData }) {
  return (
    <section className="relative overflow-clip rounded-2xl bg-[#000c27] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[240px] overflow-hidden [mask-image:linear-gradient(180deg,#000_70%,transparent)] min-[761px]:bottom-0 min-[761px]:h-auto min-[761px]:opacity-25 min-[761px]:[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_94%,transparent)] min-[1001px]:left-auto min-[1001px]:w-1/2 min-[1001px]:opacity-100"
      >
        {data.artFocus ? (
          <i
            className="absolute left-1/2 top-1/2 h-full bg-[length:100%_100%] bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('${data.art}')`,
              aspectRatio: data.artFocus.ratio,
              translate: `${-data.artFocus.x * 100}% ${-data.artFocus.y * 100}%`,
            }}
          />
        ) : (
          <i
            className="absolute left-1/2 top-1/2 aspect-[900/604] h-full -translate-x-1/2 -translate-y-1/2 bg-[length:100%_100%] bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${data.art}')` }}
          />
        )}
      </div>

      <div className="container relative pb-12 pt-[230px] min-[761px]:pt-[59px]">
        <div className="min-[1001px]:max-w-[min(860px,50%)]">
          {/* Breadcrumb hidden for now; uncomment to show it again
{data.crumbs && (
            <nav aria-label="Breadcrumb" className="mb-[51px] text-[13px] leading-[1.5] text-[#afc0e4]">
              {data.crumbs.map((c, i) => (
                <span key={c.label}>
                  {i > 0 && <span className="mx-2 opacity-60">/</span>}
                  {i === data.crumbs!.length - 1 ? (
                    <span className="text-white" aria-current="page">
                      {c.label}
                    </span>
                  ) : c.href ? (
                    <a href={c.href} className="hover:text-white">
                      {c.label}
                    </a>
                  ) : (
                    c.label
                  )}
                </span>
              ))}
            </nav>
          )} */}
          {data.badge && (
            <div className="mb-7 inline-flex items-center rounded-xl bg-white px-4 py-2.5">
              <img src={data.badge.src} alt={data.badge.alt} width={152} height={36} fetchPriority="high" className="block h-auto w-[150px]" />
            </div>
          )}
          <div className="flex gap-2">
            <span aria-hidden="true" className="relative top-2 size-2.5 min-w-2.5 bg-[#7fb2ff]" />
            <span className="text-[12px] uppercase leading-[2.167] text-[#c9d5ee] md:text-18 md:leading-[1.6255] lg:leading-[1.625] 3xl:leading-[1.445]">{keepCaseWords(data.tag)}</span>
          </div>
          <h1 className="mt-4 text-[30px] font-normal leading-[1.067] tracking-[-0.01em] text-balance md:mt-[26px] lg:text-[46px] lg:leading-[1.3045] 3xl:text-[56px] 3xl:leading-[1.0715]">
            <span className="block">{data.heading[0]}</span> <span className="block text-[#7fb2ff]">{data.heading[1]}</span>
          </h1>
          <p className="mt-4 text-[18px] leading-[1.78] tracking-[-0.03em] text-[#d3dcf0] min-[1800px]:text-[24px] min-[1800px]:leading-[1.67]">{data.sub}</p>
          <div className="flex flex-wrap gap-4 pt-12">
            <PillLink href={data.primary.href} text={data.primary.text} arrow />
            <PillLink href={data.secondary.href} text={data.secondary.text} kind="outline" />
          </div>
        </div>

        <div className="mt-[47px] grid grid-cols-2 gap-5 min-[761px]:grid-cols-[repeat(auto-fill,minmax(0,202px))] min-[761px]:gap-x-7 min-[761px]:gap-y-4">
          {data.stats.map((s) => (
            <div key={s.label}>
              <b className="block text-[24px] font-medium leading-[1.33] tracking-[-0.03em] text-[#7fb2ff] min-[761px]:whitespace-nowrap">{s.value}</b>
              <span className="mt-2 block text-[16px] leading-[1.2] text-[#c9d5ee]">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
