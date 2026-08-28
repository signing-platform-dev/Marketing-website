import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getPublishableClaims } from "@/content/claims/public-claims";
import { withBasePath } from "@/lib/routing";
import type { Metadata } from "next";
import Image from "next/image";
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
        <div className="signy-shell page-hero-grid">
          <div>
            <span className="eyebrow-pill">Trust</span>
            <h1 className="page-title mt-7 max-w-5xl">
              Confidence starts with clear, supportable product claims.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--signy-muted)] sm:text-lg sm:leading-8">
              We separate current capability from roadmap, make product boundaries visible and validate fit for the environment where signing will operate.
            </p>
          </div>
          <div className="page-hero-media">
            <Image
              src={withBasePath("/images/signy-trust.webp")}
              alt="A signed document protected by clear controls and connected handoffs"
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="section-kicker">Our approach</p>
            <h2 className="section-title mt-5">Three principles behind a trustworthy product conversation.</h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {trustPrinciples.map((principle) => (
              <article key={principle.number} className="slack-card role-card">
                <span className="role-card-number">{principle.number}</span>
                <h3 className="mt-8 text-xl font-semibold tracking-[-0.03em]">{principle.title}</h3>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--signy-muted)]">{principle.description}</p>
                <span className="slack-card-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--signy-border)] bg-white py-20 sm:py-24">
        <div className="signy-shell grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="section-kicker">What we can say today</p>
            <h2 className="section-title mt-5">Keep the public promise as specific as the product.</h2>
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
        <div className="rounded-[var(--signy-radius-lg)] bg-[var(--signy-plum)] p-8 text-white sm:p-12">
          <p className="section-kicker section-kicker-dark">Questions worth asking</p>
          <h2 className="section-title mt-5 max-w-3xl text-white">A serious deployment deserves precise answers.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {questions.map((question) => (
              <div key={question} className="slack-card question-card">
                {question}
                <span className="slack-card-arrow" aria-hidden="true">↗</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--signy-border)] bg-white py-20 text-center sm:py-24">
        <div className="signy-shell">
          <h2 className="large-section-title mx-auto max-w-3xl">Bring us the workflow. We’ll make the product boundary clear.</h2>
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
