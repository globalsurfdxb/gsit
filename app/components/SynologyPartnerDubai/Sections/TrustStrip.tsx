// Headline figures in a tinted strip, placed under the project steps
export default function TrustStrip({ data }: { data: { value: string; label: string }[] }) {
  return (
    <div className="mt-6 grid gap-[18px] rounded-[14px] bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-7 py-[22px] lg:grid-cols-3 lg:gap-6">
      {data.map((t, i) => (
        <div
          key={t.label}
          className={`flex items-center gap-3.5 ${i > 0 ? "border-t border-[#d5e1f5] pt-[18px] lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0" : ""}`}
        >
          <strong className="whitespace-nowrap text-[26px] font-normal text-primary">{t.value}</strong>
          <span className="text-[14px] text-paragraph">{t.label}</span>
        </div>
      ))}
    </div>
  );
}
