"use client";

import { useMemo, useState } from "react";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface ChecklistItem {
  id: string;
  title: string;
  description?: string;
}

export interface ChecklistData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  printTitle: string;
  items: ChecklistItem[];
}

interface ChecklistSectionProps {
  data: ChecklistData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

export default function ChecklistSection({
  data,
  variant = "subtitleBorder",
  subtitleClass,
}: ChecklistSectionProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const selectedItems = useMemo(
    () => data.items.filter((item) => selected.includes(item.id)),
    [data.items, selected]
  );
  const allSelected = selected.length === data.items.length;

  const toggle = (id: string) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const toggleAll = () => setSelected(allSelected ? [] : data.items.map((i) => i.id));

  const handlePrint = () => {
    if (selectedItems.length) window.print();
  };

  return (
    <>
      {/* Print only the #checklist-print area; everything else on the page is hidden */}
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          #checklist-print, #checklist-print * { visibility: visible !important; }
          #checklist-print { position: absolute; left: 0; top: 0; width: 100%; padding: 24px; }
        }
      `}</style>

      <section className="bg-white py-82 rounded-2xl print:hidden">
        <div className="container">
          {/* <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} /> */}

          {/* Toolbar */}
          <div className="mt-52 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggleAll}
                className="text-16 font-medium text-primary underline-offset-4 hover:underline cursor-pointer"
              >
                {allSelected ? "Clear all" : "Select all"}
              </button>
              <span className="text-16 text-paragraphlte">
                {selected.length} of {data.items.length} selected
              </span>
            </div>

            <button
              type="button"
              onClick={handlePrint}
              disabled={selected.length === 0}
              className="flex h-[58px] w-full md:w-fit items-center justify-center gap-3 rounded-full bg-primary px-8 text-[16px] lg:text-[18px] text-white shadow-[0px_8px_16px_0px_#0000001a] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <LucideIcon name="Printer" className="w-5 h-5" strokeWidth={1.5} />
              Print selected
            </button>
          </div>

          {/* List */}
          <ul className="mt-6 grid grid-cols-1 gap-4">
            {data.items.map((item) => {
              const checked = selected.includes(item.id);
              return (
                <li key={item.id}>
                  <label
                    htmlFor={`check-${item.id}`}
                    className={`flex cursor-pointer items-start gap-4 rounded-2xl border p-5 lg:p-6 transition-colors ${
                      checked ? "border-primary bg-bgF5F9FC" : "border-[#e5e5e5] bg-white hover:bg-bgF5F9FC"
                    }`}
                  >
                    <input
                      id={`check-${item.id}`}
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggle(item.id)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-focus-visible:ring-offset-2 ${
                        checked ? "border-primary bg-primary text-white" : "border-[#c9c9c9] bg-white text-transparent"
                      }`}
                    >
                      <LucideIcon name="Check" className="h-4 w-4" strokeWidth={2.5} />
                    </span>
                    <span className="block">
                      <span className="block text-24 font-medium text-primary tracking-[-3%]">{item.title}</span>
                      {item.description && (
                        <span className="mt-1 block text-18 text-paragraph">{item.description}</span>
                      )}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Print-only output */}
      <div id="checklist-print" className="hidden print:block text-black">
        <h1 className="text-[24px] font-semibold">{data.printTitle}</h1>
        <p className="mt-1 text-[12px] text-[#555]">
          {selectedItems.length} item{selectedItems.length === 1 ? "" : "s"}
        </p>
        <ul className="mt-6 space-y-4">
          {selectedItems.map((item) => (
            <li key={item.id} className="flex items-start gap-3 break-inside-avoid">
              <span className="mt-1 inline-block h-4 w-4 shrink-0 border border-black" />
              <div>
                <p className="text-[16px] font-medium">{item.title}</p>
                {item.description && <p className="text-[13px] text-[#444]">{item.description}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}