import { db } from "../db/index";

export type TierUpdate = {
  userId: string;
  newTier: string;
  additionalSpent: number;
};

export const bulkUpdateUserTiers = async (
  _db: typeof db,
  _updates: TierUpdate[]
) => {
  // TODO: Implement tiered discount batch update
};
