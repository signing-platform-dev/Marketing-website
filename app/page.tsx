import { SiteHeader } from "@/components/site-header";
import { WorkflowPreview } from "@/components/workflow-preview";

const industries = ["Banking", "Healthcare", "Government", "Insurance", "Education", "Professional services"];

export default function Home() {
  return (
    <main id="top">
      <SiteHeader />

      <section className="signy-shell grid min-h-[78vh] items-center gap-12 py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--signy-accent-strong)]">
            Signing, connected to the work around it
          </p>
          <h1 className="m-0 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            Move from ready-to-sign to a completed record with clarity.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--signy-muted)]">
            Signy is being built to help organizations coordinate signing across supported workflows while keeping the process understandable for staff, signers, administrators, and integrators.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#demo" className="rounded-full bg-[var(--signy-ink)] px-6 py-3.5 text-sm font-medium text-white">
              Request a demo
            </a>
            <a href="#how-it-works" className="rounded-full border border-[var(--signy-border)] bg-white px-6 py-3.5 text-sm font-medium">
              See how it works
            </a>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[var(--signy-radius-lg)] border border-[var(--signy-border)] bg-[var(--signy-surface)] p-7 shadow-[var(--signy-shadow-soft)]">
          <div className="mb-10 flex items-center justify-between border-b border-[var(--signy-border)] pb-4 text-xs text-[var(--signy-muted)]">
            <span>Signing journey</span>
            <span>Illustrative preview</span>
          </div>
          <div className="space-y-5">
            {[
              ["Document ready", "Prepared for the approved workflow"],
              ["Signing request", "Routed to the appropriate experience"],
              ["Signature step", "Signer reviews and completes"],
              ["Completed record", "Available for controlled retrieval"],
            ].map(([title, description], index) => (
              <div key={title} className="grid grid-cols-[36px_1fr] gap-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--signy-canvas)] text-xs font-semibold">
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium">{title}</div>
                  <div className="mt-1 text-sm text-[var(--signy-muted)]">{description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="border-y border-[var(--signy-border)] bg-white py-24">
        <div className="signy-shell">
          <div className="mb-12 max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--signy-accent-strong)]">How Signy works</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">One signing story. Different organizational contexts.</h2>
          </div>
          <WorkflowPreview />
        </div>
      </section>

      <section id="solutions" className="signy-shell py-24">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--signy-accent-strong)]">Solutions by industry</p>
            <h2 className="mt-4 max-w-xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">Start with the problem your organization is trying to solve.</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {industries.map((industry) => (
              <div key={industry} className="rounded-[var(--signy-radius-md)] border border-[var(--signy-border)] bg-white p-5 font-medium">
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="platform" className="bg-[var(--signy-ink)] py-24 text-white">
        <div className="signy-shell grid gap-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--signy-accent)]">Platform story</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">The technology should support the signing story—not overwhelm it.</h2>
          </div>
          <p className="m-0 max-w-xl text-lg leading-8 text-white/70">
            The public website will introduce supported Windows, Android, Wacom, cloud, administration, and integration capabilities only when their public wording is backed by the claims register and current audit evidence.
          </p>
        </div>
      </section>

      <section id="trust" className="signy-shell py-24">
        <div className="rounded-[var(--signy-radius-lg)] border border-[var(--signy-border)] bg-white p-8 sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--signy-accent-strong)]">Trust by evidence</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">We will market what the platform can prove.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--signy-muted)]">
            Product, device, integration, security, performance, availability, compliance, and certification claims are governed by a version-controlled public claims register instead of marketing guesswork.
          </p>
        </div>
      </section>

      <section id="demo" className="border-t border-[var(--signy-border)] bg-white py-24">
        <div className="signy-shell text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--signy-accent-strong)]">Next step</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">See where Signy could fit in your workflow.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-[var(--signy-muted)]">The request-demo flow will be added after its privacy, data-minimization, and secure-delivery requirements are defined.</p>
        </div>
      </section>
    </main>
  );
}
