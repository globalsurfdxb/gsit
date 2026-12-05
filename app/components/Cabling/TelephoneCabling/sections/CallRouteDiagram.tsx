"use client";

import type { MouseEvent } from "react";
import styles from "./CallRouteDiagram.module.css";
import { CALL_ROUTE_DIAGRAM_MARKUP, CALL_ROUTE_DIAGRAM_VIEWBOX } from "./callRouteDiagramMarkup";

export type CallRouteZoneId = "1" | "2" | "3";

export type CallRouteLegendKey = "device" | "route" | "analogue" | "operator" | "label";

const LEGEND_CLASS: Record<CallRouteLegendKey, string> = {
  device: styles.keyDevice,
  route: styles.keyRoute,
  analogue: styles.keyAnalogue,
  operator: styles.keyOperator,
  label: styles.keyLabel,
};

const isZone = (n: string | null | undefined): n is CallRouteZoneId => n === "1" || n === "2" || n === "3";

/** Zone id of the number pin under the event target, if any. */
const pinZone = (target: EventTarget | null) => {
  const pin = target instanceof Element ? target.closest(".wfx-pin") : null;
  const n = pin?.getAttribute("data-n");
  return isZone(n) ? n : null;
};

/**
 * Isometric office cut-away (comms room, desks, analogue lines). Highlighting is pure CSS
 * from `data-active` (zones carry data-z, pins data-n); number pins report hover / click upward.
 */
export default function CallRouteDiagram({
  active,
  ariaLabel,
  onHover,
  onSelect,
}: {
  active: CallRouteZoneId | null;
  ariaLabel: string;
  onHover: (zone: CallRouteZoneId | null) => void;
  onSelect: (zone: CallRouteZoneId) => void;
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
      viewBox={CALL_ROUTE_DIAGRAM_VIEWBOX}
      role="img"
      aria-label={ariaLabel}
      xmlns="http://www.w3.org/2000/svg"
      data-active={active ?? undefined}
      onMouseOver={handleOver}
      onMouseOut={handleOut}
      onClick={handleClick}
      dangerouslySetInnerHTML={{ __html: CALL_ROUTE_DIAGRAM_MARKUP }}
    />
  );
}

export function CallRouteDiagramLegend({ items }: { items: readonly { key: CallRouteLegendKey; label: string }[] }) {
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
