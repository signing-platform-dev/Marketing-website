import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Legal notice — launch draft",
  description: "Launch-readiness legal notice for the Signy public marketing website.",
};

const items = [
  ["Illustrative product storytelling", "Industry and use-case pages explain possible workflow patterns. They do not expand the set of product capabilities that have been approved as public claims."],
  ["Claims and availability", "Hardware support, integrations, security properties, compliance, certification, performance, scale, availability and production-readiness statements remain governed by the Public Claims Register and the underlying audit evidence."],
  ["No customer or outcome claims yet", "The website must not imply customer adoption, endorsements, quantified business results, regulatory approval or service-level commitments unless evidence and publication approval exist."],
  ["Before public launch", "Corporate identity, ownership, applicable terms, governing-law language, intellectual-property notices and any jurisdiction-specific website requirements must be reviewed and finalized before this draft is used as a production legal notice."],
];

export default function LegalPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="border-b border-[var(--signy-border)] bg-white py-20 sm:py-28">
        <div className="signy-shell max-w-5xl">
          <p className="section-kicker">Legal · launch draft</p>
          <h1 className="mt-5 text-[clamp(3.4rem,7vw,6.2rem)] font-semibold leading-[0.92] tracking-[-0.065em]">Keep the public story inside the evidence boundary.</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--signy-muted)]">Draft dated 26 August 2026. This page records launch constraints; it is not a substitute for final legal terms or professional legal review.</p>
        </div>
      </section>
      <section className="signy-shell py-20 sm:py-28">
        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          {items.map(([title, body]) => (
            <article key={title} className="rounded-[1.6rem] border border-[var(--signy-border)] bg-white p-7">
              <h2 className="m-0 text-2xl font-semibold tracking-[-0.035em]">{title}</h2>
              <p className="mt-4 text-sm leading-6 text-[var(--signy-muted)]">{body}</p>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
