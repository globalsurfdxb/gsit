import Diagram from "./Diagram";

interface Props {
  lead: { strong: string; text?: string };
  paragraphs: string[];
  facts?: { label: string; text: string }[];
  diagram?: "ngfw" | "cloud";
}

// Definition: a bold lead and paragraphs, label / value facts, and a network diagram beside them
export default function WhatIs({ lead, paragraphs, facts, diagram }: Props) {
  return (
    <div className={`mt-52 grid items-start gap-8 ${diagram ? "lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.1fr)] lg:gap-12" : ""}`}>
      <div className="grid gap-4">
        <p className="text-[20px] leading-[1.45] tracking-[-0.02em] text-[#111] lg:text-[22px]">
          <strong className="font-medium">{lead.strong}</strong>
          {lead.text && ` ${lead.text}`}
        </p>
        {paragraphs.map((p) => (
          <p key={p} className="  text-paragraph text-18">
            {p}
          </p>
        ))}
        {facts && (
          <dl className="m-0 mt-2 grid">
            {facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[110px_1fr] gap-4 border-t border-[#e3e8f0] py-3.5 lg:py-6 text-16">
                <dt className="text-[#6d6d6d]">{f.label}</dt>
                <dd className="m-0 text-[#111]">{f.text}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {diagram && <Diagram name={diagram} />}
    </div>
  );
}
