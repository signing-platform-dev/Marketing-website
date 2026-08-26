const steps = [
  ["01", "Prepare", "A document or approved form enters the signing workflow."],
  ["02", "Route", "The request reaches the appropriate supported signing experience."],
  ["03", "Sign", "The signer reviews the required information and completes the signing step."],
  ["04", "Complete", "The workflow produces a completed record for retrieval and audit."],
];

export function WorkflowPreview() {
  return (
    <div className="grid gap-3 md:grid-cols-4" aria-label="Illustrative signing workflow">
      {steps.map(([number, title, description]) => (
        <article key={number} className="rounded-[var(--signy-radius-md)] border border-[var(--signy-border)] bg-[var(--signy-surface)] p-5">
          <div className="mb-8 text-xs font-semibold tracking-[0.18em] text-[var(--signy-accent-strong)]">{number}</div>
          <h3 className="mb-2 text-lg font-semibold">{title}</h3>
          <p className="m-0 text-sm leading-6 text-[var(--signy-muted)]">{description}</p>
        </article>
      ))}
    </div>
  );
}
