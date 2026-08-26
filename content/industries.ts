export type IndustryStory = {
  slug: string;
  label: string;
  eyebrow: string;
  problem: string;
  flow: string[];
  outcome: string;
  narrative: string;
  examples: string[];
};

export const industries: IndustryStory[] = [
  {
    slug: "banking",
    label: "Banking",
    eyebrow: "Branch and service workflows",
    problem: "Move customer agreements through a signing step without turning the signing tool into the core banking system.",
    flow: ["Customer context", "Agreement prepared", "Signing step", "Completed record"],
    outcome: "A clearer handoff between the business process and the signing experience.",
    narrative:
      "A branch or service workflow can already know who the customer is, which document is needed, and what should happen next. Signy’s role is deliberately narrower: help coordinate the signing moment and return the completed result to the surrounding process.",
    examples: ["Customer onboarding", "Account or service agreements", "Branch acknowledgements", "Document confirmation"],
  },
  {
    slug: "healthcare",
    label: "Healthcare",
    eyebrow: "Consent and intake workflows",
    problem: "Help staff move an approved consent or acknowledgement through signing while preserving a simple patient-facing experience.",
    flow: ["Patient context", "Approved form", "Review and sign", "Record returned"],
    outcome: "A focused signing step that can sit beside existing clinical and administrative systems.",
    narrative:
      "The source system should remain responsible for clinical or administrative context. The signing layer should keep the patient-facing moment focused: present the approved document or form, support the signing interaction, and return the result to the controlled workflow.",
    examples: ["Consent forms", "Patient acknowledgements", "Administrative intake", "Service confirmations"],
  },
  {
    slug: "government",
    label: "Government",
    eyebrow: "Citizen service workflows",
    problem: "Create a consistent signing experience for service desks where documents and approvals originate in another business system.",
    flow: ["Service request", "Document ready", "Citizen signing", "Completion"],
    outcome: "A repeatable signing journey that does not require replacing the source system.",
    narrative:
      "Public-service processes often begin elsewhere. Signy can be positioned as the focused signing layer in the middle: receive the approved signing task, guide the signing interaction, and return a completed result to the existing service process.",
    examples: ["Citizen acknowledgements", "Application confirmations", "Service agreements", "Counter-based document signing"],
  },
  {
    slug: "insurance",
    label: "Insurance",
    eyebrow: "Policy and claims workflows",
    problem: "Route documents that need acknowledgement or signature through a controlled step and return the result to the surrounding process.",
    flow: ["Case context", "Document prepared", "Signer action", "Record available"],
    outcome: "A cleaner bridge between customer interaction and document completion.",
    narrative:
      "Insurance processes can involve many systems, people, and documents. The public product story should keep Signy’s role precise: coordinate the signing step for an approved document and return the completed record to the workflow that owns the case.",
    examples: ["Policy acknowledgements", "Claims documents", "Customer agreements", "Service confirmations"],
  },
  {
    slug: "education",
    label: "Education",
    eyebrow: "Enrollment and administration",
    problem: "Support document-signing moments in enrollment or administration without creating a second student-management platform.",
    flow: ["Student context", "Approved document", "Review and sign", "Completed record"],
    outcome: "A signing layer that can remain narrow and understandable.",
    narrative:
      "Enrollment and administration already belong to the institution’s systems and processes. Signy should complement them by providing a clear signing experience for approved documents rather than trying to become the system of record for the institution.",
    examples: ["Enrollment acknowledgements", "Administrative forms", "Guardian or student agreements", "Policy confirmations"],
  },
  {
    slug: "professional-services",
    label: "Professional services",
    eyebrow: "Agreements and acknowledgements",
    problem: "Give staff and clients a straightforward signing path for approved documents while preserving the surrounding business workflow.",
    flow: ["Client context", "Agreement ready", "Signing step", "Record retained"],
    outcome: "Less friction around the moment a document needs to be signed.",
    narrative:
      "Professional-services teams often need a reliable signing moment inside a much broader client workflow. The website should show Signy as the focused layer that handles that moment while the firm’s existing tools continue to own the client relationship and business process.",
    examples: ["Client agreements", "Engagement documents", "Acknowledgements", "Service confirmations"],
  },
];

export function getIndustry(slug: string) {
  return industries.find((industry) => industry.slug === slug);
}
