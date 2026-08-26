import Link from "next/link";

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/solutions", label: "Solutions" },
  { href: "/#platform", label: "Platform" },
  { href: "/#trust", label: "Trust" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--signy-border)]/80 bg-[color:var(--signy-canvas)]/88 backdrop-blur-xl">
      <div className="signy-shell flex min-h-20 items-center justify-between gap-6">
        <Link href="/" className="inline-flex items-center gap-3 text-xl font-semibold tracking-[-0.04em]" aria-label="Signy home">
          <span className="signy-mark" aria-hidden="true"><span /></span>
          Signy
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm text-[var(--signy-muted)] md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-[var(--signy-ink)]">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link href="/#demo" className="button-dark">
          Request a demo
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
