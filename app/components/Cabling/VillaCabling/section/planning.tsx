import CustomButton from "@/app/components/common/CustomButton";
import SectionHeader from "@/app/components/common/Heading/SectionHeader";
import Image from "next/image";
import { Check } from "lucide-react";
import { villaCablingData } from "../data";

 export default function PlanningSection() {
  const data = villaCablingData.planning;
  return (
    <section id="planning" className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader
          data={data.header}
          variant="default"
          subtitleClass="max-w-[539px]"
          className="lg:[&_h2]:!text-[56px] lg:[&_h2]:!leading-[60px] lg:[&_h2]:!tracking-[-0.56px]"
        />
        <div className="mt-52 grid gap-6 xl:grid-cols-2 xl:gap-[42px]">
          {data.plans.map((plan) => (
            <article
              key={plan.name}
              className="flex min-h-[476px] flex-col rounded-2xl border-4 border-white bg-[linear-gradient(to_bottom,#eceffc_0%,#fff_100%)] p-6 shadow-[0_16px_32px_rgba(17,74,159,0.12)]"
            >
              <div className="flex flex-1 flex-col justify-between gap-8">
                <div>
                  <p className="text-[18px] font-medium leading-[32px] tracking-[-0.03em] text-paragraph">
                    {plan.name}
                  </p>
                  <h3 className="text-[24px] font-medium leading-[36px] tracking-[-0.03em] text-primary">
                    {plan.stage}
                  </h3>
                  <p className="text-[18px] leading-[26px] text-paragraph">
                    {plan.note}
                  </p>
                  <div className="my-6 h-px w-full bg-[#D3D3D3]" />
                  <p className="mb-6 text-[18px] uppercase leading-[26px] text-primary">
                    {plan.sectionLabel}
                  </p>
                  <ul className="grid gap-5 sm:grid-cols-3 sm:gap-6">
                    {plan.steps.map((step) => (
                      <li
                        key={step}
                        className="flex flex-col items-start gap-4 text-[18px] font-medium leading-[32px] tracking-[-0.03em] text-primary"
                      >
                        <span className="grid size-[42px] shrink-0 place-items-center rounded-md bg-white">
                          <Check
                            aria-hidden="true"
                            className="size-5 text-primary"
                            strokeWidth={1.5}
                          />
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <CustomButton
                  text={plan.button}
                  href="#request"
                  icon="/assets/images/icons/fullarrow.svg"
                  bgButton="bg-white"
                  dark={false}
                  className="!px-8 !py-2"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}