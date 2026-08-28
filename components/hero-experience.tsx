"use client";

import { motion, useReducedMotion } from "motion/react";

const workspaceItems = ["Signing requests", "Completed records", "Templates", "Team access"];

const journey = [
  { label: "Prepare", detail: "Document approved", state: "complete" },
  { label: "Route", detail: "Request delivered", state: "complete" },
  { label: "Sign", detail: "Action required", state: "active" },
  { label: "Complete", detail: "Awaiting signature", state: "pending" },
];

export function HeroExperience() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="hero-stage" aria-label="Illustrative Signy product workspace">
      <motion.div
        className="hero-product-frame"
        data-media-slot="hero-product-walkthrough"
        initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
      >
        <div className="hero-product-toolbar">
          <div className="hero-product-toolbar-brand">
            <span className="signy-mark signy-mark-compact" aria-hidden="true"><span /></span>
            <span>Signy workspace</span>
          </div>
          <div className="hero-product-toolbar-context">
            <span>Customer onboarding</span>
            <span className="hero-product-status"><i aria-hidden="true" /> Live workflow</span>
          </div>
        </div>

        <div className="hero-product-layout">
          <aside className="product-sidebar" aria-label="Product areas">
            <div className="product-sidebar-label">Workspace</div>
            <div className="product-sidebar-nav">
              {workspaceItems.map((item, index) => (
                <div key={item} className={index === 0 ? "product-sidebar-item product-sidebar-item-active" : "product-sidebar-item"}>
                  <span className="product-sidebar-icon" aria-hidden="true">{index + 1}</span>
                  <span>{item}</span>
                  {index === 0 ? <strong>4</strong> : null}
                </div>
              ))}
            </div>

            <div className="product-sidebar-team">
              <div className="product-team-avatar" aria-hidden="true">OP</div>
              <div>
                <span>Operations team</span>
                <small>Workflow owner</small>
              </div>
            </div>
          </aside>

          <section className="product-document-workspace" aria-label="Signing request preview">
            <div className="product-document-heading">
              <div>
                <div className="product-overline">Signing request · SR-2048</div>
                <h2>Customer service agreement</h2>
              </div>
              <span className="product-state-badge">Signature required</span>
            </div>

            <div className="product-document-meta">
              <span><small>Prepared by</small> Operations</span>
              <span><small>Signer</small> Jordan Lee</span>
              <span><small>Progress</small> 3 of 4</span>
            </div>

            <div className="product-document-sheet">
              <div className="product-document-sheet-topline">
                <span>Customer agreement</span>
                <span>Page 1 of 4</span>
              </div>

              <h3>Service terms and authorization</h3>
              <p>Review the agreement details and complete the required signature field to return the record to the onboarding workflow.</p>

              <div className="product-copy-lines" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="product-signature-field">
                <div>
                  <small>Required signature</small>
                  <strong>Jordan Lee</strong>
                </div>
                <motion.div
                  className="product-signature-line"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
                  aria-hidden="true"
                />
                <span>Tap or click to sign</span>
              </div>
            </div>
          </section>

          <aside className="product-journey-rail" aria-label="Workflow progress">
            <div className="product-journey-heading">
              <span>Workflow</span>
              <small>4 steps</small>
            </div>

            <div className="product-journey-list">
              {journey.map((item, index) => (
                <motion.div
                  key={item.label}
                  className={item.state === "active" ? "product-journey-step product-journey-step-active" : "product-journey-step"}
                  initial={reduceMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.12 * index, duration: 0.35 }}
                >
                  <div className={`product-step-marker product-step-marker-${item.state}`}>
                    {item.state === "complete" ? "✓" : String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <strong>{item.label}</strong>
                    <small>{item.detail}</small>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="product-context-card">
              <span>Connected context</span>
              <strong>Customer onboarding</strong>
              <small>The completed record returns to the process that requested it.</small>
            </div>
          </aside>
        </div>
      </motion.div>
    </div>
  );
}
