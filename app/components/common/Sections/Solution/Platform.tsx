import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import type { Head, Img, LinkItem } from "./types";
import { Checklist } from "./ui";

interface Props {
  id?: string;
  head: Head;
  image: Img;
  title: string;
  text: string;
  checks: string[];
  button?: LinkItem & { shortText?: string; hideUrl?: boolean }; // optional action under the text; shortText: shown instead when the text would wrap; hideUrl: optional, same-page "#…" target with no address on hover (default off)
  imagePosition?: string; // optional focal point of the photo, e.g. "66% 50%" (default: centre)
  subtitleClass?: string; // width of the section description (default max-w-[52ch])
}

// Photo beside a panel: a short title and text (and an optional button) over a checklist
export default function Platform({ id, head, image, title, text, checks, button, imagePosition, subtitleClass = "max-w-[52ch]" }: Props) {
  return (
    <section id={id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={head} variant="defaultBorder" subtitleClass={subtitleClass} />
        <div className="mt-52 grid gap-3 lg:grid-cols-[1fr_1.25fr] lg:gap-6">
          <figure className="relative min-h-[280px] overflow-hidden rounded-2xl">
            <Image src={image.src} alt={image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" style={imagePosition ? { objectPosition: imagePosition } : undefined} />
          </figure>
          <div className="flex flex-col justify-center gap-8 rounded-2xl border border-[#e9e9e9] bg-[linear-gradient(90deg,rgba(255,255,255,.85),rgba(248,250,255,.6))] p-6 md:p-8 xl:p-10">
            <div>
              <h3 className="text-24 font-medium leading-[1.4] tracking-[-0.03em] text-primary">{title}</h3>
              <p className="mt-4 text-[16px] leading-[1.625] text-paragraph 3xl:text-[18px]">{text}</p>
              {button && (
                <div className="mt-6">
                  <CustomButton text={button.text} shortText={button.shortText} href={button.href} hideUrl={button.hideUrl} dark icon="/assets/images/icons/fullarrow.svg" />
                </div>
              )}
            </div>
            <Checklist items={checks} className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
