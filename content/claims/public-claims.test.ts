import { describe, expect, it } from "vitest";
import { getPublishableClaims, publicClaims } from "./public-claims";

describe("public claims register", () => {
  it("exposes only verified claims with approved public wording", () => {
    const publishable = getPublishableClaims();

    expect(publishable.length).toBeGreaterThan(0);
    expect(publishable.every((claim) => claim.status === "verified")).toBe(true);
    expect(publishable.every((claim) => claim.publicWording.length > 0)).toBe(true);
  });

  it("keeps prohibited claims out of the publishable set", () => {
    const prohibitedIds = new Set(publicClaims.filter((claim) => claim.status === "prohibited").map((claim) => claim.id));

    expect(getPublishableClaims().some((claim) => prohibitedIds.has(claim.id))).toBe(false);
  });
});
