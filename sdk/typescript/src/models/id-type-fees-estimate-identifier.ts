import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Type of item identifier associated with the fee estimate result. */
export const IdTypeFeesEstimateIdentifier = {
  WalmartItemId: "WalmartItemId",
  SellerSku: "SellerSKU",
} as const;
export type IdTypeFeesEstimateIdentifier =
  | (typeof IdTypeFeesEstimateIdentifier)[keyof typeof IdTypeFeesEstimateIdentifier]
  | (string & {});

export const idTypeFeesEstimateIdentifierSchema: EnumSchema<IdTypeFeesEstimateIdentifier> =
  s.enumOf<IdTypeFeesEstimateIdentifier>(IdTypeFeesEstimateIdentifier);
