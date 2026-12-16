import TrustedBy from "@/app/components/common/TrustedBy";
import type { SectionOf } from "./pick";

export default function LogosSection({ s }: { s: SectionOf<"logos"> }) {
  return <TrustedBy TrustedbyData={s.logos} label={s.label} small={s.small} />;
}
