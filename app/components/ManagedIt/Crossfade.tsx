"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Img } from "./types";

// Overview photo frame: the photos fade into each other every few seconds (still for reduced motion)
export default function Crossfade({ images, interval = 5000 }: { images: Img[]; interval?: number }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setActive((i) => (i + 1) % images.length), interval);
    return () => window.clearInterval(t);
  }, [images.length, interval]);

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-[6px] border-[#E6E6E6] shadow-[0_16px_24px_0_#114A9F24] lg:aspect-auto lg:h-full lg:min-h-[440px]">
      {images.map((img, i) => (
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          fill
          sizes="(min-width:1024px) 45vw, 100vw"
          className={`object-cover transition-opacity duration-1000 ${i === active ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== active}
        />
      ))}
    </div>
  );
}
