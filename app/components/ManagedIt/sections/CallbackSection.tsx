import FooterCtaWithForm from "@/app/components/common/Banner/FooterCtaWithForm";
import { footerData } from "@/public/data/data";
import type { SectionOf } from "./pick";

export default function CallbackSection({ s }: { s: SectionOf<"callback"> }) {
  const phone = footerData.contact.phone;
  const email = footerData.contact.email;
  return (
    <div id={s.id} className="scroll-mt-8" style={{ "--cta-ratio": s.mobileImage ? (s.mobileImageRatio ?? s.imageRatio) : s.imageRatio } as React.CSSProperties}>
      <FooterCtaWithForm
        data={{
          backgroundImage: s.image ?? "",
          mobbanner: s.mobileImage ?? s.image ?? "",
          tag: s.tag,
          heading: s.heading,
          highlightLast: s.highlightLast,
          description: s.text,
          cta: s.plain ? undefined : s.button?.text,
          ctaHref: s.button?.href,
          points: s.points,
        }}
        plain={s.plain}
        extra={s.plain ? undefined : (
          <p>
            Prefer to talk first? Call{" "}
            <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-primary hover:underline">
              {phone}
            </a>{" "}
            or email{" "}
            <a href={`mailto:${email}`} className="text-primary hover:underline">
              {email}
            </a>
            .
          </p>
        )}
        form={s.form}
        formKey="managed_it_callback"
        descclass="max-w-[60ch]"
        sectionspace="pt-[calc((100vw-56px)*var(--cta-ratio)+8px)] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135.5px]"
      />
    </div>
  );
}
