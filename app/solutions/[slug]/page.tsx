import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getIndustry, industries } from "@/content/industries";
import { getIndustryVisual } from "@/content/visuals";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type IndustryPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    return {};
  }

  return {
    title: `${industry.label} signing workflows`,
    description: `Explore an illustrative ${industry.label.toLowerCase()} workflow story for Signy and see where the signing step can fit without replacing the surrounding business system.`,
  };
}

export default async function IndustryPage({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustry(slug);

  if (!industry) {
    notFound();
  }

  const visual = getIndustryVisual(industry.slug);

  return (
    <main id="top">
      <SiteHeader />

      <section className="border-b border-[var(--signy-border)] bg-white py-20 sm:py-28">
        <div className="signy-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <Link href="/solutions" className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--signy-accent-strong)]">← All industries</Link>
            <div className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--signy-muted)]">{industry.eyebrow}</div>
            <h1 className="page-title mt-4">{industry.label}</h1>
          </div>
          <div>
            <div className="page-hero-media mb-7 min-h-[16rem]">
              <Image
                src={visual.src}
                alt={visual.alt}
                fill
                priority
                sizes="(min-width: 1024px) 55vw, 100vw"
                style={{ objectPosition: visual.objectPosition ?? "center" }}
              />
            </div>
            <p className="m-0 max-w-2xl text-2xl font-medium leading-9 tracking-[-0.025em]">{industry.problem}</p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--signy-muted)]">{industry.narrative}</p>
          </div>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="section-kicker">Illustrative journey</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {industry.flow.map((step, index) => (
                <article key={step} className="slack-card role-card">
                  <span className="role-card-number">0{index + 1}</span>
                  <h2 className="mt-8 text-xl font-semibold tracking-[-0.035em]">{step}</h2>
                  <span className="slack-card-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>

          <aside className="bg-[var(--signy-paper)] p-7 shadow-[var(--signy-shadow-card)] sm:p-9">
            <p className="section-kicker">Where this story may appear</p>
            <div className="mt-7 space-y-3">
              {industry.examples.map((example) => (
                <div key={example} className="flex items-center gap-3 bg-white px-4 py-3 text-sm font-medium shadow-[0_3px_12px_rgba(29,28,29,0.1)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--signy-accent)]" aria-hidden="true" />
                  {example}
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-[var(--signy-border)] pt-6">
              <div className="text-xs font-semibold uppercase tracking-[0.13em] text-[var(--signy-muted)]">Illustrative outcome</div>
              <p className="mt-3 text-base leading-7">{industry.outcome}</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-y border-[var(--signy-border)] bg-white py-20">
        <div className="signy-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="section-kicker">Important boundary</p>
            <h2 className="section-title mt-4 max-w-3xl">
              This page explains a workflow fit. It does not expand the platform’s verified public claims.
            </h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--signy-muted)]">
              Hardware support, integrations, security properties, compliance, certification, availability, scale and production-readiness statements remain governed by the Public Claims Register and the formal audit evidence.
            </p>
          </div>
          <Link href="/#demo" className="button-dark button-large">Discuss this workflow <span aria-hidden="true">↗</span></Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
