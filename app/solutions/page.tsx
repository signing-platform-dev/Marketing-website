import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { industries } from "@/content/industries";
import { getIndustryVisual } from "@/content/visuals";
import Image from "next/image";
import Link from "next/link";

export default function SolutionsPage() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="border-b border-[var(--signy-border)] bg-white py-20 sm:py-28">
        <div className="signy-shell">
          <p className="section-kicker">Solutions by industry</p>
          <h1 className="page-title mt-5 max-w-5xl">
            Start with the signing moment inside the work.
          </h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-[var(--signy-muted)]">
            These pages describe illustrative workflow fits. They are intentionally separated from public availability, certification, performance, or hardware claims unless those statements are approved through the Public Claims Register.
          </p>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry, index) => {
            const visual = getIndustryVisual(industry.slug);
            return (
              <Link key={industry.slug} href={`/solutions/${industry.slug}`} className="slack-card resource-card group">
                <div className="resource-card-media">
                  <Image
                    src={visual.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    style={{ objectPosition: visual.objectPosition ?? "center" }}
                  />
                  <span className="resource-card-index">0{index + 1}</span>
                </div>
                <div className="resource-card-content">
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--signy-muted)]">{industry.eyebrow}</div>
                  <h2 className="resource-card-title">{industry.label}</h2>
                  <p className="resource-card-copy">{industry.outcome}</p>
                  <span className="slack-card-arrow" aria-hidden="true">↗</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
