"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { toTitleCase } from "../titleCase";

interface HeadingTagProps {
  text: string;
  /** Single-line headings only: number of trailing words to highlight. */
  highlightLast?: number;
  /** Single-line headings only: highlight the leading words instead. */
  highlight_first?: boolean;
  as?: "h1" | "h2" | "h3" | "h4";
  highlightColorClass?: string; // e.g. "text-primary", "text-red-600", "text-[#E5484D]"
  /** Replaces the default size class (home-banner-heading / text-heading). */
  className?: string;
}

/**
 * Colouring depends on how many lines the heading renders on (re-measured
 * whenever its size changes):
 * - 1 line: legacy rule ({{...}} markers, else highlightLast / highlight_first).
 * - 2 lines: second line is highlighted.
 * - 3+ lines: last line if it has more than 2 words, else the last two lines.
 */
export default function HeadingTag({
  text: rawText,
  as: Tag = "h2",
  highlightLast = 2,
  highlight_first = false,
  highlightColorClass = "text-primary",
  className: customClass,
}: HeadingTagProps) {
  const text = Tag === "h2" ? toTitleCase(rawText) : rawText; // section headings are title case (see ../titleCase)
  const hasLineBreak = text.includes("\n");
  const lineBreakClass = hasLineBreak ? " md:whitespace-pre-line" : "";
  const className = `${customClass ?? (Tag === "h1" ? "home-banner-heading" : "text-heading")}${lineBreakClass}`;

  // Alternating [word, whitespace, word, ...]; whitespace (incl. "\n") kept.
  // `marked` records which words sat inside {{...}} markers.
  const segments: string[] = [];
  const marked: boolean[] = [];
  const hasCustomMarkers = /\{\{.*?\}\}/.test(text);
  for (const part of text.trim().split(/(\{\{.*?\}\})/g)) {
    const m = part.match(/^\{\{(.*?)\}\}$/);
    for (const tok of (m ? m[1] : part).split(/(\s+)/)) {
      if (tok === "") continue;
      const isSpace = /^\s+$/.test(tok);
      const wantWord = segments.length % 2 === 0;
      if (isSpace === wantWord) {
        // keep word/space alternation
        segments.push("");
        marked.push(false);
      }
      segments.push(tok);
      marked.push(!!m);
    }
  }

  // Legacy single-line highlight per word segment.
  const wordIdx = segments
    .map((s, i) => (i % 2 === 0 && s !== "" ? i : -1))
    .filter((i) => i !== -1);
  const count = Math.min(highlightLast, wordIdx.length);
  const legacySplit =
    count === 0 ? Infinity : wordIdx[wordIdx.length - count] ?? Infinity;
  const legacyHighlight = (i: number) =>
    hasCustomMarkers
      ? marked[i]
      : highlight_first
        ? i < legacySplit
        : i >= legacySplit;

  const headingRef = useRef<HTMLHeadingElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  // Segment index where highlighting starts; null = single line (legacy rule).
  const [splitIndex, setSplitIndex] = useState<number | null>(null);

  useLayoutEffect(() => {
    const el = headingRef.current;
    if (!el) return;

    const measure = () => {
      // Group word segment indices into rendered lines.
      const lines: number[][] = [];
      let lastTop: number | null = null;
      for (let i = 0; i < segments.length; i += 2) {
        const w = wordRefs.current[i];
        if (!w || segments[i] === "") continue;
        if (lastTop === null || w.offsetTop > lastTop + 2) {
          lines.push([]);
          lastTop = w.offsetTop;
        }
        lines[lines.length - 1].push(i);
      }

      let found: number | null = null;
      if (lines.length === 2) {
        // Two lines: second line is primary.
        found = lines[1][0];
      } else if (lines.length > 2) {
        // 3+ lines: last line alone if it has more than 2 words,
        // otherwise the last two lines.
        const last = lines[lines.length - 1];
        found = last.length > 2 ? last[0] : lines[lines.length - 2][0];
      }
      setSplitIndex(found);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, segments.length]);

  return (
    <Tag ref={headingRef} className={className}>
      {segments.map((seg, i) =>
        i % 2 === 0 ? (
          <span
            key={i}
            ref={(node) => {
              wordRefs.current[i] = node;
            }}
            className={
              (splitIndex === null ? legacyHighlight(i) : i >= splitIndex)
                ? highlightColorClass
                : "text-paragraph"
            }
          >
            {seg}
          </span>
        ) : (
          seg
        ),
      )}
    </Tag>
  );
}
