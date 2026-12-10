import Link from "next/link";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import RequestForm from "./RequestForm";
import type { RequestPageData } from "./data";

// Layout for the Yealink quote and demo pages: breadcrumb, heading, the request form and a "Prefer to talk?" line.
// Links can pass ?product=Yealink%20<model> to open the form with that model ticked.
export default function RequestPage({ data }: { data: RequestPageData }) {
  const { contact } = data;
  return (
    <section className="rounded-2xl bg-white">
      {/* grid-cols-1 (minmax(0,1fr)): wide form content must not stretch the column past the screen */}
      <div className="container grid max-w-[980px] grid-cols-1 gap-5 py-[26px] lg:py-[50px] 3xl:py-[82px]">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[14px] text-paragraph">
          {data.crumbs.map((c, i) => (
            <span key={c.label} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {c.href ? (
                <Link href={c.href} className="text-primary hover:underline">
                  {c.label}
                </Link>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <SectionTag text={data.tag} />
        <HeadingTag as="h1" text={data.heading} highlightLast={data.highlightLast} className="text-heading md:!whitespace-pre-line" titlebrake="hidden" />
        <p className="text-18 text-paragraph">{data.description}</p>

        <div className="mt-4">
          <RequestForm data={data.form} />
        </div>

        <p className="text-[15px] text-paragraph">
          Prefer to talk? Call{" "}
          <a href={contact.phone.href} className="text-primary hover:underline">
            {contact.phone.text}
          </a>{" "}
          or email{" "}
          <a href={contact.email.href} className="text-primary hover:underline">
            {contact.email.text}
          </a>
          , {contact.hours}.
        </p>
      </div>
    </section>
  );
}
