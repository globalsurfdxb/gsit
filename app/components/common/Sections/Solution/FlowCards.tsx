import LucideIcon from "@/app/components/common/LucideIcon";

// Channel cards from the DLP handoff ("Data protection across every channel"): a numbered navy square, a dashed line
// running to the next card and the icon, then the title and text. One column on phones, two from 768px, four from 1280px.
// Type and colours use the project tokens (text-24 / text-18, text-primary, text-paragraph)
export default function FlowCards({ items }: { items: { icon: string; title: string; text: string }[] }) {
  return (
    <ol className="mt-52 grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 md:gap-6 xl:grid-cols-4">
      {items.map((it, i) => (
        <li key={it.title} className="flex flex-col gap-4 rounded-2xl border border-[#efefef] bg-white p-6">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="grid size-[42px] shrink-0 place-items-center rounded-lg bg-primary text-18 font-medium text-white">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              aria-hidden="true"
              className={`h-px flex-1 bg-[repeating-linear-gradient(90deg,#c7d9fb_0_6px,transparent_6px_12px)] ${i === items.length - 1 ? "invisible" : ""}`}
            />
            <span className="grid size-[42px] shrink-0 place-items-center rounded-lg bg-[#eef5ff] text-primary">
              <LucideIcon name={it.icon} className="size-5" strokeWidth={1.5} />
            </span>
          </div>
          <h3 className="text-24 font-medium leading-[1.4] tracking-[-0.03em] text-primary">{it.title}</h3>
          <p className="text-18 leading-[1.6] text-paragraph">{it.text}</p>
        </li>
      ))}
    </ol>
  );
}
