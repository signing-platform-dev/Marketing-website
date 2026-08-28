import { JourneyStory } from "@/components/journey-story";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { withBasePath } from "@/lib/routing";
import type { Metadata } from "next";
import Image from "next/image";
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
        <div className="signy-shell page-hero-grid">
          <div>
            <span className="eyebrow-pill">How Signy works</span>
            <h1 className="page-title mt-7 max-w-5xl">
              Make signing feel like part of the workflow.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--signy-muted)] sm:text-lg sm:leading-8">
              An approved document reaches signing, moves through the right experience and returns to the surrounding process as a completed record.
            </p>
          </div>
          <div className="page-hero-media">
            <Image
              src={withBasePath("/images/signy-workflow.webp")}
              alt="A colorful journey from document preparation through signing and completion"
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
            />
          </div>
        </div>
      </section>

      <JourneyStory />

      <section className="border-y border-[var(--signy-border)] bg-white py-20 sm:py-24">
        <div className="signy-shell grid gap-5 md:grid-cols-3">
          {[
            ["Narrow by design", "Signy should explain the signing layer without pretending to replace the business system that owns the wider process."],
            ["States matter", "Visitors should understand where a document is in its journey rather than seeing signing as a single unexplained button."],
            ["Claims stay gated", "Device, integration, security, compliance, scale and availability statements remain tied to the Public Claims Register."],
          ].map(([title, copy], index) => (
            <article key={title} className="slack-card role-card">
              <span className="role-card-number">0{index + 1}</span>
              <h2 className="mt-8 text-xl font-semibold tracking-[-0.03em]">{title}</h2>
              <p className="mt-4 text-sm leading-6 text-[var(--signy-muted)]">{copy}</p>
              <span className="slack-card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="signy-shell py-20 text-center sm:py-28">
        <p className="section-kicker">Explore the fit</p>
        <h2 className="large-section-title mx-auto mt-5 max-w-4xl">The same signing story can appear inside very different organizations.</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/solutions" className="button-dark button-large">Explore industries <span aria-hidden="true">↗</span></Link>
          <Link href="/use-cases" className="button-light button-large">Explore use cases</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
