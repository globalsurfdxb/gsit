import Image from "next/image";
import type { Img } from "../types";

// Brand logos in dashed tiles under a section heading (e.g. "Backup Hardware Brands We Work With"):
// two to a row on phones, four from 768px
export default function PartnerTiles({ logos }: { logos: Img[] }) {
  return (
    <div className="mt-52 grid grid-cols-2 gap-4 md:grid-cols-4 xl:gap-6">
      {logos.map((l) => (
        <div key={l.src} className="flex min-h-[110px] items-center justify-center rounded-xl border border-dashed border-[#cfd6e4] bg-[#fdfdfd] p-5">
          <Image src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-auto max-h-10 w-auto max-w-full object-contain" />
        </div>
      ))}
    </div>
  );
}
