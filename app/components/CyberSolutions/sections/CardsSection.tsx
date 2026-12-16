import IconCardGrid from "@/app/components/common/IconCardGrid";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

// Icon cards on the shared grid; a "How we stop it" line becomes the card's highlight
export default function CardsSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"cards">; w?: string }) {
  return (
    <Anchor id={s.id}>
      <IconCardGrid
        data={{
          ...s.head,
          ...(s.note ? { footnote: s.note } : {}), // optional line under the grid
          servicesData: s.items.map((it) => ({
            icon: it.icon,
            title: it.title,
            description: it.text,
            featured: false,
            href: "",
            highlight: it.fix ? `${it.fix.label} ${it.fix.text}` : undefined,
          })),
        }}
        gridcount={s.variant === "devices" ? 5 : 3}
        variant="defaultBorder"
        subtitleClass={w}
      />
    </Anchor>
  );
}
