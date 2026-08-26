import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy information — launch draft",
  description: "Launch-readiness privacy information for the Signy public marketing website.",
};

const sections = [
  ["What the enquiry forms collect", "Name, work email, organization, industry, organization-size range, the workflow or question you describe, and whether the enquiry is a demo request or general contact."],
  ["Why the information is requested", "The intended purpose is to understand the enquiry and respond to the person who submitted it. The form is deliberately designed not to request passwords, signing credentials, identity documents, medical records, banking records, signed documents, or other sensitive workflow payloads."],
  ["Where form data goes", "The application validates submissions on the server and sends them only to the configured HTTPS delivery endpoint. This preview does not enable delivery unless that destination has been explicitly configured."],
  ["Analytics and cookies", "No marketing analytics or consent-management implementation is approved by this draft. Any future analytics, advertising or non-essential cookies must be documented and reviewed before they are enabled."],
  ["Before public launch", "The legal entity/controller identity, lawful basis, retention period, processors, transfer arrangements, data-rights contact details, cookie position and jurisdiction-specific disclosures must be completed and reviewed before this draft can become the production privacy notice."],
];

export default function PrivacyPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="border-b border-[var(--signy-border)] bg-white py-20 sm:py-28">
        <div className="signy-shell max-w-5xl">
          <p className="section-kicker">Privacy · launch draft</p>
          <h1 className="mt-5 text-[clamp(3.4rem,7vw,6.2rem)] font-semibold leading-[0.92] tracking-[-0.065em]">Privacy information that matches what this website actually does.</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--signy-muted)]">Draft dated 26 August 2026. This is an engineering and launch-readiness draft, not a representation that legal review or jurisdiction-specific approval has been completed.</p>
        </div>
      </section>
      <section className="signy-shell py-20 sm:py-28">
        <div className="mx-auto max-w-4xl space-y-10">
          {sections.map(([title, body], index) => (
            <section key={title} className="grid gap-4 border-b border-[var(--signy-border)] pb-10 sm:grid-cols-[90px_1fr]">
              <div className="text-xs font-semibold tracking-[0.16em] text-[var(--signy-accent-strong)]">0{index + 1}</div>
              <div>
                <h2 className="m-0 text-2xl font-semibold tracking-[-0.035em]">{title}</h2>
                <p className="mt-4 text-base leading-7 text-[var(--signy-muted)]">{body}</p>
              </div>
            </section>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
