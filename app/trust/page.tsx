import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublishableClaims } from "@/content/claims/public-claims";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Trust",
  description: "See how Signy approaches clear product scope, verifiable statements and workflow boundaries.",
};

const trustPrinciples = [
  {
    number: "01",
    title: "Clear product scope",
    description: "Understand where the signing step begins, where it ends and what remains in the surrounding business system.",
  },
  {
    number: "02",
    title: "Verifiable statements",
    description: "Product, device, security and performance statements stay specific to what can be supported and demonstrated.",
  },
  {
    number: "03",
    title: "Deployment fit",
    description: "Industry, workflow, device and integration context are understood before broad commitments are made.",
  },
];

const questions = [
  "Where does the signing step begin and hand control back to the business workflow?",
  "Which client, device and integration paths are in scope for this deployment?",
  "What evidence supports a security, reliability or performance statement?",
];

export default function TrustPage() {
  const claims = getPublishableClaims();

  return (
    <main id="top">
      <SiteHeader />
      <section className="hero-section border-b border-[var(--signy-border)] py-20 sm:py-28">
        <div className="signy-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <span className="eyebrow-pill">Trust</span>
            <h1 className="mt-7 max-w-5xl text-[clamp(3.7rem,8vw,7rem)] font-semibold leading-[0.89] tracking-[-0.07em]">
              Confidence starts with saying exactly what the product can do.
            </h1>
          </div>
          <p className="m-0 max-w-xl text-lg leading-8 text-[var(--signy-muted)]">
            Signy is built for workflows where clarity matters. We keep current capability separate from roadmap, make product boundaries visible and validate fit for the environment in which the signing step will actually operate.
          </p>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-kicker">Our approach</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Three principles behind a trustworthy product conversation.</h2>
          </div>
          <div className="grid gap-3">
            {trustPrinciples.map((principle) => (
              <article key={principle.number} className="grid gap-4 rounded-[1.3rem] border border-[var(--signy-border)] bg-white p-6 sm:grid-cols-[auto_1fr] sm:items-start">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--signy-canvas)] text-xs font-semibold text-[var(--signy-accent-strong)]">{principle.number}</span>
                <div>
                  <h3 className="m-0 text-xl font-semibold tracking-[-0.03em]">{principle.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--signy-muted)]">{principle.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--signy-border)] bg-white py-20 sm:py-24">
        <div className="signy-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="section-kicker">What we can say today</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em]">Keep the public promise as specific as the product.</h2>
            <p className="mt-5 text-sm leading-6 text-[var(--signy-muted)]">
              Verified product wording is kept deliberately narrow. Broader device, availability, certification or performance statements are added only when their scope can be supported.
            </p>
          </div>
          <div className="claim-ledger">
            {claims.length > 0 ? claims.map((claim, index) => (
              <div key={claim.id} className="claim-row">
                <span className="claim-number">0{index + 1}</span>
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--signy-muted)]">Current verified wording</div>
                  <p className="mt-1.5 text-sm font-medium">{claim.publicWording}</p>
                </div>
              </div>
            )) : (
              <div className="p-6 text-sm text-[var(--signy-muted)]">Verified public wording is being prepared.</div>
            )}
          </div>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="rounded-[2rem] bg-[var(--signy-ink)] p-8 text-white sm:p-12">
          <p className="section-kicker section-kicker-dark">Questions worth asking</p>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">A serious deployment deserves precise answers.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {questions.map((question) => (
              <div key={question} className="rounded-[1.3rem] border border-white/10 bg-white/5 p-6 text-sm leading-6 text-white/72">{question}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--signy-border)] bg-white py-20 text-center sm:py-24">
        <div className="signy-shell">
          <h2 className="mx-auto max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Bring us the workflow. We’ll make the product boundary clear.</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/request-demo" className="button-dark button-large">Request a demo <span aria-hidden="true">↗</span></Link>
            <Link href="/how-it-works" className="button-light button-large">See how Signy works <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
