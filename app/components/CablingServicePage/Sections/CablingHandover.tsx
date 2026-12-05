import { Check } from "lucide-react";
import SectionHeader, {
  type SectionHeaderData,
} from "@/app/components/common/Heading/SectionHeader";

interface CablingHandoverData {
  header: SectionHeaderData;
  checklist: string[];
  schedule: {
    title: string;
    label: string;
    columns: string[];
    rows: string[][];
    disclaimer: string;
  };
}

export default function CablingHandover({
  data,
}: {
  data: CablingHandoverData;
}) {
  return (
    <section className="overflow-x-clip rounded-2xl bg-white py-82">
      <div className="container grid items-center gap-8 xl:grid-cols-2 xl:gap-[70px]">
        <div className="flex flex-col gap-8 3xl:gap-[42px]">
          <SectionHeader
            data={data.header}
            variant="subtitle"
            subtitleClass="max-w-[799px]"
            subtitleTextClass="!text-[14px] !font-medium !leading-[24px] tracking-[-0.01em] md:!text-[16px] md:!leading-[28px] 3xl:!text-[18px] 3xl:!leading-[32px] 3xl:tracking-[-0.03em]"
          />
          <ul className="grid w-full max-w-[706px] gap-x-6 gap-y-4 sm:grid-cols-2 md:gap-x-8 md:gap-y-5 3xl:gap-x-[52px] 3xl:gap-y-6">
            {data.checklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[14px] font-medium leading-[24px] tracking-[-0.01em] text-paragraph md:text-[16px] md:leading-[28px] 3xl:text-[18px] 3xl:leading-[32px] 3xl:tracking-[-0.03em]"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-primary text-white md:size-6"
                >
                  <Check className="size-2.5 md:size-3" strokeWidth={3} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* <div className="group relative mx-auto w-full max-w-[770px] 3xl:aspect-[769.5/557.5]">
          <div
            aria-hidden="true"
            className="absolute bottom-[clamp(16px,3.7vw,28px)] left-[0.37%] top-0 w-[96.77%] rotate-[-0.4deg] rounded-[20px] border-4 border-white bg-[#D2E3FB] shadow-[0_8px_12px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-in-out group-hover:-translate-x-1 group-hover:-translate-y-0.5 3xl:bottom-auto 3xl:h-[94.89%]"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-[clamp(10px,2.6vw,20px)] left-[1.62%] top-[clamp(4px,0.4vw,7px)] w-[97.58%] rotate-[0.2deg] rounded-[20px] border-4 border-white bg-[#EEF5FF] shadow-[0_8px_12px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-in-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 3xl:bottom-auto 3xl:h-[96.47%] 3xl:top-[1.32%]"
          />
          <article className="relative z-10 ml-[3.64%] mt-[1.765%] w-[98.47%] rounded-[20px] border-4 border-white bg-white p-4 shadow-[0_8px_12px_rgba(0,0,0,0.12)] transition-[transform,box-shadow] duration-500 ease-in-out group-hover:-translate-y-1 group-hover:shadow-[0_14px_20px_rgba(0,0,0,0.16)] sm:p-5 3xl:absolute 3xl:left-[3.64%] 3xl:top-[1.765%] 3xl:ml-0 3xl:mt-0 3xl:h-[98.24%] 3xl:w-[98.47%] 3xl:rotate-[0.31deg] 3xl:group-hover:rotate-0 3xl:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="py-2 text-[13px] font-medium leading-[20px] tracking-[-0.02em] text-primary sm:text-[14px] md:py-[10px] md:text-[16px] md:leading-[26px] 3xl:py-[10px] 3xl:text-[18px] 3xl:leading-[32px] 3xl:tracking-[-0.03em]">{data.schedule.title}</p>
              <p className="whitespace-nowrap text-[12px] font-medium leading-[20px] text-primary sm:text-[13px] md:text-[14px] md:leading-[26px] 3xl:text-[18px] 3xl:leading-[32px] 3xl:tracking-[-0.03em]">{data.schedule.label}</p>
            </div>
            <div className="mt-4 overflow-x-auto 3xl:mt-6">
              <table className="w-full table-auto border-collapse text-left text-[12px] font-medium leading-[20px] tracking-[-0.01em] text-paragraph md:text-[14px] md:leading-[24px] 3xl:text-[18px] 3xl:leading-[32px] 3xl:tracking-[-0.03em]">
                <thead>
                  <tr>
                    {data.schedule.columns.map((column) => (
                      <th key={column} className="whitespace-nowrap border-b border-[#E5E7EB] px-1.5 py-2 font-medium text-primary sm:px-2 md:px-3 md:py-3 3xl:px-4">{column}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.schedule.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) => (
                        <td key={`${row[0]}-${index}`} className="h-[56px] border-b border-[#E5E7EB] px-1.5 sm:px-2 md:h-[64px] md:px-3 3xl:h-[72px] 3xl:px-4">
                          {index === 4 ? <span className="whitespace-nowrap rounded-full bg-[#E8F9EF] px-1.5 py-0.5 text-[#198754] sm:px-2 md:py-1">{cell}</span> : cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[12px] leading-[20px] text-primary md:text-[14px] md:leading-[22px] 3xl:mt-6 3xl:text-[18px] 3xl:leading-[26px]">{data.schedule.disclaimer}</p>
          </article>
        </div> */}
        <div className="group relative mx-auto w-full min-w-0 max-w-[770px] px-3 py-5 sm:px-4 sm:py-6">
          <div className="relative">
            {/* back layer 2 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-1.5 -translate-y-1.5 -rotate-[1deg] rounded-[20px] border-4 border-white bg-[#D2E3FB] shadow-[0_8px_12px_rgba(0,0,0,0.10)] transition-transform duration-500 ease-out motion-reduce:transition-none sm:-translate-x-3 sm:-translate-y-3 sm:-rotate-[1.5deg] md:-translate-x-4 md:-translate-y-4 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:-rotate-[0.5deg] sm:group-hover:-translate-x-1.5 sm:group-hover:-translate-y-1.5 md:group-hover:-translate-x-2 md:group-hover:-translate-y-2"
            />
            {/* back layer 1 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-0.5 -translate-y-0.5 -rotate-[0.5deg] rounded-[20px] border-4 border-white bg-[#EEF5FF] shadow-[0_8px_12px_rgba(0,0,0,0.10)] transition-transform duration-500 ease-out motion-reduce:transition-none sm:-translate-x-1.5 sm:-translate-y-1.5 md:-translate-x-2 md:-translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:rotate-0 md:group-hover:-translate-x-1 md:group-hover:-translate-y-1"
            />

            {/* front card */}
            <article className="relative z-10 min-w-0 rotate-[0.5deg] rounded-[20px] border-4 border-white bg-white p-3 shadow-[0_8px_16px_rgba(0,0,0,0.12)] transition-[transform,box-shadow] duration-500 ease-out will-change-transform motion-reduce:transition-none sm:rotate-[1.5deg] sm:p-5 md:rotate-[2deg] 3xl:p-6 group-hover:-translate-y-1 group-hover:rotate-0 group-hover:shadow-[0_16px_28px_rgba(0,0,0,0.16)]">
              <div className="flex items-center justify-between gap-2 sm:gap-3">
                <p className="py-2 text-[12px] font-medium leading-[18px] tracking-[-0.02em] text-primary sm:text-[14px] sm:leading-[20px] md:py-[10px] md:text-[16px] md:leading-[26px] 3xl:text-[18px] 3xl:leading-[32px] 3xl:tracking-[-0.03em]">
                  {data.schedule.title}
                </p>
                <p className="shrink-0 whitespace-nowrap text-[11px] font-medium leading-[18px] text-primary sm:text-[13px] md:text-[14px] md:leading-[26px] 3xl:text-[18px] 3xl:leading-[32px] 3xl:tracking-[-0.03em]">
                  {data.schedule.label}
                </p>
              </div>

              {/* bordered table box */}
              <div className="mt-3 max-w-full overflow-x-auto rounded-xl border border-[#E5E7EB] md:mt-4 3xl:mt-6">
                <table className="w-full table-auto border-collapse text-left text-[11px] font-medium leading-[16px] tracking-[-0.01em] text-paragraph sm:text-[12px] sm:leading-[20px] md:min-w-[460px] md:text-[14px] md:leading-[24px] 3xl:text-[18px] 3xl:leading-[32px] 3xl:tracking-[-0.03em]">
                  <thead>
                    <tr>
                      {data.schedule.columns.map((column) => (
                        <th
                          key={column}
                          className="border-b border-[#E5E7EB] px-1.5 py-2 font-medium text-primary sm:px-2 sm:py-2.5 md:whitespace-nowrap md:px-3 md:py-3 3xl:px-4"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="[&_tr:last-child_td]:border-b-0">
                    {data.schedule.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, index) => (
                          <td
                            key={`${row[0]}-${index}`}
                            className="h-[48px] border-b border-[#E5E7EB] px-1.5 sm:h-[52px] sm:px-2 md:h-[64px] md:whitespace-nowrap md:px-3 3xl:h-[72px] 3xl:px-4"
                          >
                            {index === row.length - 1 ? (
                              <span className="inline-block rounded-full bg-[#E8F9EF] px-2 py-0.5 text-[#198754] sm:px-3 sm:py-1 md:px-4 md:py-1.5">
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

              <p className="mt-3 text-[11px] leading-[16px] text-primary sm:mt-4 sm:text-[12px] sm:leading-[20px] md:text-[14px] md:leading-[22px] 3xl:mt-6 3xl:text-[18px] 3xl:leading-[26px]">
                {data.schedule.disclaimer}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
