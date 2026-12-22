import type { Metadata } from "next";
import { SmartLink as Link } from "@/components/SmartLink";
import { notFound } from "next/navigation";
import { AskButton } from "@/components/AskButton";
import { Diagram } from "@/components/Diagram";
import { Reveal } from "@/components/Reveal";
import { Browser, Phone } from "@/components/Frames";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Tags } from "@/components/Tags";
import { projects } from "@/content/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} case study`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.name} — case study by Fatma Karakuş`, description: p.summary, url: `/projects/${p.slug}`, type: "article" },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-4 border-t border-line py-10 md:grid-cols-[13rem_1fr] md:gap-12">
      <h2 className="font-serif text-2xl">{title}</h2>
      <div className="text-[17px] leading-relaxed text-body">{children}</div>
    </Reveal>
  );
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
      <nav aria-label="Breadcrumb" className="text-sm text-mute">
        <Link href="/#projects" className="hover:text-ink">← All projects</Link>
      </nav>
      <header className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
        <div>
          <p className="text-sm font-medium text-wine">{p.kicker}</p>
          <h1 className="mt-2 font-serif text-[clamp(44px,7vw,84px)] leading-[0.98] tracking-[-0.02em]">{p.name}</h1>
          <p className="mt-6 max-w-[52ch] text-[clamp(17px,1.6vw,19px)] leading-relaxed text-body">{p.summary}</p>
        </div>
        <dl className="border-t border-ink text-[15px]">
          <div className="grid grid-cols-[7rem_1fr] gap-3 border-b border-line py-3.5"><dt className="text-mute">Status</dt><dd>{p.status}</dd></div>
          <div className="grid grid-cols-[7rem_1fr] gap-3 border-b border-line py-3.5"><dt className="text-mute">Role</dt><dd>{p.contribution}</dd></div>
          {p.links?.length ? (
            <div className="grid grid-cols-[7rem_1fr] gap-3 border-b border-line py-3.5"><dt className="text-mute">Links</dt><dd className="flex flex-wrap gap-4">{p.links.map((l) => <a key={l.href} href={l.href} className="inline-flex items-center rounded-full bg-ink px-4 py-1.5 text-[14px] font-medium text-paper no-underline hover:bg-wine">{l.label} ↗</a>)}</dd></div>
          ) : null}
        </dl>
      </header>

      <div className="mt-14">
        {p.shots && p.shotFrame === "browser" ? (
          <figure>
            <div className="grid items-start gap-6 rounded-2xl bg-soft p-6 sm:p-10 md:grid-cols-2">
              {p.shots.map((s, i) => (
                <Browser key={s.src} src={s.src} alt={s.alt} host={i === 0 ? p.shotHost : undefined} className={i === 0 ? "md:col-span-2" : ""} />
              ))}
            </div>
            {p.shotCaption && <figcaption className="mt-3 text-[13px] text-mute">{p.shotCaption}</figcaption>}
          </figure>
        ) : p.shots ? (
          <figure>
            <div className="snap-row gap-5 rounded-2xl bg-soft p-6 sm:p-10" tabIndex={0} aria-label="Screenshots, scroll sideways">
              {p.shots.map((s) => <Phone key={s.src} src={s.src} alt={s.alt} className="w-[min(62vw,230px)]" />)}
            </div>
            {p.shotCaption && <figcaption className="mt-3 text-[13px] text-mute">{p.shotCaption}</figcaption>}
          </figure>
        ) : (
          <div className="max-w-4xl"><ProjectMedia p={p} /></div>
        )}
      </div>

      <div className="mt-16">
        <Block title="Problem"><p>{p.problem}</p></Block>
        <Block title="Contribution"><p>{p.contribution}</p></Block>
        <Block title="Architecture">
          <ul className="dash grid gap-3">{p.architecture.map((a) => <li key={a}>{a}</li>)}</ul>
          {p.shots && p.diagram ? <div className="mt-8"><Diagram d={p.diagram} label={`${p.name} architecture overview`} /></div> : null}
        </Block>
        <Block title="Outcome"><ul className="dash grid gap-3">{p.outcome.map((o) => <li key={o}>{o}</li>)}</ul></Block>
        <Block title="Stack"><Tags items={p.stack} /></Block>
        {p.privacy && <p className="border-t border-line pt-6 text-[13.5px] text-mute">{p.privacy}</p>}
      </div>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-ink pt-8">
        <AskButton question={`Tell me more about Fatma's contribution to ${p.name}.`} className="border border-ink px-5 py-3 text-[15px] font-medium transition-colors hover:border-wine hover:text-wine">
          Ask Fatma AI about {p.name}
        </AskButton>
        <Link href={`/projects/${next.slug}`} className="group text-right no-underline">
          <span className="block text-sm text-mute">Next project</span>
          <span className="font-serif text-2xl transition-colors group-hover:text-wine">{next.name} →</span>
        </Link>
      </div>
    </article>
  );
}
