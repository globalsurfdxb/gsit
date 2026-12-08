import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import CustomButton from "@/app/components/common/CustomButton";
import type { LinkItem } from "../types";
import { Checklist } from "./ui";

interface Props {
  id: string;
  tag: string;
  heading: string;
  highlightLast: number;
  text: string;
  button: LinkItem;
  checks: string[];
}

// Mid-page call to action: heading, text and a button beside a checklist, on a soft blue glow
export default function CtaPanel({ id, tag, heading, highlightLast, text, button, checks }: Props) {
  return (
    <section id={id} className="relative scroll-mt-8 overflow-hidden rounded-2xl bg-white py-82">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_90%_at_100%_50%,#e7eefc_0%,rgba(231,238,252,0)_75%)]" />
      <div className="container relative">
        <div className="flex flex-col gap-8 rounded-2xl border border-[#e9e9e9] bg-[linear-gradient(90deg,rgba(255,255,255,.85),rgba(248,250,255,.6))] p-6 md:p-8 xl:flex-row items-top xl:justify-between xl:p-10">
          <div className="flex max-w-[620px] flex-col gap-8">
            <div>
              <SectionTag text={tag} />
              <div className="mt-4">
                <HeadingTag as="h2" text={heading} highlightLast={highlightLast} />
              </div>
              <p className="mt-4 text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px]">{text}</p>
            </div>
            <div>
              <CustomButton text={button.text} href={button.href} dark icon="/assets/images/icons/fullarrow.svg" />
            </div>
          </div>
         <div className="xl:w-[min(713px,50%)] lg:mt-10">
           <Checklist items={checks} className="w-full" />
         </div>
        </div>
      </div>
    </section>
  );
}
