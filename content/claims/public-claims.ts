export type ClaimStatus = "verified" | "pending" | "prohibited";

export type PublicClaim = {
  id: string;
  status: ClaimStatus;
  internalStatement: string;
  publicWording?: string;
  evidenceReference?: string;
  notes?: string;
};

export const publicClaims: PublicClaim[] = [
  {
    id: "product-purpose",
    status: "verified",
    internalStatement: "Signy coordinates document signing workflows across supported clients and integrations.",
    publicWording: "Signing workflows built to fit the way your organization works.",
    evidenceReference: "Track M product scope / current supported platform architecture",
  },
  {
    id: "stu-430-support",
    status: "pending",
    internalStatement: "Wacom STU-430 support is implemented but public availability wording must follow physical acceptance evidence.",
    notes: "Do not publish a general-availability hardware claim until the corresponding acceptance gate is approved.",
  },
  {
    id: "availability-sla",
    status: "prohibited",
    internalStatement: "No approved public availability SLA exists yet.",
    notes: "Do not publish 99.9%, 99.99%, or similar availability claims without measured and approved evidence.",
  },
  {
    id: "compliance-certification",
    status: "prohibited",
    internalStatement: "No blanket compliance or certification claim is approved by the audit plan.",
    notes: "Controls and assessments must not be represented as certification or universal legal compliance.",
  },
];

export function getPublishableClaims() {
  return publicClaims.filter(
    (claim): claim is PublicClaim & { publicWording: string } =>
      claim.status === "verified" && Boolean(claim.publicWording),
  );
}
