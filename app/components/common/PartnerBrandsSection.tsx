import Image from "next/image";
import SectionTag from "@/app/components/common/SectionTag";
import HeadingTag from "@/app/components/common/HeadingTag";
import CertificationsStrip from "@/app/components/common/CertificationsStrip";

export interface BrandLogo {
  logo: string;
  alt: string;
}

export interface BrandGroup {
  title: string;
  logos: BrandLogo[];
}

export interface PartnerBrandsData {
  tag: string;
  heading: string;
  highlightLast: number;
  aside: {
    logo: string;
    logoAlt: string;
    text: string;
  };
  groups: BrandGroup[];
  certTitle: string;
  certifications: BrandLogo[];
}

interface PartnerBrandsProps {
  data: PartnerBrandsData;
}

export default function PartnerBrandsSection({ data }: PartnerBrandsProps) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        {/* Header */}
        <SectionTag text={data.tag} />
        <div className="pt-4 xl:pt-6.5 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <div className="pt-4 xl:pt-6.5">
              <HeadingTag
                as="h2"
                text={data.heading}
                highlightLast={data.highlightLast}
              />
            </div>
          </div>

          <div className="border-l-2 border-primary pl-5 lg:max-w-[40%] 3xl:max-w-[560px] lg:pl-6 lg:pt-6 lg:pb-6">
            <Image
              src={data.aside.logo}
              alt={data.aside.logoAlt}
              width={160}
              height={48}
              className="h-auto max-h-10 w-auto object-contain object-left lg:max-h-12"
            />
            <p className="mt-4 text-18 text-paragraph">{data.aside.text}</p>
          </div>
        </div>

        {/* Brand groups */}
        <div className="mt-52 2xl:pt-[14px] grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-6 3xl:gap-7.5">
          {data.groups.map((group, i) => (
            <div
              key={i}
              className="rounded-2xl border border-[#e5e5e5] bg-white p-5 lg:p-6"
            >
              <h3 className="text-primary text-24 font-normal tracking-[-3%]">
                {group.title}
              </h3>

              <div className="mt-2 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-4 lg:mt-10.5 lg:gap-y-8">
                {group.logos.map((logo, j) => (
                  <div
                    key={j}
                    className="flex h-12 items-center justify-center lg:h-[64px]"
                  >
                    <Image
                      src={logo.logo}
                      alt={logo.alt}
                      width={140}
                      height={56}
                      className="  object-contain "
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <CertificationsStrip title={data.certTitle} certifications={data.certifications} />
      </div>
    </section>
  );
}
