"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, Search, X } from "lucide-react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import { footerData } from "@/public/data/data";
import { partnerAsk, partnerCategories, partners, technologyPartnersPage, type Partner } from "./data";

const ARROW = "/assets/images/icons/fullarrow.svg";
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
// everything a search can match: brand, products, partner status and category names
const haystack = (p: Partner) =>
  norm([p.name, p.description, p.status, ...p.categories.map((c) => partnerCategories[c]), p.keywords].filter(Boolean).join(" "));

// Partner directory: category chips and search filter the cards; a card opens a dialog with the brand's details
export default function PartnerDirectory() {
  const d = technologyPartnersPage.directory;
  const [cat, setCat] = useState(0);
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState<Partner | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const term = norm(query);
  const matches = useMemo(
    () => partners.filter((p) => (!cat || p.categories.includes(cat)) && haystack(p).includes(term)),
    [cat, term],
  );
  // "All partners" with no search shows the first few until "View all partners"
  const limited = !expanded && !term && !cat;
  const shown = limited ? matches.slice(0, d.initial) : matches;
  const showMore = !matches.length || (!term && !cat && matches.length > d.initial);

  const choose = (c: number) => {
    setCat(c);
    setExpanded(false);
  };
  const toggleMore = () => {
    if (!matches.length) {
      setCat(0);
      setQuery("");
      setExpanded(false);
      return;
    }
    if (expanded) sectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setExpanded(!expanded);
  };
  const show = (p: Partner, btn: HTMLButtonElement) => {
    opener.current = btn;
    setOpen(p);
    dialog.current?.showModal();
  };

  const email = footerData.contact.email;

  return (
    <section ref={sectionRef} id="directory" className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <div className="flex flex-col gap-5 border-b border-[#d3d3d3] pb-5 lg:flex-row lg:items-end lg:justify-between lg:pb-6">
          <SectionHeader data={d.head} variant="default" />
          <label className="flex min-h-[52px] w-full items-center gap-3 rounded-full border border-[#d3d3d3] bg-white px-[18px] text-[#737373] focus-within:border-transparent focus-within:outline-2 focus-within:outline-offset-1 focus-within:outline-primary lg:w-[360px] lg:shrink-0">
            <Search aria-hidden="true" strokeWidth={1.5} className="size-5 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setExpanded(false);
              }}
              autoComplete="off"
              aria-label={d.searchLabel}
              placeholder={d.searchLabel}
              className="min-h-12 flex-1 bg-transparent text-16 text-paragraph outline-none"
            />
          </label>
        </div>

        <div role="group" aria-label="Filter by category" className="my-5 flex flex-wrap gap-2 md:my-8">
          {partnerCategories.map((c, i) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === i}
              onClick={() => choose(i)}
              className={`min-h-11 cursor-pointer rounded-full border px-3.5 text-[14px] transition-colors duration-300 md:px-[18px] md:text-[15px] ${
                cat === i ? "border-primary bg-primary text-white" : "border-[#efefef] bg-white text-paragraph hover:border-[#c7d9fb] hover:text-primary"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 md:gap-5 min-[1150px]:grid-cols-4 min-[1150px]:gap-6">
          {shown.map((p) => (
            <li
              key={p.name}
              className="group relative flex flex-col rounded-2xl border border-[#efefef] bg-white p-4 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-[3px] hover:border-[#c7d9fb] hover:shadow-[0_12px_30px_-16px_rgb(17_74_159/0.25)] md:p-6"
            >
              {/* the whole card opens the dialog; the brand name stays a real link to its page */}
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`Explore ${p.name}`}
                onClick={(e) => show(p, e.currentTarget)}
                className="absolute inset-0 z-[1] cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              />
              <span className="mb-3 flex h-16 items-center justify-center md:mb-5 md:h-[84px]">
                <Image
                  src={p.logo}
                  alt={`${p.name} logo`}
                  width={175}
                  height={52}
                  className={`w-[90%] max-w-[175px] object-contain md:w-[72%] ${p.square ? "h-14 md:h-16" : "h-10 md:h-[52px]"}`}
                />
              </span>
              <h3 className="flex items-center justify-between gap-2 border-t border-[#e3e8f0] pt-3 text-[15px] leading-[1.35] font-normal text-primary md:pt-4 md:text-20 md:tracking-[-0.01em]">
                {p.href ? (
                  <Link href={p.href} className="relative z-[2] inline-block min-h-8 py-1.5 underline-offset-4 hover:underline focus-visible:underline">
                    {p.name}
                  </Link>
                ) : (
                  <span className="inline-block min-h-8 py-1.5">{p.name}</span>
                )}
                <span
                  aria-hidden="true"
                  className="grid size-7 shrink-0 place-items-center rounded-lg bg-[#eef4fd] text-primary transition-colors duration-300 group-hover:bg-linear-[143.49deg] group-hover:from-[#1a2e6e] group-hover:to-[#1a3fa0] group-hover:text-white"
                >
                  <Plus strokeWidth={1.5} className="size-4" />
                </span>
              </h3>
              <p className="mt-2 hidden text-[15px] leading-[1.55] text-[#737373] md:block">{p.description}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <p role="status" className="text-16 text-paragraph empty:hidden">
            {matches.length ? "" : d.noResults}
          </p>
          {showMore && (
            // same look as the site's outline CustomButton (which only renders links)
            <button
              type="button"
              onClick={toggleMore}
              className="group relative inline-flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[50px] border border-primary bg-white px-5 py-3 text-primary md:w-fit md:py-4 xl:px-8"
            >
              <span className="absolute inset-0 -translate-x-full rounded-full bg-[#fafafa] transition-transform duration-500 ease-in-out group-hover:translate-x-0" />
              <span className="relative z-10 text-18 font-[500] !leading-[1] lg:font-light lg:!leading-[1.445]">
                {!matches.length ? "Clear filters" : expanded ? "Show fewer partners" : "View all partners"}
              </span>
              <ArrowRight aria-hidden="true" strokeWidth={1} className="relative z-10 size-6 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          )}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="partner-name"
        onClose={() => opener.current?.focus()}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[calc(100%-32px)] max-w-[520px] rounded-2xl bg-white p-0 backdrop:bg-[#0b1a3a]/50"
      >
        {open && (
          <div className="relative flex flex-col gap-4 p-6 md:p-8">
            <button
              type="button"
              aria-label="Close"
              onClick={() => dialog.current?.close()}
              className="absolute top-4 right-4 grid size-9 cursor-pointer place-items-center rounded-full text-paragraph hover:bg-[#eef4fd] hover:text-primary"
            >
              <X strokeWidth={1.5} className="size-5" />
            </button>
            <Image src={open.logo} alt="" width={175} height={52} className={`w-auto object-contain object-left ${open.square ? "h-14" : "h-11"}`} />
            <p className="text-[13px] tracking-[0.02em] text-[#737373] uppercase">{open.categories.map((c) => partnerCategories[c]).join(" · ")}</p>
            <h2 id="partner-name" className="text-32 leading-[1.2] font-medium text-primary">
              {open.name}
            </h2>
            <p className="text-16 leading-[1.6] text-paragraph">{open.description}</p>
            {open.status && <span className="w-fit rounded bg-[#eef4fd] px-2.5 py-1.5 text-[13px] leading-[1.3] text-primary">{open.status}</span>}
            <p className="text-16 leading-[1.6] text-paragraph">{partnerAsk[cat || open.categories[0]]}</p>
            <div className="mt-2 flex flex-col gap-4 md:flex-row md:items-center">
              <CustomButton text={`Enquire about ${open.name}`} dark href={`mailto:${email}?subject=${encodeURIComponent(`${open.name} enquiry`)}`} icon={ARROW} />
              {open.href && (
                <Link href={open.href} className="text-16 font-medium text-primary underline underline-offset-4 hover:no-underline">
                  Product details
                </Link>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
