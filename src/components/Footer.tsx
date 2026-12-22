import { site } from "@/content/portfolio";

export function Footer() {
  return (
    <footer className="bg-night text-white/50">
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 border-t border-white/10 px-5 py-8 text-sm sm:px-8">
        <p>© 2026 {site.name}</p>
        <p className="flex flex-wrap gap-x-5 gap-y-1">
          <a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a>
          <a href={site.linkedin} rel="me" className="hover:text-white">LinkedIn</a>
          <a href={site.github} rel="me" className="hover:text-white">GitHub</a>
        </p>
      </div>
    </footer>
  );
}
