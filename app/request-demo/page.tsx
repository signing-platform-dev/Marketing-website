import { LeadForm } from "@/components/lead-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Request a demo",
  description: "See the Signy signing experience through a sample workflow, and tell us what your organization needs.",
  robots: { index: Boolean(process.env.CONTACT_DELIVERY_URL?.trim()) && process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true", follow: true },
};

const walkthrough = [
  {
    number: "01",
    title: "Prepare the document",
    description:
      "We start with an example agreement and explain how the signing request enters a business workflow.",
  },
  {
    number: "02",
    title: "Experience the signing",
    description:
      "Follow the steps from the signer's perspective, using a supported signing setup and sample data.",
  },
  {
    number: "03",
    title: "Review what happens next",
    description:
      "See the operational handoff, how a completed record is handled, and where administration fits.",
  },
];

export default function RequestDemoPage() {
  const deliveryEnabled = Boolean(process.env.CONTACT_DELIVERY_URL?.trim());

  return (
    <main id="top">
      <SiteHeader />

      <section className="border-b border-[var(--signy-border)] bg-white py-16 sm:py-24">
        <div className="signy-shell grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="section-kicker">A closer look at Signy</p>
            <h1 className="page-title mt-5 max-w-3xl">
              See how document signing works, from start to finish.
            </h1>
          </div>
          <p className="m-0 max-w-xl text-base leading-8 text-[var(--signy-muted)] sm:text-lg">
            We use sample documents to walk through the signing experience, show the
            surrounding workflow and discuss what your team actually needs.
          </p>
        </div>
      </section>

      <section className="signy-shell py-14 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="lg:pr-8">
            <h2 className="section-title max-w-xl">What you will see in a demo</h2>
            <p className="mt-4 max-w-lg text-base leading-7 text-[var(--signy-muted)]">
              An example signing journey, followed by questions about your own process.
              The walkthrough is adjusted to capabilities available for your intended setup.
            </p>
            <Link href="/demo" className="button-light mt-6">Try the self-guided demo first</Link>

            <div className="mt-9 border-t border-[var(--signy-border)]">
              {walkthrough.map((item) => (
                <div
                  key={item.number}
                  className="grid grid-cols-[2.5rem_1fr] gap-5 border-b border-[var(--signy-border)] py-6"
                >
                  <span className="pt-1 text-sm font-semibold text-[var(--signy-plum)]">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="m-0 text-lg font-semibold text-[var(--signy-ink)]">
                      {item.title}
                    </h3>
                    <p className="mb-0 mt-2 text-sm leading-7 text-[var(--signy-muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-xl border border-[var(--signy-border)] bg-[var(--signy-paper)] p-5">
              <h3 className="m-0 text-base font-semibold">Your workflow comes first</h3>
              <p className="mb-0 mt-2 text-sm leading-7 text-[var(--signy-muted)]">
                We discuss the people involved, the type of documents, the signing
                environment and what should happen after a document is completed.
                Customer files or sensitive information are not needed for the demo.
              </p>
            </div>
          </div>

          <div>
            <div className="mb-5">
              <h2 className="text-2xl font-semibold tracking-tight">Tell us about your team</h2>
              <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--signy-muted)]">
                Share a few details so we can prepare a relevant product conversation.
              </p>
            </div>
            <LeadForm intent="demo" enabled={deliveryEnabled} />
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
