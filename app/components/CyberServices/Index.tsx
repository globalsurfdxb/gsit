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
import type { CyberPageData, Section } from "./types";

// Shared layout for the cybersecurity service pages: SOC & MDR, XDR, vulnerability management and VAPT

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
              footnote: s.note,
              servicesData: s.items.map((it) => ({ icon: it.icon, title: it.title, description: it.text, featured: false, href: "" })),
            }}
          />
        </div>
      );
    case "steps":
      return (
        <div id={s.id} className="scroll-mt-8">
          <NumberBox variant="defaultBorder" subtitleClass="max-w-[60ch]" approachData={{ ...s.head, data: s.items }}>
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

const Index = ({ data }: { data: CyberPageData }) => (
  <>
    <BannerMain bannerData={data.hero} desktopOverlay />
    {data.sections.map((s) => (
      <Block key={s.id} s={s} />
    ))}
    <EnquiryTabs data={enquiry(data)} id={data.cta.id} />
  </>
);

export default Index;
