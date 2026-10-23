import Link from "next/link";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["How it works", "/how-it-works"],
      ["Interactive demo", "/demo"],
      ["Platform", "/platform"],
      ["Trust", "/trust"],
    ],
  },
  {
    title: "Discover",
    links: [
      ["Solutions by industry", "/solutions"],
      ["Use cases", "/use-cases"],
      ["Request a demo", "/request-demo"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Information",
    links: [
      ["Privacy", "/privacy"],
      ["Legal", "/legal"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--signy-border)] bg-white py-14 text-[var(--signy-ink)]">
      <div className="signy-shell grid gap-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_0.7fr_0.7fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.035em]" aria-label="Signy home">
            <span className="signy-mark" aria-hidden="true"><span /></span>
            Signy
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-[var(--signy-muted)]">
            Signy helps organizations fit document signing into the workflows they already use, with a focused signing experience and clear handoffs to the systems around it.
          </p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <div className="text-xs font-bold uppercase tracking-[0.13em] text-[var(--signy-ink)]">{group.title}</div>
            <div className="mt-4 flex flex-col gap-3 text-sm text-[var(--signy-muted)]">
              {group.links.map(([label, href]) => (
                <Link key={label} href={href} className="transition-colors hover:text-[var(--signy-plum-bright)] hover:underline hover:underline-offset-4">{label}</Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="signy-shell mt-12 flex flex-col gap-3 border-t border-[var(--signy-border)] pt-6 text-xs text-[var(--signy-muted)] sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Signy.</span>
        <span>Availability and deployment scope are confirmed for each implementation.</span>
      </div>
    </footer>
  );
}
