import { HeroExperience } from "@/components/hero-experience";
import { IndustryExplorer } from "@/components/industry-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkflowPreview } from "@/components/workflow-preview";
import { getPublishableClaims } from "@/content/claims/public-claims";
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

export default function Home() {
  const publishableClaims = getPublishableClaims();
  const primaryClaim = publishableClaims[0]?.publicWording ?? "Signing workflows built to fit the way your organization works.";

  return (
    <main id="top">
      <SiteHeader />

      <section className="hero-section">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="hero-orb hero-orb-two" aria-hidden="true" />
        <div className="signy-shell relative z-10 grid min-h-[calc(100vh-5rem)] items-center gap-14 py-16 lg:grid-cols-[0.94fr_1.06fr] lg:py-20">
          <div className="max-w-2xl">
            <div className="eyebrow-pill">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--signy-accent)]" />
              Document signing · connected to the work around it
            </div>
            <h1 className="mt-7 text-[clamp(3.35rem,7vw,6.4rem)] font-semibold leading-[0.88] tracking-[-0.067em]">
              Make the signing step feel like part of the workflow.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--signy-muted)] sm:text-xl">
              {primaryClaim} Keep the signing moment focused for the signer while the surrounding business process keeps its context and control.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/request-demo" className="button-dark button-large">
                Request a demo <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/how-it-works" className="button-light button-large">
                Explore the journey <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--signy-border)] pt-5 text-xs font-medium text-[var(--signy-muted)]">
              <span>A clear signing journey</span>
              <span>Designed around existing workflows</span>
              <span>Scope kept specific and verifiable</span>
            </div>
          </div>

          <HeroExperience />
        </div>
      </section>

      <section id="how-it-works" className="border-y border-[var(--signy-border)] bg-white py-24 sm:py-28">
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
            <p className="m-0 max-w-2xl text-lg leading-8 text-white/62 lg:justify-self-end">
              Signy is structured around distinct product surfaces with distinct jobs. The signer-facing experience stays focused while administration, operational oversight and integration sit around it rather than competing with it.
            </p>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 md:grid-cols-2">
            {platformSurfaces.map(([number, title, description]) => (
              <article key={title} className="group bg-[var(--signy-ink)] p-7 transition-colors hover:bg-white/[0.045] sm:p-9">
                <div className="flex items-start justify-between gap-6">
                  <span className="text-xs font-semibold tracking-[0.16em] text-[var(--signy-accent)]">{number}</span>
                  <span className="text-white/30 transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
                </div>
                <h3 className="mt-12 text-2xl font-semibold tracking-[-0.035em]">{title}</h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-white/55">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="trust" className="bg-[var(--signy-paper)] py-24 sm:py-32">
        <div className="signy-shell">
          <div className="trust-panel">
            <div>
              <div className="eyebrow-pill eyebrow-pill-dark">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--signy-accent)]" />
                Trust by design
              </div>
              <h2 className="section-title mt-7 max-w-3xl">Confidence starts with clear boundaries.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--signy-muted)]">
                A trustworthy product story should make it easy to understand what Signy does, what remains in the surrounding business system and which statements can be supported today. Roadmap ideas stay roadmap ideas until they are ready to become promises.
              </p>
              <Link href="/trust" className="button-light mt-7">Explore our trust approach <span aria-hidden="true">↗</span></Link>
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
      </section>

      <section id="demo" className="demo-section py-24 sm:py-32">
        <div className="signy-shell">
          <div className="mx-auto max-w-4xl text-center">
            <p className="section-kicker">A better next conversation</p>
            <h2 className="mt-4 text-[clamp(2.8rem,6vw,5.5rem)] font-semibold leading-[0.94] tracking-[-0.06em]">
              Show us the document-signing moment in your workflow.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[var(--signy-muted)]">
              Tell us about your organization, industry and signing workflow. We’ll use that context to shape a useful product conversation around the moment a document needs to move from ready to signed.
            </p>
            <div className="mt-9 flex justify-center">
              <Link href="/request-demo" className="button-dark button-large">Request a demo <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
