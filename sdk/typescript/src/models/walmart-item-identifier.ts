import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Walmart Marketplace and Walmart Item ID that identify the item. */
export type WalmartItemIdentifier = {
  /** Walmart Marketplace identifier associated with the item. */
  marketplaceId: string;
  /** Walmart Item ID that identifies the item. */
  walmartItemId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const walmartItemIdentifierSchema: Schema<WalmartItemIdentifier> = s.object<WalmartItemIdentifier>(
  {
    marketplaceId: s.string(),
    walmartItemId: s.string(),
    _keysMap: {
      marketplaceId: "MarketplaceId",
    },
  },
  { additionalProperties: s.json() },
);
