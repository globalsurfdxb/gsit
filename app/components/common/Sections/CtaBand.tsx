import CustomButton from "@/app/components/common/CustomButton";

export interface CtaBandButton {
  text: string;
  shortText?: string; // optional shorter label, shown only when the full text would wrap in the button
  href: string;
  outline?: boolean; // white button with a blue outline
  icon?: string; // lucide icon before the text (e.g. "Phone"), in place of the arrow after it
  hideUrl?: boolean; // optional, same-page href ("#…"): a button instead of a link, so no address shows on hover (see CustomButton)
}

export interface CtaBandData {
  title: string; // a short question, e.g. "Worried about downtime on a core system?"
  text?: string;
  button?: { text: string; href: string };
  buttons?: CtaBandButton[]; // more than one action, e.g. a consultation and a call button
  fitButtons?: boolean; // optional (default off): below 1024px the band never grows wider than its card, so a long label swaps to its shortText instead of overflowing
}

// Light blue band with a question, a line under it and one or more buttons, at the end of a section
export default function CtaBand({ data, className = "mt-52" }: { data: CtaBandData; className?: string }) {
  const buttons: CtaBandButton[] = data.buttons ?? (data.button ? [data.button] : []);
  return (
    <div className={`grid items-center gap-4 rounded-2xl bg-linear-to-r from-[#eef4fd] to-[#eaf1fc] px-6 py-[22px] lg:grid-cols-[1fr_auto] lg:gap-8 lg:px-8 lg:py-[26px] ${data.fitButtons ? "grid-cols-1" : ""} ${className}`}>
      <div className={data.fitButtons ? "min-w-0" : undefined}>
        <p className={`text-[19px] font-medium leading-[1.35] tracking-[-0.02em] ${data.text ? "text-[#111]" : "text-primary"}`}>{data.title}</p>
        {data.text && <p className="mt-1 max-w-[70ch] text-18 text-paragraph">{data.text}</p>}
      </div>
      <div className={`flex flex-col gap-3 md:flex-row md:flex-wrap ${data.fitButtons ? "min-w-0" : ""}`}>
        {buttons.map((b) => (
          <CustomButton
            key={b.text}
            text={b.text}
            shortText={b.shortText}
            href={b.href}
            leadingIcon={b.icon}
            icon={b.icon ? "" : "ArrowRight"}
            bgButton={b.outline ? "bg-white" : "bg-primary"}
            dark={!b.outline}
            hideUrl={b.hideUrl}
          />
        ))}
      </div>
    </div>
  );
}
