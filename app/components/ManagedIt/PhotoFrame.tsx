import Image from "next/image";
import type { Img } from "./types";

// Overview photo frame: one still photo (the first of images)
export default function PhotoFrame({ images }: { images: Img[] }) {
  const img = images[0];
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-[6px] border-[#E6E6E6] shadow-[0_16px_24px_0_#114A9F24] lg:aspect-auto lg:h-full lg:min-h-[440px]">
      <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
    </div>
  );
}
