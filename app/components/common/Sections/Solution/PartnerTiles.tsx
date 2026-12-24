import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PartnerTile } from "./types";
import { TINT } from "./ui";

const TILE = "flex min-h-[110px] items-center justify-center rounded-xl border border-dashed border-[#cfd6e4] bg-[#fdfdfd] p-5";

// Brand logos in dashed tiles under a section heading (e.g. "Backup Hardware Brands We Work With"):
// two to a row on phones, four from 768px (six tiles: three from 768px, six from 1280px).
// A tile can link to the partner page and show the brand name in text when there is no logo.
// links: tinted cards to partner pages under the tiles, two to a row from 768px
// oneRow (opt-in, eight brands on /network-solutions): two to a row on phones, four from 768px, all in one row from 1440px
export default function PartnerTiles({
  logos,
  links,
  oneRow = false,
}: {
  logos: PartnerTile[];
  links?: { title: string; text: string; href: string }[];
  oneRow?: boolean;
}) {
  const cols = oneRow ? "md:grid-cols-4 2xl:grid-cols-8" : logos.length > 4 ? "md:grid-cols-3 xl:grid-cols-6" : "md:grid-cols-4";
  return (
    <>
      <div className={`mt-52 grid grid-cols-2 gap-4 ${oneRow ? "" : "xl:gap-6"} ${cols}`}>
        {logos.map((l) => {
          const inner =
            "src" in l ? (
              <Image
                src={l.src}
                alt={l.alt}
                width={l.width}
                height={l.height}
                style={l.displayWidth ? { width: l.displayWidth } : undefined}
                className="h-auto max-h-10 w-auto max-w-full object-contain"
              />
            ) : (
              <span className="text-20 font-semibold text-[#2e2e2e]">{l.text}</span>
            );
          const key = "src" in l ? l.src : l.text;
          return l.href ? (
            <Link key={key} href={l.href} aria-label={"src" in l ? l.alt.replace(/ logo$/, "") : l.text} className={TILE}>
              {inner}
            </Link>
          ) : (
            <div key={key} className={TILE}>
              {inner}
            </div>
          );
        })}
      </div>
      {links && (
        <ul className="mt-6 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`group flex items-center justify-between gap-4 rounded-2xl border border-[#ebf2fd] px-6 py-[22px] ${TINT}`}>
                <span>
                  <b className="block text-24 font-medium leading-[1.4] tracking-[-0.03em] text-primary">{l.title}</b>
                  <span className="mt-1 block text-18 leading-[1.6] text-paragraph">{l.text}</span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-primary transition-colors duration-300 group-hover:bg-[linear-gradient(135deg,#1a2e6e_0%,#1a3fa0_100%)] group-hover:text-white"
                >
                  <ArrowRight className="size-5" strokeWidth={1.5} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
