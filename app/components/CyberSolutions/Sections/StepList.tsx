import type { Sample } from "../types";
import SampleCard from "./SampleCard";

interface Step {
  title: string;
  text: string;
  part?: { label: string; text: string }; // the client's part in the step, e.g. "Your part: A short call…"
}

// Numbered steps in a list, each with an optional "your part" line, beside an example card
export default function StepList({ items, aside }: { items: Step[]; aside?: Sample }) {
  return (
    <div className={`mt-52 grid items-start gap-8 ${aside ? "lg:grid-cols-[minmax(0,.8fr)_minmax(0,1fr)] lg:gap-10" : ""}`}>
      <ol className="m-0 grid list-none p-0">
        {items.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[32px_1fr] gap-x-4 border-b border-[#e3e8f0] py-5 first:pt-0">
            <span className="grid h-7 w-8 place-items-center rounded-md bg-primary text-[13px] text-white">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="text-[19px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111]">{s.title}</h3>
              <p className="mt-1.5 text-18 text-paragraph">{s.text}</p>
              {s.part && (
                <p className="mt-3 border-l-2 border-primary pl-3 text-18 text-primary">
                  <b className="font-medium">{s.part.label}</b> {s.part.text}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
      {aside && <SampleCard sample={aside} className="lg:sticky lg:top-8" />}
    </div>
  );
}
