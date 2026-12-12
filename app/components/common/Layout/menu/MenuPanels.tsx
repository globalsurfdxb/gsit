"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronRight, Search } from "lucide-react";
import LucideIcon from "@/app/components/common/LucideIcon";
import {
  companyMenu,
  partnersMenu,
  productsMenu,
  solutionsMenu,
  type MenuGroup,
  type MenuLink,
  type ProductGroup,
  type ProductType,
} from "./menuData";

export type MenuKey = "solutions" | "products" | "company";
// What the desktop header can have open: a nav menu, or the Technology partners panel opened from Company
export type OpenMenu = MenuKey | "partners";

// A menu entry: a link when its page exists, otherwise plain text in the same style
function Item({ link, className, onNavigate, children }: { link: MenuLink; className: string; onNavigate?: () => void; children?: ReactNode }) {
  return link.href ? (
    <Link href={link.href} onClick={onNavigate} className={className}>
      {children ?? link.label}
    </Link>
  ) : (
    <span className={className}>{children ?? link.label}</span>
  );
}

// Light-blue selected row with a blue rule on its left (categories, product types)
const selectedRow = "border-l-2 border-primary bg-[linear-gradient(90.01deg,#C6DCFD_0.01%,#FFFFFF_243.34%)] text-primary";
const rule = "border-[#d9dfe8]";

// Left column white, right column tinted; the outer gradient carries both colours to the panel edges
function PanelShell({ left, right, cols, onNavigate }: { left: ReactNode; right: ReactNode; cols: string; onNavigate?: () => void }) {
  return (
    <div
      data-lenis-prevent
      onKeyDown={(e) => e.key === "Escape" && onNavigate?.()}
      className="max-h-[calc(100dvh-140px)] overflow-y-auto rounded-b-2xl border-t border-[#eef0f4] bg-[linear-gradient(90deg,#fff_50%,#f4f7fc_50%)]"
    >
      <div className={`mx-auto grid w-full max-w-[1558px] px-6 xl:px-12 ${cols}`}>
        <div className="flex min-w-0 flex-col bg-white pb-8 pr-6 pt-10.5">{left}</div>
        <div className="flex min-w-0 flex-col bg-[#f4f7fc] pb-8 pl-6 pt-10.5">{right}</div>
      </div>
    </div>
  );
}

// Right-panel heading: title and subtitle, with a link at the top right
function PanelHeading({ title, subtitle, link, onNavigate }: { title: string; subtitle: string; link: MenuLink; onNavigate: () => void }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 border-b ${rule} pb-6`}>
      <div>
        <p className="text-24-medium xl:!leading-[1.2] text-primary">{title}</p>
        <p className="mt-4 text-18 xl:!leading-[1.2] text-primary">{subtitle}</p>
      </div>
      <Item link={link} onNavigate={onNavigate} className="group/ov inline-flex items-center gap-2 text-18  font-[600] text-primary">
        {link.label}
        <ChevronRight aria-hidden="true" strokeWidth={1} className="size-8 transition-transform duration-300 group-hover/ov:translate-x-1" />
      </Item>
    </div>
  );
}

// One column block: square + uppercase title over a rule, then its links
function LinkGroup({ group, onNavigate }: { group: MenuGroup; onNavigate: () => void }) {
  return (
    <div className="min-w-0">
      <p className={`flex items-center gap-2.5 border-b ${rule} pb-3 text-[14px] leading-[1.2] font-[700] uppercase tracking-[0.01em] text-primary`}>
        <span aria-hidden="true" className="size-2.5 shrink-0 bg-primary" />
        {group.label}
      </p>
      <ul className="mt-2 grid list-none p-0">
        {group.items.map((it) => (
          <li key={it.label}>
            <Item
              link={it}
              onNavigate={onNavigate}
              className={`block p-1 2xl:p-2   text-[14px] 2xl:text-[15px] font-medium leading-[1.734] text-paragraph ${it.href ? "transition-colors hover:text-primary" : ""}`}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------- Solutions ----------

export function SolutionsPanel({ onNavigate }: { onNavigate: () => void }) {
  const { categories } = solutionsMenu;
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");
  const cat = categories[active];

  // Search runs across every category's services
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return categories.flatMap((c) =>
      c.groups.flatMap((g) => g.items.filter((i) => i.label.toLowerCase().includes(q)).map((i) => ({ ...i, category: c.label }))),
    );
  }, [query, categories]);

  const left = (
    <>
      <label className="relative block">
        <span className="sr-only">{solutionsMenu.searchPlaceholder}</span>
        <Search aria-hidden="true" strokeWidth={1.5} className="pointer-events-none absolute left-3.5 top-1/2 size-[18px] -translate-y-1/2 text-paragraph" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={solutionsMenu.searchPlaceholder}
          className="h-11 w-full rounded-lg border border-[#e3e8f0] bg-white pl-11 pr-3 text-[15px] text-[#111] outline-none transition-colors placeholder:text-paragraph focus:border-primary"
        />
      </label>

      <ul className="mt-6 grid list-none gap-0.5 p-0">
        {categories.map((c, i) => (
          <li key={c.label}>
            <button
              type="button"
              onClick={() => {
                setActive(i);
                setQuery("");
              }}
              aria-current={i === active && !results ? "true" : undefined}
              className={`flex h-[44px] w-full cursor-pointer items-center gap-2.5 px-2 text-left text-16 font-[600] transition-colors duration-200 ${
                i === active && !results ? selectedRow : "border-l-2 border-transparent hover:border-primary/50 text-primary hover:bg-[#f4f7fc] !font-medium"
              }`}
            >
              <LucideIcon name={c.icon} className="size-5 shrink-0" strokeWidth={1} />
              {c.label}
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-16">
        <p className="text-16 tracking-[-3%] text-primary">{solutionsMenu.help.text}</p>
        <Link
          href={solutionsMenu.help.link.href}
          onClick={onNavigate}
          className="mt-4 inline-block text-16 font-[600] tracking-[-3%] text-primary underline underline-offset-4 hover:no-underline"
        >
          {solutionsMenu.help.link.label}
        </Link>
      </div>
    </>
  );

  // The active category's featured package, if it has one (not shown with search results)
  const f = results ? undefined : cat.featured;
  const right = (
    <>
      {results ? (
        <>
          <div className={`border-b ${rule} pb-6`}>
            <p className="text-24-medium  text-primary">Results for “{query.trim()}”</p>
          </div>
          {results.length ? (
            <ul className="mt-6 grid list-none grid-cols-2 gap-x-6 p-0 xl:grid-cols-3">
              {results.map((r, i) => (
                <li key={`${r.label}-${i}`}>
                  <Item link={r} onNavigate={onNavigate} className="block rounded px-2 py-2.5 text-16 text-primary transition-colors hover:text-primary">
                    {r.label}
                    <span className="mt-0.5 block text-[13px] text-paragraph">{r.category}</span>
                  </Item>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-6 text-16 text-paragraph">{solutionsMenu.noResults}</p>
          )}
        </>
      ) : (
        <>
          <PanelHeading title={cat.label} subtitle={cat.subtitle} link={cat.overview} onNavigate={onNavigate} />

          <div className="mt-7.5 grid grid-cols-2 xl:grid-cols-3 gap-6">
            {cat.groups.map((g) => (
              <LinkGroup key={g.label} group={g} onNavigate={onNavigate} />
            ))}
          </div>
        </>
      )}

      {f && (
        <div className="mt-auto pt-10 3xl:pt-[70px]">
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-[16px] bg-white p-4">
            <div>
              <p className="text-16 font-medium !leading-[1.2] text-primary">{f.kicker}</p>
              <p className="mt-4 text-18-medium !leading-[1.2] text-paragraph">{f.title}</p>
              <p className="mt-2 text-16 !leading-[1.2] text-paragraph">{f.text}</p>
            </div>
            <Item
              link={f.button}
              onNavigate={onNavigate}
              className="group/pk inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-16 text-white transition-colors hover:bg-[#152d7a]"
            >
              {f.button.label}
              <ArrowRight aria-hidden="true" strokeWidth={1} className="size-5 transition-transform duration-300 group-hover/pk:translate-x-1" />
            </Item>
          </div>
        </div>
      )}
    </>
  );

  return <PanelShell left={left} right={right} cols="grid-cols-[minmax(0,429px)_minmax(0,1fr)]" onNavigate={onNavigate} />;
}

// ---------- Product & licensing ----------

const allGroups = productsMenu.columns.flat();
const findType = (label: string) => {
  for (const g of allGroups) {
    const t = g.types.find((x) => x.label === label);
    if (t) return { group: g, type: t };
  }
  return null;
};
const DEFAULT_TYPE = "Next Gen Firewall"; // shown when the menu opens

export function ProductsPanel({ onNavigate }: { onNavigate: () => void }) {
  const [selected, setSelected] = useState(DEFAULT_TYPE);
  const found = findType(selected) ?? { group: allGroups[0], type: allGroups[0].types[0] };

  const left = (
    <>
      <div className={`border-b ${rule} pb-4`}>
        <p className="text-32 font-medium !leading-[1.2] text-primary">{productsMenu.title}</p>
        <p className="mt-4 text-18 !leading-[1.2] text-paragraph">{productsMenu.subtitle}</p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-x-10">
        {productsMenu.columns.map((col, ci) => (
          <div key={ci} className="min-w-0">
            {col.map((g) => (
              <ProductGroupList key={g.label} group={g} selected={selected} onSelect={setSelected} />
            ))}
          </div>
        ))}
      </div>
    </>
  );

  return (
    <PanelShell
      left={left}
      right={<ProductDetail group={found.group} type={found.type} onNavigate={onNavigate} />}
      cols="grid-cols-[minmax(0,660px)_minmax(0,1fr)]"
      onNavigate={onNavigate}
    />
  );
}

function ProductGroupList({
  group,
  selected,
  onSelect,
}: {
  group: ProductGroup;
  selected: string;
  onSelect: (label: string) => void;
}) {
  return (
    <div className="mb-4">
      <p className={`flex items-center gap-2.5 border-b ${rule} px-2 py-3 text-18 !leading-[1.2] font-[600] text-primary`}>
        <LucideIcon name={group.icon} className="size-5 shrink-0" strokeWidth={1} />
        {group.label}
      </p>
      <ul className="mt-2 grid list-none p-0">
        {group.types.map((t) => {
          const on = t.label === selected;
          return (
            <li key={t.label}>
              {/* Click shows the type's brands on the right; its page is linked from there */}
              <button
                type="button"
                onClick={() => onSelect(t.label)}
                aria-pressed={on}
                className={`ml-6 block w-[calc(100%-1.5rem)] cursor-pointer px-2 py-[12px] text-left text-16 font-medium transition-colors duration-200 ${on ? selectedRow : "border-l-2 border-transparent text-primary hover:text-primary hover:bg-[#f4f7fc] hover:border-primary/50"}`}
              >
                {t.label}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function ProductDetail({ group, type, onNavigate }: { group: ProductGroup; type: ProductType; onNavigate: () => void }) {
  return (
    <div aria-live="polite">
      <p className="text-16 leading-[1.2] tracking-[-3%] text-paragraph">{group.label}</p>
      <p className="mt-4 text-24-medium !leading-[1.2] text-primary">{type.label}</p>
      <p className="mt-4 max-w-[70ch] text-18 !leading-[1.2] text-paragraph">{type.description}</p>

      {type.brands.length > 0 && (
        <>
          <p className="mt-7.5 text-16 font-semibold text-primary xl:py-4">{productsMenu.brandsTitle}</p>
          <ul className="mt-4 grid max-w-[546px] list-none grid-cols-2 gap-4 p-0">
            {type.brands.map((b) => (
              <li key={b.label}>
                <Item
                  link={b}
                  onNavigate={onNavigate}
                  className={`group/br flex px-4 py-2 items-center justify-between rounded-lg border border-white bg-white px-4 text-18-medium tracking-[-3%] text-paragraph transition-colors duration-200 ${
                    b.href ? "hover:border-[#CADFFE] hover:text-primary" : ""
                  }`}
                >
                  {b.label}
                  {b.href && (
                    <ArrowRight aria-hidden="true" strokeWidth={1} className="size-5 text-primary opacity-0 transition-opacity duration-200 group-hover/br:opacity-100" />
                  )}
                </Item>
              </li>
            ))}
          </ul>
        </>
      )}

      <p className="mt-7.5   text-16 !leading-[1.2] font-light text-primary">
        {productsMenu.otherBrand.text}{" "}
        <Link href={productsMenu.otherBrand.link.href} onClick={onNavigate} className="font-medium hover:underline">
          {productsMenu.otherBrand.link.label}
        </Link>
      </p>
    </div>
  );
}

// ---------- Company ----------

// "Technology Partners" opens the partners panel; the other entries link to their pages
export function CompanyDropdown({ onNavigate, onOpenPartners }: { onNavigate: () => void; onOpenPartners: () => void }) {
  const cls = "text-16 py-3 px-2 font-medium !leading-[1] text-primary";
  return (
    <div className="absolute left-0 top-full z-10 pt-[34px]">
      <ul className="grid w-[270px] list-none   rounded-b-2xl bg-white p-4  shadow-[0px_4px_12px_0px_#00000014]">
        {companyMenu.links.map((l) => (
          <li key={l.label} className="transition-colors duration-200 border-l-2 cursor-pointer flex border-transparent hover:border-primary hover:bg-[#f4f7fc]">
            {l.partners ? (
              <button type="button" onClick={onOpenPartners} className={`${cls} cursor-pointer `}>
                {l.label}
              </button>
            ) : (
              <Item link={l} onNavigate={onNavigate} className={`${cls} ${l.href ? "" : ""}`} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

// Company list on the left (Technology Partners selected), partner brands by category on the right
export function PartnersPanel({ onNavigate }: { onNavigate: () => void }) {
  const row = "flex h-[44px] w-full items-center border-l-2 px-2 text-16";
  const left = (
    <>
      <div className={`border-b ${rule} pb-4`}>
        <p className="text-24-medium xl:!leading-[1.2] text-primary">{companyMenu.title}</p>
        <p className="mt-4 text-18 xl:!leading-[1.2] text-paragraph">{companyMenu.subtitle}</p>
      </div>
      <ul className="mt-6 grid list-none gap-0.5 p-0">
        {companyMenu.links.map((l) => (
          <li key={l.label} className="cursor-pointer">
            {l.partners ? (
              <p aria-current="true" className={`${row} font-[600] ${selectedRow}`}>
                {l.label}
              </p>
               
            ) : (
              <Item
                link={l}
                onNavigate={onNavigate}
                className={`${row} border-transparent font-medium text-primary transition-colors duration-200 border-l-2 cursor-pointer flex border-transparent hover:border-primary/50 hover:bg-[#f4f7fc]`}
              />
            )}
          </li>
        ))}
      </ul>
    </>
  );

  const right = (
    <>
      <PanelHeading title={partnersMenu.title} subtitle={partnersMenu.subtitle} link={partnersMenu.all} onNavigate={onNavigate} />
      <div className="mt-7.5 grid grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
        {partnersMenu.columns.map((col, ci) => (
          <div key={ci} className="grid min-w-0 content-start gap-6">
            {col.map((g) => (
              <LinkGroup key={g.label} group={g} onNavigate={onNavigate} />
            ))}
          </div>
        ))}
      </div>
    </>
  );

  return <PanelShell left={left} right={right} cols="grid-cols-[minmax(0,314px)_minmax(0,1fr)]" onNavigate={onNavigate} />;
}

// ---------- Mobile ----------

// Mobile version of the panel heading link ("… overview", "All technology partners")
function MobileOverviewLink({ link, onNavigate }: { link: MenuLink; onNavigate: () => void }) {
  return (
    <Item link={link} onNavigate={onNavigate} className="group/ov inline-flex items-center gap-1 pt-2 text-[14px]   text-paragraph">
      {link.label}
      </Item>
  );
}

// Height + fade expand/collapse for the mobile menu and its accordions.
// Padding belongs on the children, not here, so the closed state is truly 0px tall.
export function Collapse({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="collapse"
          className="overflow-hidden"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          // Height carries the motion; the fade is short so content isn't washed out twice
          transition={{ height: { duration: 0.3, ease: [0.4, 0, 0.2, 1] }, opacity: { duration: 0.15 } }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Accordion version of the three menus for phones and tablets
export function MobileMenuSection({ menu, onNavigate }: { menu: MenuKey; onNavigate: () => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const toggle = (k: string) => setOpen(open === k ? null : k);
  const sub = "block py-1 pl-4 text-[14px] text-paragraph";
  const groupList = (groups: MenuGroup[]) =>
    groups.map((g) => (
      <div key={g.label} className="mt-2">
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="size-2.5 shrink-0 bg-primary"></span>
          <p className="  text-[12px] font-semibold uppercase tracking-[0.04em] text-primary">{g.label}</p>
        </div>
        {g.items.map((it) => (
          <Item key={it.label} link={it} onNavigate={onNavigate} className={sub} />
        ))}
      </div>
    ));

  if (menu === "company")
    return (
      <ul className="grid list-none gap-1 p-0 pb-2 px-3">
        {companyMenu.links.map((l) => (
          <li key={l.label}>
            {l.partners ? (
              <>
                <button
                  type="button"
                  onClick={() => toggle(l.label)}
                  aria-expanded={open === l.label}
                  className="flex w-full items-center justify-between py-2 text-left text-[15px] text-primary"
                >
                  {l.label}
                  <ChevronDown aria-hidden="true" strokeWidth={1} className={`size-4 transition-transform duration-300 ${open === l.label ? "rotate-180" : ""}`} />
                </button>
                <Collapse open={open === l.label}>
                  <div className="pl-2 pb-2">
                    <MobileOverviewLink link={partnersMenu.all} onNavigate={onNavigate} />
                    {groupList(partnersMenu.columns.flat())}
                  </div>
                </Collapse>
              </>
            ) : (
              <Item link={l} onNavigate={onNavigate} className="block py-2 text-[15px] text-primary" />
            )}
          </li>
        ))}
      </ul>
    );

  const sections =
    menu === "solutions"
      ? solutionsMenu.categories.map((c) => ({
          key: c.label,
          icon: c.icon,
          body: (
            <div className="pl-4">
              <MobileOverviewLink link={c.overview} onNavigate={onNavigate} />
              {groupList(c.groups)}
            </div>
          ),
        }))
      : allGroups.map((g) => ({
          key: g.label,
          icon: g.icon,
          body: g.types.map((t) => <Item key={t.label} link={t} onNavigate={onNavigate} className={sub} />),
        }));

  return (
    <ul className="grid list-none p-0 pb-2 px-3">
      {sections.map((s) => (
        <li key={s.key}>
          <button
            type="button"
            onClick={() => toggle(s.key)}
            aria-expanded={open === s.key}
            className="flex w-full items-center gap-3 py-2 text-left text-[15px] text-primary"
          >
            <LucideIcon name={s.icon} className="size-[18px] shrink-0" strokeWidth={1} />
            <span className="flex-1">{s.key}</span>
            <ChevronDown aria-hidden="true" strokeWidth={1} className={`size-4 transition-transform duration-300 ${open === s.key ? "rotate-180" : ""}`} />
          </button>
          <Collapse open={open === s.key}>
            <div className="pb-2">{s.body}</div>
          </Collapse>
        </li>
      ))}
    </ul>
  );
}
