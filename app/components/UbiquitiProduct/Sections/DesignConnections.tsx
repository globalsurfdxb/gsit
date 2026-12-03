"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import ModelSwitch, { useModel, type ModelOption } from "./ModelSwitch";

// A label pinned to a point on the photo, e.g. "GbE RJ45 port". `left` puts the label right of the point, `right` left of it.
export interface LeadLabel {
  text: string;
  top: string; // e.g. "41.6%"
  left?: string;
  right?: string;
}

export interface DesignMedia {
  model?: string; // shown only for this model (multi-model pages)
  image: string;
  alt: string;
  width: number;
  height: number;
  leads: LeadLabel[];
}

export interface DesignConnectionsData {
  tag: string;
  heading: string;
  highlightLast: number;
  paragraphs: string[];
  media: DesignMedia[];
  ports: { value: string; label: string; model?: string }[];
  list: { text: string; model?: string }[]; // tick list; items with a model show only for it
  models?: ModelOption[]; // multi-model pages: the Indoor/Outdoor switch
  background?: string; // optional section background image
}

const forModel = <T extends { model?: string }>(items: T[], model?: string) => items.filter((i) => !i.model || i.model === model);

// "Design & Connections" on Ubiquiti product pages: port photo with pinned labels, port chips and a tick list
export default function DesignConnections({ data }: { data: DesignConnectionsData }) {
  const models = data.models ?? [];
  const model = useModel(models);
  const media = forModel(data.media, models.length ? model : undefined)[0] ?? data.media[0];
  const ports = forModel(data.ports, model);
  const list = forModel(data.list, model);

  return (
    <section
      className="rounded-2xl bg-white bg-cover bg-center py-82"
      style={data.background ? { backgroundImage: `url(${data.background})` } : undefined}
    >
      <div className="container grid items-center gap-8 lg:grid-cols-2 xl:gap-14">
        {media && (
          <figure className="relative mx-auto w-full max-w-[640px]">
            <Image src={media.image} alt={media.alt} width={media.width} height={media.height} className="h-auto w-full" sizes="(min-width: 1024px) 45vw, 100vw" />
            {media.leads.map((l) => (
              <span
                key={l.text}
                aria-hidden="true"
                className={`pointer-events-none absolute hidden -translate-y-1/2 items-center gap-0 sm:flex ${l.right ? "flex-row-reverse" : ""}`}
                style={{ top: l.top, left: l.left, right: l.right }}
              >
                <i className="size-3 shrink-0 rounded-full border-2 border-white bg-primary shadow-[0_0_0_4px_rgba(17,74,159,0.18)]" />
                <s className="h-px w-8 bg-primary lg:w-12" />
                <em className="whitespace-nowrap rounded-lg bg-white px-2.5 py-1.5 text-[13px] not-italic leading-tight text-[#1a1a1a] shadow-[0_6px_20px_rgba(17,74,159,0.12)] lg:text-14">
                  {l.text}
                </em>
              </span>
            ))}
          </figure>
        )}

        <div className="grid min-w-0 content-start gap-4">
          <SectionTag text={data.tag} />
          <HeadingTag
            as="h2"
            text={data.heading}
            highlightLast={data.highlightLast}
            className="home-banner-heading !text-[clamp(26px,1.7vw_+_12px,44px)] !leading-[1.2]"
          />
          {data.paragraphs.map((p) => (
            <p key={p} className="max-w-[70ch] text-18 text-paragraph">
              {p}
            </p>
          ))}
          {models.length > 1 && <ModelSwitch models={models} className="w-fit" />}
          {ports.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {ports.map((p) => (
                <div key={p.value + p.label} className="rounded-xl border border-[#e3e8f0] bg-white/90 px-4 py-3">
                  <b className="block text-20 font-medium text-primary">{p.value}</b>
                  <span className="text-14 text-paragraph">{p.label}</span>
                </div>
              ))}
            </div>
          )}
          {list.length > 0 && (
            <ul className="mt-1 grid gap-3">
              {list.map((c) => (
                <li key={c.text} className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-2.5 text-16 text-[#111]">
                  <span className="grid size-7 place-items-center rounded-full bg-[#eef5ff] text-primary">
                    <Check strokeWidth={1} className="size-4" aria-hidden />
                  </span>
                  <span className="pt-0.5">{c.text}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
