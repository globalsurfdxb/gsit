import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BriefcaseBusiness, Clock, Mail, MapPin } from "lucide-react";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import CustomButton from "@/app/components/common/CustomButton";
import { jobTypeParts, type PublicCareer } from "@/app/lib/careers";
import { heroData, noRoleData, openingsData, openingsHeading, whyData } from "./data";

const ARROW = "/assets/images/icons/fullarrow.svg";

// Careers listing: hero, published openings, a "no role fits" email prompt, then why GS IT.
const Index = ({ careers }: { careers: PublicCareer[] }) => (
  <>
    {/* Hero: text on the left, team photo fading in from the right */}
    <section className="relative overflow-hidden rounded-2xl bg-white">
      <div className="relative aspect-[16/10] w-full md:absolute md:inset-y-0 md:right-0 md:aspect-auto md:w-[62%]">
        <Image src={heroData.image} alt={heroData.imageAlt} fill fetchPriority="high" sizes="(min-width: 768px) 62vw, 100vw" className="object-cover object-right" />
        <div className="absolute inset-0 bg-linear-to-t from-white via-white/10 to-transparent md:bg-linear-to-r md:from-white md:via-white/40 md:via-35% md:to-transparent md:to-70%" />
      </div>
      <div className="container relative">
        <div className="pb-10 md:py-[120px] 2xl:py-[152px] md:max-w-[52%]">
          <SectionTag text={heroData.tag} />
          <div className="mt-4 md:mt-6.5">
            <HeadingTag as="h1" text={heroData.heading} highlightLast={heroData.highlightLast} />
          </div>
          <p className="mt-4 2xl:mt-6 text-18 text-paragraph max-w-[60ch]">{heroData.description}</p>
          <div className="pt-6 md:pt-10">
            <CustomButton text={heroData.cta} href={heroData.ctaHref} dark hoverScroll icon={ARROW} />
          </div>
        </div>
      </div>
    </section>

    {/* Openings */}
    <section id="open-roles" className="scroll-mt-4 rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader
          data={{ tag: openingsData.tag, subhead: openingsData.subhead, ...openingsHeading(careers.length) }}
          variant="subtitleBorder"
          subtitleClass="max-w-[110ch]"
        />

        {careers.length > 0 ? (
          <ul className="grid grid-cols-1 gap-x-10 gap-y-2 pt-52 md:grid-cols-2  ">
            {careers.map((job) => (
              <li key={job.slug}>
                <Link
                  href={`/careers/${job.slug}`}
                  className="group flex h-full flex-col border-b border-transparent px-0 py-5 transition-colors duration-300 hover:border-primary md:px-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-24-medium text-paragraph transition-colors duration-300 group-hover:text-primary">{job.title}</h3>
                    <span className="relative flex size-9 shrink-0 items-center justify-center rounded-md text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                      <ArrowRight className="size-5 transition-opacity duration-300 group-hover:opacity-0" strokeWidth={1.5} aria-hidden />
                      <ArrowUpRight className="absolute size-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" strokeWidth={1.5} aria-hidden />
                    </span>
                  </div>
                  <JobMeta jobType={job.jobType} location={job.location} />
                  {job.description && <p className="mt-4 text-18 text-paragraph">{job.description}</p>}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="pt-8 text-18 text-paragraph">{openingsData.emptyText}</p>
        )}

        <div className="mt-52 flex flex-col gap-5 rounded-2xl bg-bgF5F9FC p-5 md:flex-row md:items-center md:justify-between   lg:p-6">
          <div>
            <h3 className="text-24-medium text-primary">{noRoleData.title}</h3>
            <p className="mt-3 text-18 text-paragraph">{noRoleData.description}</p>
          </div>
          {/* Plain link: CustomButton capitalises its first letter, which would change the address */}
          <a
            href={`mailto:${noRoleData.email}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-[50px] border border-primary bg-primary px-8 py-3 text-18 !leading-[1.445] text-white transition-colors duration-300 hover:bg-[#152d7a] md:w-fit md:py-4"
          >
            <Mail className="size-5 shrink-0" strokeWidth={1.5} aria-hidden />
            {noRoleData.email}
          </a>
        </div>
      </div>
    </section>

    {/* Why GS IT */}
    <section className="overflow-hidden rounded-2xl bg-white pt-82">
      <div className="container">
        <SectionHeader data={whyData} variant="subtitleBorder" subtitleClass="max-w-[110ch]" />
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 pt-6 pb-10 lg:grid-cols-4 3xl:grid-cols-[auto_auto_auto_275px] lg:pb-13">
          {whyData.stats.map((stat) => (
            <li key={stat.label}>
              <p className="text-[32px] lg:text-[48px] font-bold leading-none text-primary">
                {stat.value}
                {stat.unit && <span className="ml-2 text-24 font-normal">{stat.unit}</span>}
              </p>
              <p className="mt-3 lg:mt-4 text-18 text-primary">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="relative aspect-[3.44/1] min-h-[220px] w-full">
        <Image src={whyData.image} alt={whyData.imageAlt} fill sizes="100vw" className="object-cover" />
      </div>
    </section>
  </>
);

/** "Full-time · Dubai" on cards; every part of the job type (Full-time · Permanent · location) when `all`. */
export function JobMeta({ jobType, location, all = false, className = "text-16" }: { jobType: string; location: string; all?: boolean; className?: string }) {
  const [first, ...more] = jobTypeParts(jobType);
  const items = [
    first && { icon: Clock, text: first },
    ...(all ? more.map((text) => ({ icon: BriefcaseBusiness, text })) : []),
    location && { icon: MapPin, text: location },
  ].filter(Boolean) as { icon: typeof Clock; text: string }[];
  if (items.length === 0) return null;
  return (
    <ul className={`mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-paragraph ${className}`}>
      {items.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-center gap-2">
          <Icon className="size-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden />
          {text}
        </li>
      ))}
    </ul>
  );
}

export default Index;
