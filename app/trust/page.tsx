import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublishableClaims } from "@/content/claims/public-claims";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Trust & public claims",
  description: "See how Signy separates product storytelling from evidence-backed public claims while the platform matures.",
};

const governedAreas = [
  "Product capability",
  "Devices & integrations",
  "Security & evidence",
  "Privacy & data handling",
  "Performance & availability",
  "Compliance & certification",
  "Scale & customer outcomes",
];

export default function TrustPage() {
  const claims = getPublishableClaims();

  return (
    <main id="top">
      <SiteHeader />
      <section className="hero-section border-b border-[var(--signy-border)] py-20 sm:py-28">
        <div className="signy-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <span className="eyebrow-pill">Trust & public claims</span>
            <h1 className="mt-7 max-w-5xl text-[clamp(3.7rem,8vw,7rem)] font-semibold leading-[0.89] tracking-[-0.07em]">
              The website should never become more confident than the evidence behind it.
            </h1>
          </div>
          <p className="m-0 max-w-xl text-lg leading-8 text-[var(--signy-muted)]">
            Track M uses a version-controlled Public Claims Register so marketing wording can evolve with the platform without quietly turning planned, experimental, or unverified capabilities into promises.
          </p>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-kicker">Governed areas</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Material claims pass through one evidence gate.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {governedAreas.map((area, index) => (
              <div key={area} className="flex items-center gap-4 rounded-[1.2rem] border border-[var(--signy-border)] bg-white p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--signy-canvas)] text-xs font-semibold text-[var(--signy-accent-strong)]">0{index + 1}</span>
                <span className="text-sm font-semibold">{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--signy-border)] bg-white py-20 sm:py-24">
        <div className="signy-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="section-kicker">Approved public wording</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em]">Only verified claims appear here.</h2>
            <p className="mt-5 text-sm leading-6 text-[var(--signy-muted)]">Internal evidence references, pending statements and prohibited wording remain outside the public page.</p>
          </div>
          <div className="claim-ledger">
            {claims.length > 0 ? claims.map((claim, index) => (
              <div key={claim.id} className="claim-row">
                <span className="claim-number">0{index + 1}</span>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--signy-muted)]">Approved for public use</div>
                  <p className="mt-1.5 text-sm font-medium">{claim.publicWording}</p>
                </div>
              </div>
            )) : (
              <div className="p-6 text-sm text-[var(--signy-muted)]">No public claims have been approved yet.</div>
            )}
          </div>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="rounded-[2rem] bg-[var(--signy-ink)] p-8 text-white sm:p-12">
          <p className="section-kicker section-kicker-dark">What this prevents</p>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {["A future capability presented as generally available", "A control described as a certification it has not earned", "A performance or availability number invented for marketing"].map((item) => (
              <div key={item} className="rounded-[1.3rem] border border-white/10 bg-white/5 p-6 text-sm leading-6 text-white/72">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--signy-border)] bg-white py-20 text-center sm:py-24">
        <div className="signy-shell">
          <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Product storytelling and technical assurance can move in parallel—without confusing the two.</h2>
          <Link href="/how-it-works" className="button-dark button-large mt-8">See the product story <span aria-hidden="true">↗</span></Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
