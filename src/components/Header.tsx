import { SmartLink as Link } from "@/components/SmartLink";
import { AskButton } from "./AskButton";

const nav = [
  { href: "/#experience", label: "Experience" },
  { href: "/#work", label: "Work" },
  { href: "/#websites", label: "Websites" },
  { href: "/research", label: "Research" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-night/90 text-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="font-serif text-xl no-underline">Fatma Karakuş</Link>
        <nav aria-label="Primary" className="flex items-center gap-7 text-sm">
          <ul className="hidden items-center gap-7 lg:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-white/60 no-underline transition-colors hover:text-white">{n.label}</Link>
              </li>
            ))}
          </ul>
          <AskButton className="rounded-full border border-white/30 px-4 py-2 text-sm font-medium transition-colors hover:border-rose hover:text-rose">
            Ask Fatma AI
          </AskButton>
        </nav>
      </div>
    </header>
  );
}
