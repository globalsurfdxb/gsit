import { CAP, CARD_T } from "./ui";

// Use cases from the web hosting handoff: cards with a light blue left rule (blue on hover), title, text and an uppercase
// fit line pinned to the bottom; one to a row, two from 768px, three from 1440px.
export default function UseCards({ items, className = "mt-52" }: { items: { title: string; text: string; fit: string }[]; className?: string }) {
  return (
    <div className={`grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 2xl:grid-cols-3 2xl:gap-5 ${className}`}>
      {items.map((u) => (
        <article
          key={u.title}
          className="flex min-w-0 flex-col gap-3 rounded-2xl border border-l-[3px] border-[#efefef] border-l-[#c7d9fb] bg-[linear-gradient(256.69deg,#f6f6f6_-142.56%,#fff_108.03%)] px-6 pb-[26px] pt-6 transition-[border-color,box-shadow] duration-300 hover:border-l-primary hover:shadow-[0_12px_30px_-16px_rgba(17,74,159,.2)]"
        >
          <h3 className={`${CARD_T} text-paragraph`}>{u.title}</h3>
          <p className={CAP}>{u.text}</p>
          <p className="mt-auto pt-1.5 text-[14px] uppercase tracking-[0.04em] text-primary 3xl:text-[15px]">{u.fit}</p>
        </article>
      ))}
    </div>
  );
}
