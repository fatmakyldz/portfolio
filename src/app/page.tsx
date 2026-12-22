import { SmartLink as Link } from "@/components/SmartLink";
import { AskButton } from "@/components/AskButton";
import { Reveal } from "@/components/Reveal";
import { Browser } from "@/components/Frames";
import { HeroVisual } from "@/components/HeroVisual";
import { ProjectMedia } from "@/components/ProjectMedia";
import { resumes, suggested, codeSamples, courses, nowRunning, marqueeItems, earlierExperience, education, experience, projects, research, site, skills, websites } from "@/content/portfolio";

const wrap = "mx-auto max-w-7xl px-5 sm:px-8";

function Heading({ id, label, children, dark = false }: { id: string; label: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className="max-w-3xl">
      <p className={`text-sm font-medium ${dark ? "text-rose" : "text-wine"}`}>{label}</p>
      <h2 id={id} className="mt-3 font-serif text-[clamp(36px,5vw,64px)] leading-[1.02] tracking-[-0.015em]">{children}</h2>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-night text-white">
        <div className="grain pointer-events-none absolute inset-0" aria-hidden />
        <div className={`${wrap} relative grid items-center gap-14 pb-16 pt-14 sm:pt-20 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-24`}>
          <div>
            <p className="rise text-[15px] text-white/55">Istanbul · open to relocating to the United States</p>
            <h1 className="rise rise-1 mt-6 font-serif text-[clamp(56px,9vw,128px)] leading-[0.92] tracking-[-0.03em]">
              Fatma
              <br />
              Karakuş
            </h1>
            <p className="rise rise-2 mt-5 font-serif text-[clamp(26px,3.2vw,40px)] italic leading-tight text-rose">Software Engineer</p>
            <p className="rise rise-3 mt-7 max-w-[48ch] text-[17px] leading-relaxed text-white/70">{site.intro}</p>
            <div className="rise rise-4 mt-9 flex flex-wrap gap-3">
              <Link href="#work" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-[15px] font-medium text-night no-underline transition-colors hover:bg-rose">View work</Link>
              <Link href="#resumes" className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 text-[15px] font-medium no-underline transition-colors hover:border-rose hover:text-rose">Résumés</Link>
              <AskButton className="inline-flex min-h-12 items-center rounded-full border border-white/30 px-6 text-[15px] font-medium transition-colors hover:border-rose hover:text-rose">Ask Fatma AI</AskButton>
            </div>
          </div>

          <HeroVisual />
                </div>

        <div className={`${wrap} relative`}>
          <dl className="grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
            {[
              ["Now", `Software Engineer at ${experience.company.replace(" Bilişim Teknolojileri", "")}`],
              ["Experience", "Industry roles since 2024"],
              ["Education", `${education.degree}, ${education.year}`],
              ["Focus", "Backend, distributed systems, applied AI"],
            ].map(([k, v], i) => (
              <div key={k} className={`py-6 pr-4 ${i % 2 ? "pl-4 sm:pl-6" : ""} ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-6" : ""}`}>
                <dt className="text-[13px] text-white/45">{k}</dt>
                <dd className="mt-1 text-[15px] text-white/85">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="marquee-wrap relative overflow-hidden border-t border-white/10 py-5" aria-hidden>
          <div className="marquee gap-10 whitespace-nowrap font-serif text-[22px] italic text-white/35">
            {[...marqueeItems, ...marqueeItems].map((t, i) => (
              <span key={i} className="flex items-center gap-10">{t}<span className="h-1.5 w-1.5 rounded-full bg-rose/60" /></span>
            ))}
          </div>
        </div>
      </section>

      {/* Now running */}
      <section aria-labelledby="now" className="py-24 sm:py-28">
        <Reveal className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20`}>
          <div>
            <Heading id="now" label="Now running">Five things in motion, run end to end.</Heading>
            <p className="mt-6 max-w-[42ch] text-mute">Alongside a full-time role, I design, build, ship and operate my own products. Here is where each one stands today.</p>
          </div>
          <ol className="border-t border-ink">
            {nowRunning.map((n) => (
              <li key={n.name} className="border-b border-line">
                <Link href={n.href} className="group grid gap-x-6 gap-y-1 py-5 no-underline sm:grid-cols-[1.1fr_1.4fr_1.6fr] sm:items-center">
                  <span className="flex items-center gap-3 font-serif text-2xl transition-colors group-hover:text-wine">
                    <span className="pulse h-2.5 w-2.5 shrink-0 rounded-full bg-wine" aria-hidden />{n.name}
                  </span>
                  <span className="pl-[22px] text-[15px] text-body sm:pl-0">{n.what}</span>
                  <span className="pl-[22px] text-[15px] text-mute sm:pl-0"><span className="text-wine">Next →</span> {n.next}</span>
                </Link>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* Experience */}
      <section aria-labelledby="experience" className="border-t border-line py-24 sm:py-32">
        <Reveal className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-20`}>
          <Heading id="experience" label="Experience">From internships to full-time engineering.</Heading>
          <div>
            <article className="rounded-2xl border border-line p-6 sm:p-9">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-[clamp(26px,2.8vw,34px)]">{experience.company}</h3>
                <p className="text-[15px] text-mute">{experience.context} · {experience.place}</p>
              </div>
              <ol className="mt-6 grid gap-0 border-l border-line">
                {experience.roles.map((r, i) => (
                  <li key={r.title} className="relative pb-5 pl-6 last:pb-0">
                    <span className={`absolute -left-[5px] top-[8px] h-[9px] w-[9px] rounded-full ${i === 0 ? "bg-wine" : "border border-mute bg-paper"}`} aria-hidden />
                    <p className="font-medium">{r.title}</p>
                    <p className="text-[14px] text-mute">{r.period}{r.note && r.note.length < 20 ? ` · ${r.note}` : ""}</p>
                    {r.note && r.note.length >= 20 && <p className="mt-1 text-[14.5px] text-body">{r.note}</p>}
                  </li>
                ))}
              </ol>
              <ul className="dash mt-8 grid gap-3 text-body">
                {experience.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <p className="mt-6 text-[13.5px] text-mute">{experience.confidentiality}</p>
            </article>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {earlierExperience.map((e) => (
                <article key={e.company} className="rounded-2xl border border-line p-6">
                  <p className="text-[13.5px] text-mute">{e.period} · {e.place}</p>
                  <h3 className="mt-2 font-serif text-2xl">{e.company}</h3>
                  <p className="text-[15px] font-medium">{e.title}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-body">{e.detail}</p>
                  {e.link && <a href={e.link.href} className="mt-4 inline-block text-[14px] text-wine underline">{e.link.label}</a>}
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Work */}
      <section aria-labelledby="work" className="pb-24 sm:pb-32">
        <div className={wrap}>
          <Reveal className="flex flex-wrap items-end justify-between gap-6 border-t border-line pt-24 sm:pt-32">
            <Heading id="work" label="Selected engineering work">Products designed and built end to end.</Heading>
            <p className="max-w-[44ch] text-mute">Each case study covers the problem, my contribution, the architecture and the outcome.</p>
          </Reveal>
          <div className="mt-16 grid gap-24 sm:gap-32">
            {projects.map((p, i) => (
              <Reveal key={p.slug}>
                <article className="group grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                  <Link href={`/projects/${p.slug}`} className={`block no-underline ${i % 2 ? "lg:order-2" : ""}`} aria-label={`${p.name} case study`}>
                    <ProjectMedia p={p} />
                  </Link>
                  <div>
                    <p className="text-sm font-medium text-wine">{p.kicker}</p>
                    <h3 className="mt-2 font-serif text-[clamp(36px,4.2vw,56px)] leading-[1.02] tracking-[-0.01em]">{p.name}</h3>
                    <p className="mt-5 max-w-[52ch] text-[17px] leading-relaxed text-body">{p.summary}</p>
                    <p className="mt-5 flex items-start gap-2.5 text-[14.5px] text-mute"><span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-wine" aria-hidden />{p.status}</p>
                    <p className="mt-4 text-[14px] text-mute">{p.stack.slice(0, 6).join(" · ")}</p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link href={`/projects/${p.slug}`} className="inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-[15px] font-medium text-paper no-underline transition-colors hover:bg-wine">Read case study</Link>
                      {p.links?.map((l) => (
                        <a key={l.href} href={l.href} className="inline-flex min-h-11 items-center rounded-full border border-ink/25 px-5 text-[15px] font-medium no-underline transition-colors hover:border-wine hover:text-wine">{l.label} ↗</a>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-24 border-t border-line pt-8 text-[15px] text-mute">
            Public code sample:{" "}
            <a href={codeSamples[0].href} className="text-ink underline hover:text-wine">{codeSamples[0].name}</a> — {codeSamples[0].detail}
          </p>
        </div>
      </section>

      {/* Client websites */}
      <section aria-labelledby="websites" className="relative overflow-hidden bg-night py-24 text-white sm:py-32">
        <div className="grain pointer-events-none absolute inset-0" aria-hidden />
        <div className={`${wrap} relative`}>
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <Heading id="websites" label="Websites shipped" dark>Live sites for real businesses.</Heading>
            <p className="max-w-[44ch] text-white/55">Designed, built and launched for clients and for my own studio. Each is in production today.</p>
          </Reveal>
          <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {websites.map((w) => (
              <Reveal key={w.url}>
                <a href={w.url} className="group block no-underline" target="_blank" rel="noopener">
                  <Browser src={w.image} alt={`${w.name} homepage`} host={w.host} className="lift" />
                  <div className="mt-6 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-3xl transition-colors group-hover:text-rose">{w.name}</h3>
                    <span className="shrink-0 text-[14px] text-white/50 transition-colors group-hover:text-rose">{w.host} ↗</span>
                  </div>
                  <p className="mt-1 text-[14px] text-rose">{w.kind}</p>
                  <p className="mt-3 max-w-[56ch] text-[15.5px] leading-relaxed text-white/70">{w.detail}</p>
                  <p className="mt-3 text-[13.5px] text-white/45">{w.stack}</p>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Research */}
      <section aria-labelledby="research" className="bg-soft py-24 sm:py-32">
        <div className={wrap}>
          <Reveal><Heading id="research" label="Research & distributed computing">Teaching models not to forget, across many GPUs.</Heading></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {research.map((r) => (
              <Reveal as="article" key={r.slug} className="rounded-2xl bg-paper p-7 sm:p-10">
                <p className="text-sm font-medium text-wine">{r.kicker}</p>
                <h3 className="mt-2 font-serif text-[clamp(28px,3vw,36px)] leading-tight">{r.name}</h3>
                <p className="mt-4 leading-relaxed text-body">{r.summary}</p>
                {"results" in r && r.results && (
                  <div className="mt-7">
                    <p className="text-[13px] text-mute">Average accuracy · ResNet-18 · CIFAR-100, 10 tasks</p>
                    <div className="mt-3 grid gap-2.5" role="img" aria-label={r.results.map((x) => `${x.label} ${x.value}%`).join("; ")}>
                      {r.results.map((x) => (
                        <div key={x.label} className="grid grid-cols-[1fr_4rem] items-center gap-x-3 text-sm sm:grid-cols-[12rem_1fr_4rem]">
                          <span>{x.label}</span>
                          <span className="col-span-2 row-start-2 h-2 overflow-hidden rounded-full bg-line sm:col-span-1 sm:row-start-auto"><span className="block h-full" style={{ width: `${x.value}%` }}><span className={`bar-fill block h-full rounded-full ${"best" in x && x.best ? "bg-wine" : "bg-ink"}`} /></span></span>
                          <span className="text-right tabular-nums">{x.value.toFixed(2)}%</span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-[13px] text-mute">Internal progress report, May 2026. Not peer reviewed.</p>
                  </div>
                )}
                <Link href={`/research#${r.slug}`} className="mt-6 inline-block text-[15px] font-medium">Details →</Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills + education */}
      <section aria-labelledby="skills" className="py-24 sm:py-32">
        <Reveal className={wrap}>
          <Heading id="skills" label="Technical skills">The tools behind the work.</Heading>
          <div className="mt-14 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((s) => (
              <div key={s.group} className="border-t border-line py-6">
                <h3 className="text-sm font-semibold">{s.group}</h3>
                <p className="mt-1.5 leading-relaxed text-body">{s.items}</p>
              </div>
            ))}
          </div>
          <div id="education" className="mt-20 grid gap-4 rounded-2xl bg-soft p-7 sm:grid-cols-[1fr_2fr] sm:p-10">
            <p className="text-sm font-medium text-wine">Education</p>
            <div>
              <h3 className="font-serif text-[clamp(26px,2.8vw,34px)]">{education.degree}</h3>
              <p className="mt-1 text-mute">{education.school} · {education.place} · {education.year}</p>
              <p className="mt-3 text-body">{education.detail}</p>
              <h4 className="mt-8 text-sm font-semibold">Course certificates</h4>
              <ul className="mt-2 grid gap-2 text-[15px]">
                {courses.map((c) => (
                  <li key={c.verify} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 border-t border-line pt-2">
                    <span>{c.name} <span className="text-mute">· {c.issuer} · {c.date}</span></span>
                    <a href={c.verify} className="text-[14px] text-wine underline">Verify</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Fatma AI */}
      <section aria-labelledby="ask" className="border-t border-line py-24 sm:py-32">
        <Reveal className={`${wrap} grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20`}>
          <div>
            <Heading id="ask" label="Fatma AI">Questions? Ask the portfolio.</Heading>
            <p className="mt-6 max-w-[44ch] text-mute">An AI assistant that answers recruiters from this portfolio only. It is not Fatma, and it won&apos;t guess about anything the portfolio doesn&apos;t cover.</p>
          </div>
          <ul className="grid content-start gap-3 sm:grid-cols-2">
            {suggested.map((q) => (
              <li key={q}>
                <AskButton question={q} className="h-full w-full rounded-xl border border-line px-5 py-4 text-left text-[15px] transition-colors hover:border-wine hover:bg-wine/[.03] hover:text-wine">{q}</AskButton>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Contact */}
      <section aria-labelledby="contact" className="relative overflow-hidden bg-deep py-24 text-white sm:py-32">
        <div className="grain pointer-events-none absolute inset-0" aria-hidden />
        <div className={`${wrap} relative grid gap-14 lg:grid-cols-[1.2fr_1fr]`}>
          <div>
            <h2 id="contact" className="font-serif text-[clamp(48px,7vw,96px)] leading-[0.95] tracking-[-0.02em]">Let&apos;s build something that lasts.</h2>
            <p className="mt-6 max-w-[50ch] text-lg text-white/70">Open to software, backend, full-stack, applied AI and distributed systems roles in the United States, with relocation from Istanbul.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={`mailto:${site.email}`} className="inline-flex min-h-12 items-center rounded-full bg-white px-6 text-[15px] font-medium text-deep no-underline transition-colors hover:bg-rose">Email me</a>
            </div>
            <div id="resumes" className="mt-10 scroll-mt-24">
              <p className="text-[14px] text-white/55">Résumé versions (PDF, one page each)</p>
              <ul className="mt-3 flex flex-wrap gap-3">
                {resumes.map((r) => (
                  <li key={r.href}>
                    <a href={r.href} download={r.file} className="inline-flex min-h-11 items-center rounded-full border border-white/35 px-5 text-[14.5px] font-medium no-underline transition-colors hover:border-rose hover:text-rose">{r.label} ↓</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="self-end border-t border-white/20 text-[16px]">
            {[
              ["E-mail", <a key="e" href={`mailto:${site.email}`} className="hover:text-rose">{site.email}</a>],
              ["LinkedIn", <a key="l" href={site.linkedin} rel="me" className="hover:text-rose">linkedin.com/in/fatmakyildiz</a>],
              ["GitHub", <a key="g" href={site.github} rel="me" className="hover:text-rose">github.com/fatmakyldz</a>],
              ["Location", `${site.location} · open to U.S. relocation`],
            ].map(([k, v]) => (
              <li key={k as string} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-white/20 py-4">
                <span className="text-[14px] text-white/55">{k}</span>
                <span className="break-words">{v}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
