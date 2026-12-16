import { IconGrid } from "../Sections";
import type { SectionOf } from "./pick";

export default function IconGridSection({ s }: { s: SectionOf<"iconGrid"> }) {
  return <IconGrid s={s} />;
}
