import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import SectionTag from "@/app/components/common/SectionTag";
import CustomButton from "@/app/components/common/CustomButton";
import { jobTypeParts, type PublicCareer } from "@/app/lib/careers";
import { JobMeta } from "./Index";
import ApplyForm from "./ApplyForm";
import { applyData, CAREERS_EMAIL, closedData, detailData } from "./data";

import { toTitleCase } from "@/app/components/common/titleCase";
const blockCls = "border-b border-[#D3D3D3] py-6 lg:py-8";
const headingCls = "text-24-medium text-primary";

// One job: the description on the left, the application form on the right (below on mobile).
const Detail = ({ job }: { job: PublicCareer }) => {
  const note = job.note || detailData.defaultNote;
  return (
    <section className="relative overflow-hidden rounded-2xl bg-white py-82">
      {/* Background: light Dubai skyline illustration, anchored bottom-right behind the form */}
      <Image
        src={detailData.backgroundImage}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover object-right-bottom"
      />

      <div className="container relative grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,547px)] xl:gap-[120px]">
        <article>
          <div >
            <Link href="/careers" className="mb-6 inline-flex items-center gap-2 text-16 text-paragraph transition-colors hover:text-primary">
              <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden />
              {detailData.backLabel}
            </Link>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <SectionTag text={detailData.tag} />
            {job.closed && (
              <span className="rounded-full bg-red-50 px-3 py-1 text-[14px] font-medium text-red-700">{closedData.badge}</span>
            )}
          </div>
          <h1 className="mt-4 md:mt-6.5 text-heading text-primary">{job.title}</h1>
          <div className="border-b border-[#D3D3D3] pb-6 lg:pb-8">
            <JobMeta jobType={job.jobType} location={job.location} all className="text-18" />
          </div>

          {job.description && (
            <div className={blockCls}>
              <h2 className={headingCls}>{toTitleCase(detailData.descriptionHeading)}</h2>
              <p className="mt-4 text-18 text-paragraph whitespace-pre-line">{job.description}</p>
            </div>
          )}

          {job.summary && (
            <div className={blockCls}>
              <h2 className={headingCls}>{toTitleCase(detailData.summaryHeading)}</h2>
              <p className="mt-4 text-18 text-paragraph whitespace-pre-line">{job.summary}</p>
            </div>
          )}

          {job.responsibilities.length > 0 && (
            <div className="py-6 lg:py-8">
              <h2 className={headingCls}>{toTitleCase(detailData.responsibilitiesHeading)}</h2>
              <ul className="mt-5 flex flex-col gap-4">
                {job.responsibilities.map((item, index) => (
                  <li key={`${index}-${item}`} className="flex gap-4 text-18 text-paragraph">
                    <span aria-hidden className="mt-[0.6em] size-2.5 shrink-0 bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <p className="mt-4 rounded-2xl bg-bgF5F9FC px-6 py-6 text-18 text-primary">{note}</p>
        </article>

        {/* Application card, kept in view while the description scrolls */}
        <aside id="apply" className="scroll-mt-4 lg:sticky   lg:self-start">
          <div className="rounded-2xl border border-white bg-white/41 p-5 shadow-[0_8px_40px_rgba(21,45,122,0.08)] backdrop-blur-md md:p-6">
            <dl className="grid grid-cols-2 gap-4 border-b border-[#E5E5E5] pb-5 text-16">
              <div>
                <dt className="text-paragraph/80">{applyData.jobTypeLabel}</dt>
                <dd className="mt-1 text-paragraph">{jobTypeParts(job.jobType).join(", ") || "—"}</dd>
              </div>
              <div>
                <dt className="text-paragraph/80">{applyData.locationLabel}</dt>
                <dd className="mt-1 text-paragraph">{job.location || "—"}</dd>
              </div>
            </dl>
            {job.closed ? (
              <>
                <h2 className="mt-5 text-24-medium text-primary">{toTitleCase(closedData.heading)}</h2>
                <p className="mt-1 text-18 text-paragraph">{closedData.description}</p>
                <div className="mt-6 flex flex-col gap-3">
                  <CustomButton text={closedData.openRolesText} href={closedData.openRolesHref} dark />
                  {/* Plain link: CustomButton capitalises its first letter, which would change the address */}
                  <a
                    href={`mailto:${CAREERS_EMAIL}`}
                    className="inline-flex items-center justify-center gap-2 text-16 text-primary hover:underline"
                  >
                    <Mail className="size-4 shrink-0" strokeWidth={1.5} aria-hidden />
                    {CAREERS_EMAIL}
                  </a>
                </div>
              </>
            ) : (
              <>
                <h2 className="mt-5 text-24-medium text-primary">{toTitleCase(applyData.heading)}</h2>
                <p className="mt-1 text-18 text-paragraph">{applyData.subhead}</p>
                <ApplyForm role={job.title} />
              </>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Detail;
