import SectionTag from "@/app/components/common/Heading/SectionTag";
import HeadingTag from "@/app/components/common/Heading/HeadingTag";

interface WifiHandoverData {
  tag: string;
  heading: string;
  highlightLast: number;
  paragraphs: readonly string[];
  callout: { lead: string; text: string };
  schedule: {
    ariaLabel: string;
    title: string;
    label: string;
    columns: readonly string[];
    rows: readonly (readonly string[])[];
    disclaimer: string;
  };
}

const sheet = "col-start-1 row-start-1 w-full max-w-[674px] rounded-[20px] border-4 border-white";

/**
 * "Know Which Cable Serves Which Access Point" (Figma 57:2016) — copy on the left,
 * three stacked schedule sheets on the right (4.74° / 2.51° / -0.62°).
 */
export default function WifiHandover({ data }: { data: WifiHandoverData }) {
  return (
    <section id="handover" className="overflow-x-clip rounded-2xl bg-white py-82">
      <div className="container grid items-center gap-8 xl:grid-cols-[minmax(0,859fr)_minmax(0,760fr)] xl:gap-8">
        {/* Copy */}
        <div className="flex min-w-0 flex-col gap-6 xl:gap-[42px]">
          <div className="flex flex-col gap-4 xl:gap-6">
            <SectionTag text={data.tag} />
            <HeadingTag as="h2" text={data.heading} highlightLast={data.highlightLast} />
          </div>
          <div className="flex max-w-[859px] flex-col gap-4 text-18 text-paragraph">
            {data.paragraphs.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          <p className="max-w-[859px] border-l-2 border-primary px-4 py-2 text-18 text-primary">
            <b className="font-bold">{data.callout.lead}</b> {data.callout.text}
          </p>
        </div>

        {/* Stacked schedule sheets */}
        <figure
          aria-label={data.schedule.ariaLabel}
          className="grid min-w-0 justify-items-center overflow-hidden px-1.5 py-5 sm:overflow-visible sm:px-2.5 sm:py-[30px]"
        >
          <div
            aria-hidden="true"
            className={`${sheet} rotate-[4.74deg] bg-[#D0E3FF] drop-shadow-[0_8px_12px_rgba(0,0,0,0.12)]`}
          />
          <div
            aria-hidden="true"
            className={`${sheet} rotate-[2.51deg] bg-[#EEF5FF] drop-shadow-[0_8px_12px_rgba(0,0,0,0.12)]`}
          />
          <div
            className={`${sheet} relative flex min-w-0 -rotate-[0.62deg] flex-col gap-4 bg-white/90 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.12)] sm:gap-6 sm:p-5 2xl:p-6`}
          >
            <div className="flex items-center justify-between gap-3 pb-[11px] pt-2.5 text-primary">
              <b className="text-[16px] font-medium leading-[1.5] tracking-[-0.03em] sm:text-[20px] 2xl:text-[24px] 2xl:leading-9">
                {data.schedule.title}
              </b>
              <span className="shrink-0 text-[14px] font-medium leading-8 tracking-[-0.03em] 2xl:text-[18px]">
                {data.schedule.label}
              </span>
            </div>

            <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
              <table className="w-full min-w-[460px] border-collapse text-left">
                <thead>
                  <tr>
                    {data.schedule.columns.map((column) => (
                      <th
                        key={column}
                        className="whitespace-nowrap border-b border-[#E5E7EB] px-2 py-2.5 text-[14px] font-normal leading-[26px] text-primary 2xl:px-4 2xl:py-3 2xl:text-[16px]"
                      >
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="[&_tr:last-child_td]:border-b-0 [&_tr:nth-child(2)_td]:text-[#1D2939]">
                  {data.schedule.rows.map((row) => (
                    <tr key={row[1]}>
                      {row.map((cell, index) => (
                        <td
                          key={`${row[1]}-${index}`}
                          className={`h-[60px] border-b border-[#E5E7EB] px-2 text-[13px] font-medium leading-5 text-paragraph 2xl:h-[72px] 2xl:px-6 2xl:text-[14px] ${
                            index === 0 ? "min-w-20" : "whitespace-nowrap"
                          }`}
                        >
                          {index === row.length - 1 ? (
                            <span className="inline-block rounded-[80px] bg-[#E8F9EF] px-2 py-1 text-[14px] font-normal leading-none text-[#015F2C]">
                              {cell}
                            </span>
                          ) : (
                            cell
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <figcaption className="text-[12px] font-medium leading-5 tracking-[-0.03em] text-primary sm:text-[14px] sm:leading-8">
              {data.schedule.disclaimer}
            </figcaption>
          </div>
        </figure>
      </div>
    </section>
  );
}
