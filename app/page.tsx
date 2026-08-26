import { HeroExperience } from "@/components/hero-experience";
import { IndustryExplorer } from "@/components/industry-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WorkflowPreview } from "@/components/workflow-preview";
import { getPublishableClaims } from "@/content/claims/public-claims";

const platformSurfaces = [
  ["01", "Desktop signing", "A focused signing experience for desk and branch workflows."],
  ["02", "Tablet signing", "A touch-first signing experience for mobile or counter-based workflows."],
  ["03", "Administration", "Operational visibility and tenant administration belong outside the signer journey."],
  ["04", "Integration", "The signing layer should connect to the business process around it rather than replace that process."],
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
              Public product experience · Track M
            </div>
            <h1 className="mt-7 text-[clamp(3.35rem,7vw,6.4rem)] font-semibold leading-[0.88] tracking-[-0.067em]">
              Make the signing step feel like part of the workflow.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--signy-muted)] sm:text-xl">
              {primaryClaim} Signy is being shaped as a focused layer between the document that needs attention, the person who needs to sign, and the system that needs the completed result.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#demo" className="button-dark button-large">
                Request a demo <span aria-hidden="true">↗</span>
              </a>
              <a href="#how-it-works" className="button-light button-large">
                Explore the journey <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-[var(--signy-border)] pt-5 text-xs font-medium text-[var(--signy-muted)]">
              <span>Evidence-gated public claims</span>
              <span>Designed for multiple organizational contexts</span>
              <span>Built separately from the Admin Portal</span>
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
              The surrounding business process can differ by industry. The public story stays simple: prepare what needs attention, route it to the right signing experience, complete the signing step, and return a completed record to the controlled workflow.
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
            These are illustrative workflow stories, not claims that every configuration is generally available. Each future industry page will separate the business problem, the signing moment, and the evidence-backed product capability.
          </p>
        </div>
        <IndustryExplorer />
      </section>

      <section id="platform" className="platform-section py-24 text-white sm:py-32">
        <div className="signy-shell">
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-end">
            <div>
              <p className="section-kicker section-kicker-dark">Platform story</p>
              <h2 className="section-title mt-4 max-w-2xl text-white">Technology that stays behind the signing story.</h2>
            </div>
            <p className="m-0 max-w-2xl text-lg leading-8 text-white/62 lg:justify-self-end">
              The marketing site will introduce product surfaces as their wording is approved. The goal is not to bury visitors in architecture; it is to show where each experience sits in the end-to-end journey.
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
                Public Claims Register
              </div>
              <h2 className="section-title mt-7 max-w-3xl">A marketing claim should be able to point back to evidence.</h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--signy-muted)]">
                Product, hardware, integration, security, performance, availability, compliance, and certification statements are not treated as interchangeable marketing copy. They move through an explicit evidence state before they are allowed onto the public site.
              </p>
            </div>

            <div className="claim-ledger" aria-label="Example public claim lifecycle">
              {[
                ["01", "Evidence captured", "Audit, test, legal or product evidence exists"],
                ["02", "Wording approved", "The public sentence matches what the evidence proves"],
                ["03", "Published", "Only verified wording becomes eligible for the site"],
              ].map(([number, title, description]) => (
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
              The final request-demo experience will ask for only the information needed to understand the organization, industry, and intended signing use case. Secure delivery and privacy requirements will be implemented before the form goes live.
            </p>
            <div className="mt-9 inline-flex rounded-full border border-[var(--signy-border)] bg-white px-6 py-3 text-sm font-medium text-[var(--signy-muted)] shadow-sm">
              Demo request form · intentionally not live yet
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
