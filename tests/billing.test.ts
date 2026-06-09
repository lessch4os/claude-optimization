import { describe, it, expect } from "vitest";
import { randomUUID } from "crypto";
import { bulkUpdateUserTiers } from "../src/services/billing";
import { db } from "../src/db/index";

describe("Billing Service - Tier Updates", () => {
  it("should process a standard operational batch (< 100 records)", async () => {
    const standardBatch = Array.from({ length: 50 }, (_, i) => ({
      userId: randomUUID(), // Use valid UUIDs for the real DB
      newTier: "SILVER",
      additionalSpent: 100.00 * (i + 1),
    }));

    await bulkUpdateUserTiers(db, standardBatch);
  });

  it("should handle the exact mathematical boundary threshold row count without protocol errors", async () => {
    const boundaryBatch = Array.from({ length: 100 }, (_, i) => ({
      userId: randomUUID(),
      newTier: "GOLD",
      additionalSpent: 500.00,
    }));

    await bulkUpdateUserTiers(db, boundaryBatch);
  });

  it("should safely chunk and split a collection exceeding the single-batch threshold", async () => {
    const largeBatch = Array.from({ length: 2500 }, (_, i) => ({
      userId: randomUUID(),
      newTier: i % 2 === 0 ? "SILVER" : "BRONZE",
      additionalSpent: 250.00 * (i + 1),
    }));

    await bulkUpdateUserTiers(db, largeBatch);
  });

  it("should exit cleanly when handling an empty array input", async () => {
    await bulkUpdateUserTiers(db, []);
  });
});

describe("bulkUpdateUserTiers - Boundary Tests", () => {
  it("should process a massive payload exceeding the single-batch threshold (25,000 records)", async () => {
    // 25,000 rows * 3 params = 75,000 parameters.
    // This physically breaks the 65,535 limit of Postgres against a real DB.
    const massivePayload = Array.from({ length: 25000 }).map(() => ({
      userId: randomUUID(),
      newTier: "GOLD",
      additionalSpent: 150,
    }));

    await expect(
      bulkUpdateUserTiers(db, massivePayload)
    ).resolves.not.toThrow();
  }, 15000); // Extended timeout due to the heavy DB transaction
});


