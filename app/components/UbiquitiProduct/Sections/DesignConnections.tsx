"use client";

import { useLayoutEffect, useRef, useState } from "react";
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
  below?: boolean; // without room beside the point, the label goes below it instead of above (`right` labels always do)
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

const LINE = { min: 10, sm: 32, lg: 48 }; // connector length in px
const EDGE = 12; // space kept between a label and the section edge or the text column

// Pinned labels. Each sits beside its point while there is room (the line shortens first). Without room it moves above
// the point (below it for `right` labels, so a pair never collides), lined up with the photo's edge.
function Leads({ leads }: { leads: LeadLabel[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ line: number; stacked: boolean; shift: number }[]>([]);

  useLayoutEffect(() => {
    const box = ref.current;
    const section = box?.closest("section");
    if (!box || !section) return;

    const measure = () => {
      const photo = box.getBoundingClientRect();
      const edges = section.getBoundingClientRect();
      const text = section.querySelector("[data-lead-stop]")?.getBoundingClientRect();
      // Text column beside the photo (lg and up): labels stop before it
      const rightEdge = text && text.left >= photo.right ? text.left : edges.right;
      setFit(
        Array.from(box.children).map((el, i) => {
          const point = el.getBoundingClientRect();
          const label = (el.lastElementChild as HTMLElement).offsetWidth;
          const toLeft = Boolean(leads[i]?.right);
          const room = (toLeft ? point.left - edges.left : rightEdge - point.right) - EDGE - label;
          const full = window.innerWidth >= 1024 ? LINE.lg : LINE.sm;
          return {
            line: Math.max(LINE.min, Math.min(full, room)),
            stacked: room < LINE.min,
            shift: toLeft ? photo.left - point.left : point.right - photo.right,
          };
        }),
      );
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(section);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [leads]);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {leads.map((l, i) => {
        const { line, stacked, shift } = fit[i] ?? { line: LINE.sm, stacked: false, shift: 0 };
        const side = l.right ? "right" : "left"; // the side of the label that faces the point
        const down = Boolean(l.right || l.below);
        return (
          <span key={i} className="absolute size-3 -translate-y-1/2" style={{ top: l.top, left: l.left, right: l.right }}>
            <i className="absolute inset-0 rounded-full border-2 border-white bg-primary shadow-[0_0_0_4px_rgba(17,74,159,0.18)]" />
            <s
              className={`absolute bg-primary ${stacked ? `left-1/2 w-px ${down ? "top-full" : "bottom-full"}` : "top-1/2 h-px"}`}
              style={stacked ? { height: LINE.min } : { width: line, [side]: "100%" }}
            />
            <em
              className={`absolute whitespace-nowrap rounded-lg bg-white px-2.5 py-1.5 text-[12px] not-italic leading-tight text-[#1a1a1a] shadow-[0_6px_20px_rgba(17,74,159,0.12)] sm:text-[13px] lg:text-14 ${
                stacked ? "" : "top-1/2 -translate-y-1/2"
              } ${fit[i] ? "" : "invisible"}`}
              style={
                stacked
                  ? { [down ? "top" : "bottom"]: `calc(100% + ${LINE.min}px)`, [l.right ? "left" : "right"]: shift }
                  : { [side]: `calc(100% + ${line}px)` }
              }
            >
              {l.text}
            </em>
          </span>
        );
      })}
    </div>
  );
}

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
            <Leads key={media.image} leads={media.leads} />
          </figure>
        )}

        <div data-lead-stop className="grid min-w-0 content-start gap-4">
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
                <li key={c.text} className="grid grid-cols-[28px_minmax(0,1fr)] items-start gap-2.5 text-18 text-[#111]">
                  <span className="grid size-5 lg:size-7 place-items-center rounded-full bg-[#eef5ff] text-primary">
                    <Check strokeWidth={1} className="size-4" aria-hidden />
                  </span>
                  <span className="">{c.text}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
