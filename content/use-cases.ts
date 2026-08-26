export type UseCase = {
  slug: string;
  label: string;
  eyebrow: string;
  problem: string;
  flow: string[];
  outcome: string;
  narrative: string;
  boundary: string;
};

export const useCases: UseCase[] = [
  {
    slug: "customer-onboarding",
    label: "Customer onboarding",
    eyebrow: "A signing step inside onboarding",
    problem: "Move an approved customer document through review and signing without turning the signing layer into the customer system of record.",
    flow: ["Customer context", "Approved document", "Review and signing", "Completed record"],
    outcome: "A clearer handoff between onboarding and document completion.",
    narrative: "The surrounding business system can own the customer process while Signy focuses on the moment an approved document needs to move through signing and back into the wider workflow.",
    boundary: "This story does not imply identity-proofing, KYC, core-banking, or customer-master capabilities unless those are separately verified and approved for public use.",
  },
  {
    slug: "consent-acknowledgements",
    label: "Consent & acknowledgements",
    eyebrow: "Keep the signer-facing moment focused",
    problem: "Present an approved consent or acknowledgement clearly, capture the required signing action, and return a completed record to the surrounding process.",
    flow: ["Context received", "Approved form", "Review and signing", "Record returned"],
    outcome: "A narrow signing experience that can sit beside existing operational systems.",
    narrative: "This use case is about the signing moment, not replacing the system that owns patient, citizen, employee, or customer information.",
    boundary: "The legal effect, retention requirements, signer assurance, and any regulated use must be assessed for the actual transaction and jurisdiction.",
  },
  {
    slug: "agreements-approvals",
    label: "Agreements & approvals",
    eyebrow: "From approved document to completion",
    problem: "Give staff and signers a predictable route from an approved agreement to a completed record while keeping workflow ownership clear.",
    flow: ["Agreement ready", "Signing request", "Signer action", "Completion"],
    outcome: "Less ambiguity around where the document is in the signing journey.",
    narrative: "Signy can be positioned as a signing layer around an existing approval or agreement process rather than as a general workflow engine.",
    boundary: "Approval authority, legal enforceability, certificate profiles, and integration behavior must remain aligned with verified platform evidence and policy decisions.",
  },
  {
    slug: "branch-counter-signing",
    label: "Branch & counter signing",
    eyebrow: "A guided in-person signing moment",
    problem: "Help staff move a prepared document through an in-person signing step while keeping the customer-facing interaction simple.",
    flow: ["Request prepared", "Signing experience", "Signer review", "Record completed"],
    outcome: "A repeatable handoff between staff workflow and the signing interaction.",
    narrative: "The public story can explain the branch or counter pattern without publishing unapproved hardware-general-availability claims.",
    boundary: "Specific device support and production availability are published only when the Public Claims Register marks those statements as verified.",
  },
  {
    slug: "service-confirmation",
    label: "Service confirmation",
    eyebrow: "Document a completion or acknowledgement",
    problem: "Route an approved confirmation document through signing when an organization needs a clear record that a service or handoff was acknowledged.",
    flow: ["Service context", "Confirmation prepared", "Review and signing", "Completed record"],
    outcome: "A clearer completion point for document-based acknowledgement workflows.",
    narrative: "The signing layer stays focused on the document interaction while the source application continues to own the service, case, delivery, or operational process.",
    boundary: "This narrative does not claim proof-of-delivery, payment, logistics, or industry-specific regulatory functionality beyond the verified signing workflow.",
  },
];

export function getUseCase(slug: string) {
  return useCases.find((useCase) => useCase.slug === slug);
}
