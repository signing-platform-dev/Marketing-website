import { IndustryExplorer } from "@/components/industry-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkflowPreview } from "@/components/workflow-preview";
import { getPublishableClaims } from "@/content/claims/public-claims";
import Image from "next/image";
import Link from "next/link";

const platformSurfaces = [
  ["01", "Desktop signing", "A focused experience for desk and branch signing moments."],
  ["02", "Tablet signing", "A touch-first experience for counter or mobile signing moments."],
  ["03", "Administration", "Operational oversight stays separate from the signer-facing flow."],
  ["04", "Integration", "The signing layer is designed to sit inside the business process around it."],
];

const trustPrinciples = [
  ["01", "Clear scope", "Understand where the signing step starts, ends and hands control back to the wider workflow."],
  ["02", "Specific statements", "Product claims stay tied to capability that can be supported and demonstrated."],
  ["03", "Fit before promise", "The workflow and deployment context are understood before broad commitments are made."],
];

const heroIndustries = [
  ["Banking", "/solutions/banking"],
  ["Healthcare", "/solutions/healthcare"],
  ["Government", "/solutions/government"],
  ["Professional services", "/solutions/professional-services"],
];

export default function Home() {
  const publishableClaims = getPublishableClaims();
  const primaryClaim = publishableClaims[0]?.publicWording ?? "Signing workflows built to fit the way your organization works.";

  return (
    <main id="top">
      <SiteHeader />

      <section className="hero-section">
        <div className="signy-shell home-hero-grid">
          <div className="hero-copy home-hero-copy">
            <Link href="/how-it-works" className="hero-announcement">
              <span>Document signing built around your workflow</span>
              <strong>See how it works</strong>
              <span aria-hidden="true">→</span>
            </Link>

            <h1 className="hero-title">Document signing that stays connected to the work.</h1>
            <p className="hero-description">
              {primaryClaim} Give signers a focused experience while the surrounding process keeps its context, ownership and control.
            </p>

            <div className="hero-actions">
              <Link href="/request-demo" className="button-dark button-large">Request a demo</Link>
              <Link href="/platform" className="button-light button-large">Explore the platform</Link>
            </div>

            <nav className="hero-industry-proof" aria-label="Explore Signy by industry">
              <span>Explore workflows for</span>
              {heroIndustries.map(([label, href]) => (
                <Link key={href} href={href}>{label}</Link>
              ))}
            </nav>
          </div>

          <div className="home-hero-media">
            <Image
              src="/images/signy-workflow.webp"
              alt="A colorful document-signing workflow from preparation to completion"
              fill
              priority
              sizes="(min-width: 1024px) 54vw, 100vw"
            />
            <div className="home-hero-media-badge">
              <span>One connected signing journey</span>
              <span className="text-[var(--signy-success)]">● Complete</span>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="bg-[var(--signy-paper)] py-24 sm:py-28">
        <div className="signy-shell">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
            <div>
              <p className="section-kicker">How Signy works</p>
              <h2 className="section-title mt-4">One clear signing story.</h2>
            </div>
            <p className="m-0 max-w-2xl text-lg leading-8 text-[var(--signy-muted)] lg:justify-self-end">
              From an approved document to a completed record, the journey stays understandable: prepare what needs attention, route it to the right signing experience, complete the signing step and return the result to the controlled workflow.
            </p>
          </div>
          <div className="mt-14">
            <WorkflowPreview />
          </div>
          <div className="mt-10">
            <Link href="/how-it-works" className="text-link">Follow the complete journey <span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>

      <section id="solutions" className="signy-shell py-24 sm:py-32">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="section-kicker">Solutions by industry</p>
            <h2 className="section-title mt-4 max-w-2xl">Start with the work people are already trying to finish.</h2>
          </div>
          <p className="m-0 max-w-xl text-base leading-7 text-[var(--signy-muted)] lg:justify-self-end">
            Explore how the same signing layer can sit inside different operational journeys. Each story focuses on the business handoff around the signing moment, so you can see where Signy may fit without replacing the systems you already depend on.
          </p>
        </div>
        <IndustryExplorer />
      </section>

      <section id="platform" className="platform-section py-24 text-white sm:py-32">
        <div className="signy-shell">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="section-kicker section-kicker-dark">Platform</p>
              <h2 className="section-title mt-4 max-w-2xl text-white">Technology that stays behind the signing story.</h2>
            </div>
            <p className="m-0 max-w-2xl text-lg leading-8 text-white/70 lg:justify-self-end">
              Signy is structured around distinct product surfaces with distinct jobs. The signer-facing experience stays focused while administration, operational oversight and integration sit around it rather than competing with it.
            </p>
          </div>

          <div className="platform-surface-grid">
            {platformSurfaces.map(([number, title, description]) => (
              <article key={title} className="slack-card platform-surface-card">
                <div className="flex items-start justify-between gap-6">
                  <span className="platform-card-number text-xs font-semibold tracking-[0.16em]">{number}</span>
                  <span className="slack-card-arrow platform-card-arrow" aria-hidden="true">↗</span>
                </div>
                <h3 className="mt-12 text-xl font-semibold tracking-[-0.03em]">{title}</h3>
                <p className="platform-card-copy mt-3 max-w-md text-sm leading-6">{description}</p>
              </article>
            ))}
          </div>

          <Link href="/platform" className="button-white mt-10">Explore the platform</Link>
        </div>
      </section>

      <section id="trust" className="bg-[var(--signy-lavender)] py-24 sm:py-32">
        <div className="signy-shell">
          <div className="trust-panel">
            <div>
              <p className="section-kicker">Trust by design</p>
              <h2 className="section-title mt-5 max-w-3xl">Confidence starts with clear boundaries.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--signy-muted)]">
                A trustworthy product story should make it easy to understand what Signy does, what remains in the surrounding business system and which statements can be supported today. Roadmap ideas stay roadmap ideas until they are ready to become promises.
              </p>
              <Link href="/trust" className="button-light mt-7">Explore our trust approach</Link>
            </div>

            <div className="trust-panel-aside">
              <div className="trust-visual">
                <Image
                  src="/images/signy-trust.webp"
                  alt="A signed document protected by clear controls and connected handoffs"
                  fill
                  sizes="(min-width: 1024px) 34vw, 100vw"
                />
              </div>
              <div className="claim-ledger" aria-label="Signy trust principles">
                {trustPrinciples.map(([number, title, description]) => (
                  <div key={number} className="claim-row">
                    <span className="claim-number">{number}</span>
                    <div>
                      <div className="text-sm font-semibold">{title}</div>
                      <div className="mt-1 text-xs leading-5 text-[var(--signy-muted)]">{description}</div>
                    </div>
                    <span className="ml-auto text-[var(--signy-success)]" aria-hidden="true">●</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="demo" className="demo-section py-24 text-white sm:py-32">
        <div className="signy-shell">
          <div className="mx-auto max-w-4xl text-center">
            <p className="section-kicker section-kicker-dark">A better next conversation</p>
            <h2 className="large-section-title mt-4">Show us the document-signing moment in your workflow.</h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/72">
              Tell us about your organization, industry and signing workflow. We’ll use that context to shape a useful product conversation around the moment a document needs to move from ready to signed.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link href="/request-demo" className="button-white button-large">Request a demo</Link>
              <Link href="/platform" className="button-ghost-light button-large">Explore the platform</Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
