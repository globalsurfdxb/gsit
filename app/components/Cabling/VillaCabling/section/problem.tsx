import CustomButton from "@/app/components/common/CustomButton";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import { villaCablingData } from "../data";

export default function ProblemsSection() {
  const data = villaCablingData.problems;
  return (
    <section className="rounded-2xl bg-white py-10 xl:py-[82px]">
      <div className="container xl:px-[6.36vw]">
        <SectionHeader
          data={data.header}
          variant="subtitleBorder"
          subtitleClass="max-w-none"
          className="xl:[&_.text-heading]:!text-[56px] xl:[&_.text-heading]:!leading-[60px] xl:[&_.text-heading]:!tracking-[-0.01em]"
        />
        <div className="mt-52 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {data.items.map((item) => (
            <article
              key={item.problem}
              className="flex flex-col rounded-2xl bg-[linear-gradient(256.69deg,#F6F6F6_-142.56%,#FFFFFF_108.03%)] p-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 bg-[#DD0505]"
                  />
                  <p className="text-[18px] font-medium leading-8 tracking-[-0.03em] text-paragraph">
                    The problem
                  </p>
                </div>
                <h3 className="text-[24px] font-medium leading-9 tracking-[-0.03em] text-primary">
                  {item.problem}
                </h3>
              </div>
              <div
                aria-hidden="true"
                className="mt-3 border-t border-[#D3D3D3]"
              />
              <div className="mt-4 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="size-2 shrink-0 bg-[#038925]"
                  />
                  <p className="text-[18px] font-medium leading-8 tracking-[-0.03em] text-paragraph">
                    Our fix
                  </p>
                </div>
                <p className="text-[18px] leading-[26px] text-paragraph">
                  {item.solution}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-52 flex flex-col items-start gap-4 rounded-2xl bg-[#F5F9FC] p-6 lg:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3">
            <h3 className="text-[18px] lg:text-[24px] font-medium leading-[1.45] text-primary">
              {data.prompt}
            </h3>
            <p className="max-w-[100ch] text-[18px] leading-[26px] text-paragraph">
              {data.description}
            </p>
          </div>
          <CustomButton
            text={data.button}
            href="#request"
            icon="/assets/images/icons/fullarrow.svg"
            bgButton="bg-primary"
            dark
            boxShadow="0px 0px 2px 0px #0000000A, 0px 8px 8px 0px #00000014"
            className="shrink-0 md:!border-0 md:!px-8 md:!py-4 [&_.btntext]:!font-medium !lg:w-fit"
          />
        </div>
      </div>
    </section>
  );
}
