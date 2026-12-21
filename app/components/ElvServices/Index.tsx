import BannerMain from "@/app/components/common/Banner/BannerMain";
import IconCardGrid from "@/app/components/common/IconCardGrid";
import ContrastTable from "@/app/components/common/Sections/ContrastTable";
import FooterCtaWithForm from "@/app/components/common/Banner/FooterCtaWithForm";
import TalkFirstLine from "@/app/components/common/Banner/TalkFirstLine";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import { Amc, Compliance, Coverage, Features, Fundamentals, Industries, Overview, Partners, Related, Risks, Solutions, Steps, Why } from "./Sections";
import type { ElvPage, Section } from "./types";

const ARROW = "/assets/images/icons/fullarrow.svg";

function Block({ s }: { s: Section }) {
  switch (s.type) {
    case "overview":
      return <Overview s={s} />;
    case "risks":
      return <Risks s={s} />;
    case "compare":
      return (
        <div id={s.id} className="scroll-mt-8">
          <ContrastTable variant="defaultBorder" subtitleClass="max-w-[52ch]" data={{ ...s.head, columns: s.columns, rows: s.rows }} />
        </div>
      );
    case "solutions":
      return <Solutions s={s} />;
    case "coverage":
      return <Coverage s={s} />;
    case "features":
      return <Features s={s} />;
    case "industries":
      return <Industries s={s} />;
    case "sites":
      return (
        <div id={s.id} className="scroll-mt-8">
          <IconCardGrid
            variant="defaultBorder"
            subtitleClass="max-w-[52ch]"
            gridcount={4}
            data={{ ...s.head, servicesData: s.items.map((it) => ({ icon: it.icon, title: it.title, description: it.text, featured: false, href: "" })) }}
          />
        </div>
      );
    case "steps":
      return <Steps s={s} />;
    case "partners":
      return <Partners s={s} />;
    case "why":
      return <Why s={s} />;
    case "amc":
      return <Amc s={s} />;
    case "compliance":
      return <Compliance s={s} />;
    case "fundamentals":
      return <Fundamentals s={s} />;
    case "related":
      return <Related s={s} />;
    case "callback":
      return (
        <div id={s.id} className="scroll-mt-8" style={{ "--cta-ratio": s.mobileImage ? (s.mobileImageRatio ?? s.imageRatio) : s.imageRatio } as React.CSSProperties}>
          <FooterCtaWithForm
            data={{
              backgroundImage: s.image,
              mobbanner: s.mobileImage ?? s.image,
              tag: "",
              heading: s.heading,
              highlightLast: s.highlightLast,
              description: s.text,
              points: s.ticks,
              cta: s.buttons?.[0].text,
              ctaHref: s.buttons?.[0].href,
              secondaryCta: s.buttons?.[1]?.text,
              secondaryCtaHref: s.buttons?.[1]?.href,
            }}
            extra={<TalkFirstLine />}
            extraAfterPoints
            form={s.form}
            formKey="elv_callback"
            descclass="max-w-[63ch]"
            sectionspace="pt-[calc((100vw-56px)*var(--cta-ratio)+8px)] pb-4 md:py-82 2xl:py-[100px] 3xl:py-[135.5px]"
          />
        </div>
      );
    case "faq":
      return (
        <div id={s.id} className="scroll-mt-8">
          <FaqSection faqHeaderData={s.head} faqData={s.items} variant="default" />
        </div>
      );
  }
}

// ELV & Surveillance service page: hero, then the page's sections in order (the call-back form sits before the FAQ)
export default function ElvService({ page }: { page: ElvPage }) {
  const h = page.hero;
  return (
    <>
      <BannerMain
        bannerData={{ 
          tag: h.tag,
          heading: h.heading,
          highlightLast: h.highlightLast,
          description: h.description,
          backgroundImage: h.image.src,
          backgroundImageAlt: h.image.alt,
          mobbanner: h.mobileImage ?? h.image.src,
          buttons: h.buttons.map((b) => ({
            text: b.text,
            href: b.href,
            icon: ARROW,
            bgButton: b.outline ? "bg-white" : "bg-primary",
            dark: !b.outline,
          })),
          points: h.points,
        }}
        descstyle="max-w-[60ch]"
        desktopOverlay
        contentWidthLg="57"
      />
      {page.sections.map((s) => (
        <Block key={s.id} s={s} />
      ))}
    </>
  );
}
