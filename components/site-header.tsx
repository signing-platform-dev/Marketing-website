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
    <header className="site-header">
      <div className="site-header-inner signy-shell flex items-center justify-between gap-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-3 text-[1.08rem] font-bold tracking-[-0.035em]"
          aria-label="Signy home"
        >
          <span className="signy-mark" aria-hidden="true"><span /></span>
          Signy
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 text-[0.84rem] font-medium text-[var(--signy-ink)] lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[var(--signy-plum-bright)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block" data-testid="desktop-demo-cta">
            <Link href="/request-demo" className="button-dark">
              Request a demo
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="lg:hidden">
            <button
              type="button"
              className="mobile-menu-button"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              data-testid="mobile-menu-button"
              onClick={() => setOpen((value) => !value)}
            >
              <span className={open ? "mobile-menu-line mobile-menu-line-one-open" : "mobile-menu-line"} />
              <span className={open ? "mobile-menu-line mobile-menu-line-two-open" : "mobile-menu-line"} />
            </button>
          </div>
        </div>
      </div>

      {open ? (
        <div id="mobile-navigation" data-testid="mobile-navigation" className="site-mobile-menu lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col px-5 py-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-[var(--signy-border)] py-3.5 text-base font-semibold tracking-[-0.02em] last:border-b-0"
              >
                {link.label}
              </Link>
            ))}
            <div className="sm:hidden" data-testid="mobile-demo-cta">
              <Link href="/request-demo" onClick={() => setOpen(false)} className="button-dark mt-3 w-full">
                Request a demo <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
