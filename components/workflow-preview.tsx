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
    <div aria-label="Illustrative signing workflow">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([number, title, description], index) => (
          <motion.article
            key={number}
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.55 }}
            transition={{ delay: 0.1 * index, duration: 0.45 }}
            className="slack-card workflow-card"
          >
            <div className="workflow-card-mark">{number}</div>
            <h3 className="mb-2 mt-9 text-lg font-semibold">{title}</h3>
            <p className="m-0 text-sm leading-6 text-[var(--signy-muted)]">{description}</p>
            <span className="slack-card-arrow" aria-hidden="true">↗</span>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
