import OverviewBento from "@/app/components/common/Sections/OverviewBento";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

export default function BentoSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"bento">; w?: string }) {
  return (
    <Anchor id={s.id}>
      <OverviewBento
        variant="defaultBorder"
        subtitleClass={w}
        data={{
          ...s.head,
          layout: "side",
          data: s.items.map((it) =>
            "solution" in it
              ? { variant: "dark", tall: true, icon: it.icon, label: it.tag, title: it.title, dim: it.muted, text: [it.text], list: it.list }
              : { variant: "light", icon: it.icon, label: it.tag, title: it.title, dim: "", text: [it.text], noteLabel: it.fix.label, note: it.fix.text, ...(s.risk ? { risk: true } : {}) },
          ),
        }}
      />
    </Anchor>
  );
}
