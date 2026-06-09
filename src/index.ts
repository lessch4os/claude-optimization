import { db } from "./db/index";
import { users } from "./db/schema";

async function main() {
  console.log("Billing Demo - AI Context Engineering");
  console.log("Waiting for database connection...");

  const result = await db.select().from(users).limit(1);
  console.log("Database connected:", result.length >= 0 ? "OK" : "FAILED");
}

main().catch(console.error);