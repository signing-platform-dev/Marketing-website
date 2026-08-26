"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/solutions", label: "Solutions" },
  { href: "/use-cases", label: "Use cases" },
  { href: "/platform", label: "Platform" },
  { href: "/trust", label: "Trust" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--signy-border)]/80 bg-[color:var(--signy-canvas)]/88 backdrop-blur-xl">
      <div className="signy-shell flex min-h-20 items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} className="inline-flex items-center gap-3 text-xl font-semibold tracking-[-0.04em]" aria-label="Signy home">
          <span className="signy-mark" aria-hidden="true"><span /></span>
          Signy
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 text-sm text-[var(--signy-muted)] lg:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-[var(--signy-ink)]">{link.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/request-demo" className="button-dark hidden sm:inline-flex">
            Request a demo
            <span aria-hidden="true">↗</span>
          </Link>
          <div className="lg:hidden">
            <button
              type="button"
              className="mobile-menu-button"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
            >
              <span className={open ? "mobile-menu-line mobile-menu-line-one-open" : "mobile-menu-line"} />
              <span className={open ? "mobile-menu-line mobile-menu-line-two-open" : "mobile-menu-line"} />
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div id="mobile-navigation" className="border-t border-[var(--signy-border)] bg-[var(--signy-canvas)] lg:hidden">
          <nav aria-label="Mobile navigation" className="signy-shell flex flex-col py-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-[var(--signy-border)] py-4 text-lg font-medium tracking-[-0.02em] last:border-b-0">{link.label}</Link>
            ))}
            <Link href="/request-demo" onClick={() => setOpen(false)} className="button-dark mt-4 sm:hidden">Request a demo <span aria-hidden="true">↗</span></Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
