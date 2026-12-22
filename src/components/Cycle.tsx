"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

// Crossfades through real screenshots. Pauses when the tab is hidden and
// stays on the first image under reduced motion.
export function Cycle({ images, width, height, interval = 3200, offset = 0, sizes }: { images: string[]; width: number; height: number; interval?: number; offset?: number; sizes: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || images.length < 2) return;
    let t: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      t = setInterval(() => !document.hidden && setI((n) => (n + 1) % images.length), interval);
    }, offset);
    return () => { clearTimeout(start); if (t) clearInterval(t); };
  }, [images.length, interval, offset]);
  return (
    <div className="relative">
      {images.map((src, n) => (
        <Image key={src} src={src} alt="" width={width} height={height} sizes={sizes} priority={n === 0}
          className={`block h-auto w-full transition-opacity duration-700 ${n === 0 ? "relative" : "absolute inset-0"} ${n === i ? "opacity-100" : "opacity-0"}`} />
      ))}
    </div>
  );
}
