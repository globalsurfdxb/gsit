"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronDown, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Collapse } from "@/app/components/common/Layout/menu/MenuPanels";
import { formatArticleDate, type BlogArticle, type BlogCategory } from "../data";

import { toTitleCase } from "@/app/components/common/titleCase";
interface ArticleListProps {
  data: {
    heading: string;
    subhead: string;
    filterLabel: string;
    searchPlaceholder: string;
    emptyText: string;
  };
  categories: BlogCategory[];
  articles: BlogArticle[];
}


// Sidebar of service checkboxes (none ticked = every article) beside a search box and the card grid.
export default function ArticleList({ data, categories, articles }: ArticleListProps) {
  const [selected, setSelected] = useState<BlogCategory[]>([]);
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(true);

  const toggle = (c: BlogCategory) =>
    setSelected((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (selected.length === 0 || selected.includes(a.category)) &&
        (!q || `${a.title} ${a.excerpt ?? ""} ${a.category}`.toLowerCase().includes(q)),
    );
  }, [articles, selected, query]);

  return (
    <section className="">
      <div className="container ">
        <div className="py-52 border-t border-[#F6F6F6] grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,23%)_minmax(0,1fr)] lg:gap-10">
            {/* Sidebar */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="border-b border-[#f3f3f3] pb-4 ">
              <h2 className="text-24-medium text-primary">{toTitleCase(data.heading)}</h2>
              <p className="text-18 text-paragraph">{data.subhead}</p>
            </div>

            <div className=" ">
              <button
                type="button"
                onClick={() => setFiltersOpen((o) => !o)}
                aria-expanded={filtersOpen}
                aria-controls="blog-filters"
                className="flex w-full items-center justify-between py-4 text-24 text-paragraph"
              >
                {data.filterLabel}
                <ChevronDown
                  className={`size-6 text-primary transition-transform duration-300 ${filtersOpen ? "" : "-rotate-90"}`}
                  strokeWidth={1.5}
                  aria-hidden
                />
              </button>

              <Collapse open={filtersOpen}>
                <ul id="blog-filters" className="flex flex-col  ">
                  {categories.map((c) => {
                    const on = selected.includes(c);
                    return (
                      <li key={c} className="last:border-b border-[#E5E5E5]">
                        <label className="py-3 px-2 group flex cursor-pointer items-center gap-2.5 text-16 !leading-[1.2] font-medium text-paragraph">
                          <input type="checkbox" checked={on} onChange={() => toggle(c)} className="peer sr-only" />
                          <span
                            aria-hidden
                            className={`flex size-[24px] shrink-0 items-center justify-center rounded-md border transition-colors duration-200 peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40 ${
                              on ? "border-primary bg-primary" : "border-[#E1E1E2] bg-white group-hover:border-primary"
                            }`}
                          >
                            <Check className={`size-3.5 text-white transition-opacity ${on ? "opacity-100" : "opacity-0"}`} strokeWidth={2.5} />
                          </span>
                          <span className={on ? "text-primary" : "group-hover:text-primary transition-colors"}>{c}</span>
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </Collapse>
            </div>
          </aside>

          {/* Search + cards */}
          <div>
            <label className="flex w-full items-center gap-2 rounded-lg border border-[#E5E5E5] px-3 py-2.5 xl:py-[13px] transition-colors focus-within:border-primary">
              <span className="sr-only">Search articles</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={data.searchPlaceholder}
                className="w-full bg-transparent text-14 !leading-[1.2] tracking-[-3%] text-paragraph outline-none placeholder:text-[#625B53]"
              />
              <Search className="size-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden />
            </label>

            {visible.length > 0 ? (
              <motion.ul layout className="grid grid-cols-1 gap-x-6 gap-y-6 xl:gap-y-10.5 pt-6 md:grid-cols-2 xl:grid-cols-3">
                <AnimatePresence mode="popLayout" initial={false}>
                  {visible.map((a) => (
                    <motion.li
                      key={a.title}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      className="flex"
                    >
                      <Link href={a.href} className="group flex w-full flex-col">
                        {/* Photo inside a light grey frame */}
                        <div className="rounded-2xl bg-[#F0F0F0] p-2">
                          <div className="aspect-[3/1.976] overflow-hidden rounded-xl">
                            <Image
                              src={a.image}
                              alt={a.title}
                              width={640}
                              height={427}
                              sizes="(min-width: 1280px) 25vw, (min-width: 768px) 40vw, 100vw"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                        </div>
                        <span className="mt-4   w-fit rounded-sm bg-[#dedede] px-1.5 py-1 text-[14px] leading-[1] font-medium   uppercase text-primary">
                          {a.type ?? "Blog"}
                        </span>
                        <h3 className="mt-3 text-24-medium !leading-[1.2] 2xl:!leading-[1.334] text-paragraph transition-colors duration-200 group-hover:text-primary">
                          {a.title}
                        </h3>
                        {/* mt-auto keeps the meta line level across a row when titles wrap differently */}
                        <p className="mt-auto pt-4 text-16 !leading-[1.375] font-light uppercase tracking-[6%] text-[#818181]">
                          {a.category} . <time dateTime={a.date}>{formatArticleDate(a.date)}</time>
                        </p>
                      </Link>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            ) : (
              <p className="pt-12 text-18 text-paragraph text-center">{data.emptyText}</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
