import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { withBasePath } from "@/lib/routing";
import type { Metadata } from "next";
import Image from "next/image";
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
        <div className="signy-shell page-hero-grid">
          <div>
            <span className="eyebrow-pill border-white/10 bg-white/8 text-white/65">Platform</span>
            <h1 className="page-title mt-7 max-w-5xl">
              A signing layer that stays connected to the work around it.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              Keep the signer experience focused while workflow coordination, operations and completed records remain connected around it.
            </p>
          </div>
          <div className="page-hero-media page-hero-media-dark">
            <Image
              src={withBasePath("/images/signy-signing-desk.webp")}
              alt="A customer completing a digital signature while a service workflow confirms completion"
              fill
              priority
              sizes="(min-width: 1024px) 52vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="mb-12 max-w-3xl">
          <p className="section-kicker">Platform layers</p>
          <h2 className="section-title mt-5">Follow the responsibility from business context to completed record.</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {layers.map(([number, title, copy]) => (
            <article key={number} className="slack-card role-card">
              <span className="role-card-number">{number}</span>
              <div className="mt-8">
                <h3 className="text-xl font-semibold tracking-[-0.035em]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-[var(--signy-muted)]">{copy}</p>
              </div>
              <span className="slack-card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--signy-border)] bg-[var(--signy-paper)] py-20 sm:py-24">
        <div className="signy-shell grid gap-10 lg:grid-cols-2">
          <div>
            <p className="section-kicker">What the platform story avoids</p>
            <h2 className="section-title mt-5">A focused boundary is more credible than unsupported promises.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {["No universal integration claim", "No blanket compliance claim", "No invented availability number", "No future capability presented as current"].map((item) => (
              <div key={item} className="highlight-card">{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="signy-shell py-20 text-center sm:py-28">
        <p className="section-kicker">See it in context</p>
        <h2 className="large-section-title mx-auto mt-5 max-w-4xl">Explore where this signing layer can fit in real organizational stories.</h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/solutions" className="button-dark button-large">Solutions by industry <span aria-hidden="true">↗</span></Link>
          <Link href="/trust" className="button-light button-large">How public claims are governed</Link>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
