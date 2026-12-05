export interface CablingStep {
  title: string;
  description: string;
}

export default function CablingStepCards({ steps }: { steps: CablingStep[] }) {
  return (
    <div className="mt-[52px] grid gap-8 sm:grid-cols-2 xl:grid-cols-5 xl:gap-[30px]">
      {steps.map((step, index) => (
        <article key={step.title} className="flex flex-col gap-5">
          <div className="flex flex-col gap-6">
            <p className="text-[62px] font-bold leading-none text-[#DAE7F0]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="text-[24px] font-medium leading-[36px] text-primary">
              {step.title}
            </h3>
          </div>
          <p className="text-[18px] leading-[26px] text-[#A9A9A9]">
            {step.description}
          </p>
        </article>
      ))}
    </div>
  );
}
