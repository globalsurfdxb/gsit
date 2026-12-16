import FooterCta from "@/app/components/common/Banner/FooterCta";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function CtaSection({ s }: { s: SectionOf<"cta"> }) {
  return (
    <Anchor id={s.id}>
      <FooterCta
        data={{
          backgroundImage: "/assets/images/cybersecurity/cta.jpeg",
          mobbanner: "/assets/images/cybersecurity/mobcta.jpg",
          tag: s.tag,
          heading: s.heading,
          highlightLast: s.highlightLast,
          description: s.text,
          points: s.checks,
          cta: s.button.text,
          ctaHref: s.button.href,
        }}
        descclass="max-w-[60ch]"
        sectionspace="pt-[393px] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135px]"
      />
    </Anchor>
  );
}
