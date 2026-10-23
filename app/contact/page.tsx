import { LeadForm } from "@/components/lead-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Signy team about a signing workflow or product enquiry.",
  robots: { index: Boolean(process.env.CONTACT_DELIVERY_URL?.trim()) && process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true", follow: true },
};

export default function ContactPage() {
  const deliveryEnabled = Boolean(process.env.CONTACT_DELIVERY_URL?.trim());

  return (
    <main id="top">
      <SiteHeader />
      <section className="border-b border-[var(--signy-border)] bg-white py-20 sm:py-28">
        <div className="signy-shell max-w-5xl">
          <p className="section-kicker">Contact</p>
          <h1 className="page-title mt-5">Tell us what you need to understand about Signy.</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--signy-muted)]">For product, workflow or commercial enquiries, use the form below. It uses the same minimal-data and server-side validation controls as the demo request path.</p>
        </div>
      </section>
      <section className="signy-shell py-20 sm:py-28">
        <div className="mx-auto max-w-4xl">
          <LeadForm intent="general" enabled={deliveryEnabled} />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
