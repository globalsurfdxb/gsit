import BannerMain from "@/app/components/common/Banner/BannerMain";
import IconCardGrid from "@/app/components/common/IconCardGrid";
import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import FooterCta from "@/app/components/common/Banner/FooterCta";
import GridNumber from "@/app/components/common/GridNumber";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import Deliver from "./Sections/Deliver";
import Intro from "./Sections/Intro";
import HighlightCompare from "./Sections/HighlightCompare";
import StatCards from "./Sections/StatCards";
import WhyLead from "./Sections/WhyLead";
import Platform from "./Sections/Platform";
import { DARK } from "./Sections/ui";
import type { CyberSolutionPage, Section } from "./types";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Page name from the structured-data breadcrumb, e.g. "Endpoint Security"
const pageName = (page: CyberSolutionPage) => {
  const crumbs = page.jsonLd.find((b) => b["@type"] === "BreadcrumbList") as { itemListElement: { name: string }[] } | undefined;
  return crumbs?.itemListElement.at(-1)?.name ?? page.slug;
};

// Closing enquiry: the page's contact copy on the dark layout, one form type (no tab picker),
// and the page's own select (devices / mail platform) above the contact fields
const enquiry = (page: CyberSolutionPage): EnquiryTabsData => {
  const c = page.contact;
  return {
    tag: c.tag,
    heading: c.heading,
    highlightLast: 0,
    steps: [],
    note: "",
    dark: {
      bg: DARK, // same navy gradient as the WhyLead card
      sub: c.text,
      // "Call us" + number -> "Call +971 …" (a bare email would get a capital first letter from the button)
      buttons: c.contacts.map((x) => ({ text: `${x.label.replace(/ us$/i, "")} ${x.text}`, href: x.href, icon: x.href.startsWith("tel:") ? "Phone" : "Mail" })),
    },
    legend: "",
    tabs: [{ value: "consultation", label: c.formTitle, title: c.formTitle, pickName: c.formTitle, doneName: "consultation" }],
    fields: [{ name: c.select.name, label: c.select.label, type: "select", show: ["consultation"], full: true, noEmpty: true, options: c.select.options }],
    initial: { [c.select.name]: c.select.options[0] },
    formSub: c.formSub,
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "",
    page: page.slug,
    formKey: "security_partner_enquiry",
    hidden: { product_page: pageName(page) },
    endpoint: "/api/lets-talk",
    submitText: c.submit,
    sendingText: "Sending…",
    smallText: "A GS IT security engineer will review your request and reply with next steps.",
    errorText: "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thanks for your request.",
    engineer: "security engineer",
    againText: "Send another request",
  };
};

// Icon cards on the shared grid; a "How we stop it" line becomes the card's highlight
function Cards({ s }: { s: Extract<Section, { type: "cards" }> }) {
  const grid = (
    <IconCardGrid
      data={{
        ...s.head,
        servicesData: s.items.map((it) => ({
          icon: it.icon,
          title: it.title,
          description: it.text,
          featured: false,
          href: "",
          highlight: it.fix ? `${it.fix.label} ${it.fix.text}` : undefined,
        })),
      }}
      gridcount={s.variant === "devices" ? 5 : 3}
      variant="defaultBorder"
      subtitleClass="max-w-[52ch]"
    />
  );
  // IconCardGrid takes no id: wrap it so in-page links (#offer) can reach it
  return s.id ? (
    <div id={s.id} className="scroll-mt-8">
      {grid}
    </div>
  ) : (
    grid
  );
}

function Block({ s }: { s: Section }) {
  switch (s.type) {
    case "deliver":
      return <Deliver {...s} />;
    case "intro":
      return <Intro {...s} />;
    case "cards":
      return <Cards s={s} />;
    case "compare":
      return <HighlightCompare {...s} />;
    case "steps":
      return (
        <div id={s.id} className="scroll-mt-8">
          <GridNumber
            data={{ ...s.head, data: s.items }}
            variant="defaultBorder"
            subtitleClass="max-w-[52ch]"
            gridclass={`grid-cols-1 md:grid-cols-2 ${s.items.length === 5 ? "lg:grid-cols-3 2xl:grid-cols-5" : "lg:grid-cols-4"}`}
          />
        </div>
      );
    case "bento":
      return (
        <div id={s.id} className="scroll-mt-8">
          <OverviewBento
            variant="defaultBorder"
            subtitleClass="max-w-[52ch]"
            data={{
              ...s.head,
              layout: "side",
              data: s.items.map((it) =>
                "solution" in it
                  ? { variant: "dark", tall: true, icon: it.icon, label: it.tag, title: it.title, dim: it.muted, text: [it.text], list: it.list }
                  : { variant: "light", icon: it.icon, label: it.tag, title: it.title, dim: "", text: [it.text], noteLabel: it.fix.label, note: it.fix.text },
              ),
            }}
          />
        </div>
      );
    case "stats":
      return <StatCards {...s} />;
    case "why":
      return <WhyLead {...s} />;
    case "platform":
      return <Platform {...s} />;
    case "cta":
      return (
        <div id={s.id} className="scroll-mt-8">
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

// Cybersecurity solution page: hero, the page's sections in order, then the enquiry form
export default function CyberSolution({ page }: { page: CyberSolutionPage }) {
  const h = page.hero;
  return (
    <>
      <BannerMain
        bannerData={{
          crumbs: h.crumbs,
          tag: h.tag,
          heading: h.heading,
          highlightLast: h.highlightLast,
          description: h.description,
          backgroundImage: h.image.src,
          backgroundImageAlt: h.image.alt,
          mobbanner: h.image.src,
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
      {page.sections.map((s, i) => (
        <Block key={i} s={s} />
      ))}
      <EnquiryTabs data={enquiry(page)} id={page.contact.formId} />
    </>
  );
}
