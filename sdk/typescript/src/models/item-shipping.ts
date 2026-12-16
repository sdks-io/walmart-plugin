import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneySchema, type Money } from "./money.js";
import { weightSchema, type Weight } from "./weight.js";

export type ItemShipping = {
  quantity: number;
  description: string;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  unitPrice?: Money;
  unitWeight?: Weight;
  sellerSku?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemShippingProperties: s.Shape<ItemShipping> = {
  quantity: s.int(),
  description: s.string(),
  unitPrice: s.optional(s.lazy(() => moneySchema)),
  unitWeight: s.optional(s.lazy(() => weightSchema)),
  sellerSku: s.optional(s.string()),
};

export const itemShippingInternalSchema: Schema<ItemShipping> = s.object<ItemShipping>(
  itemShippingProperties,
  { additionalProperties: s.json() },
);

export const itemShippingSchema: Schema<ItemShipping> = s.lazySchema(() =>
  s.object<ItemShipping>(
    {
      ...itemShippingProperties,
      quantity: s.int().check(s.gte(1)),
    },
    { additionalProperties: s.json() },
  ),
);
