import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { industries } from "@/content/industries";
import Link from "next/link";

export default function SolutionsPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="border-b border-[var(--signy-border)] bg-white py-20 sm:py-28">
        <div className="signy-shell">
          <p className="section-kicker">Solutions by industry</p>
          <h1 className="mt-5 max-w-5xl text-[clamp(3.4rem,7vw,6.2rem)] font-semibold leading-[0.92] tracking-[-0.065em]">
            Begin with the signing moment inside the work your organization already does.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--signy-muted)]">
            These pages describe illustrative workflow fits. They are intentionally separated from public availability, certification, performance, or hardware claims unless those statements are approved through the Public Claims Register.
          </p>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <Link key={industry.slug} href={`/solutions/${industry.slug}`} className="group rounded-[1.6rem] border border-[var(--signy-border)] bg-white p-6 shadow-[0_10px_35px_rgba(16,26,25,0.04)] transition-transform hover:-translate-y-1">
              <div className="flex items-start justify-between gap-5">
                <span className="text-xs font-semibold tracking-[0.16em] text-[var(--signy-accent-strong)]">0{index + 1}</span>
                <span className="text-[var(--signy-muted)] transition-transform group-hover:translate-x-1" aria-hidden="true">↗</span>
              </div>
              <div className="mt-14 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signy-muted)]">{industry.eyebrow}</div>
              <h2 className="mt-3 text-2xl font-semibold tracking-[-0.035em]">{industry.label}</h2>
              <p className="mt-4 text-sm leading-6 text-[var(--signy-muted)]">{industry.outcome}</p>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
