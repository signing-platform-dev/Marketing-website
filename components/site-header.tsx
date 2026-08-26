const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#solutions", label: "Solutions" },
  { href: "#platform", label: "Platform" },
  { href: "#trust", label: "Trust" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-[var(--signy-border)] bg-[color:var(--signy-canvas)]/90 backdrop-blur">
      <div className="signy-shell flex min-h-20 items-center justify-between gap-6">
        <a href="#top" className="text-xl font-semibold tracking-[-0.03em]" aria-label="Signy home">
          Signy
        </a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-sm text-[var(--signy-muted)] md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-[var(--signy-ink)]">
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#demo"
          className="rounded-full bg-[var(--signy-ink)] px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
        >
          Request a demo
        </a>
      </div>
    </header>
  );
}
