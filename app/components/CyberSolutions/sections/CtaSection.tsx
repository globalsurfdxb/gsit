import FooterCta from "@/app/components/common/Banner/FooterCta";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function CtaSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"cta">; w?: string }) {
  return (
    <Anchor id={s.id}>
      <FooterCta
        data={{
          backgroundImage: s.image || "/assets/images/cybersecurity/cta.jpeg",
          mobbanner: s.mobImage || s.image || "/assets/images/cybersecurity/mobcta.jpg",
          ...(s.imageAlt && { backgroundImageAlt: s.imageAlt }), // optional; pages without it keep the CSS background and alt=""
          tag: s.tag,
          heading: s.heading,
          highlightLast: s.highlightLast,
          description: s.text,
          points: s.checks,
          cta: s.button.text,
          ctaHref: s.button.href,
          ctaHideUrl: s.button.hideUrl,
        }}
        descclass="max-w-[60ch]"
        sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135px]"
      />
    </Anchor>
  );
}
