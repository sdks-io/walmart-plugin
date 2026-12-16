import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Category of regulation associated with the order. `NOT_REGULATED` indicates that no regulated
 * category has been identified.
 */
export const RegulatedCategory = {
  NotRegulated: "NOT_REGULATED",
  Alcohol: "ALCOHOL",
  Tobacco: "TOBACCO",
  AgeRestricted: "AGE_RESTRICTED",
  Pharmacy: "PHARMACY",
} as const;
export type RegulatedCategory = (typeof RegulatedCategory)[keyof typeof RegulatedCategory] | (string & {});

export const regulatedCategorySchema: EnumSchema<RegulatedCategory> =
  s.enumOf<RegulatedCategory>(RegulatedCategory);
