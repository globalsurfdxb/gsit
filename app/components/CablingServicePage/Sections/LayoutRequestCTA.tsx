import Image from "next/image";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import SectionTag from "@/app/components/common/Heading/SectionTag";
import CustomButton from "@/app/components/common/CustomButton";

interface LayoutRequestCTAData {
  image: string;
  mobileImage?: string; // phones: own crop for the banner above the copy (defaults to image)
  imageAlt: string;
  tag: string;
  heading: string;
  highlightLast: number;
  description: string;
  points: readonly string[];
  button: { text: string; href: string };
  phone: string;
  phoneHref: string;
}

const CHECK_ICON = "/assets/images/cabling/av-cabling/cta-check.svg";

export default function LayoutRequestCTA({ data }: { data: LayoutRequestCTAData }) {
  return (
    <section id="request" className="relative isolate overflow-hidden rounded-2xl bg-white">
      {/* Tablet & desktop: photo fills the section, faded to white behind the copy */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 hidden md:block">
        <Image src={data.image} alt="" fill sizes="100vw" className="object-cover object-right" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#fff_0%,#fff_35%,rgba(255,255,255,0.85)_50%,rgba(255,255,255,0)_72%)] 3xl:bg-none" />
      </div>

      {/* Mobile: photo as a banner above the copy */}
      <div className="relative h-[220px] sm:h-[280px] md:hidden">
        <Image src={data.mobileImage ?? data.image} alt={data.imageAlt} fill sizes="100vw" className={`object-cover ${data.mobileImage ? "object-center" : "object-[85%_center]"}`} />
        <div className="absolute inset-x-0 top-0 -bottom-2 bg-[linear-gradient(180deg,rgba(255,255,255,0)_35%,rgba(255,255,255,0.5)_62%,rgba(255,255,255,0.88)_82%,#fff_94%)]" />
      </div>

      <div className="container relative pb-10 pt-2 md:py-82">
        <div className="flex max-w-[897px] flex-col gap-8">
          <div className="flex flex-col gap-4 xl:gap-[26px]">
            <SectionTag text={data.tag} />
            <div className="flex flex-col gap-5 xl:gap-6">
              <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} />
              <p className="text-18 text-paragraph">{data.description}</p>
              <ul className="grid gap-4 sm:w-fit sm:grid-flow-col sm:grid-rows-2 sm:gap-x-[52px] sm:gap-y-6">
                {data.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-18 text-paragraph">
                    <Image src={CHECK_ICON} alt="" width={24} height={24} className="mt-px size-6 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <CustomButton
              text={data.button.text}
              href={data.button.href}
              icon="/assets/images/icons/fullarrow.svg"
              bgButton="bg-primary"
              dark
            />
            <CustomButton
              text={data.phone}
              href={data.phoneHref}
              leadingIcon="Phone"
              bgButton="bg-white"
              dark={false}
              className="md:min-w-[267px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
