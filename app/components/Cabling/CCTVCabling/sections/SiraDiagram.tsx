"use client";

import type { MouseEvent } from "react";
import styles from "./SiraDiagram.module.css";
import { SIRA_DIAGRAM_MARKUP, SIRA_DIAGRAM_VIEWBOX } from "./siraDiagramMarkup";

export type SiraZoneId = "1" | "2" | "3";

export type SiraLegendKey = "camera" | "route" | "conduit" | "fibre" | "label";

const LEGEND_CLASS: Record<SiraLegendKey, string> = {
  camera: styles.keyCamera,
  route: styles.keyRoute,
  conduit: styles.keyConduit,
  fibre: styles.keyFibre,
  label: styles.keyLabel,
};

const isZone = (n: string | null | undefined): n is SiraZoneId => n === "1" || n === "2" || n === "3";

/** Zone id of the number pin under the event target, if any. */
const pinZone = (target: EventTarget | null) => {
  const pin = target instanceof Element ? target.closest(".wfx-pin") : null;
  const n = pin?.getAttribute("data-n");
  return isZone(n) ? n : null;
};

/**
 * Isometric CCTV site cut-away. Highlighting is pure CSS from `data-active`
 * (zones carry data-z, pins data-n); number pins report hover / click upward.
 */
export default function SiraDiagram({
  active,
  ariaLabel,
  onHover,
  onSelect,
}: {
  active: SiraZoneId | null;
  ariaLabel: string;
  onHover: (zone: SiraZoneId | null) => void;
  onSelect: (zone: SiraZoneId) => void;
}) {
  const handleOver = (e: MouseEvent<SVGSVGElement>) => {
    const zone = pinZone(e.target);
    if (zone) onHover(zone);
  };

  const handleOut = (e: MouseEvent<SVGSVGElement>) => {
    const from = pinZone(e.target);
    if (from && pinZone(e.relatedTarget) !== from) onHover(null);
  };

  const handleClick = (e: MouseEvent<SVGSVGElement>) => {
    const zone = pinZone(e.target);
    if (zone) onSelect(zone);
  };

  return (
    <svg
      className={styles.iso}
      viewBox={SIRA_DIAGRAM_VIEWBOX}
      role="img"
      aria-label={ariaLabel}
      xmlns="http://www.w3.org/2000/svg"
      data-active={active ?? undefined}
      onMouseOver={handleOver}
      onMouseOut={handleOut}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: SIRA_DIAGRAM_MARKUP }}
    />
  );
}

export function SiraDiagramLegend({ items }: { items: readonly { key: SiraLegendKey; label: string }[] }) {
  return (
    <figcaption className="mt-3 flex flex-wrap gap-x-[22px] gap-y-2 text-[13px] leading-[1.4] text-[#6B7280]">
      {items.map((item) => (
        <span key={item.key} className="inline-flex items-center gap-2">
          <span aria-hidden="true" className={`${styles.key} ${LEGEND_CLASS[item.key]}`} />
          {item.label}
        </span>
      ))}
    </figcaption>
  );
}
