"use client";

import { useState } from "react";
import DiagramScroller from "@/app/components/Cabling/AudioVideoCabling/section/DiagramScroller";
import { CLOUD_DIAGRAM, NGFW_DIAGRAM } from "./diagrams";

// Cloud diagram: each button shows one traffic flow and its caption
const FLOWS = [
  { key: "all", label: "All traffic", cap: "Every flow passes through one firewall in the hub, so one set of rules covers inbound, outbound, internal and office traffic." },
  { key: "in", label: "Inbound", cap: "Inbound: visitors reach your web app only on the ports you publish. Everything else is dropped." },
  { key: "out", label: "Outbound", cap: "Outbound: virtual desktops reach approved sites and services. Unknown or malicious destinations are blocked." },
  { key: "ew", label: "Between networks", cap: "Between networks: the web app talks to the database on one agreed port. A compromised server can't move freely." },
  { key: "office", label: "Office link", cap: "Office link: staff reach cloud apps over an encrypted VPN, and the firewall checks what each site can access." },
];

// Network diagram from the design (inline SVG), in a framed card that scrolls sideways on small screens
export default function Diagram({ name }: { name: "ngfw" | "cloud" }) {
  const [flow, setFlow] = useState("all");
  const cloud = name === "cloud";
  const active = FLOWS.find((f) => f.key === flow)!;
  return (
    <figure className="m-0 min-w-0 rounded-2xl border border-[#e8ecf4] bg-[#f8f9fd] p-4 lg:p-5">
      <figcaption className="mb-3 flex items-baseline justify-between gap-3 text-16">
        <b className="font-medium text-primary">{cloud ? "How traffic flows" : "Where an NGFW sits in your network"}</b>
        <span className="text-[13px] text-[#6d6d6d]">{cloud ? "Illustrative" : "Illustrative example"}</span>
      </figcaption>
      {cloud ? (
        // Cloud page: native bar hidden, slim theme-coloured bar under the diagram on small screens
        <DiagramScroller label="Network diagram, scrolls sideways on small screens" barClassName="h-[2px]">
          <div className="cf-diagram min-w-[520px]" data-active={flow !== "all" ? flow : undefined} dangerouslySetInnerHTML={{ __html: CLOUD_DIAGRAM }} />
        </DiagramScroller>
      ) : (
        <div tabIndex={0} role="region" aria-label="Network diagram, scrolls sideways on small screens" className="overflow-x-auto">
          <div className="cf-diagram min-w-[520px] [&_svg]:rounded-xl" dangerouslySetInnerHTML={{ __html: NGFW_DIAGRAM }} />
        </div>
      )}
      {cloud && (
        <>
          <div role="group" aria-label="Show a traffic flow" className="mt-3 flex flex-wrap gap-2">
            {FLOWS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={flow === f.key}
                onClick={() => setFlow(f.key)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[13px] transition-colors ${
                  flow === f.key ? "border-primary bg-primary text-white" : "border-[#dce5f5] bg-white text-primary hover:border-primary"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="mt-3 text-16 text-[#111]">{active.cap}</p>
          <p className="mt-2 text-[13px] text-[#6d6d6d]">Illustrative traffic flow. Coverage depends on routing, policy and deployment design.</p>
        </>
      )}
    </figure>
  );
}
