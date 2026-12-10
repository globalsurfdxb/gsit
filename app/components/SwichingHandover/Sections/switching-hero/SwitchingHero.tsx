import Image from "next/image";
import CustomButton from "@/app/components/common/CustomButton";
import CallbackForm, { type CallbackFormData } from "./CallbackForm";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";

export interface SwitchingHeroData {
  tag: string;
  heading: string;
  highlightLast: number;
  desc: string;
  points: string[];
  buttons?: {
    text: string;
    icon: string;
    bgButton: string;
    dark: boolean;
    href: string;
  }[];
  form?: CallbackFormData; // omit for a banner without the form
  backgroundImage?: string; // tablet/desktop background photo (subject on the right)
  mobbanner?: string; // phone image, shown above the content; leave empty to use a plain background
  darkBackground?: string; // dark blue CTA: full-bleed image behind white copy, points as a checklist
}

export default function SwitchingHero({
  data,
  id,
  headingAs = "h2",
}: {
  data: SwitchingHeroData;
  id?: string;
  headingAs?: "h1" | "h2";
}) {
  const hasForm = Boolean(data.form);
  const hasBg = Boolean(data.backgroundImage);

  if (data.darkBackground) {
    return (
      <section
        id={id}
        className="scroll-mt-24 relative w-full overflow-hidden rounded-2xl bg-[#0d2f86] py-82"
      >
        <Image
          src={data.darkBackground}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />

        <div className="container relative z-[1]">
          <div
            className={
              hasForm
                ? "grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16 xl:grid-cols-[auto_585px] 2xl:gap-20 3xl:gap-[188px]"
                : "w-full"
            }
          >
            {/* Left: copy */}
            <div>
              <div className="darkstle">
                <SectionTag text={data.tag} />
              </div>
              <div className="darkstle mt-4">
                <HeadingTag
                  as={headingAs}
                  highlightLast={data.highlightLast}
                  className="text-heading"
                  text={data.heading}
                  titlebrake="hidden"
                />
              </div>
              <p className="mt-4 text-18 text-[#8CA1C0]">{data.desc}</p>

              {data.buttons && (
                <div className="flex flex-col md:flex-row items-center gap-4 pt-52">
                  {data.buttons.map((btn, i) => (
                    <CustomButton
                      key={i}
                      text={btn.text}
                      icon={btn.icon}
                      bgButton={btn.bgButton}
                      dark={btn.dark}
                      href={btn.href}
                    />
                  ))}
                </div>
              )}

              <ul className="mt-6 flex flex-col gap-4 lg:gap-6">
                {data.points.map((point) => (
                  <li key={point} className="flex items-center gap-2">
                    <Image
                      src="/assets/images/structured-handover/check-circle-white.svg"
                      alt=""
                      width={24}
                      height={24}
                      className="shrink-0"
                    />
                    <span className="text-18 text-white">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: form */}
            {data.form && (
              <div className="scroll-mt-24">
                <CallbackForm data={data.form} />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={id}
      className={`scroll-mt-24 w-full rounded-2xl ${
        hasBg
          ? "relative overflow-hidden bg-white md:bg-[#f7f7f7]"
          : "bg-[linear-gradient(261.2deg,#ECF3FF_-10.22%,#FFFFFF_98.74%)] py-82"
      }`}
    >
      {/* Phones: image on top, fading into the content below */}
      {hasBg && data.mobbanner && (
        <div className="relative md:hidden">
          <Image
            src={data.mobbanner}
            width={600}
            height={800}
            alt=""
            priority
            className="w-full min-h-[340px] rounded-t-2xl object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bottom-[-1px]"
            style={{
              backgroundImage:
                "linear-gradient(0deg, rgb(255, 255, 255) 0%, rgb(255 255 255 / 78%) 16%, rgb(255 255 255 / 0%) 44%)",
            }}
          />
        </div>
      )}

      {/* Tablet and up: full-bleed photo with a white fade behind the text */}
      {hasBg && (
        <>
          <Image
            src={data.backgroundImage!}
            alt=""
            fill
            priority
            sizes="100vw"
            className="hidden rounded-2xl object-cover object-right md:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden rounded-2xl md:block"
            style={{
              backgroundImage:
                "linear-gradient(90deg, #fff 0%, rgb(255 255 255 / 92%) 40%, rgb(255 255 255 / 55%) 58%, rgb(255 255 255 / 0) 75%)",
            }}
          />
        </>
      )}

      <div
        className={`container ${
          hasBg
            ? `relative z-[1] ${data.mobbanner ? "pt-2" : "pt-82"} pb-82 md:py-82 xl:flex xl:min-h-[79.44dvh] xl:items-center`
            : ""
        }`}
      >
        <div
          className={
            hasForm
              ? "grid lg:grid-cols-[1.25fr_1fr] lg:items-start xl:grid-cols-[auto_585px] gap-12 lg:gap-16 2xl:gap-20 3xl:gap-[188px]"
              : "w-full md:max-w-[65%] 3xl:max-w-[57%]"
          }
        >
          {/* Left: copy */}
          <div>
            <div>
              <SectionTag text={data.tag} />
              <div className="my-4 lg:my-5 2xl:mt-6.5 2xl:mb-4">
                <HeadingTag
                  as={headingAs}
                  highlightLast={data.highlightLast}
                  className="text-heading"
                  text={data.heading}
                  titlebrake="lg:hidden"
                />
              </div>
              <p className="text-paragraph text-18">{data.desc}</p>
            </div>

            {data.buttons && (
              <div className="flex flex-col md:flex-row items-center gap-4 pt-52">
                {data.buttons.map((btn, i) => (
                  <CustomButton
                    key={i}
                    text={btn.text}
                    icon={btn.icon}
                    bgButton={btn.bgButton}
                    dark={btn.dark}
                    href={btn.href}
                  />
                ))}
              </div>
            )}

            <ul className="mt-52 flex flex-col gap-2 3xl:gap-3 text-primary sm:flex-row sm:flex-wrap sm:gap-y-3">
              {data.points.map((point, i) => (
                <li
                  key={point}
                  className={`text-18 font-medium 2xl:!leading-[1.778] ${
                    i > 0
                      ? "sm:ml-2 3xl:ml-4 sm:border-l sm:border-[#cccccc] sm:pl-2 3xl:pl-4"
                      : "sm:pl-2 3xl:pl-4"
                  }`}
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          {/* Right: form */}
          {data.form && (
            <div className="scroll-mt-24">
              <CallbackForm data={data.form} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
