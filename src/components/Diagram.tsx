import type { Project } from "@/content/portfolio";

export function Diagram({ d, label }: { d: NonNullable<Project["diagram"]>; label: string }) {
  return (
    <figure className="border border-line bg-soft p-5 sm:p-7" aria-label={label} role="img">
      {d.rows.map((row, i) => (
        <div key={i}>
          <div className="flex flex-wrap gap-2">
            {row.map((n) => (
              <div key={n.label} className={`flex-[1_1_8rem] border bg-paper px-3 py-2.5 text-[13.5px] leading-snug ${n.key ? "border-wine" : "border-line"}`}>
                <b className="block text-sm font-semibold">{n.label}</b>
                <span className="text-mute">{n.detail}</span>
              </div>
            ))}
          </div>
          {d.arrows[i] ? <p className="my-2.5 text-center text-[13px] text-mute">↓ {d.arrows[i]}</p> : i < d.rows.length - 1 ? <div className="h-2" /> : null}
        </div>
      ))}
    </figure>
  );
}
