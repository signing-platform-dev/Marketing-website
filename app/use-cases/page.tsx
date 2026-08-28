import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { useCases } from "@/content/use-cases";
import { getUseCaseVisual } from "@/content/visuals";
import type { Metadata } from "next";
import Image from "next/image";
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
          <h1 className="page-title mt-5 max-w-5xl">
            Move documents from ready to completed—without losing context.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--signy-muted)]">
            These are illustrative workflow patterns, not promises that Signy replaces the system owning the wider business process.
          </p>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="grid gap-4 md:grid-cols-2">
          {useCases.map((useCase, index) => {
            const visual = getUseCaseVisual(useCase.slug);
            return (
              <Link key={useCase.slug} href={`/use-cases/${useCase.slug}`} className="slack-card resource-card group">
                <div className="resource-card-media">
                  <Image
                    src={visual.src}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    style={{ objectPosition: visual.objectPosition ?? "center" }}
                  />
                  <span className="resource-card-index">0{index + 1}</span>
                </div>
                <div className="resource-card-content">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signy-muted)]">{useCase.eyebrow}</div>
                  <h2 className="resource-card-title">{useCase.label}</h2>
                  <p className="resource-card-copy max-w-xl">{useCase.outcome}</p>
                  <span className="slack-card-arrow" aria-hidden="true">↗</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
