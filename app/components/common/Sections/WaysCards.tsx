import Link from "next/link";
import HashButton from "@/app/components/common/HashButton";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import SvgIcon from "@/app/components/common/Sections/SvgIcon";

export interface WayItem {
  dark?: boolean;
  icon?: string; // inner SVG markup for an icon chip at the top of the card
  kicker?: string;
  title: string;
  text: string;
  points: string[];
  link?: { text: string; href: string; hideUrl?: boolean }; // hideUrl: same-page href ("#…") as a button, so no address shows on hover
}

export interface WaysDataType {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  data: WayItem[];
  buttons?: { text: string; icon: string; bgButton: string; dark: boolean; href: string }[]; // under the cards
  columns?: 2 | 3; // cards per row on wide screens; default: 2 for two cards, otherwise 3
}

interface Props {
  data: WaysDataType;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

const LIGHT = "bg-[#f6fbff]";
const DARK = "bg-linear-[143.49deg,#1a2e6e_3.29%,#2f5fd6_94.24%]";

export default function WaysCards({ data, variant, subtitleClass }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className={`mt-52 grid gap-3 ${(data.columns ?? (data.data.length === 2 ? 2 : 3)) === 2 ? "min-[900px]:grid-cols-2" : "min-[900px]:grid-cols-3"}`}>
          {data.data.map((way) => (
            <article key={way.title} className={`flex min-w-0 flex-col gap-3 rounded-2xl px-6 py-[26px] ${way.dark ? DARK : LIGHT}`}>
              {way.icon && (
                <span className="grid size-11 place-items-center rounded-lg border border-[#ebf2fd] bg-[#eef5ff] text-primary">
                  <SvgIcon markup={way.icon} className="size-5.5" />
                </span>
              )}
              {way.kicker && (
                <span className={`text-[13px] font-medium uppercase tracking-[0.06em] ${way.dark ? "text-white" : "text-primary"}`}>{way.kicker}</span>
              )}
              <h3 className={`text-[22px] font-medium leading-[1.3] tracking-[-0.03em] ${way.dark ? "text-white" : "text-[#111]"}`}>{way.title}</h3>
              <p className={`text-18 ${way.dark ? "text-white/80" : "text-paragraph"}`}>{way.text}</p>
              <ul className="mt-1 grid list-none gap-2 p-0 text-18">
                {way.points.map((pt) => (
                  <li key={pt} className={`grid grid-cols-[14px_1fr] gap-2.5 ${way.dark ? "text-white/80" : "text-paragraph"}`}>
                    <i aria-hidden="true" className={`mt-[9px] size-1.5 ${way.dark ? "bg-white" : "bg-primary"}`} />
                    {pt}
                  </li>
                ))}
              </ul>
              {way.link &&
                (way.link.hideUrl && way.link.href.startsWith("#") ? (
                  <HashButton href={way.link.href} className={`mt-auto pt-2 text-16 font-medium hover:underline ${way.dark ? "text-white" : "text-primary"}`}>
                    {way.link.text}
                  </HashButton>
                ) : (
                  <Link href={way.link.href} className={`mt-auto pt-2 text-16 font-medium hover:underline ${way.dark ? "text-white" : "text-primary"}`}>
                    {way.link.text}
                  </Link>
                ))}
            </article>
          ))}
        </div>

        {data.buttons && (
          <div className="mt-5 flex flex-wrap gap-4">
            {data.buttons.map((b) => (
              <CustomButton key={b.text} text={b.text} icon={b.icon} bgButton={b.bgButton} dark={b.dark} href={b.href} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
