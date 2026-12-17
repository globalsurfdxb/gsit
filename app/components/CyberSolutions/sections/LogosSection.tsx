import TrustedBy from "@/app/components/common/TrustedBy";
import type { SectionOf } from "./pick";

export default function LogosSection({ s, w = "max-w-[52ch]" }: { s: SectionOf<"logos">; w?: string }) {
  return <TrustedBy TrustedbyData={s.logos} label={s.label} small={s.small} logoClass={s.logoClass} />;
}
