import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludedDatumListingsItems = {
  Summaries: "summaries",
  Attributes: "attributes",
  Issues: "issues",
  Offers: "offers",
  FulfillmentAvailability: "fulfillmentAvailability",
  Procurement: "procurement",
} as const;
export type IncludedDatumListingsItems =
  | (typeof IncludedDatumListingsItems)[keyof typeof IncludedDatumListingsItems]
  | (string & {});

export const includedDatumListingsItemsSchema: EnumSchema<IncludedDatumListingsItems> =
  s.enumOf<IncludedDatumListingsItems>(IncludedDatumListingsItems);
