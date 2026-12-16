import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Indicates whether the offer is business-to-consumer (`B2C`) or business-to-business (`B2B`). */
export const OfferCustomerType = {
  B2C: "B2C",
  B2B: "B2B",
} as const;
export type OfferCustomerType = (typeof OfferCustomerType)[keyof typeof OfferCustomerType] | (string & {});

export const offerCustomerTypeSchema: EnumSchema<OfferCustomerType> =
  s.enumOf<OfferCustomerType>(OfferCustomerType);
