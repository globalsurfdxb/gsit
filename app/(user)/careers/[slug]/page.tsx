import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import Detail from "@/app/components/Careers/Detail";
import { seo as careersSeo } from "@/app/components/Careers/data";
import { getCareerPage, jobTypeParts } from "@/app/lib/careers";
import { canonicalUrl } from "@/app/components/common/site";

type PageProps = { params: Promise<{ slug: string }> };

// SEO comes from the job's admin SEO fields, falling back to its title and description.
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const job = await getCareerPage(slug);
  if (!job) return {};

  const s = job.seo;
  const title = s.metaTitle || `${job.title} Job in Dubai | GS IT Careers`;
  const description = s.metaDescription || job.description || job.summary.slice(0, 160);
  const url = `${careersSeo.url}/${job.slug}`;
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl(url) },
    // A closed role keeps its page for old links, but drops out of search results.
    robots: job.closed ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      siteName: "GS IT",
      url,
      title: s.ogTitle || title,
      description: s.ogDescription || description,
      images: [s.ogImage || careersSeo.image],
    },
    twitter: {
      card: "summary_large_image",
      title: s.twitterTitle || title,
      description: s.twitterDescription || description,
      images: s.twitterImage ? [s.twitterImage] : undefined,
    },
  };
}

// "Full-time" -> FULL_TIME, the values Google's job listings understand.
const EMPLOYMENT_TYPES: Record<string, string> = {
  "full time": "FULL_TIME",
  "part time": "PART_TIME",
  contract: "CONTRACTOR",
  temporary: "TEMPORARY",
  internship: "INTERN",
};

export default async function Page({ params }: PageProps) {
  await connection();
  const { slug } = await params;
  const job = await getCareerPage(slug);
  if (!job) notFound();

  const employmentType = jobTypeParts(job.jobType)
    .map((part) => EMPLOYMENT_TYPES[part.toLowerCase().replace(/-/g, " ")])
    .filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: [job.description, job.summary, ...job.responsibilities].filter(Boolean).join("\n"),
    datePosted: job.createdAt.slice(0, 10),
    employmentType: employmentType.length ? employmentType : undefined,
    hiringOrganization: { "@type": "Organization", name: "GS IT", sameAs: "https://www.gs-it.ae" },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: job.location || undefined,
        addressLocality: "Dubai",
        addressCountry: "AE",
      },
    },
    url: `${careersSeo.url}/${job.slug}`,
  };

  return (
    <>
      {/* No JobPosting for a closed role: Google treats a listed posting as open. */}
      {!job.closed && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      )}
      <Detail job={job} />
    </>
  );
}
