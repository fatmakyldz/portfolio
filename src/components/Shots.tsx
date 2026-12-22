import Image from "next/image";
import type { Shot } from "@/content/portfolio";

export function Shots({ shots, caption, size = "md" }: { shots: Shot[]; caption?: string; size?: "md" | "lg" }) {
  const w = size === "lg" ? "w-[min(60vw,240px)]" : "w-[min(42vw,190px)]";
  return (
    <figure>
      <div className="snap-row" tabIndex={0} aria-label="Screenshots, scroll sideways">
        {shots.map((s) => (
          <Image key={s.src} src={s.src} alt={s.alt} width={s.w} height={s.h} className={`${w} h-auto border border-line bg-soft`} sizes="240px" />
        ))}
      </div>
      {caption && <figcaption className="mt-2.5 text-[13px] text-mute">{caption}</figcaption>}
    </figure>
  );
}
