import type { Metadata } from "next";
import { SmartLink as Link } from "@/components/SmartLink";
import { Reveal } from "@/components/Reveal";
import { research } from "@/content/portfolio";

export const metadata: Metadata = {
  title: "Research & distributed computing",
  description: "Distributed multi-GPU training with PyTorch DDP and NCCL, and ongoing continual-learning research (HOPE + TUNA) on CIFAR-100.",
  alternates: { canonical: "/research" },
};

export default function Research() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
      <nav aria-label="Breadcrumb" className="text-sm text-mute"><Link href="/" className="hover:text-ink">← Home</Link></nav>
      <h1 className="mt-10 font-serif text-[clamp(44px,7vw,84px)] leading-[0.98] tracking-[-0.02em]">Research &amp; distributed computing</h1>
      <p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-body">
        A model learns CIFAR-100 ten classes at a time and should not forget the earlier ones. The work spans the training system, spreading that learning across GPUs and nodes, and the method, reducing forgetting.
      </p>

      {research.map((r) => (
        <Reveal as="article" key={r.slug} className="mt-16 grid gap-6 border-t border-ink pt-8 md:grid-cols-[1fr_1.6fr] md:gap-14">
          <div id={r.slug} className="scroll-mt-24">
            <p className="text-sm font-medium text-wine">{r.kicker}</p>
            <h2 className="mt-2 font-serif text-[clamp(30px,3.4vw,40px)] leading-tight">{r.name}</h2>
            <p className="mt-5 flex flex-wrap gap-4 text-[15px]">
              {r.links.map((l) => <a key={l.href} href={l.href} className="underline hover:text-wine">{l.label}</a>)}
            </p>
          </div>
          <div className="text-[17px] leading-relaxed text-body">
            <p>{r.summary}</p>
            <ul className="dash mt-6 grid gap-3">{r.points.map((x) => <li key={x}>{x}</li>)}</ul>
            {"results" in r && r.results && (
              <div className="mt-8 border border-line bg-soft p-5 sm:p-6">
                <p className="text-[13px] text-mute">Average accuracy · ResNet-18 · CIFAR-100, 10 tasks × 10 classes</p>
                <div className="mt-4 grid gap-3" role="img" aria-label={r.results.map((x) => `${x.label} ${x.value}%`).join("; ")}>
                  {r.results.map((x) => (
                    <div key={x.label} className="grid grid-cols-[1fr_4rem] items-center gap-x-3 text-sm sm:grid-cols-[13rem_1fr_4rem]">
                      <span>{x.label}</span>
                      <span className="col-span-2 row-start-2 h-2.5 bg-line sm:col-span-1 sm:row-start-auto"><span className={`block h-full ${"best" in x && x.best ? "bg-wine" : "bg-ink"}`} style={{ width: `${x.value}%` }} /></span>
                      <span className="text-right tabular-nums">{x.value.toFixed(2)}%</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-[13px] text-mute">From the project&apos;s internal progress report (May 2026). Not peer reviewed.</p>
              </div>
            )}
          </div>
        </Reveal>
      ))}
    </div>
  );
}
