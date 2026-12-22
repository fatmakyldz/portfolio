import { SmartLink as Link } from "@/components/SmartLink";
import { AskButton } from "./AskButton";

const nav = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/research", label: "Research" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" className="font-serif text-xl no-underline">
          Fatma Karakuş
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-6 text-sm">
          <ul className="hidden items-center gap-6 md:flex">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-mute no-underline transition-colors hover:text-ink">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <AskButton className="border border-ink px-3.5 py-2 text-sm font-medium transition-colors hover:border-wine hover:text-wine">
            Ask Fatma AI
          </AskButton>
        </nav>
      </div>
    </header>
  );
}
