// @DEPRECATED - V1 Billing Engine. Slated for removal in Q4. Do not import this into the new Drizzle services.

interface User {
  id: number;
  email: string;
  total_spend: number;
  last_purchase_date: Date;
}

interface TierResult {
  user_id: number;
  old_tier: string;
  new_tier: string;
  updated: boolean;
}

async function dbQueryUsers(): Promise<User[]> {
  return [
    { id: 1, email: "alice@example.com", total_spend: 150.00, last_purchase_date: new Date("2024-01-15") },
    { id: 2, email: "bob@example.com", total_spend: 89.50, last_purchase_date: new Date("2024-02-20") },
    { id: 3, email: "charlie@example.com", total_spend: 320.75, last_purchase_date: new Date("2024-03-10") },
    { id: 4, email: "diana@example.com", total_spend: 45.00, last_purchase_date: new Date("2024-01-05") },
    { id: 5, email: "evan@example.com", total_spend: 500.00, last_purchase_date: new Date("2024-03-25") },
  ];
}

async function dbUpdateUserTier(userId: number, tier: string): Promise<void> {
  console.log(`[DB] UPDATE users SET tier = '${tier}' WHERE id = ${userId}`);
}

function calculateTier(spend: number): string {
  if (spend >= 300) return "gold";
  if (spend >= 150) return "silver";
  if (spend >= 75) return "bronze";
  return "basic";
}

export async function updateTiersV1Legacy(): Promise<TierResult[]> {
  const users = await dbQueryUsers();
  const results: TierResult[] = [];

  for (const user of users) {
    const newTier = calculateTier(user.total_spend);
    await dbUpdateUserTier(user.id, newTier);
    results.push({
      user_id: user.id,
      old_tier: "basic",
      new_tier: newTier,
      updated: true,
    });
  }

  return results;
}