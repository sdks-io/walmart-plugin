import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Sales rank information for the item within a specific category. */
export type SalesRankType = {
  /** Identifies the item category used to determine the sales rank. */
  productCategoryId: string;
  /** Sales rank of the item within the specified category. */
  rank: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const salesRankTypeSchema: Schema<SalesRankType> = s.object<SalesRankType>(
  {
    productCategoryId: s.string(),
    rank: s.int(),
    _keysMap: {
      productCategoryId: "ProductCategoryId",
      rank: "Rank",
    },
  },
  { additionalProperties: s.json() },
);
