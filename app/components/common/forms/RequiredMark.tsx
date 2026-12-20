/**
 * Red "*" after the label of a required field. Hidden from screen readers:
 * the input's own `required` already tells them.
 */
export default function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-[#c41a1a]">
      {" *"}
    </span>
  );
}

/** Label text without a "*" typed at its end, for labels that add RequiredMark themselves. */
export function withoutStar(label: string) {
  return label.replace(/\s*\*\s*$/, "");
}
