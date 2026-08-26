import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getUseCase, useCases } from "@/content/use-cases";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type UseCasePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return useCases.map((useCase) => ({ slug: useCase.slug }));
}

export async function generateMetadata({ params }: UseCasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) return {};
  return {
    title: useCase.label,
    description: useCase.problem,
  };
}

export default async function UseCasePage({ params }: UseCasePageProps) {
  const { slug } = await params;
  const useCase = getUseCase(slug);
  if (!useCase) notFound();

  return (
    <main id="top">
      <SiteHeader />
      <section className="border-b border-[var(--signy-border)] bg-white py-20 sm:py-28">
        <div className="signy-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <Link href="/use-cases" className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--signy-accent-strong)]">← All use cases</Link>
            <div className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--signy-muted)]">{useCase.eyebrow}</div>
            <h1 className="mt-4 text-[clamp(3.5rem,7vw,6.2rem)] font-semibold leading-[0.91] tracking-[-0.065em]">{useCase.label}</h1>
          </div>
          <div>
            <p className="m-0 max-w-2xl text-2xl font-medium leading-9 tracking-[-0.025em]">{useCase.problem}</p>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--signy-muted)]">{useCase.narrative}</p>
          </div>
        </div>
      </section>

      <section className="signy-shell py-20 sm:py-28">
        <p className="section-kicker">Illustrative journey</p>
        <div className="mt-8 grid gap-3 md:grid-cols-4">
          {useCase.flow.map((step, index) => (
            <article key={step} className="flex min-h-[13rem] flex-col rounded-[1.4rem] border border-[var(--signy-border)] bg-white p-6">
              <span className="text-xs font-semibold tracking-[0.15em] text-[var(--signy-accent-strong)]">0{index + 1}</span>
              <h2 className="mt-auto text-2xl font-semibold tracking-[-0.035em]">{step}</h2>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[var(--signy-border)] bg-[var(--signy-paper)] py-20">
        <div className="signy-shell grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <p className="section-kicker">Boundary</p>
          <div>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">The use-case story stays narrower than the surrounding business system.</h2>
            <p className="mt-5 max-w-3xl text-base leading-7 text-[var(--signy-muted)]">{useCase.boundary}</p>
          </div>
        </div>
      </section>

      <section className="signy-shell py-20 text-center sm:py-28">
        <p className="section-kicker">Next</p>
        <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">See how the same signing layer changes across industries.</h2>
        <Link href="/solutions" className="button-dark button-large mt-8">Explore industries <span aria-hidden="true">↗</span></Link>
      </section>
      <SiteFooter />
    </main>
  );
}
