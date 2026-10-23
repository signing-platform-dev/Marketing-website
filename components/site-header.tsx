"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type MenuKey = "product" | "solutions" | "use-cases";

type NavigationLink = {
  href: string;
  label: string;
  description?: string;
};

type NavigationMenu = {
  key: MenuKey;
  label: string;
  panelClass: string;
  groups: Array<{
    title: string;
    links: NavigationLink[];
  }>;
  feature: NavigationLink & { eyebrow: string };
};

const navigationMenus: NavigationMenu[] = [
  {
    key: "product",
    label: "Product",
    panelClass: "nav-menu-panel-product",
    groups: [
      {
        title: "Explore Signy",
        links: [
          { href: "/demo", label: "Try the interactive demo", description: "Prepare, review and sign a fictional sample document." },
          { href: "/platform", label: "Platform overview", description: "See the product surfaces around the signing moment." },
          { href: "/how-it-works", label: "How it works", description: "Follow a request from preparation to completion." },
        ],
      },
    ],
    feature: {
      eyebrow: "Product story",
      href: "/platform",
      label: "A focused signing layer",
      description: "Keep the signer experience simple while the surrounding workflow keeps its context and control.",
    },
  },
  {
    key: "solutions",
    label: "Solutions",
    panelClass: "nav-menu-panel-solutions",
    groups: [
      {
        title: "By industry",
        links: [
          { href: "/solutions/banking", label: "Banking" },
          { href: "/solutions/healthcare", label: "Healthcare" },
          { href: "/solutions/government", label: "Government" },
          { href: "/solutions/insurance", label: "Insurance" },
          { href: "/solutions/education", label: "Education" },
          { href: "/solutions/professional-services", label: "Professional services" },
        ],
      },
    ],
    feature: {
      eyebrow: "All industries",
      href: "/solutions",
      label: "Begin with the work",
      description: "Explore how Signy may fit without replacing the business system that owns the wider process.",
    },
  },
  {
    key: "use-cases",
    label: "Use cases",
    panelClass: "nav-menu-panel-use-cases",
    groups: [
      {
        title: "Common signing moments",
        links: [
          { href: "/use-cases/customer-onboarding", label: "Customer onboarding" },
          { href: "/use-cases/consent-acknowledgements", label: "Consent & acknowledgements" },
          { href: "/use-cases/agreements-approvals", label: "Agreements & approvals" },
          { href: "/use-cases/branch-counter-signing", label: "Branch & counter signing" },
          { href: "/use-cases/service-confirmation", label: "Service confirmation" },
        ],
      },
    ],
    feature: {
      eyebrow: "Use-case library",
      href: "/use-cases",
      label: "Start with the signing moment",
      description: "See the handoffs before, during and after a document is signed.",
    },
  },
];

const directLinks = [{ href: "/trust", label: "Trust" }];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg className={open ? "nav-chevron nav-chevron-open" : "nav-chevron"} viewBox="0 0 12 8" aria-hidden="true">
      <path d="m1 1 5 5 5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
    </svg>
  );
}

export function SiteHeader() {
  const [activeMenu, setActiveMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>("product");
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Partial<Record<MenuKey, HTMLButtonElement | null>>>({});

  function isActive(href: string) {
    const current = pathname.replace(/\/$/, "") || "/";
    return current === href || current.startsWith(`${href}/`);
  }

  function menuIsActive(menu: NavigationMenu) {
    return menu.groups.some((group) => group.links.some((link) => isActive(link.href))) || isActive(menu.feature.href);
  }

  function closeMobileNavigation(restoreFocus = false) {
    setMobileOpen(false);
    if (restoreFocus) {
      window.requestAnimationFrame(() => mobileButtonRef.current?.focus());
    }
  }

  useEffect(() => {
    if (!activeMenu && !mobileOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;

      if (mobileOpen) {
        setMobileOpen(false);
        window.requestAnimationFrame(() => mobileButtonRef.current?.focus());
        return;
      }

      if (activeMenu) {
        const previousMenu = activeMenu;
        setActiveMenu(null);
        window.requestAnimationFrame(() => triggerRefs.current[previousMenu]?.focus());
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (activeMenu && !headerRef.current?.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [activeMenu, mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  return (
    <header ref={headerRef} className="site-header">
      <div className="signy-shell site-header-inner">
        <Link href="/" onClick={() => closeMobileNavigation()} className="site-logo" aria-label="Signy home">
          <span className="signy-mark" aria-hidden="true"><span /></span>
          Signy
        </Link>

        <nav aria-label="Primary navigation" className="desktop-navigation">
          {navigationMenus.map((menu) => {
            const open = activeMenu === menu.key;
            const active = menuIsActive(menu);
            const panelId = `desktop-${menu.key}-navigation`;

            return (
              <div
                key={menu.key}
                className="nav-menu-wrap"
                onMouseEnter={() => setActiveMenu(menu.key)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button
                  ref={(node) => { triggerRefs.current[menu.key] = node; }}
                  type="button"
                  className={active ? "nav-menu-trigger nav-menu-trigger-active" : "nav-menu-trigger"}
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => setActiveMenu((current) => current === menu.key ? null : menu.key)}
                  onKeyDown={(event) => {
                    if (event.key !== "ArrowDown") return;
                    event.preventDefault();
                    setActiveMenu(menu.key);
                    window.requestAnimationFrame(() => {
                      document.querySelector<HTMLAnchorElement>(`#${panelId} a`)?.focus();
                    });
                  }}
                >
                  {menu.label}
                  <Chevron open={open} />
                </button>

                {open ? (
                  <div id={panelId} className={`nav-menu-panel ${menu.panelClass}`}>
                    <div className="nav-menu-content">
                      {menu.groups.map((group) => (
                        <div key={group.title}>
                          <div className="nav-menu-label">{group.title}</div>
                          <div className="nav-menu-links">
                            {group.links.map((link) => (
                              <Link
                                key={link.href}
                                href={link.href}
                                className="nav-menu-link"
                                onClick={() => setActiveMenu(null)}
                                aria-current={isActive(link.href) ? "page" : undefined}
                              >
                                <span>{link.label}</span>
                                {link.description ? <small>{link.description}</small> : null}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <Link href={menu.feature.href} className="nav-menu-feature" onClick={() => setActiveMenu(null)}>
                      <span className="nav-menu-feature-eyebrow">{menu.feature.eyebrow}</span>
                      <strong>{menu.feature.label}</strong>
                      <small>{menu.feature.description}</small>
                    </Link>
                  </div>
                ) : null}
              </div>
            );
          })}

          {directLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href) ? "site-nav-link site-nav-link-active" : "site-nav-link"}
              aria-current={isActive(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="site-header-actions">
          <Link href="/contact" className="header-contact-link">Contact</Link>
          <Link href="/platform" className="button-light header-platform-cta">See platform</Link>
          <div data-testid="desktop-demo-cta" className="desktop-demo-cta">
            <Link href="/request-demo" className="button-dark">Request a demo</Link>
          </div>

          <button
            ref={mobileButtonRef}
            type="button"
            className="mobile-menu-button"
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            data-testid="mobile-menu-button"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span className={mobileOpen ? "mobile-menu-line mobile-menu-line-one-open" : "mobile-menu-line"} />
            <span className={mobileOpen ? "mobile-menu-line mobile-menu-line-two-open" : "mobile-menu-line"} />
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div id="mobile-navigation" data-testid="mobile-navigation" className="mobile-navigation">
          <nav aria-label="Mobile navigation" className="signy-shell mobile-navigation-inner">
            {navigationMenus.map((menu) => {
              const expanded = mobileSection === menu.key;
              const panelId = `mobile-${menu.key}-navigation`;
              return (
                <div key={menu.key} className="mobile-nav-section">
                  <button
                    type="button"
                    className="mobile-nav-trigger"
                    aria-expanded={expanded}
                    aria-controls={panelId}
                    onClick={() => setMobileSection((current) => current === menu.key ? null : menu.key)}
                  >
                    {menu.label}
                    <Chevron open={expanded} />
                  </button>
                  {expanded ? (
                    <div id={panelId} className="mobile-nav-panel">
                      {menu.groups.flatMap((group) => group.links).map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="mobile-nav-link"
                          onClick={() => closeMobileNavigation()}
                          aria-current={isActive(link.href) ? "page" : undefined}
                        >
                          <span>{link.label}</span>
                          {link.description ? <small>{link.description}</small> : null}
                        </Link>
                      ))}
                      <Link href={menu.feature.href} className="mobile-nav-all-link" onClick={() => closeMobileNavigation()}>
                        {menu.feature.eyebrow}
                      </Link>
                    </div>
                  ) : null}
                </div>
              );
            })}

            {directLinks.map((link) => (
              <Link key={link.href} href={link.href} className="mobile-nav-direct" onClick={() => closeMobileNavigation()}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="mobile-nav-direct" onClick={() => closeMobileNavigation()}>Contact</Link>

            <div className="mobile-nav-actions">
              <Link href="/platform" className="button-light button-large" onClick={() => closeMobileNavigation()}>See platform</Link>
              <Link href="/demo" className="button-light button-large" onClick={() => closeMobileNavigation()}>Try interactive demo</Link>
              <div data-testid="mobile-demo-cta">
                <Link href="/request-demo" className="button-dark button-large" onClick={() => closeMobileNavigation()}>Request a demo</Link>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
