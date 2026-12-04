import Image from "next/image";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import IconFeatures, { type IconFeature } from "./IconFeatures";

interface TitledItem {
  title: string;
  description: string;
}

export interface BeyondCameraData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  features: IconFeature[];
  aiAddons: { title: string; items: TitledItem[]; note: string };
  // `logo` is optional: without it the brand name is shown as text
  partners: { title: string; items: { name: string; logo?: string }[] };
  platform: { title: string; items: TitledItem[]; note: string };
}

const subTitle = "text-24 font-medium tracking-[-3%] text-primary";

function Outcome({ text, className = "" }: { text: string; className?: string }) {
  return <p className={`border-l-2 border-primary pl-4 text-16 text-primary ${className}`}>{text}</p>;
}

// "Beyond the camera": VMS, recording, analytics and integration, AI add-ons, technology partners
// and how we choose the platform.
export default function BeyondCamera({ data }: { data: BeyondCameraData }) {
  const { aiAddons, partners, platform } = data;

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} subtitleClass="max-w-[66ch]" />

        <IconFeatures items={data.features} className="mt-8 lg:mt-12 2xl:mt-16" />

        {/* AI add-ons */}
        <div className="mt-10 rounded-2xl bg-[#f5f8fc] p-4 lg:mt-14 lg:p-5">
          <p className="text-16 uppercase text-primary">{aiAddons.title}</p>
          <ul className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-4 xl:grid-cols-4">
            {aiAddons.items.map((a) => (
              <li key={a.title} className="rounded-xl bg-white p-4 2xl:p-5">
                <h3 className={subTitle}>{a.title}</h3>
                <p className="mt-2 text-16 text-paragraph lg:mt-3">{a.description}</p>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-16 text-paragraphlte lg:mt-4">{aiAddons.note}</p>
        </div>

        {/* Technology partners */}
        <div className="mt-10 border-b border-[#D3D3D3] pb-8 lg:mt-14 lg:pb-10">
          <h3 className={subTitle}>{partners.title}</h3>
          <ul className="mt-6 grid grid-cols-3 items-center gap-6 md:grid-cols-6 lg:mt-8">
            {partners.items.map((p) => (
              <li key={p.name} className="flex h-10 items-center justify-center">
                {p.logo ? (
                  <Image src={p.logo} alt={p.name} width={140} height={40} className="h-10 w-auto object-contain lg:h-14" />
                ) : (
                  <span className="text-24 font-semibold tracking-[-3%] text-[#333]">{p.name}</span>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* How we choose your platform */}
        <div className="mt-8 lg:mt-12">
          <h3 className={subTitle}>{platform.title}</h3>
          <ul className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3 lg:mt-8 2xl:gap-14">
            {platform.items.map((p) => (
              <li key={p.title}>
                <h4 className={subTitle}>{p.title}</h4>
                <p className="mt-3 max-w-[50ch] text-18 text-paragraph lg:mt-4">{p.description}</p>
              </li>
            ))}
          </ul>
          <Outcome text={platform.note} className="mt-6 py-1 lg:mt-8" />
        </div>
      </div>
    </section>
  );
}
