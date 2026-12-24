import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import LucideIconByName from "@/app/components/common/LucideIcon";

export interface IconRoleItem {
  id?: string;
  title: string;
  description: string; // may hold inline HTML
  icon?: string; // lucide name, raw SVG markup, or an image path starting with "/"
}

// Open icon grid from the IT AMC "Our Team & Accreditation" section: a soft tinted icon square, blue title and
// grey text, no card box. Two per row on phones, three or four from 1024px.
// `fallbackIcons` maps an item id to a lucide icon when the item has no icon of its own.
export default function IconRoleGrid({
  items,
  columns = 4,
  fallbackIcons,
  className = "pt-52",
  strokeWidth = 1.4,
}: {
  items: IconRoleItem[];
  columns?: 3 | 4;
  fallbackIcons?: Record<string, LucideIcon>;
  className?: string;
  strokeWidth?: number; // icon line weight
}) {
  if (!items.length) return null;
  return (
    <ul className={`grid grid-cols-2 gap-x-3 md:gap-x-4 lg:gap-x-6 gap-y-3 md:gap-y-6 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"} xl:gap-y-[42px] ${className}`}>
      {items.map((role) => {
        const Icon = role.id ? fallbackIcons?.[role.id] : undefined;
        return (
          <li key={role.id ?? role.title} className="py-1 sm:p-4 lg:p-6">
            <div className="mb-4 lg:mb-6 flex h-[40px] w-[40px] lg:h-[58px] lg:w-[58px] items-center justify-center rounded-[8px] bg-[#F4F6FB] text-primary shadow-[0_2px_8px_rgba(17,74,159,0.06)] md:mb-[55px]">
              {role.icon && !role.icon.startsWith("/") ? (
                <LucideIconByName name={role.icon} strokeWidth={strokeWidth} className="h-8 w-8" />
              ) : role.icon ? (
                <Image src={role.icon} alt="" aria-hidden="true" width={32} height={32} className="h-8 w-8" />
              ) : (
                Icon && <Icon aria-hidden="true" strokeWidth={strokeWidth} className="h-8 w-8" />
              )}
            </div>

            <h3 className="mb-2 md:3 text-24-medium tracking-[-0.03em] text-primary md:mb-4">{role.title}</h3>
            <p
              className="m-0 max-w-[339px] text-18 leading-[1.444] text-paragraph"
              dangerouslySetInnerHTML={{ __html: role.description }}
            />
          </li>
        );
      })}
    </ul>
  );
}
