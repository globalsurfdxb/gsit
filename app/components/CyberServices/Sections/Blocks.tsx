import IconCardGrid from "@/app/components/common/IconCardGrid";
import NumberBox from "@/app/components/common/Numbox/NumberBox";
import RelatedCards from "@/app/components/common/Sections/RelatedCards";
import FaqSection from "@/app/components/common/Faq/FaqSection";
import EnquiryTabs from "@/app/components/common/Sections/EnquiryTabs";
import type { EnquiryTabsData } from "@/app/components/common/Sections/enquiry";
import WhyLead from "@/app/components/common/Sections/Solution/WhyLead";
import { Linked } from "@/app/components/common/TextLinks";
import ProcPanel from "./ProcPanel";
import { Note } from "./Band";
import type { CyberPageData, SectionOf } from "../types";

// Shared section wrappers for the cybersecurity service pages. Each page's own Index
// (SocAsAService, XdrSolutions, VulnerabilityManagement, VaptTestingServices,
// IdentityAccessManagement, PrivilegedAccessManagement, SecureRemoteAccess) lays them out in its own order.

// Icon cards; columns 4, iconLeft and tint from the data
export function CardsSection({ data: s }: { data: SectionOf<"cards"> }) {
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
}

// Numbered steps, with an optional note and photo + call-to-action panel under them
export function StepsSection({ data: s }: { data: SectionOf<"steps"> }) {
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
}

// Navy card with a large figure beside four reasons
export function WhySection({ data: s }: { data: SectionOf<"why"> }) {
  return <WhyLead id={s.id} head={s.head} lead={s.lead} items={s.items} />;
}

// Photo beside a call-to-action panel on its own, without a section header
export function ProcSection({ data: s }: { data: SectionOf<"proc"> }) {
  return (
    <section id={s.id} className="scroll-mt-8 rounded-2xl bg-white py-82">
      <div className="container">
        <ProcPanel data={s.proc} flush />
      </div>
    </section>
  );
}

export function RelatedSection({ data: s }: { data: SectionOf<"related"> }) {
  return (
    <div id={s.id} className="scroll-mt-8">
      <RelatedCards variant="defaultBorder" subtitleClass="max-w-[60ch]" data={{ ...s.head, linkLabel: "", items: s.items }} />
    </div>
  );
}

export function FaqBlock({ data: s }: { data: SectionOf<"faq"> }) {
  return (
    <div id={s.id} className="scroll-mt-8">
      <FaqSection variant="defaultBorder" faqHeaderData={s.head} faqData={s.items} />
    </div>
  );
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
    formKey: "cyber_service_enquiry",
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

export function CyberEnquiry({ data }: { data: CyberPageData }) {
  return <EnquiryTabs data={enquiry(data)} id={data.cta.id} />;
}
