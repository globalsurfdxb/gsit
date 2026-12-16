import { Fragment } from "react";
import BannerMain from "@/app/components/common/Banner/BannerMain";
import IconCardGrid from "@/app/components/common/IconCardGrid";
import NumberBox from "@/app/components/common/Numbox/NumberBox";
import RelatedCards from "@/app/components/common/Sections/RelatedCards";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import Overview from "./Sections/Overview";
import NumberedCards from "./Sections/NumberedCards";
import ProviderCards from "./Sections/ProviderCards";
import ProcPanel from "./Sections/ProcPanel";
import { Note } from "./Sections/Band";
import { ScopeCards, SimpleTable, DefineCards, TextBlock } from "./Sections/Extras";
import { ThreatCards, FactorCards, MethodTable, OwnCards } from "./Sections/Identity";
import WhyLead from "@/app/components/common/Sections/Solution/WhyLead";
import { Linked } from "@/app/components/common/TextLinks";
import type { CyberPageData, Section } from "./types";

// Shared layout for the cybersecurity service pages: SOC & MDR, XDR, vulnerability management and VAPT,
// and the Identity & Access pages (IAM)

function Block({ s }: { s: Section }) {
  switch (s.type) {
    case "overview":
      return <Overview data={s} />;
    case "cards":
      return (
        <div id={s.id} className="scroll-mt-8">
          <IconCardGrid
            variant="defaultBorder"
            subtitleClass="max-w-[60ch]"
            data={{
              ...s.head,
              footnote:
                s.note && s.noteLinks ? (
                  <Linked value={{ text: s.note, links: s.noteLinks }} className="text-primary underline underline-offset-[3px] hover:no-underline" />
                ) : (
                  s.note
                ),
              servicesData: s.items.map((it) => ({ icon: it.icon, title: it.title, description: it.text, featured: false, href: "" })),
            }}
            {...(s.columns ? { gridcount: s.columns } : {})}
            {...(s.iconLeft ? { iconLeft: true } : {})}
            {...(s.tint ? { bg: "border border-[#efefef] bg-linear-to-b from-[#f2f2f9] to-[#f3f6ff] !p-5 2xl:!p-6" } : {})}
          />
        </div>
      );
    case "steps":
      return (
        <div id={s.id} className="scroll-mt-8">
          <NumberBox
            variant="defaultBorder"
            subtitleClass="max-w-[60ch]"
            approachData={{ ...s.head, data: s.items }}
            {...(s.columns === 5 ? { gridclass: "grid-cols-1 md:grid-cols-3 xl:grid-cols-5" } : {})}
          >
            {s.note && <Note text={s.note} />}
            {s.proc && <ProcPanel data={s.proc} />}
          </NumberBox>
        </div>
      );
    case "numbered":
      return <NumberedCards data={s} />;
    case "providers":
      return <ProviderCards data={s} />;
    case "scope":
      return <ScopeCards data={s} />;
    case "table":
      return <SimpleTable data={s} />;
    case "define":
      return <DefineCards data={s} />;
    case "text":
      return <TextBlock data={s} />;
    case "threats":
      return <ThreatCards data={s} />;
    case "factors":
      return <FactorCards data={s} />;
    case "methods":
      return <MethodTable data={s} />;
    case "own":
      return <OwnCards data={s} />;
    case "why":
      return <WhyLead id={s.id} head={s.head} lead={s.lead} items={s.items} />;
    case "proc":
      return (
        <section id={s.id} className="scroll-mt-8 rounded-2xl bg-white py-82">
          <div className="container">
            <ProcPanel data={s.proc} flush />
          </div>
        </section>
      );
    case "related":
      return (
        <div id={s.id} className="scroll-mt-8">
          <RelatedCards variant="defaultBorder" subtitleClass="max-w-[60ch]" data={{ ...s.head, linkLabel: "", items: s.items }} />
        </div>
      );
    case "faq":
      return (
        <div id={s.id} className="scroll-mt-8">
          <FaqSection variant="defaultBorder" faqHeaderData={s.head} faqData={s.items} />
        </div>
      );
  }
}

// Closing call to action: steps and contacts on the photo, a one-tab form on a frosted card
const enquiry = (data: CyberPageData): EnquiryTabsData => {
  const c = data.cta;
  return {
    tag: c.tag,
    heading: c.heading,
    highlightLast: c.highlightLast,
    intro: c.lead,
    steps: c.steps,
    contacts: c.contacts,
    note: "",
    image: c.image,
    ...(c.narrowForm ? { narrowForm: true, paragraphLabels: true } : {}),
    legend: "",
    tabs: [{ value: "consultation", label: c.formTitle, title: c.formTitle, pickName: c.formTitle, doneName: "consultation" }],
    fields: [
      {
        name: c.select.name.toLowerCase(),
        label: c.select.label,
        type: "select",
        show: ["consultation"],
        full: true,
        empty: c.select.empty,
        options: c.select.options,
      },
    ],
    formSub: c.formSub,
    detailsTitle: "Your details",
    messageLabel: c.messageLabel,
    messagePlaceholder: c.messagePlaceholder,
    page: data.slug,
    formKey: "security_partner_enquiry",
    hidden: { product_page: data.hero.tag },
    endpoint: "/api/lets-talk",
    submitText: c.submit,
    sendingText: "Sending…",
    smallText: "A GS IT security engineer will review your request and reply with next steps.",
    errorText: "Sorry, your request did not send. Please try again, or call us.",
    doneTitle: "Thank you. Your request is in.",
    engineer: "security engineer",
    againText: "Send another request",
  };
};

// ctaBefore: the closing form goes before that section (IAM: before the FAQ); otherwise after the last section
const Index = ({ data }: { data: CyberPageData }) => {
  const form = <EnquiryTabs data={enquiry(data)} id={data.cta.id} />;
  const at = data.ctaBefore ? data.sections.findIndex((s) => s.id === data.ctaBefore) : -1;
  return (
    <>
      <BannerMain bannerData={data.hero} desktopOverlay />
      {data.sections.map((s, i) => (
        <Fragment key={s.id}>
          {i === at && form}
          <Block s={s} />
        </Fragment>
      ))}
      {at < 0 && form}
    </>
  );
};

export default Index;
