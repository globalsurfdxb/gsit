import SectionHeader from "@/app/components/common/Heading/SectionHeader";

export interface CameraRangeData {
  tag: string;
  heading: string;
  highlightLast: number;
  subhead: string;
  types: { title: string; description: string }[];
  detail: {
    title: string;
    description: string;
    levels: { value: string; title: string; description: string }[];
  };
}

// "Camera range": the camera types we use, then the IEC 62676-4 detail levels (px/m) we design each view to.
export default function CameraRange({ data }: { data: CameraRangeData }) {
  const { detail } = data;
  const steps = detail.levels.length;

  return (
    <section className="bg-white py-82 rounded-2xl">
      <div className="container">
        <SectionHeader data={data} variant="subtitle" subtitleClass="max-w-[90ch]" />

        {/* Camera types */}
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6 border-b border-[#D3D3D3] pb-6 md:grid-cols-3 lg:mt-12 lg:pb-5 xl:grid-cols-6 2xl:mt-16">
          {data.types.map((t) => (
            <li key={t.title} className="lg:px-3.5">
              <h3 className="text-24 font-medium tracking-[-3%] text-primary">{t.title}</h3>
              <p className="mt-2 max-w-[22ch] text-18 text-paragraph lg:mt-3">{t.description}</p>
            </li>
          ))}
        </ul>

        {/* Detail levels */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:mt-8 xl:grid-cols-[1fr_2.2fr] xl:gap-16 2xl:gap-28">
          <div>
            <h3 className="text-24 font-medium tracking-[-3%] text-primary">{detail.title}</h3>
            <p className="mt-3 max-w-[52ch] text-18 text-paragraph lg:mt-4">{detail.description}</p>
          </div>

          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 2xl:gap-5">
            {detail.levels.map((l, i) => (
              <li
                key={l.title}
                className="flex flex-col rounded-2xl bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-5 shadow-[0_0_12px_0_#0000000a] 2xl:p-6"
              >
                <p className="text-16 text-primary">{l.value}</p>
                <h4 className="mt-1 text-24 font-medium tracking-[-3%] text-primary">{l.title}</h4>
                <p className="mt-1 text-16 text-paragraph">{l.description}</p>

                {/* Detail meter: more of the bar fills as the level rises */}
                <div className="mt-auto flex w-14 gap-0.5 pt-4" aria-hidden>
                  {Array.from({ length: steps }, (_, s) => (
                    <span key={s} className={`h-0.5 flex-1 ${s <= i ? "bg-primary" : "bg-[#D3D3D3]"}`} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
