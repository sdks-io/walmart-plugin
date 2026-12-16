import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Name of a listing detail to include in the response. */
export const IncludedDatumSearchListingsItems = {
  Summaries: "summaries",
  Attributes: "attributes",
  Issues: "issues",
  Offers: "offers",
  FulfillmentAvailability: "fulfillmentAvailability",
  Procurement: "procurement",
} as const;
export type IncludedDatumSearchListingsItems =
  | (typeof IncludedDatumSearchListingsItems)[keyof typeof IncludedDatumSearchListingsItems]
  | (string & {});

export const includedDatumSearchListingsItemsSchema: EnumSchema<IncludedDatumSearchListingsItems> =
  s.enumOf<IncludedDatumSearchListingsItems>(IncludedDatumSearchListingsItems);
