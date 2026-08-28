"use client";

import { withBasePath } from "@/lib/routing";
import type { FormEvent } from "react";
import { useState } from "react";

type LeadFormProps = {
  intent: "demo" | "general";
  enabled: boolean;
};

type SubmissionState = "idle" | "submitting" | "success" | "error";

const industries = [
  "Banking and financial services",
  "Healthcare",
  "Government and public services",
  "Insurance",
  "Education",
  "Legal and professional services",
  "Logistics and operations",
  "Other",
];

export function LeadForm({ intent, enabled }: LeadFormProps) {
  const [state, setState] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!enabled || state === "submitting") {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      intent,
      name: String(formData.get("name") || ""),
      workEmail: String(formData.get("workEmail") || ""),
      organization: String(formData.get("organization") || ""),
      industry: String(formData.get("industry") || ""),
      organizationSize: String(formData.get("organizationSize") || ""),
      useCase: String(formData.get("useCase") || ""),
      consent: formData.get("consent") === "on",
      website: String(formData.get("website") || ""),
    };

    setState("submitting");
    setMessage("");

    try {
      const response = await fetch(withBasePath("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok || !result.ok) {
        setState("error");
        setMessage(result.message || "We could not send the enquiry. Please try again.");
        return;
      }

      form.reset();
      setState("success");
      setMessage("Thank you. Your enquiry has been sent for follow-up.");
    } catch {
      setState("error");
      setMessage("We could not send the enquiry. Please try again later.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[var(--signy-radius-lg)] border border-[var(--signy-border-strong)] bg-white p-6 shadow-[var(--signy-shadow-soft)] sm:p-9">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Name
          <input name="name" required minLength={2} maxLength={120} autoComplete="name" className="rounded-xl border border-[var(--signy-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--signy-border-strong)]" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Work email
          <input name="workEmail" required type="email" maxLength={254} autoComplete="email" className="rounded-xl border border-[var(--signy-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--signy-border-strong)]" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Organization
          <input name="organization" required minLength={2} maxLength={160} autoComplete="organization" className="rounded-xl border border-[var(--signy-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--signy-border-strong)]" />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Industry
          <select name="industry" required defaultValue="" className="rounded-xl border border-[var(--signy-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--signy-border-strong)]">
            <option value="" disabled>Select an industry</option>
            {industries.map((industry) => <option key={industry} value={industry}>{industry}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          Organization size
          <select name="organizationSize" required defaultValue="" className="rounded-xl border border-[var(--signy-border)] bg-white px-4 py-3 outline-none transition focus:border-[var(--signy-border-strong)]">
            <option value="" disabled>Select a range</option>
            <option value="1-49">1–49 people</option>
            <option value="50-249">50–249 people</option>
            <option value="250-999">250–999 people</option>
            <option value="1000+">1,000+ people</option>
            <option value="not-sure">Not sure / prefer not to say</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium sm:col-span-2">
          {intent === "demo" ? "What signing workflow would you like to explore?" : "How can we help?"}
          <textarea name="useCase" required minLength={20} maxLength={2000} rows={6} className="resize-y rounded-xl border border-[var(--signy-border)] bg-white px-4 py-3 leading-6 outline-none transition focus:border-[var(--signy-border-strong)]" />
        </label>
      </div>

      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm leading-6 text-[var(--signy-muted)]">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 accent-[var(--signy-plum)]" />
        <span>I agree that Signy may use these details to respond to this enquiry. See the <a className="font-medium text-[var(--signy-ink)] underline underline-offset-4" href={withBasePath("/privacy")}>privacy information</a>.</span>
      </label>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={!enabled || state === "submitting"} className="button-dark button-large disabled:cursor-not-allowed disabled:opacity-45">
          {state === "submitting" ? "Sending…" : intent === "demo" ? "Request a demo" : "Send enquiry"}
          <span aria-hidden="true">↗</span>
        </button>
        <p className="m-0 text-xs leading-5 text-[var(--signy-muted)] sm:max-w-xs sm:text-right">
          {enabled ? "Only the fields shown here are sent through the enquiry channel." : "Submission is disabled in this preview until the secure delivery channel is connected."}
        </p>
      </div>

      {message ? (
        <div className={`mt-5 rounded-xl border px-4 py-3 text-sm ${state === "success" ? "border-[color:var(--signy-success)]/25 bg-[color:var(--signy-success)]/5 text-[var(--signy-success)]" : "border-[color:var(--signy-danger)]/25 bg-[color:var(--signy-danger)]/5 text-[var(--signy-danger)]"}`} role="status" aria-live="polite">
          {message}
        </div>
      ) : null}
    </form>
  );
}
