import CustomButton from "@/app/components/common/CustomButton";
import { Tick } from "./ui";

interface Props {
  title: string;
  text?: string; // line beside a blue rule under the title
  checks: string[];
  button?: { text: string; href: string; shortText?: string; hideUrl?: boolean }; // shortText / hideUrl: optional, as on CustomButton
}

// Light band: a title (and a line) on the left, ticked lines in two columns, and an optional button
export default function CheckBand({ title, text, checks, button }: Props) {
  return (
    <div
      className={`mt-6 grid items-center gap-5 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-6 py-6 lg:gap-8 lg:px-8 ${
        button ? "lg:grid-cols-[auto_1fr_auto]" : "lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]"
      }`}
    >
      <div className="grid gap-3">
        <p className="text-[19px] font-medium tracking-[-0.02em] text-primary lg:text-[22px]">{title}</p>
        {text && <p className="border-l-2 border-primary pl-4 text-18 text-primary">{text}</p>}
      </div>
      <ul className="m-0 grid list-none gap-x-8 gap-y-2.5 p-0 sm:grid-cols-2">
        {checks.map((c) => (
          <Tick key={c}>{c}</Tick>
        ))}
      </ul>
      {button &&
        (button.shortText ? (
          // its own wrapper, so shortText measures against the button's own column
          <div className="min-w-0">
            <CustomButton text={button.text} shortText={button.shortText} href={button.href} hideUrl={button.hideUrl} icon="ArrowRight" bgButton="bg-primary" dark />
          </div>
        ) : (
          <CustomButton text={button.text} href={button.href} hideUrl={button.hideUrl} icon="ArrowRight" bgButton="bg-primary" dark />
        ))}
    </div>
  );
}
