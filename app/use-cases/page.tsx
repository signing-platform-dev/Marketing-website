import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useCases } from "@/content/use-cases";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Use cases",
  description: "Explore illustrative document-signing use cases for Signy, from customer onboarding and consent to agreements and service confirmation.",
};

export default function UseCasesPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="border-b border-[var(--signy-border)] bg-white py-20 sm:py-28">
        <div className="signy-shell">
          <p className="section-kicker">Use cases</p>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.5rem,7vw,6.4rem)] font-semibold leading-[0.91] tracking-[-0.068em]">
            Start with the moment a document needs to move from ready to completed.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--signy-muted)]">
            These are illustrative workflow patterns, not promises that Signy replaces the system owning the wider business process.
          </p>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="grid gap-4 md:grid-cols-2">
          {useCases.map((useCase, index) => (
            <Link key={useCase.slug} href={`/use-cases/${useCase.slug}`} className="group rounded-[1.7rem] border border-[var(--signy-border)] bg-white p-7 transition-transform hover:-translate-y-1 sm:p-8">
              <div className="flex items-start justify-between gap-6">
                <span className="text-xs font-semibold tracking-[0.16em] text-[var(--signy-accent-strong)]">0{index + 1}</span>
                <span className="text-[var(--signy-muted)] transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
              </div>
              <div className="mt-14 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signy-muted)]">{useCase.eyebrow}</div>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em]">{useCase.label}</h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--signy-muted)]">{useCase.outcome}</p>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
