import Link from "next/link";
import LogoSlider from "@/app/components/common/LogoSlider";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import SectionTag from "@/app/components/common/SectionTag";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface ApproachItem {
  icon: string;
  title: string;
  description: string;
}

export interface PartnerLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ApproachData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  button: { text: string; href: string };
  items: ApproachItem[];
  partnersTag: string;
  partners: PartnerLogo[];
}

interface ApproachSectionProps {
  data: ApproachData;
  variant?: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
}

export default function ApproachSection({
  data,
  variant = "subtitleBorder",
  subtitleClass = "max-w-[580px]",
}: ApproachSectionProps) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 3xl:grid-cols-[1fr_708px] items-center gap-10 lg:gap-12 3xl:gap-0 pb-52">
          {/* Left: heading + CTA */}
          <div>
            {/* the design has no line under the left header, so the variant's border is reset here */}
            <div className="[&>div]:border-b-0 [&>div]:pb-0">
              <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />
            </div>

            <Link
              href={data.button.href}
              className="mt-52 flex w-full md:w-fit h-[58px] items-center justify-center gap-3 rounded-full bg-primary px-8 text-[16px] lg:text-[18px] text-white shadow-[0px_8px_16px_0px_#0000001a] transition-opacity hover:opacity-90"
            >
              {data.button.text}
              <LucideIcon name="ArrowRight" className="w-5 h-5" strokeWidth={1.5} />
            </Link>
          </div>

          {/* Right: approach points */}
          <div className="divide-y divide-[#e5e5e5] p-4 md:p-6">
            {data.items.map((item) => (
              <div key={item.title} className="flex flex-col md:flex-row items-start gap-4 py-4 xl:py-10.5 first:pt-0 last:pb-0">
                <div className="flex w-12 h-12 lg:w-14.5 lg:h-14.5 shrink-0 items-center justify-center rounded-lg bg-bgF5F9FC">
                  <LucideIcon name={item.icon} className="w-7 h-7 lg:w-8 lg:h-8 text-primary" strokeWidth={1} />
                </div>
                <div>
                  <h3 className="text-24 font-medium text-paragraph tracking-[-3%]">{item.title}</h3>
                  <p className="mt-2 text-18 text-paragraph">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Technology partners */}
        <div className="border-t border-[#f2f2f2] pt-4 lg:pt-6">
          <SectionTag text={data.partnersTag} />

          {/* same fade-swap as the partner strip: a few logos shown, one at a time fades out and a hidden one fades in */}
          <div className="mt-4 md:min-h-24 md:flex md:items-center 3xl:ps-[51px] 3xl:pe-5 [&>div]:w-full">
            <LogoSlider partnersData={data.partners} slidecount={5} imgheight="h-[42px] lg:h-[56px] 2xl:h-[72px]" />
          </div>
        </div>
      </div>
    </section>
  );
}