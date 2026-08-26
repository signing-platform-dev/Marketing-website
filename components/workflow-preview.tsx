"use client";

import { motion, useReducedMotion } from "motion/react";

const steps = [
  ["01", "Prepare", "A document or approved form enters the signing workflow."],
  ["02", "Route", "The request reaches the appropriate signing experience for the workflow."],
  ["03", "Sign", "The signer reviews the required information and completes the signing step."],
  ["04", "Complete", "The workflow produces a completed record for controlled retrieval."],
];

export function WorkflowPreview() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative" aria-label="Illustrative signing workflow">
      <div className="absolute left-[12.5%] right-[12.5%] top-[2.35rem] hidden h-px bg-[var(--signy-border)] md:block" aria-hidden="true">
        <motion.div
          className="h-full origin-left bg-[var(--signy-accent)]"
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </div>

      <div className="relative grid gap-3 md:grid-cols-4">
        {steps.map(([number, title, description], index) => (
          <motion.article
            key={number}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ delay: 0.1 * index, duration: 0.45 }}
            className="workflow-card"
          >
            <div className="relative z-10 mb-8 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--signy-border)] bg-white text-xs font-semibold tracking-[0.12em] text-[var(--signy-accent-strong)] shadow-sm">
              {number}
            </div>
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            <p className="m-0 text-sm leading-6 text-[var(--signy-muted)]">{description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
