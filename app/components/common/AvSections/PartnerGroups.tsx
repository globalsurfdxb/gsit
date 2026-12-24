/* eslint-disable @next/next/no-img-element */
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import LucideIcon from "@/app/components/common/LucideIcon";

export interface PartnerGroupsData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  // Brands without a logo file render as a text wordmark
  groups: { title: string; brands: { name: string; logo?: string }[] }[];
  // Optional "Certified Engineers" band under the groups: badge images with their names
  certs?: { title: string; text: string; items: { name: string; image: string }[] };
  // Optional row of credential cards under the groups: icon (lucide name or design SVG markup), title and text
  creds?: { icon: string; title: string; text: string }[];
}

interface Props {
  data: PartnerGroupsData;
  variant: "default" | "defaultBorder" | "subtitle" | "subtitleBorder";
  subtitleClass?: string;
  // Every logo in the same fixed box, scaled to fit (best with logo files trimmed to their drawing)
  uniformLogos?: boolean;
}

export default function PartnerGroups({ data, variant, subtitleClass, uniformLogos = false }: Props) {
  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant={variant} subtitleClass={subtitleClass} />

        <div className="mt-52 grid gap-6 lg:grid-cols-2">
          {data.groups.map((g) => (
            <div key={g.title} className="rounded-2xl border border-[#D3D3D3] px-5 pb-5 pt-7">
              <h3 className="mb-7 text-18 text-primary">{g.title}</h3>
              <div className="grid grid-cols-3 items-center gap-x-3 gap-y-4 sm:grid-cols-4">
                {g.brands.map((b) => (
                  <div key={b.name} className="grid h-16 place-items-center text-center">
                    {b.logo ? (
                      <img
                        src={b.logo}
                        alt={b.name}
                        loading="lazy"
                        className={
                          uniformLogos
                            ? "h-9 w-[80%] max-w-[120px] object-contain lg:h-10"
                            : "h-auto max-h-8 w-auto max-w-[80%] object-contain lg:max-h-10"
                        }
                      />
                    ) : (
                      <span className="text-[17px] font-medium tracking-[-0.02em] text-paragraph">{b.name}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {data.creds && (
          <ul className="mt-6 grid gap-3 md:grid-cols-2 md:gap-5 xl:grid-cols-4">
            {data.creds.map((c) => (
              <li key={c.title} className="flex gap-3.5 rounded-[14px] bg-[#F6F6F6] p-4 md:block md:p-[22px]">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#EEF5FF] text-primary md:mb-4">
                  <LucideIcon name={c.icon} className="size-5" strokeWidth={1.6} />
                </span>
                <div>
                  <h3 className="mb-1.5 text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-primary">{c.title}</h3>
                  <p className="text-[15px] leading-[1.55] text-paragraph">{c.text}</p>
                </div>
              </li>
            ))}
          </ul>
        )}

        {data.certs && (
          <div className="mt-6 grid gap-6 rounded-2xl bg-[#F6F6F6] p-5 md:p-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center">
            <div>
              <h3 className="text-24 font-medium tracking-[-0.03em] text-primary">{data.certs.title}</h3>
              <p className="mt-2 text-18 text-paragraph">{data.certs.text}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {data.certs.items.map((c) => (
                <div key={c.name} className="flex flex-col items-center gap-2 text-center">
                  <div className="grid size-20 place-items-center rounded-xl bg-white p-2">
                    <img src={c.image} alt={`${c.name} badge`} loading="lazy" className="max-h-full max-w-full object-contain" />
                  </div>
                  <span className="text-[15px] leading-[1.4] text-paragraph">{c.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
