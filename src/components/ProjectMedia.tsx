import type { Project } from "@/content/portfolio";
import { Browser, Phone } from "./Frames";

// Large visual for a project card: two phone frames for projects with
// screenshots, a dark architecture panel for those without.
export function ProjectMedia({ p }: { p: Project }) {
  if (p.shots && p.shotFrame === "browser") {
    const [a, b] = p.shots;
    return (
      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-soft">
        <Browser src={a.src} alt={a.alt} host={p.shotHost} className="lift absolute left-[6%] top-[10%] w-[84%]" />
        {b && <Browser src={b.src} alt={b.alt} className="lift absolute bottom-[8%] right-[5%] w-[56%]" />}
      </div>
    );
  }
  if (p.shots && p.shots.length >= 2) {
    const [a, b] = p.shots;
    return (
      <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-soft">
        <Phone src={a.src} alt={a.alt} className="lift absolute left-[14%] top-[9%] w-[34%] -rotate-[4deg]" />
        <Phone src={b.src} alt={b.alt} className="lift absolute right-[14%] top-[17%] w-[34%] rotate-[3deg]" />
      </div>
    );
  }
  const rows = p.diagram?.rows ?? [];
  return (
    <div className="grain relative flex aspect-[5/4] flex-col justify-center overflow-hidden rounded-2xl bg-night p-6 text-white sm:p-10">
      <p className="mb-5 text-[13px] text-white/50">Architecture</p>
      <div className="lift">
        {rows.map((row, i) => (
          <div key={i}>
          {i > 0 && <div className={`wire ${i % 2 ? "" : "delay"}`} aria-hidden />}
          <div className="flex flex-wrap gap-2.5">
            {row.map((n) => (
              <div key={n.label} className={`flex-[1_1_7rem] rounded-lg border px-3 py-2.5 ${n.key ? "border-rose/60 bg-rose/10" : "border-white/12 bg-white/[.04]"}`}>
                <b className="block text-[13.5px] font-semibold">{n.label}</b>
                <span className="text-[12.5px] text-white/55">{n.detail}</span>
              </div>
            ))}
          </div>
          </div>
        ))}
      </div>
    </div>
  );
}
