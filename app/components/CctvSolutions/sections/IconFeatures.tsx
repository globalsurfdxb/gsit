import Link from "next/link";
import IconBox from "@/app/components/common/IconBox";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface IconFeature {
  icon: string;
  title: string;
  description: string; // {{text}} becomes a link to `link`
  link?: string;
  outcome?: string; // short line with a blue left border under the description
}

function withLink(text: string, href?: string) {
  if (!href) return text.replace(/\{\{(.*?)\}\}/g, "$1");
  return text.split(/(\{\{.*?\}\})/g).map((part, i) => {
    const m = part.match(/^\{\{(.*?)\}\}$/);
    return m ? (
      <Link key={i} href={href} className="text-primary underline underline-offset-2 hover:no-underline">
        {m[1]}
      </Link>
    ) : (
      part
    );
  });
}

// 3-column grid of icon + title + description, used by "Beyond the camera" and "Why GS IT".
export default function IconFeatures({ items, className = "" }: { items: IconFeature[]; className?: string }) {
  return (
    <ul
      className={`grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-14 2xl:gap-x-14 ${className}`}
    >
      {items.map((f) => (
        <li key={f.title} className="flex flex-col lg:px-5">
          <IconBox
            icon={<LucideIcon name={f.icon} strokeWidth={1} className="size-5 text-primary 2xl:size-6" />}
            bgClass="bg-[#EEF5FF] rounded-[8px]"
          />
          <h3 className="mt-6 text-24 font-medium tracking-[-3%] text-primary lg:mt-8">{f.title}</h3>
          {/* flex-1 keeps the outcome lines level across a row */}
          <p className="mt-3 max-w-[48ch] flex-1 text-18 text-paragraph lg:mt-4">{withLink(f.description, f.link)}</p>
          {f.outcome && (
            <p className="mt-5 border-l-2 border-primary py-1 pl-4 text-16 text-primary lg:mt-8">{f.outcome}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
