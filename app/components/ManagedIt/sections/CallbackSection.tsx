import FooterCtaWithForm from "@/app/components/common/Banner/FooterCtaWithForm";
import TalkFirstLine from "@/app/components/common/Banner/TalkFirstLine";
import type { SectionOf } from "./pick";
import { contactData } from "@/app/components/common/data";

export default function CallbackSection({ s }: { s: SectionOf<"callback"> }) {
  return (
    <div id={s.id} className="scroll-mt-8" style={{ "--cta-ratio": s.mobileImage ? (s.mobileImageRatio ?? s.imageRatio) : s.imageRatio } as React.CSSProperties}>
      <FooterCtaWithForm
        data={{
          backgroundImage: s.image ?? "",
          mobbanner: s.mobileImage ?? s.image ?? "",
          imageAlt: s.imageAlt,
          tag: s.tag,
          heading: s.heading,
          highlightLast: s.highlightLast,
          description: s.text,
          ...(s.contactButtons
            ? {
                cta: `Call ${contactData.phone}`,
                ctaHref: contactData.phoneHref,
                ctaIcon: "Phone",
                secondaryCta: contactData.email,
                secondaryCtaHref: contactData.emailHref,
                secondaryCtaIcon: "Mail",
              }
            : { cta: s.plain ? undefined : s.button?.text, ctaHref: s.button?.href }),
          points: s.points,
        }}
        plain={s.plain}
        mobileImageFade={s.mobileImageFade}
        note={s.note}
        extra={s.plain ? undefined : <TalkFirstLine />}
        form={s.form}
        formKey="managed_it_callback"
        descclass="max-w-[60ch]"
        sectionspace="pt-[calc((100vw-56px)*var(--cta-ratio)+8px)] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135.5px]"
      />
    </div>
  );
}
