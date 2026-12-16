import Platform from "@/app/components/common/Sections/Solution/Platform";
import type { SectionOf } from "./pick";

export default function PlatformSection({ s }: { s: SectionOf<"platform"> }) {
  return <Platform {...s} />;
}
