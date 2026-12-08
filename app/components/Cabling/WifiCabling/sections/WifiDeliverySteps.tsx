import SectionHeader, { type SectionHeaderData } from "@/app/components/common/Heading/SectionHeader";

interface WifiDeliveryStepsData {
  header: SectionHeaderData;
  steps: readonly { number: string; title: string; description: string }[];
}

/** "From Access-Point Plan to Tested Cabling Handover" — 4 numbered delivery steps. */
export default function WifiDeliverySteps({ data }: { data: WifiDeliveryStepsData }) {
  return (
    <section id="how-it-works" className="rounded-2xl bg-white py-82">
      <div className="container">
        <SectionHeader data={data.header} variant="subtitleBorder" subtitleClass="max-w-none" />

        <ol className="mt-52 grid gap-[30px] sm:grid-cols-2 lg:grid-cols-4">
          {data.steps.map((step) => (
            <li key={step.number} className="flex flex-col gap-5 sm:row-span-3 sm:grid sm:grid-rows-subgrid">
              <span className="text-[44px] font-bold leading-none text-[#DAE7F0] lg:text-[clamp(44px,3.23vw,62px)]">
                {step.number}
              </span>
              <h3 className="text-24-medium mt-1 text-primary">{step.title}</h3>
              <p className="text-18 text-[#A9A9A9]">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
