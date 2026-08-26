import { LeadForm } from "@/components/lead-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a demo",
  description: "Tell us about the document-signing workflow you want to explore with Signy.",
};

export default function RequestDemoPage() {
  const deliveryEnabled = Boolean(process.env.CONTACT_DELIVERY_URL?.trim());

  return (
    <main id="top">
      <SiteHeader />
      <section className="border-b border-[var(--signy-border)] bg-white py-20 sm:py-28">
        <div className="signy-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="section-kicker">Request a demo</p>
            <h1 className="mt-5 text-[clamp(3.4rem,7vw,6.2rem)] font-semibold leading-[0.92] tracking-[-0.065em]">Start with the signing moment you want to improve.</h1>
          </div>
          <p className="m-0 max-w-2xl text-lg leading-8 text-[var(--signy-muted)]">
            We ask for only enough information to understand your organization, industry and intended signing workflow before a follow-up conversation.
          </p>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <aside>
            <p className="section-kicker">What helps us prepare</p>
            <div className="mt-7 space-y-4 text-sm leading-6 text-[var(--signy-muted)]">
              <p><strong className="text-[var(--signy-ink)]">The workflow.</strong> What document or form reaches the signing step?</p>
              <p><strong className="text-[var(--signy-ink)]">The context.</strong> Where does signing happen and who is involved?</p>
              <p><strong className="text-[var(--signy-ink)]">The outcome.</strong> What should happen to the completed record afterwards?</p>
            </div>
          </aside>
          <LeadForm intent="demo" enabled={deliveryEnabled} />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
