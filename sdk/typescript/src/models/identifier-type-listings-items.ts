import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdentifierTypeListingsItems = {
  ProductName: "productName",
  Sku: "sku",
  Gtin: "gtin",
  Wpid: "wpid",
  Upc: "upc",
  Isbn: "isbn",
  Ean: "ean",
  ItemId: "itemId",
  Condition: "condition",
} as const;
export type IdentifierTypeListingsItems =
  | (typeof IdentifierTypeListingsItems)[keyof typeof IdentifierTypeListingsItems]
  | (string & {});

export const identifierTypeListingsItemsSchema: EnumSchema<IdentifierTypeListingsItems> =
  s.enumOf<IdentifierTypeListingsItems>(IdentifierTypeListingsItems);
