"use client";

import { withBasePath } from "@/lib/routing";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Prepare",
    eyebrow: "The business process is already moving",
    copy: "An approved document or form reaches the point where a signing action is required.",
    visual: "Document ready",
  },
  {
    number: "02",
    title: "Route",
    eyebrow: "Move the request to the right experience",
    copy: "The signing request is coordinated into the appropriate signing journey for the workflow.",
    visual: "Request in motion",
  },
  {
    number: "03",
    title: "Review & sign",
    eyebrow: "Keep the signer-facing moment understandable",
    copy: "The signer reviews the required information and completes the signing step presented by the approved experience.",
    visual: "Signer interaction",
  },
  {
    number: "04",
    title: "Complete",
    eyebrow: "Make the transition explicit",
    copy: "The workflow reaches a completed state and the surrounding process receives the result through its approved path.",
    visual: "Completed record",
  },
  {
    number: "05",
    title: "Retrieve & review",
    eyebrow: "The signing moment should not disappear",
    copy: "Authorized users can work with the resulting record and the operational context the platform is approved to expose.",
    visual: "Controlled retrieval",
  },
];

export function JourneyStory() {
  const ref = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.25", "end 0.75"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(steps.length - 1, Math.floor(latest * steps.length));
    setActiveIndex(next);
  });

  const active = steps[activeIndex];

  return (
    <section ref={ref} className="journey-story" aria-label="Illustrative Signy signing journey">
      <div className="signy-shell journey-story-grid">
        <div className="journey-story-list">
          {steps.map((step, index) => (
            <article
              key={step.number}
              className={index === activeIndex ? "journey-copy journey-copy-active" : "journey-copy"}
              style={{
                opacity: 1,
                borderTopColor: index === activeIndex ? "var(--signy-accent)" : "var(--signy-border)",
              }}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold tracking-[0.16em] text-[var(--signy-accent-strong)]">{step.number}</span>
                <span className="h-px w-8 bg-[var(--signy-border-strong)]" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.13em] text-[var(--signy-muted)]">{step.eyebrow}</span>
              </div>
              <h2 className="journey-step-title">{step.title}</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-[var(--signy-muted)] sm:text-lg sm:leading-8">{step.copy}</p>
            </article>
          ))}
        </div>

        <div className="journey-stage-wrap" aria-live="polite">
          <div className="journey-stage">
            <div className="journey-stage-grid" aria-hidden="true" />
            <div className="flex items-center justify-between border-b border-[var(--signy-border)] px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.13em] text-[var(--signy-muted)]">
              <span>Signing journey</span>
              <span>{active.number} / 05</span>
            </div>
            <div className="journey-stage-media">
              <Image
                src={withBasePath("/images/signy-workflow.webp")}
                alt="A colorful signing workflow moving from document preparation to completion"
                fill
                sizes="(min-width: 1024px) 52vw, 100vw"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.number}
                  initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -12, scale: 0.99 }}
                  transition={{ duration: 0.32, ease: "easeOut" }}
                  className="journey-stage-card"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="flex h-10 w-10 items-center justify-center bg-[var(--signy-plum)] text-xs font-semibold text-white">{active.number}</span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--signy-muted)]">{active.visual}</span>
                  </div>
                  <div className="mt-3 text-xl font-semibold tracking-[-0.03em]">{active.title}</div>
                  <div className="mt-4 h-1.5 overflow-hidden bg-[var(--signy-paper)]">
                    <motion.div
                      className="h-full bg-[var(--signy-accent)]"
                      animate={{ width: `${((activeIndex + 1) / steps.length) * 100}%` }}
                      transition={{ duration: reduceMotion ? 0 : 0.35 }}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
