import HeadingTag from "@/app/components/common/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface ContactCtaData {
  tag: string;
  heading: string;
  highlightLast: number;
  text: string;
  button: { text: string; href: string };
  contacts: { icon: string; label: string; value: string; href?: string }[]; // omit href for a plain tile
}

const TILE =
  "flex items-center gap-4 rounded-2xl border border-white/12 bg-white/6 px-5 py-[18px] text-[17px] text-white";

// Navy closing band: copy and button on the left, contact tiles on the right
export default function ContactCta({ data, id = "start" }: { data: ContactCtaData; id?: string }) {
  return (
    <section
      id={id}
      aria-label="Talk to us"
      // overflow-hidden: the corner glow below sits 120px outside the band and would otherwise widen the page
      className="relative scroll-mt-8 overflow-hidden bg-[#02023a] px-5 py-9 md:px-[50px] md:py-[70px] rounded-2xl"
    >
      <span
        aria-hidden="true"
        className="hidden md:block pointer-events-none absolute -right-30 -top-30 size-[420px] rounded-full bg-[radial-gradient(circle,rgb(47_95_214/0.35),rgb(47_95_214/0)_70%)]"
      />

      <div className="container">
        <div className="grid xl:grid-cols-[1.15fr_1fr] xl:gap-14 items-center gap-9 overflow-hidden ">
        <div className="relative"> 
        <div className="flex  gap-2">
      <span className="min-w-2.5 min-h-2.5 w-2.5 h-2.5 bg-[#C9D6F5] relative top-2 " />
      <span className="text-[#C9D6F5] text-[12px] leading-[2.167] md:leading-[1.6255] lg:leading-[1.625] 3xl:leading-[1.445] md:text-18 uppercase">
         {data.tag}
      </span>
    </div>
        <HeadingTag
          as="h2"
          text={data.heading}
          highlightLast={data.highlightLast}
          className="home-banner-heading mt-4 mb-4.5 text-[#d8dfee] [&>span:first-child]:!text-[#d8dfee] [&>span:last-child]:!text-white"
        />
        
        <p className="mb-7.5 max-w-[520px] text-18 font-light leading-[1.75] text-[#c9d3ea]">{data.text}</p>
        <CustomButton
          text={data.button.text}
          href={data.button.href}
          bgButton="bg-white"
          hoverBg="bg-[#eef4fd]"
          icon="/assets/images/icons/fullarrow.svg"
        />
        </div>

        <ul className="relative grid gap-3">
          {data.contacts.map((c) => {
            const inner = (
              <>
                <LucideIcon name={c.icon} className="size-[22px] flex-none text-[#8fb0f0]" strokeWidth={1.5} />
                <span className="min-w-0">
                  <small className="mb-0.5 block text-[12.5px] tracking-[0.02em] text-[#afc0e4]">{c.label}</small>
                  <span className="break-words">{c.value}</span>
                </span>
              </>
            );
            return (
              <li key={c.label}>
                {c.href ? (
                  <a
                    href={c.href}
                    className={`${TILE} transition-colors duration-200 hover:bg-white/11 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={TILE}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
        </div>
      </div>
    </section>
  );
}
