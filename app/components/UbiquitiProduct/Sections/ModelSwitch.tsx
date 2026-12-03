"use client";

import { useSyncedModel } from "@/app/components/common/Sections/ModelSync";

export interface ModelOption {
  value: string; // model name, shared with the hero chips, e.g. "E7 Campus Indoor"
  label: string; // button text, e.g. "Indoor"
}

// Indoor/Outdoor style switch for sections that change with the page's selected model (E7 Campus, E7 Audience)
export default function ModelSwitch({ models, className = "" }: { models: ModelOption[]; className?: string }) {
  const [model, setModel] = useSyncedModel(models.map((m) => m.value));
  return (
    <div role="group" aria-label="Model" className={`inline-flex flex-wrap gap-1 rounded-full bg-bgF5F9FC p-1 ${className}`}>
      {models.map((m) => (
        <button
          key={m.value}
          type="button"
          aria-pressed={model === m.value}
          onClick={() => setModel(m.value)}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-[14.5px] transition-colors ${
            model === m.value ? "bg-primary text-white" : "text-paragraph hover:text-primary"
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

// The selected model, for sections that show one variant at a time
export function useModel(models: ModelOption[]) {
  return useSyncedModel(models.map((m) => m.value))[0] ?? models[0]?.value;
}
