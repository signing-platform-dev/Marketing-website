import { describe, expect, it } from "vitest";
import { contactRequestSchema } from "./contact-schema";

const validRequest = {
  intent: "demo" as const,
  name: "Amina Mensah",
  workEmail: "amina@example.org",
  organization: "Example Health Group",
  industry: "Healthcare",
  organizationSize: "250-999" as const,
  useCase: "We want to understand a consent-signing workflow at service desks.",
  consent: true as const,
  website: "",
};

describe("contactRequestSchema", () => {
  it("accepts the minimal approved enquiry fields", () => {
    expect(contactRequestSchema.safeParse(validRequest).success).toBe(true);
  });

  it("rejects malformed email addresses", () => {
    expect(
      contactRequestSchema.safeParse({ ...validRequest, workEmail: "not-an-email" }).success,
    ).toBe(false);
  });

  it("rejects submissions that do not include consent", () => {
    expect(
      contactRequestSchema.safeParse({ ...validRequest, consent: false }).success,
    ).toBe(false);
  });
});
