import { InteractiveDemo } from "@/components/interactive-demo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import Link from "next/link";
import type { Metadata } from "next";
import "./demo.css";
import "./demo-refinement.css";
import { absoluteSiteUrl, isIndexable } from "@/lib/site";

export const metadata: Metadata = {
  title: "Try the interactive Signy demo",
  description: "Try a guided, fictional document-signing journey with a sample agreement, signature and administration view. No account is required.",
  robots: { index: isIndexable, follow: isIndexable },
  alternates: { canonical: absoluteSiteUrl("/demo") },
};

export default function DemoPage() {
  return (
    <main id="top" className="signy-demo-page">
      <SiteHeader />
      <section className="sim-demo-intro">
        <div className="signy-shell sim-demo-intro-grid">
          <div className="sim-demo-intro-copy">
            <p className="sim-demo-intro-eyebrow">A hands-on introduction to Signy</p>
            <h1>Try document signing for yourself.</h1>
            <p className="sim-demo-intro-description">
              Follow a real-world banking scenario, from preparing an agreement to
              seeing the completed example. You control every step.
            </p>
            <div className="sim-demo-intro-facts" aria-label="About the demonstration">
              <span>No account required</span>
              <span>Four guided steps</span>
              <span>Works on your phone</span>
            </div>
          </div>
          <aside className="sim-demo-intro-note" aria-label="Demo safety information">
            <span className="sim-demo-intro-note-label">Practice environment</span>
            <strong>A realistic experience, without the risk.</strong>
            <p>
              Every person and document is fictional. Nothing is signed,
              saved or submitted to a real banking system.
            </p>
          </aside>
        </div>
      </section>

      <section className="sim-demo-main-section" aria-label="Interactive Signy demonstration">
        <div className="signy-shell">
          <div className="sim-demo-section-heading">
            <div>
              <p className="sim-demo-section-kicker">Your guided workspace</p>
              <h2>Follow the customer signing journey</h2>
              <p>Start with the first step. The document will update alongside your choices.</p>
            </div>
            <Link href="/request-demo" className="sim-demo-live-link">
              Need a personalized demo?
            </Link>
          </div>
          <InteractiveDemo />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
