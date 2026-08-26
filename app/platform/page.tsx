import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Platform",
  description: "Understand the Signy platform story as a focused signing layer between business context, signing experiences, operations, and completed records.",
};

const layers = [
  ["01", "Business context", "The source process knows why the document exists and when it needs a signing action."],
  ["02", "Workflow coordination", "Signy coordinates the signing request and its allowed state transitions within the approved platform boundary."],
  ["03", "Signing experience", "The signer-facing interaction stays focused on review and completion rather than exposing administrative complexity."],
  ["04", "Operations & oversight", "Authorized operational experiences can surface the status and support context they are approved to expose."],
  ["05", "Completed result", "The surrounding process receives or retrieves the completed record through its approved path."],
];

export default function PlatformPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="platform-section py-20 text-white sm:py-28">
        <div className="signy-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <span className="eyebrow-pill border-white/10 bg-white/8 text-white/65">Platform</span>
            <h1 className="mt-7 max-w-5xl text-[clamp(3.7rem,8vw,7.2rem)] font-semibold leading-[0.88] tracking-[-0.072em]">
              A signing layer should connect to the work around it without trying to become everything around it.
            </h1>
          </div>
          <p className="m-0 max-w-xl text-lg leading-8 text-white/65">
            This page explains the platform boundary at a product-story level. Specific hardware, integrations, security properties and production-availability statements remain evidence-gated.
          </p>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="mb-12 max-w-3xl">
          <p className="section-kicker">Platform layers</p>
          <h2 className="section-title mt-5">Follow the responsibility from business context to completed record.</h2>
        </div>
        <div className="grid gap-3 lg:grid-cols-5">
          {layers.map(([number, title, copy]) => (
            <article key={number} className="flex min-h-[20rem] flex-col rounded-[1.5rem] border border-[var(--signy-border)] bg-white p-6">
              <span className="text-xs font-semibold tracking-[0.16em] text-[var(--signy-accent-strong)]">{number}</span>
              <div className="mt-auto">
                <h3 className="text-xl font-semibold tracking-[-0.035em]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--signy-muted)]">{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--signy-border)] bg-[var(--signy-paper)] py-20 sm:py-24">
        <div className="signy-shell grid gap-10 lg:grid-cols-2">
          <div>
            <p className="section-kicker">What the platform story avoids</p>
            <h2 className="mt-5 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">A focused boundary is more credible than a catalogue of unsupported promises.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["No universal integration claim", "No blanket compliance claim", "No invented availability number", "No future capability presented as current"].map((item) => (
              <div key={item} className="rounded-[1.2rem] border border-[var(--signy-border)] bg-white p-5 text-sm font-medium">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="signy-shell py-20 text-center sm:py-28">
        <p className="section-kicker">See it in context</p>
        <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">Explore where this signing layer can fit in real organizational stories.</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/solutions" className="button-dark button-large">Solutions by industry <span aria-hidden="true">↗</span></Link>
          <Link href="/trust" className="button-light button-large">How public claims are governed</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
