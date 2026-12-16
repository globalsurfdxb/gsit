import TeamAccreditationSection from "@/app/components/ItAmcDubai/Sections/teamAccreditation";
import { teamAccreditationData } from "@/app/components/ItAmcDubai/data";
import type { SectionOf } from "./pick";

export default function TeamSection({ s }: { s: SectionOf<"team"> }) {
  return (
    <div id={s.id} className="scroll-mt-8">
      <TeamAccreditationSection
        columns={3}
        data={{
          header: s.head,
          teams: s.teams,
          accreditationSection: { ...s.accreditation, partners: teamAccreditationData.accreditationSection.partners },
        }}
      />
    </div>
  );
}
