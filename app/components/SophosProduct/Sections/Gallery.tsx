"use client";
/* eslint-disable @next/next/no-img-element */
import { useRef, useState, type KeyboardEvent } from "react";

export interface GalleryImage {
  src: string;
  alt: string;
  thumb: string;
}

// Main product image; with more than one image, a row of thumbnails swaps it with a short fade
export default function Gallery({ image, images }: { image: { src: string; alt: string }; images?: GalleryImage[] }) {
  const [cur, setCur] = useState(0);
  const [shown, setShown] = useState(0); // image in the frame; lags `cur` while fading out
  const [fading, setFading] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const main = images?.length ? images[shown] : image;

  const show = (i: number) => {
    if (i === cur) return;
    setCur(i);
    setFading(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setShown(i);
      setFading(false);
    }, 180);
  };

  const onKey = (e: KeyboardEvent, i: number) => {
    if (!images || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" ? 1 : images.length - 1)) % images.length;
    buttons.current[n]?.focus();
    show(n);
  };

  return (
    <>
      <div className="overflow-hidden rounded-3xl bg-linear-to-b from-[#f2f3fa] to-[#f3f6ff]">
        <img
          src={main.src}
          alt={main.alt}
          width={1320}
          height={998}
          fetchPriority="high"
          className={`block aspect-[1320/998] h-auto w-full object-contain drop-shadow-[0_24px_28px_rgba(17,34,80,0.16)] transition-opacity duration-[250ms] ${fading ? "opacity-0" : "opacity-100"}`}
        />
      </div>
      {images && images.length > 1 && (
        <div role="group" aria-label="Product images" className="flex flex-nowrap justify-center gap-2.5 min-[561px]:flex-wrap min-[561px]:gap-[15px]">
          {images.map((g, i) => (
            <button
              key={g.src}
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              aria-pressed={i === cur}
              aria-label={`Show image ${i + 1}: ${g.alt}`}
              onClick={() => show(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`aspect-[4/3] min-w-0 max-w-24 flex-1 basis-0 cursor-pointer overflow-hidden rounded-xl border-2 p-0 transition-colors duration-200 min-[561px]:aspect-auto min-[561px]:h-[90px] min-[561px]:w-[120px] min-[561px]:max-w-none min-[561px]:flex-none ${
                i === cur ? "border-primary bg-white" : "border-transparent bg-[#f2f3fa] hover:border-[#b9c6dc]"
              }`}
            >
              <img src={g.thumb} alt="" width={360} height={272} loading="lazy" className="block h-full w-full object-contain drop-shadow-[0_6px_8px_rgba(17,34,80,0.14)]" />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
