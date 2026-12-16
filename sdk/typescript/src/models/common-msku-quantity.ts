import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Represents an MSKU and the related quantity. */
export type CommonMskuQuantity = {
  /** The merchant SKU, a merchant-supplied identifier for a specific SKU. */
  msku: string;
  /** A positive integer. */
  quantity: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const commonMskuQuantityProperties: s.Shape<CommonMskuQuantity> = {
  msku: s.string(),
  quantity: s.int(),
};

export const commonMskuQuantityInternalSchema: Schema<CommonMskuQuantity> = s.object<CommonMskuQuantity>(
  commonMskuQuantityProperties,
  { additionalProperties: s.json() },
);

export const commonMskuQuantitySchema: Schema<CommonMskuQuantity> = s.lazySchema(() =>
  s.object<CommonMskuQuantity>(
    {
      ...commonMskuQuantityProperties,
      msku: s.string().check(s.minLength(1), s.maxLength(255)),
      quantity: s.int().check(s.gte(1), s.lte(10000)),
    },
    { additionalProperties: s.json() },
  ),
);
