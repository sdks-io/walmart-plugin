import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Sales ranking information for a catalog category. */
export type SalesRank = {
  /** Identifier of the category associated with the sales rank. */
  categoryId?: string;
  /** Sales rank of the item within the category. */
  rank?: number;
  /** Name of the category associated with the sales rank. */
  categoryName?: string;
  /** URL associated with the sales ranking category. */
  link?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const salesRankProperties: s.Shape<SalesRank> = {
  categoryId: s.optional(s.string()),
  rank: s.optional(s.int()),
  categoryName: s.optional(s.string()),
  link: s.optional(s.string()),
};

export const salesRankInternalSchema: Schema<SalesRank> = s.object<SalesRank>(salesRankProperties, {
  additionalProperties: s.json(),
});

export const salesRankSchema: Schema<SalesRank> = s.lazySchema(() =>
  s.object<SalesRank>(
    {
      ...salesRankProperties,
      link: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
