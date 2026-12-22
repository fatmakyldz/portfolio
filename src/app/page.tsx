import { SmartLink as Link } from "@/components/SmartLink";
import Image from "next/image";
import { AskButton } from "@/components/AskButton";
import { Reveal } from "@/components/Reveal";
import { Tags } from "@/components/Tags";
import { suggested, codeSamples, earlierExperience, education, experience, projects, research, site, skills } from "@/content/portfolio";

const H2 = ({ id, children }: { id: string; children: React.ReactNode }) => (
  <h2 id={id} className="font-serif text-[clamp(32px,4.4vw,48px)] leading-[1.06] tracking-tight">{children}</h2>
);

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pb-20 pt-16 sm:px-8 sm:pt-24 lg:pb-28">
        <div className="grid items-end gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div>
            <h1 className="font-serif text-[clamp(48px,8.4vw,104px)] leading-[0.96] tracking-[-0.02em]">
              {site.name}
              <span className="block text-wine">{site.title}</span>
            </h1>
            <p className="mt-8 max-w-[46ch] text-[clamp(17px,1.6vw,19px)] leading-relaxed text-body">{site.intro}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#projects" className="inline-flex min-h-12 items-center bg-ink px-5 text-[15px] font-medium text-paper no-underline transition-colors hover:bg-wine">View projects</Link>
              <a href="/resume.pdf" download="Fatma-Karakus-Resume.pdf" className="inline-flex min-h-12 items-center border border-ink px-5 text-[15px] font-medium no-underline transition-colors hover:border-wine hover:text-wine">Download résumé</a>
              <AskButton className="inline-flex min-h-12 items-center border border-ink px-5 text-[15px] font-medium transition-colors hover:border-wine hover:text-wine">Ask Fatma AI</AskButton>
            </div>
          </div>
          <dl className="border-t border-ink text-[15px]">
            {[
              ["Now", `Software Engineer, ${experience.company}`],
              ["Education", `${education.degree}, ${education.school}, ${education.year}`],
              ["Based in", `${site.location} · open to U.S. relocation`],
              ["Roles", site.targetRoles.join(", ")],
              ["Core stack", "C#, .NET, EF Core, Python, PyTorch DDP, ZeroMQ, Protobuf"],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-line py-3.5">
                <dt className="text-mute">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="experience" className="border-t border-line py-20 sm:py-28">
        <Reveal className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <H2 id="experience">Professional experience</H2>
          <div className="border-t border-ink pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-[clamp(24px,2.6vw,30px)]">{experience.company}</h3>
              <p className="text-[15px] text-mute">{experience.place}</p>
            </div>
            <ol className="mt-5 border-l border-line">
              {experience.roles.map((r, i) => (
                <li key={r.title} className="relative pb-4 pl-5 last:pb-0">
                  <span className={`absolute -left-[5px] top-[9px] h-[9px] w-[9px] rounded-full ${i === 0 ? "bg-wine" : "border border-mute bg-paper"}`} aria-hidden />
                  <p className="font-medium">{r.title}</p>
                  <p className="text-[14px] text-mute">{r.period}{r.note && r.note.length < 20 ? ` · ${r.note}` : ""}</p>
                  {r.note && r.note.length >= 20 && <p className="mt-1 text-[14.5px] text-body">{r.note}</p>}
                </li>
              ))}
            </ol>
            <ul className="dash mt-8 grid gap-3 text-body">
              {experience.highlights.map((h) => <li key={h}>{h}</li>)}
            </ul>
            <p className="mt-5 text-[13.5px] text-mute">{experience.confidentiality}</p>
            <h3 className="mt-12 border-t border-line pt-6 text-sm font-semibold">Earlier internships</h3>
            <ul className="mt-2">
              {earlierExperience.map((e) => (
                <li key={e.company} className="border-b border-line py-4 last:border-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="font-medium">{e.title} · {e.company}</p>
                    <p className="text-[14px] text-mute">{e.period} · {e.place}</p>
                  </div>
                  <p className="mt-1.5 text-[15px] text-body">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="projects" className="border-t border-line py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <H2 id="projects">Featured engineering projects</H2>
            <p className="max-w-[52ch] text-mute">Products designed and built end to end. Each case study covers the problem, contribution, architecture and outcome.</p>
          </div>
          <ol className="mt-12 border-t border-ink">
            {projects.map((p) => {
              const shot = p.shots?.[0];
              return (
                <li key={p.slug} className="border-b border-line">
                  <Reveal>
                    <Link href={`/projects/${p.slug}`} className="group grid gap-6 py-9 no-underline sm:grid-cols-[1fr_auto] sm:gap-10">
                      <div>
                        <p className="text-sm font-medium text-wine">{p.kicker}</p>
                        <h3 className="mt-1.5 font-serif text-[clamp(28px,3.4vw,40px)] leading-tight transition-colors group-hover:text-wine">{p.name}</h3>
                        <p className="mt-3 max-w-[62ch] text-body">{p.summary}</p>
                        <div className="mt-4"><Tags items={p.stack.slice(0, 6)} /></div>
                        <p className="mt-5 text-[15px] font-medium">Read case study <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></p>
                      </div>
                      {shot ? (
                        <Image src={shot.src} alt="" width={shot.w} height={shot.h} className="hidden w-[150px] border border-line sm:block" sizes="150px" />
                      ) : <span className="hidden sm:block sm:w-[150px]" />}
                    </Link>
                  </Reveal>
                </li>
              );
            })}
          </ol>
          <p className="mt-8 text-[15px] text-mute">
            Public code sample:{" "}
            {codeSamples.map((c) => (
              <a key={c.href} href={c.href} className="text-ink underline hover:text-wine">{c.name}</a>
            ))}{" "}
            — {codeSamples[0].detail}
          </p>
        </div>
      </section>

      <section aria-labelledby="research" className="border-t border-line bg-soft py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <H2 id="research">Research &amp; distributed computing</H2>
          <p className="mt-5 max-w-[62ch] text-lg text-mute">Class-incremental continual learning on CIFAR-100, trained across multiple GPUs with PyTorch DDP and NCCL.</p>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {research.map((r) => (
              <Reveal as="article" key={r.slug} className="border-t border-ink pt-6">
                <p className="text-sm font-medium text-wine">{r.kicker}</p>
                <h3 className="mt-1.5 font-serif text-[clamp(26px,2.8vw,32px)]">{r.name}</h3>
                <p className="mt-3 text-body">{r.summary}</p>
                {"results" in r && r.results && (
                  <div className="mt-6">
                    <p className="text-[13px] text-mute">Average accuracy · ResNet-18 · CIFAR-100, 10 tasks</p>
                    <div className="mt-3 grid gap-2.5" role="img" aria-label={r.results.map((x) => `${x.label} ${x.value}%`).join("; ")}>
                      {r.results.map((x) => (
                        <div key={x.label} className="grid grid-cols-[1fr_4rem] items-center gap-x-3 text-sm sm:grid-cols-[12rem_1fr_4rem]">
                          <span>{x.label}</span>
                          <span className="col-span-2 row-start-2 h-2.5 bg-line sm:col-span-1 sm:row-start-auto"><span className={`block h-full ${"best" in x && x.best ? "bg-wine" : "bg-ink"}`} style={{ width: `${x.value}%` }} /></span>
                          <span className="text-right tabular-nums">{x.value.toFixed(2)}%</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-[13px] text-mute">Internal progress report, May 2026. Not peer reviewed.</p>
                  </div>
                )}
                <Link href={`/research#${r.slug}`} className="mt-5 inline-block text-[15px] font-medium">Details →</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="skills" className="border-t border-line py-20 sm:py-28">
        <Reveal className="mx-auto max-w-6xl px-5 sm:px-8">
          <H2 id="skills">Technical skills</H2>
          <div className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group} className="border-t border-line py-5">
                <h3 className="text-sm font-semibold">{s.group}</h3>
                <p className="mt-1 text-body">{s.items}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="education" className="border-t border-line py-20 sm:py-28">
        <Reveal className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <H2 id="education">Education</H2>
          <div className="border-t border-ink pt-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-[clamp(24px,2.6vw,30px)]">{education.degree}</h3>
              <p className="text-[15px] text-mute">{education.school} · {education.place} · {education.year}</p>
            </div>
            <p className="mt-3 text-body">{education.detail}</p>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="ask" className="border-t border-line py-20 sm:py-28">
        <Reveal className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <H2 id="ask">Ask Fatma AI</H2>
            <p className="mt-5 text-mute">An AI assistant that answers recruiters&apos; questions from this portfolio only. It is not Fatma, and it won&apos;t guess about anything the portfolio doesn&apos;t cover.</p>
          </div>
          <ul className="grid gap-2 border-t border-ink pt-6 sm:grid-cols-2">
            {suggested.map((q) => (
              <li key={q}>
                <AskButton question={q} className="h-full w-full border border-line px-4 py-3.5 text-left text-[15px] transition-colors hover:border-wine hover:text-wine">{q}</AskButton>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section aria-labelledby="contact" className="bg-ink py-20 text-paper sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 id="contact" className="font-serif text-[clamp(40px,6vw,72px)] leading-none">Let&apos;s talk.</h2>
          <p className="mt-5 max-w-[56ch] text-lg opacity-75">Open to software, backend, full-stack, applied AI and distributed systems roles in the United States, with relocation from Istanbul.</p>
          <ul className="mt-12 border-t border-paper/25 text-[17px]">
            {[
              ["E-mail", <a key="e" href={`mailto:${site.email}`} className="hover:text-[#e7a2ab]">{site.email}</a>],
              ["LinkedIn", <a key="l" href={site.linkedin} rel="me" className="hover:text-[#e7a2ab]">linkedin.com/in/fatmakyildiz</a>],
              ["GitHub", <a key="g" href={site.github} rel="me" className="hover:text-[#e7a2ab]">github.com/fatmakyldz</a>],
              ["Résumé", <a key="r" href="/resume.pdf" download="Fatma-Karakus-Resume.pdf" className="hover:text-[#e7a2ab]">Download PDF</a>],
              ["Location", `${site.location} · open to U.S. relocation`],
            ].map(([k, v]) => (
              <li key={k as string} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-paper/25 py-4 sm:grid-cols-[9rem_1fr]">
                <span className="text-[15px] opacity-60">{k}</span>
                <span className="break-words">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
