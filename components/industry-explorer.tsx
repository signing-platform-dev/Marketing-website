"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

const industries = [
  {
    id: "banking",
    label: "Banking",
    eyebrow: "Branch and service workflows",
    problem: "Move customer agreements through a signing step without turning the signing tool into the core banking system.",
    flow: ["Customer context", "Agreement prepared", "Signing step", "Completed record"],
    outcome: "A clearer handoff between the business process and the signing experience.",
  },
  {
    id: "healthcare",
    label: "Healthcare",
    eyebrow: "Consent and intake workflows",
    problem: "Help staff move an approved consent or acknowledgement through signing while preserving a simple patient-facing experience.",
    flow: ["Patient context", "Approved form", "Review and sign", "Record returned"],
    outcome: "A focused signing step that can sit beside existing clinical and administrative systems.",
  },
  {
    id: "government",
    label: "Government",
    eyebrow: "Citizen service workflows",
    problem: "Create a consistent signing experience for service desks where documents and approvals originate in another business system.",
    flow: ["Service request", "Document ready", "Citizen signing", "Completion"],
    outcome: "A repeatable signing journey that does not require replacing the source system.",
  },
  {
    id: "insurance",
    label: "Insurance",
    eyebrow: "Policy and claims workflows",
    problem: "Route documents that need acknowledgement or signature through a controlled step and return the result to the surrounding process.",
    flow: ["Case context", "Document prepared", "Signer action", "Record available"],
    outcome: "A cleaner bridge between customer interaction and document completion.",
  },
  {
    id: "education",
    label: "Education",
    eyebrow: "Enrollment and administration",
    problem: "Support document-signing moments in enrollment or administration without creating a second student-management platform.",
    flow: ["Student context", "Approved document", "Review and sign", "Completed record"],
    outcome: "A signing layer that can remain narrow and understandable.",
  },
  {
    id: "professional",
    label: "Professional services",
    eyebrow: "Agreements and acknowledgements",
    problem: "Give staff and clients a straightforward signing path for approved documents while preserving the surrounding business workflow.",
    flow: ["Client context", "Agreement ready", "Signing step", "Record retained"],
    outcome: "Less friction around the moment a document needs to be signed.",
  },
];

export function IndustryExplorer() {
  const [activeId, setActiveId] = useState(industries[0].id);
  const active = industries.find((industry) => industry.id === activeId) ?? industries[0];
  const reduceMotion = useReducedMotion();

  return (
    <div className="industry-explorer">
      <div className="industry-tabs" role="tablist" aria-label="Illustrative industry stories">
        {industries.map((industry) => {
          const selected = industry.id === active.id;
          return (
            <button
              key={industry.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`industry-panel-${industry.id}`}
              id={`industry-tab-${industry.id}`}
              onClick={() => setActiveId(industry.id)}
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
            key={active.id}
            id={`industry-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`industry-tab-${active.id}`}
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="industry-panel"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--signy-accent-strong)]">{active.eyebrow}</p>
            <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{active.problem}</h3>

            <div className="mt-8 grid gap-2 sm:grid-cols-4">
              {active.flow.map((step, index) => (
                <div key={step} className="industry-flow-step">
                  <span className="text-[10px] font-semibold text-[var(--signy-accent-strong)]">0{index + 1}</span>
                  <span className="mt-3 text-sm font-medium">{step}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-[var(--signy-border)] bg-[var(--signy-canvas)] p-5">
              <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--signy-ink)] text-xs text-white">✓</span>
              <div>
                <div className="text-xs font-semibold uppercase tracking-[0.13em] text-[var(--signy-muted)]">Illustrative outcome</div>
                <p className="mt-1.5 text-sm leading-6">{active.outcome}</p>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
