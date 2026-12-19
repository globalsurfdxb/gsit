/* eslint-disable @next/next/no-img-element */
// import { Fragment } from "react"; // only used by the hidden breadcrumb
// import Link from "next/link"; // only used by the hidden breadcrumb
import { Download } from "lucide-react";
import CustomButton from "@/app/components/common/CustomButton";
import { keepCaseWords } from "@/app/components/common/KeepCase";
import Gallery, { type GalleryImage } from "./Gallery";

import { toTitleCase } from "@/app/components/common/titleCase";
export interface SophosHeroData {
  // brand: the blue vendor crumb; href only where the page exists
  crumbs: { label: string; href?: string; brand?: boolean }[];
  image: { src: string; alt: string };
  gallery?: GalleryImage[]; // more views with thumbnails (switch pages); the first one is `image`
  badge: { src: string; alt: string };
  tag: string;
  heading: [string, string]; // grey part, blue part
  lead: string;
  pills: string[]; // the first one is blue
  keys: { label: string; value: string }[];
  summaryTitle: string;
  summary: { label: string; text: string }[];
  quoteHref: string;
  datasheet: string;
}

// Product hero: crumbs, product card with the partner badge, then name, lead, pills, key specs, plan summary and buttons
export default function SophosHero({ data }: { data: SophosHeroData }) {
  return (
    <section className="rounded-2xl bg-white py-82">
      <div className="container">
        {/* Breadcrumb hidden for now; uncomment to show it again
<nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap gap-2 text-[14px] leading-[21px] text-paragraph">
          {data.crumbs.map((c, i) => {
            const last = i === data.crumbs.length - 1;
            const cls = c.brand ? "text-primary" : "";
            return (
              <Fragment key={c.label}>
                {i > 0 && (
                  <span aria-hidden="true" className="text-[#a9a9a9]">
                    /
                  </span>
                )}
                {c.href ? (
                  <Link href={c.href} className={`${cls} hover:text-primary`}>
                    {c.label}
                  </Link>
                ) : (
                  <span className={cls} aria-current={last ? "page" : undefined}>
                    {c.label}
                  </span>
                )}
              </Fragment>
            );
          })}
        </nav> */}

        <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-12 min-[1101px]:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          <div className="grid gap-4 min-[1101px]:sticky min-[1101px]:top-4">
            <Gallery image={data.image} images={data.gallery} />
            <div className="flex items-center justify-center rounded-2xl border border-[#efefef] bg-[#fcfcfc] px-5 py-3">
              <img src={data.badge.src} alt={data.badge.alt} width={152} height={36} className="block h-auto w-[152px] flex-none" />
            </div>
          </div>

          <div>
            <div className="mb-3 flex gap-2">
              <span aria-hidden="true" className="relative top-2 size-2.5 min-w-2.5 bg-primary" />
              <span className="text-[12px] uppercase leading-[2.167] text-paragraph md:text-18 md:leading-[1.6255] lg:leading-[1.625] 3xl:leading-[1.445]">{keepCaseWords(data.tag)}</span>
            </div>
            <h1 className="text-[clamp(28px,2.4vw_+_8px,44px)] font-normal leading-[1.15] tracking-[-0.01em]">
              <span className="text-paragraph">{data.heading[0]}</span> <span className="text-primary">{data.heading[1]}</span>
            </h1>
            <p className="mt-2.5 text-16 !leading-[26px] text-paragraph">{data.lead}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {data.pills.map((p, i) => (
                <span
                  key={p}
                  className={`rounded-full border px-3 py-1 text-[13px] leading-[19.5px] ${
                    i === 0 ? "border-[#d7e6fb] bg-[#eef5ff] text-primary" : "border-[#e3e8f0] text-[#111]"
                  }`}
                >
                  {p}
                </span>
              ))}
            </div>

            {/* gap-px over the border colour draws the 1px cell lines */}
            <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-[14px] border border-[#e3e8f0] bg-[#e3e8f0]">
              {data.keys.map((k) => (
                <div key={k.label} className="min-w-0 bg-white px-4 py-3.5">
                  <dt className="text-[13.5px] leading-[1.35] text-paragraph">{k.label}</dt>
                  <dd className="mt-1 text-[17px] font-medium leading-[1.3] tracking-[-0.01em] text-[#111]">{k.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-[22px]">
              <h2 className="text-[17px] font-medium leading-[25.5px] text-[#111]">{toTitleCase(data.summaryTitle)}</h2>
              <ul className="mt-3 grid list-none gap-2.5 p-0">
                {data.summary.map((s) => (
                  <li key={s.label} className="grid grid-cols-[14px_1fr] gap-2.5 text-16 !leading-[1.35] text-paragraph">
                    <i aria-hidden="true" className="mt-1.5 size-2 bg-primary" />
                    <span>
                      <b className="font-medium text-[#111]">{s.label}:</b> {s.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-[25px] flex flex-wrap gap-4">
              <CustomButton text="Get a Quote" icon="ArrowRight" bgButton="bg-primary" dark href={data.quoteHref} />
              <a
                href={data.datasheet}
                download
                className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-[50px] border border-primary bg-white px-5 py-3 text-primary transition-transform duration-150 ease-out active:scale-[0.97] md:w-fit md:py-4 xl:px-8"
              >
                <span className="absolute inset-0 -translate-x-full rounded-full bg-[#f2f6fc] transition-transform duration-500 ease-in-out group-hover:translate-x-0" />
                <span className="btntext relative z-10 text-18 !leading-[1] font-[500] lg:!leading-[1.445] lg:font-light">Download Datasheet</span>
                <Download strokeWidth={1} className="relative z-10 size-6 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
