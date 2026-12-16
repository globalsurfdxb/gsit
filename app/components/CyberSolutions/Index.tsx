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
import TrustedBy from "@/app/components/common/TrustedBy";
import ServicesGrid from "@/app/components/common/Sections/ServicesGrid";
import ProblemSolution from "@/app/components/common/Sections/ProblemSolution";
import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import RelatedCards from "@/app/components/common/Sections/RelatedCards";
import Testimonials from "@/app/components/common/Testimonials";
import { testimonialsData } from "@/app/components/common/data";
import StepTabs from "./Sections/StepTabs";
import StepList from "./Sections/StepList";
import WhatIs from "./Sections/WhatIs";
import ChoiceCards from "./Sections/ChoiceCards";
import QuoteFactors from "./Sections/QuoteFactors";
import TypesTable from "./Sections/TypesTable";
import FeatureTabs from "./Sections/FeatureTabs";
import Extras from "./Sections/Extras";
import RiskCards from "./Sections/RiskCards";
import PartnerTiles from "./Sections/PartnerTiles";
import RoleCards from "./Sections/RoleCards";
import ServiceRows from "./Sections/ServiceRows";
import AudienceCards from "./Sections/AudienceCards";
import FlowCards from "./Sections/FlowCards";
import Definition from "./Sections/Definition";
import { DARK, Shell } from "./Sections/ui";
import type { CyberSolutionPage, Section } from "./types";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Page name from the structured-data breadcrumb, e.g. "Endpoint Security"
const pageName = (page: CyberSolutionPage) => {
  const crumbs = page.jsonLd.find((b) => b["@type"] === "BreadcrumbList") as { itemListElement: { name: string }[] } | undefined;
  return crumbs?.itemListElement.at(-1)?.name ?? page.slug;
};

// Closing enquiry: the page's contact copy on the dark layout, one form type (no tab picker) unless the page lists tabs,
// and the page's own select (devices / mail platform) above the contact fields
const enquiry = (page: CyberSolutionPage): EnquiryTabsData => {
  const c = page.contact;
  const sel = c.select;
  const engineer = c.engineer ?? "security engineer";
  const one = { value: "consultation", label: c.formTitle, title: c.formTitle, pickName: c.formTitle, doneName: "consultation" };
  // Page tabs (BCDR) share the form title and thank-you line; without them, one hidden tab
  const tabs = c.tabs?.length ? c.tabs.map((t) => ({ ...one, value: t.value, label: t.label, pickName: t.label })) : [one];
  const selectField = sel && {
    name: sel.name,
    label: sel.label,
    type: "select" as const,
    show: tabs.map((t) => t.value),
    full: !c.fields?.length, // shares its row with a second select (e.g. hosting on the WAF page)
    ...(sel.empty ? { empty: sel.empty } : { noEmpty: true }),
    options: sel.options,
  };
  const first = sel?.options[0];
  const shared = {
    legend: "",
    tabs,
    ...(c.tabs?.length ? { noDefaultTab: true } : {}),
    fields: [...(selectField ? [selectField] : []), ...(c.fields ?? [])],
    initial: !sel || sel.empty || first === undefined ? undefined : { [sel.name]: typeof first === "string" ? first : first.value },
    formSub: c.formSub,
    page: page.slug,
    formKey: "cyber_service_enquiry" as const,
    hidden: { product_page: pageName(page) },
    endpoint: "/api/lets-talk",
    submitText: c.submit,
    sendingText: "Sending…",
    smallText: `A GS IT ${engineer} will review your request and reply with next steps.`,
    errorText: "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thanks for your request.",
    engineer,
    againText: "Send another request",
  };
  // Photo layout: copy and numbered steps on a white fade over the photo, call / email links under them
  if (c.image) {
    return {
      ...shared,
      tag: c.tag,
      heading: c.heading,
      highlightLast: c.highlightLast ?? 0,
      intro: c.text,
      steps: c.steps ?? [],
      note: "",
      image: c.image,
      ...(c.narrowForm ? { narrowForm: true, paragraphLabels: true } : {}),
      contacts: c.contacts.map((x) => ({ text: x.text, href: x.href })),
      detailsTitle: "Your details",
      messageLabel: c.messageLabel ?? "Anything else we should know?",
      messagePlaceholder: c.messagePlaceholder ?? "",
    };
  }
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
    ...shared,
    detailsTitle: "Your details",
    messageLabel: "Anything else we should know?",
    messagePlaceholder: "",
  };
};

// Icon cards on the shared grid; a "How we stop it" line becomes the card's highlight
function Cards({ s, w }: { s: Extract<Section, { type: "cards" }>; w: string }) {
  const grid = (
    <IconCardGrid
      data={{
        ...s.head,
        ...(s.note ? { footnote: s.note } : {}), // optional line under the grid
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
      subtitleClass={w}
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

// Main content of the sections that use the plain section shell
function Body({ s }: { s: Section }) {
  switch (s.type) {
    case "stepTabs":
      return <StepTabs items={s.items} />;
    case "stepList":
      return <StepList items={s.items} aside={s.aside} />;
    case "what":
      return <WhatIs lead={s.lead} paragraphs={s.paragraphs} facts={s.facts} diagram={s.diagram} />;
    case "choices":
      return (
        <div className="mt-52 grid gap-8">
          {s.groups.map((g, i) => (
            <ChoiceCards key={i} title={g.title} items={g.items} columns={s.columns} photo={s.photo} />
          ))}
        </div>
      );
    case "quote":
      return <QuoteFactors checks={s.checks} table={s.table} tableFirst={s.tableFirst} />;
    case "table":
      return <TypesTable label={s.label} columns={s.columns} rows={s.rows} plainLast={s.plainLast} />;
    case "risks":
      return <RiskCards items={s.items} />;
    case "partners":
      return <PartnerTiles logos={s.logos} links={s.links} />;
    case "flow":
      return <FlowCards items={s.items} />;
    case "roles":
      return <RoleCards items={s.items} />;
    case "services":
      return <ServiceRows items={s.items} />;
    case "audience":
      return <AudienceCards items={s.items} columns={s.columns} />;
    default:
      return null; // "blocks": only the blocks under it
  }
}

// w: width of the section descriptions; faqW: set only when the page asks for one
function Block({ s, w, faqW }: { s: Section; w: string; faqW?: string }) {
  switch (s.type) {
    case "deliver":
      return <Deliver {...s} subtitleClass={w} />;
    case "intro":
      return <Intro {...s} />;
    case "cards":
      return <Cards s={s} w={w} />;
    case "compare":
      return <HighlightCompare {...s} subtitleClass={w} />;
    case "steps":
      return (
        <div id={s.id} className="scroll-mt-8">
          <GridNumber
            data={{ ...s.head, data: s.items }}
            variant="defaultBorder"
            subtitleClass={w}
            gridclass={`grid-cols-1 md:grid-cols-2 ${s.items.length === 5 ? "lg:grid-cols-3 2xl:grid-cols-5" : "lg:grid-cols-4"}`}
          />
        </div>
      );
    case "bento":
      return (
        <div id={s.id} className="scroll-mt-8">
          <OverviewBento
            variant="defaultBorder"
            subtitleClass={w}
            data={{
              ...s.head,
              layout: "side",
              data: s.items.map((it) =>
                "solution" in it
                  ? { variant: "dark", tall: true, icon: it.icon, label: it.tag, title: it.title, dim: it.muted, text: [it.text], list: it.list }
                  : { variant: "light", icon: it.icon, label: it.tag, title: it.title, dim: "", text: [it.text], noteLabel: it.fix.label, note: it.fix.text, ...(s.risk ? { risk: true } : {}) },
              ),
            }}
          />
        </div>
      );
    case "stats":
      return <StatCards {...s} subtitleClass={w} />;
    case "why":
      return <WhyLead {...s} subtitleClass={w} />;
    case "platform":
      return <Platform {...s} subtitleClass={w} />;
    case "cta":
      return (
        <div id={s.id} className="scroll-mt-8">
          <FooterCta
            data={{
              backgroundImage: s.image || "/assets/images/cybersecurity/cta.jpeg",
              mobbanner: s.mobImage || s.image || "/assets/images/cybersecurity/mobcta.jpg",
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
          <FaqSection faqHeaderData={s.head} faqData={s.items} variant="default" numberOfListLeft={s.left} related={s.related} subtitleClass={faqW} />
        </div>
      );
    // Network & application security sections
    case "logos":
      return <TrustedBy TrustedbyData={s.logos} label={s.label} />;
    case "overview":
      return (
        <div id={s.id} className="scroll-mt-8">
          <OverviewBento variant="defaultBorder" subtitleClass={w} data={{ ...s.head, subhead: s.head.subhead, layout: s.layout, data: s.tiles }}>
            <Extras items={s.after} />
          </OverviewBento>
        </div>
      );
    case "grid":
      return (
        <div id={s.id} className="scroll-mt-8">
          {s.tabs ? (
            <Shell head={s.head} subtitleClass={w}>
              <FeatureTabs tabs={s.tabs} columns={s.columns === 4 ? 4 : 3} />
              <Extras items={s.after} />
            </Shell>
          ) : (
            <ServicesGrid variant="defaultBorder" subtitleClass={w} data={{ ...s.head, subhead: s.head.subhead, data: s.items }} columns={s.columns === 4 ? 4 : 3} tint={s.tint}>
              <Extras items={s.after} />
            </ServicesGrid>
          )}
        </div>
      );
    case "problems":
      return (
        <div id={s.id} className="scroll-mt-8">
          <ProblemSolution
            variant="defaultBorder"
            subtitleClass={w}
            data={{ ...s.head, subhead: s.head.subhead, problemLabel: s.problemLabel, solutionLabel: s.solutionLabel, data: s.rows }}
          >
            <Extras items={s.after} />
          </ProblemSolution>
        </div>
      );
    case "procedure":
      return (
        <div id={s.id} className="scroll-mt-8">
          <ProcedureSteps variant="defaultBorder" subtitleClass={w} data={{ ...s.head, subhead: s.head.subhead, data: s.items }} columns={s.items.length === 3 ? 3 : 5}>
            <Extras items={s.after} />
          </ProcedureSteps>
        </div>
      );
    case "def":
      return (
        <Definition id={s.id} head={s.head} headInside={s.headInside} lead={s.lead} paragraphs={s.paragraphs} feats={s.feats} panel={s.panel}>
          <Extras items={s.after} />
        </Definition>
      );
    case "related":
      return (
        <div id={s.id} className="scroll-mt-8">
          <RelatedCards variant="defaultBorder" subtitleClass={w} data={{ ...s.head, linkLabel: "", items: s.items }} />
        </div>
      );
    case "reviews":
      return (
        <div id={s.id} className="scroll-mt-8">
          <Testimonials data={testimonialsData.review} header={s.head} />
        </div>
      );
    default:
      return (
        <Shell id={s.id} head={s.head} subtitleClass={w}>
          <Body s={s} />
          <Extras items={s.after} />
        </Shell>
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
          mobbanner: h.mobbanner ?? h.image.src,
          keypoints: h.keypoints,
          buttons: h.buttons.map((b) => ({
            text: b.text,
            href: b.href,
            icon: b.icon ? "" : ARROW,
            leadingIcon: b.icon,
            bgButton: b.outline ? "bg-white" : "bg-primary",
            dark: !b.outline,
          })),
          points: h.points,
        }}
        descstyle="max-w-[60ch]"
        keypointsColumns={1}
        desktopOverlay
        contentWidthLg="57"
      />
      {page.sections.map((s, i) => (
        <Block key={i} s={s} w={page.subheadClass ?? "max-w-[52ch]"} faqW={page.subheadClass} />
      ))}
      <EnquiryTabs data={enquiry(page)} id={page.contact.formId} />
    </>
  );
}
