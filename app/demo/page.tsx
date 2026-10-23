import { InteractiveDemo } from "@/components/interactive-demo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import Link from "next/link";
import type { Metadata } from "next";
import "./demo.css";

export const metadata: Metadata = {
  title: "Try the interactive Signy demo",
  description: "Try a guided, fictional document-signing journey with a sample agreement, signature and administration view. No account is required.",
  robots: { index: false, follow: false },
};

export default function DemoPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="border-b border-[var(--signy-border)] bg-white py-14 sm:py-20">
        <div className="signy-shell grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="section-kicker">Signy interactive demo</p>
            <h1 className="page-title mt-5 max-w-3xl">
              Experience a document-signing journey yourself.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--signy-muted)] sm:text-lg">
              Prepare a sample bank document, review it as a customer, add an example
              signature and see a simulated administration record.
            </p>
          </div>
          <div className="rounded-xl border border-[var(--signy-border)] bg-[var(--signy-paper)] p-5 sm:p-6">
            <h2 className="m-0 text-base font-semibold text-[var(--signy-ink)]">A safe place to explore</h2>
            <p className="mt-3 mb-0 text-sm leading-7 text-[var(--signy-muted)]">
              No account needed. All people, documents and records are fictional. The
              experience runs in your browser and does not sign, save or transmit a real document.
              This is a product illustration, not a live production transaction.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-11 sm:py-16" aria-label="Interactive Signy demonstration">
        <div className="signy-shell">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8">
            <div>
              <h2 className="m-0 text-xl font-semibold tracking-tight sm:text-2xl">Guided banking example</h2>
              <p className="mt-2 mb-0 text-sm leading-6 text-[var(--signy-muted)]">
                Four steps, with a realistic document preview throughout.
              </p>
            </div>
            <Link href="/request-demo" className="text-sm font-semibold text-[var(--signy-plum-bright)] underline underline-offset-4">
              Prefer a live demonstration?
            </Link>
          </div>
          <InteractiveDemo />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
