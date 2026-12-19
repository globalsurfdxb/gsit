/* eslint-disable @next/next/no-img-element */
import { Mail, Phone } from "lucide-react";
import CustomButton from "@/app/components/common/CustomButton";
import { keepCaseWords } from "@/app/components/common/KeepCase";
import { toTitleCase } from "@/app/components/common/titleCase";

export interface DarkCtaData {
  tag: string;
  heading: string; // "\n" splits the white line from the light-blue highlighted line
  highlightLast: number;
  text?: string;
  steps?: string[]; // numbered next steps under the heading
  backgroundImage?: string; // omit for a plain dark band
  imageAlt?: string; // empty for a purely decorative background
  button: { text: string; href: string };
  phone?: { label: string; text: string; href: string };
  email?: { label: string; text: string; href: string };
}

// Closing call to action on a dark photo (Clevertouch category, QSC partner):
// optional numbered steps, a main button, and call and email tiles
// overlay: an extra even black layer over the whole photo (Shure / Sennheiser partner pages)
export default function DarkCta({ data, id, overlay }: { data: DarkCtaData; id?: string; overlay?: boolean }) {
  const words = toTitleCase(data.heading).trim().split(/(\s+)/); // title case first, then the highlight split
  const wordIdx = words.map((w, i) => (i % 2 === 0 ? i : -1)).filter((i) => i >= 0);
  const cut = wordIdx[Math.max(0, wordIdx.length - data.highlightLast)];
  const lead = words.slice(0, cut).join("");
  const highlight = words.slice(cut).join("");
  const contacts = [
    data.phone && { ...data.phone, Icon: Phone },
    data.email && { ...data.email, Icon: Mail },
  ].filter((c) => !!c);

  const tile =
    "flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-white backdrop-blur-sm transition-colors hover:bg-white/15";

  return (
    <section id={id} className="relative scroll-mt-4 overflow-hidden rounded-2xl bg-[#061642]">
      {data.backgroundImage && (
        <img
          src={data.backgroundImage}
          alt={data.imageAlt ?? ""}
          aria-hidden={data.imageAlt ? undefined : true}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-right opacity-40 md:opacity-100"
        />
      )}
      {overlay && <div className="absolute inset-0 bg-black/50" />}
      {/* Darken the copy side so the text stays readable over the photo */}
      <div className="absolute inset-0 bg-linear-to-r from-black/70 via-black/30 to-transparent" />
      <div className="container relative py-82 2xl:py-[100px]">
        <div className="flex gap-2">
          <span className="relative top-2 size-2.5 min-w-2.5 bg-white" />
          <span className="text-[12px] uppercase text-white/80 md:text-18">{keepCaseWords(data.tag)}</span>
        </div>
        <h2 className="text-heading mt-4 md:mt-6.5 md:whitespace-pre-line">
          <span className="text-white">{lead}</span>
          <span className="text-[#8DB5FF]">{highlight}</span>
        </h2>
        {data.text && <p className="mt-4 max-w-[58ch] text-18 text-white/85 2xl:mt-6">{data.text}</p>}

        {data.steps && (
          <ol className="mt-6 grid max-w-[60ch] gap-3 lg:mt-8">
            {data.steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-18 text-white/90">
                <b className="grid size-7 shrink-0 place-items-center rounded-full bg-white/15 text-[14px] font-medium text-white">{i + 1}</b>
                <span className="pt-0.5">{s}</span>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center lg:mt-8">
          <CustomButton text={data.button.text} href={data.button.href} icon="ArrowRight" bgButton="bg-primary" dark className="!border-white/30" />
          {contacts.map(({ label, text, href, Icon }) => (
            <a key={href} href={href} className={tile}>
              <Icon strokeWidth={1.4} className="size-5 shrink-0" aria-hidden="true" />
              <span className="flex flex-col leading-tight">
                <small className="text-[12px] text-white/70">{label}</small>
                <span className="text-16">{text}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
