import { JourneyStory } from "@/components/journey-story";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How Signy works",
  description: "Follow an illustrative Signy signing journey from a prepared document through signing, completion, and controlled retrieval.",
};

export default function HowItWorksPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="hero-section border-b border-[var(--signy-border)] py-20 sm:py-28">
        <div className="hero-orb hero-orb-one" aria-hidden="true" />
        <div className="signy-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <span className="eyebrow-pill">How Signy works</span>
            <h1 className="mt-7 max-w-5xl text-[clamp(3.7rem,8vw,7.2rem)] font-semibold leading-[0.88] tracking-[-0.072em]">
              Make the signing moment feel like part of the workflow—not a detour from it.
            </h1>
          </div>
          <p className="m-0 max-w-xl text-lg leading-8 text-[var(--signy-muted)]">
            The public story is intentionally simple: an approved document reaches signing, the request moves through an appropriate signing experience, and the completed result returns to the surrounding process.
          </p>
        </div>
      </section>

      <JourneyStory />

      <section className="border-y border-[var(--signy-border)] bg-white py-20 sm:py-24">
        <div className="signy-shell grid gap-5 md:grid-cols-3">
          {[
            ["Narrow by design", "Signy should explain the signing layer without pretending to replace the business system that owns the wider process."],
            ["States matter", "Visitors should understand where a document is in its journey rather than seeing signing as a single unexplained button."],
            ["Claims stay gated", "Device, integration, security, compliance, scale and availability statements remain tied to the Public Claims Register."],
          ].map(([title, copy]) => (
            <article key={title} className="rounded-[1.5rem] border border-[var(--signy-border)] bg-[var(--signy-canvas)] p-6 sm:p-7">
              <h2 className="text-xl font-semibold tracking-[-0.03em]">{title}</h2>
              <p className="mt-4 text-sm leading-6 text-[var(--signy-muted)]">{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="signy-shell py-20 text-center sm:py-28">
        <p className="section-kicker">Explore the fit</p>
        <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">The same signing story can appear inside very different organizations.</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/solutions" className="button-dark button-large">Explore industries <span aria-hidden="true">↗</span></Link>
          <Link href="/use-cases" className="button-light button-large">Explore use cases</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
