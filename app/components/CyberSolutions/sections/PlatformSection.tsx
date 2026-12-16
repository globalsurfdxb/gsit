import Platform from "@/app/components/common/Sections/Solution/Platform";
import type { SectionOf } from "./pick";

export default function PlatformSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"platform">; w?: string }) {
  return <Platform {...s} subtitleClass={w} />;
}
