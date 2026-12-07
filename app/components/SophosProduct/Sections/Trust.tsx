import SvgIcon from "@/app/components/common/Sections/SvgIcon";

export interface TrustItem {
  icon: string; // inner markup of a 24×24 outline SVG
  title: string;
  text: string;
}

// "Why buy from GS IT" strip under the hero: four separate icon cards
// label: the strip's accessible name
export default function Trust({ data, label = "Why buy from GS IT" }: { data: TrustItem[]; label?: string }) {
  return (
    <section aria-label={label} className="rounded-2xl bg-white py-[clamp(20px,2vw,32px)]">
      <div className="container">
        <ul className="grid list-none gap-3 p-0 min-[561px]:grid-cols-2 min-[1101px]:grid-cols-4">
          {data.map((t) => (
            <li
              key={t.title}
              className="group flex items-start gap-3.5 rounded-[14px] border border-[#e3e8f0] bg-linear-to-b from-[#f5f9fc] to-white px-5 py-[18px] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:to-[#eef4ff] min-[561px]:flex-col min-[561px]:gap-3"
            >
              <span className="grid size-10 flex-none place-items-center rounded-[10px] border border-[#dfe8f7] bg-white text-primary shadow-[0_6px_14px_-8px_rgba(17,74,159,0.25)] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                <SvgIcon markup={t.icon} className="size-5 [stroke-width:1.8]" />
              </span>
              <div className="grid gap-1 min-[561px]:gap-1.5">
                <b className="text-16 font-medium !leading-[1.3] text-[#111]">{t.title}</b>
                <span className="text-[14px] leading-[1.4] text-paragraph">{t.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
