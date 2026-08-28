"use client";

import { industries } from "@/content/industries";
import { getIndustryVisual } from "@/content/visuals";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export function IndustryExplorer() {
  const [activeSlug, setActiveSlug] = useState(industries[0].slug);
  const active = industries.find((industry) => industry.slug === activeSlug) ?? industries[0];
  const visual = getIndustryVisual(active.slug);
  const reduceMotion = useReducedMotion();

  return (
    <div className="industry-explorer">
      <div className="industry-tabs" role="tablist" aria-label="Illustrative industry stories">
        {industries.map((industry) => {
          const selected = industry.slug === active.slug;
          return (
            <button
              key={industry.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`industry-panel-${industry.slug}`}
              id={`industry-tab-${industry.slug}`}
              onClick={() => setActiveSlug(industry.slug)}
              className={selected ? "industry-tab industry-tab-active" : "industry-tab"}
            >
              <span>{industry.label}</span>
              <span aria-hidden="true">↗</span>
            </button>
          );
        })}
      </div>

      <div className="min-w-0">
        <AnimatePresence mode="wait" initial={false}>
          <motion.article
            key={active.slug}
            id={`industry-panel-${active.slug}`}
            role="tabpanel"
            aria-labelledby={`industry-tab-${active.slug}`}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="industry-panel"
          >
            <div className="industry-panel-media">
              <Image
                src={visual.src}
                alt={visual.alt}
                fill
                sizes="(min-width: 1024px) 65vw, 100vw"
                priority={false}
                style={{ objectPosition: visual.objectPosition ?? "center" }}
              />
            </div>
            <div className="industry-panel-body">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--signy-accent-strong)]">{active.eyebrow}</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-[-0.035em] sm:text-3xl">{active.problem}</h3>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {active.flow.map((step, index) => (
                  <div key={step} className="industry-flow-step">
                    <span className="text-[10px] font-semibold text-[var(--signy-accent-strong)]">0{index + 1}</span>
                    <span className="mt-3 text-sm font-medium">{step}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-start gap-3 bg-[var(--signy-lavender)] p-5">
                <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center bg-[var(--signy-plum)] text-xs text-white">✓</span>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.13em] text-[var(--signy-muted)]">Illustrative outcome</div>
                  <p className="mt-1.5 text-sm leading-6">{active.outcome}</p>
                </div>
              </div>

              <Link href={`/solutions/${active.slug}`} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--signy-plum)]">
                Explore the {active.label} story <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
