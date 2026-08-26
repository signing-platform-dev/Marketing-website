"use client";

import { motion, useReducedMotion } from "motion/react";

const journey = [
  { label: "Prepare", detail: "Document or approved form" },
  { label: "Route", detail: "Controlled signing request" },
  { label: "Sign", detail: "Clear signer experience" },
  { label: "Complete", detail: "Retrievable record" },
];

export function HeroExperience() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="hero-stage" aria-label="Illustrative Signy signing journey">
      <div className="hero-stage-grid" aria-hidden="true" />
      <motion.div
        className="hero-glow"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: [0, 22, -8, 0], y: [0, -12, 10, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--signy-muted)]">
        <span>Illustrative journey</span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[var(--signy-success)]" />
          Connected flow
        </span>
      </div>

      <div className="relative z-10 mt-8 grid gap-5 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="space-y-3">
          {journey.map((item, index) => (
            <motion.div
              key={item.label}
              initial={reduceMotion ? false : { opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.12 * index, duration: 0.45 }}
              className="group flex items-center gap-3 rounded-2xl border border-white/70 bg-white/75 p-3.5 shadow-sm backdrop-blur"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--signy-ink)] text-xs font-semibold text-white">
                {String(index + 1).padStart(2, "0")}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold">{item.label}</div>
                <div className="mt-0.5 truncate text-xs text-[var(--signy-muted)]">{item.detail}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.65, ease: "easeOut" }}
          className="product-window"
        >
          <div className="flex items-center justify-between border-b border-[var(--signy-border)] px-4 py-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
            </div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--signy-muted)]">Signing request</span>
          </div>

          <div className="p-5">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div>
                <div className="text-xs font-semibold text-[var(--signy-accent-strong)]">Ready for review</div>
                <div className="mt-1 text-lg font-semibold tracking-[-0.025em]">Customer agreement</div>
              </div>
              <div className="rounded-full border border-[var(--signy-border)] bg-[var(--signy-canvas)] px-3 py-1 text-[10px] font-medium text-[var(--signy-muted)]">
                Demo record
              </div>
            </div>

            <div className="document-sheet">
              <div className="h-2 w-2/5 rounded-full bg-black/12" />
              <div className="mt-3 h-1.5 w-full rounded-full bg-black/7" />
              <div className="mt-2 h-1.5 w-[88%] rounded-full bg-black/7" />
              <div className="mt-2 h-1.5 w-[72%] rounded-full bg-black/7" />
              <div className="mt-8 rounded-xl border border-dashed border-[var(--signy-border-strong)] bg-[var(--signy-canvas)] p-4">
                <motion.svg viewBox="0 0 210 62" className="h-14 w-full" role="img" aria-label="Illustrative signature stroke">
                  <motion.path
                    d="M8 43 C26 12, 36 56, 55 29 S82 50, 96 31 S121 17, 127 39 S151 50, 163 30 S184 23, 202 34"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: 0.65, duration: 1.4, ease: "easeInOut" }}
                  />
                </motion.svg>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-[var(--signy-ink)] px-4 py-3 text-white">
              <div>
                <div className="text-[10px] uppercase tracking-[0.14em] text-white/55">Workflow state</div>
                <div className="mt-0.5 text-sm font-medium">Signature step</div>
              </div>
              <motion.div
                className="h-2.5 w-2.5 rounded-full bg-[var(--signy-accent)]"
                animate={reduceMotion ? undefined : { scale: [1, 1.45, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
                aria-hidden="true"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
