import CustomButton from "@/app/components/common/CustomButton";

export interface CtaBandData {
  title: string; // a short question, e.g. "Worried about downtime on a core system?"
  text: string;
  button: { text: string; href: string };
}

// Light blue band with a question, a line under it and one button, at the end of a section
export default function CtaBand({ data }: { data: CtaBandData }) {
  return (
    <div className="mt-52 grid items-center gap-4 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-6 py-[22px] lg:grid-cols-[1fr_auto] lg:gap-8 lg:px-8 lg:py-[26px]">
      <div>
        <p className="text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111]">{data.title}</p>
        <p className="mt-1 text-[15px] text-paragraph">{data.text}</p>
      </div>
      <CustomButton text={data.button.text} href={data.button.href} icon="ArrowRight" bgButton="bg-primary" dark />
    </div>
  );
}
