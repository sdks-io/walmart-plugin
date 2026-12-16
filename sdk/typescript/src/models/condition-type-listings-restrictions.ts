import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ConditionTypeListingsRestrictions = {
  NewNew: "new_new",
  UsedLikeNew: "used_like_new",
  UsedVeryGood: "used_very_good",
  UsedGood: "used_good",
  UsedAcceptable: "used_acceptable",
  CollectibleLikeNew: "collectible_like_new",
  CollectibleVeryGood: "collectible_very_good",
  CollectibleGood: "collectible_good",
  CollectibleAcceptable: "collectible_acceptable",
  RefurbishedRefurbished: "refurbished_refurbished",
} as const;
export type ConditionTypeListingsRestrictions =
  | (typeof ConditionTypeListingsRestrictions)[keyof typeof ConditionTypeListingsRestrictions]
  | (string & {});

export const conditionTypeListingsRestrictionsSchema: EnumSchema<ConditionTypeListingsRestrictions> =
  s.enumOf<ConditionTypeListingsRestrictions>(ConditionTypeListingsRestrictions);
