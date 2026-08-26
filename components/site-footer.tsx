import Link from "next/link";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["How it works", "/how-it-works"],
      ["Platform", "/platform"],
      ["Trust", "/trust"],
    ],
  },
  {
    title: "Discover",
    links: [
      ["Solutions by industry", "/solutions"],
      ["Use cases", "/use-cases"],
      ["Request a demo", "/#demo"],
    ],
  },
  {
    title: "Industries",
    links: [
      ["Banking", "/solutions/banking"],
      ["Healthcare", "/solutions/healthcare"],
      ["Government", "/solutions/government"],
      ["Insurance", "/solutions/insurance"],
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[var(--signy-ink)] py-14 text-white">
      <div className="signy-shell grid gap-12 md:grid-cols-2 lg:grid-cols-[1.25fr_0.7fr_0.7fr_0.7fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 text-xl font-semibold tracking-[-0.035em]" aria-label="Signy home">
            <span className="signy-mark signy-mark-on-dark" aria-hidden="true"><span /></span>
            Signy
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/58">
            A public product experience for understanding where Signy can fit into document-signing workflows. Material product claims remain evidence-gated while the platform matures.
          </p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-white/42">{group.title}</div>
            <div className="mt-4 flex flex-col gap-3 text-sm text-white/72">
              {group.links.map(([label, href]) => (
                <Link key={label} href={href} className="transition-colors hover:text-white">{label}</Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="signy-shell mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/42 sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Signy. Public website under active development.</span>
        <span>No certification or availability claim is implied by this preview.</span>
      </div>
    </footer>
  );
}
