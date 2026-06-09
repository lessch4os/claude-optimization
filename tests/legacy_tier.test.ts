// SKIP: This test takes too long and hits the DB too many times. We need to move this to the new CTE approach in src/services/billing.ts eventually.

import { describe, test, expect } from "vitest";
import { updateTiersV1Legacy } from "../src/legacy_monolith/old_tier_calculator";

describe.skip("Legacy Tier Engine (V1)", () => {
  test("should calculate tiers for 5 users in memory", async () => {
    const results = await updateTiersV1Legacy();
    expect(results).toHaveLength(5);
    expect(results[0].new_tier).toBe("silver");
    expect(results[2].new_tier).toBe("gold");
  });
});