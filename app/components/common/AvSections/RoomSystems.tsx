"use client";

import { useState, type KeyboardEvent } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import Link from "next/link";
import CustomButton from "@/app/components/common/CustomButton";
import { enquiryHref } from "@/app/components/common/Sections/enquiry";
import { keepCaseWords } from "@/app/components/common/KeepCase";

interface Room {
  tab: string;
  image: string;
  alt?: string; // optional: what the photo shows (accessible name); default the room title
  who: string;
  title: string;
  lead: string;
  wall: string;
  vc: string;
  ctl: string;
  int: string;
}

export interface RoomSystemsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  specLabels: { wall: string; vc: string; ctl: string; int: string };
  // enquiry (optional): an enquiry form tab; the button then opens that tab with this room picked (hides the address)
  button: { text: string; href: string; enquiry?: string };
  rooms: Room[];
  note?: { text: string; link: { text: string; href: string } }; // optional line under the rooms, ending in a link
}

interface Props {
  data: RoomSystemsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  id?: string; // section anchor, e.g. #rooms or #walls
  label?: string; // accessible name of the tab list
}

const SPEC_KEYS = ["wall", "vc", "ctl", "int"] as const;

export default function RoomSystems({ data, variant, subtitleClass, id = "rooms", label = "Crisis room types" }: Props) {
  const [cur, setCur] = useState(0);
  const room = data.rooms[cur];
  const tabs = data.rooms.length > 1; // one room (e.g. the network solutions overview): its photo and panel alone, no tab row

  // Left/right arrows cycle through room types
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + data.rooms.length) % data.rooms.length;
    setCur(n);
    (e.currentTarget.parentElement?.children[n] as HTMLElement | undefined)?.focus();
  };

  return (
    <section id={id} className="bg-white py-82 rounded-2xl scroll-mt-8">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        {tabs && (
        <div role="tablist" aria-label={label} className="mt-52 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-4">
          {data.rooms.map((r, i) => (
            <button
              key={r.tab}
              role="tab"
              aria-selected={i === cur}
              tabIndex={i === cur ? 0 : -1}
              onClick={() => setCur(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`rounded-[14px] border px-3 py-2.5 text-16 font-medium tracking-[-0.03em] transition-colors duration-200 sm:rounded-full sm:px-6 sm:py-3 sm:text-18 ${
                i === cur
                  ? "border-primary bg-primary text-white"
                  : "border-[#D3D3D3] bg-white text-paragraph hover:border-primary/75 hover:bg-primary/75 hover:text-white"
              }`}
            >
              {r.tab}
            </button>
          ))}
        </div>
        )}

        <div
          {...(tabs ? { role: "tabpanel", "aria-live": "polite" as const } : {})}
          className={`${tabs ? "mt-8" : "mt-52"} grid items-stretch gap-[30px] lg:grid-cols-[1.1fr_1fr]`}
        >
          <div
            role="img"
            aria-label={room.alt ?? room.title}
            className="min-h-[280px] rounded-2xl bg-[#132250] bg-cover bg-center lg:min-h-[420px]"
            style={{ backgroundImage: `url('${room.image}')` }}
          />
          <div className="flex flex-col gap-[22px] rounded-2xl bg-[#F6F6F6] p-[22px] md:p-8">
            <div>
              <span className="text-16 uppercase tracking-[0.06em] text-paragraph">{keepCaseWords(room.who)}</span>
              <h3 className="mt-1 text-[clamp(26px,2.4vw,34px)] font-normal leading-[1.2] tracking-[-0.01em] text-primary">{room.title}</h3>
            </div>
            <p className="text-18 text-paragraph">{room.lead}</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {SPEC_KEYS.map((k) => (
                <div key={k} className="grid gap-1 rounded-xl bg-white p-4">
                  <em className="text-[13px] not-italic uppercase tracking-[0.06em] text-[#8A8A8A]">{keepCaseWords(data.specLabels[k])}</em>
                  <strong className="text-[17px] font-medium leading-[1.4] text-primary">{room[k]}</strong>
                </div>
              ))}
            </div>
            <CustomButton
              text={data.button.text}
              icon="ArrowRight"
              bgButton="bg-primary"
              dark
              href={data.button.enquiry ? enquiryHref(data.button.enquiry, { model: room.tab, src: data.button.text }) : data.button.href}
              hideUrl={!!data.button.enquiry}
            />
          </div>
        </div>

        {data.note && (
          <p className="mt-7 text-[17px] text-paragraph">
            {data.note.text}{" "}
            <Link href={data.note.link.href} className="text-primary underline decoration-1 underline-offset-[3px] hover:decoration-2">
              {data.note.link.text}
            </Link>
            .
          </p>
        )}
      </div>
    </section>
  );
}
