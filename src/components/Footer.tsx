import { site } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-8 text-sm text-mute sm:px-8">
        <p>© 2026 {site.name}</p>
        <p>
          <a href={`mailto:${site.email}`} className="hover:text-ink">{site.email}</a>
          <span aria-hidden> · </span>
          <a href={site.github} className="hover:text-ink" rel="me">GitHub</a>
          <span aria-hidden> · </span>
          <a href={site.linkedin} className="hover:text-ink" rel="me">LinkedIn</a>
        </p>
      </div>
    </footer>
  );
}
