import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates the item condition. Possible values are `New`, `Restored`, and `Pre-Owned`. */
export const ConditionTypeProductPricing = {
  New: "New",
  Restored: "Restored",
  PreOwned: "Pre-Owned",
} as const;
export type ConditionTypeProductPricing =
  | (typeof ConditionTypeProductPricing)[keyof typeof ConditionTypeProductPricing]
  | (string & {});

export const conditionTypeProductPricingSchema: EnumSchema<ConditionTypeProductPricing> =
  s.enumOf<ConditionTypeProductPricing>(ConditionTypeProductPricing);
