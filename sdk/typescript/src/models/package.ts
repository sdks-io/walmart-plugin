import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemShippingInternalSchema, itemShippingSchema, type ItemShipping } from "./item-shipping.js";
import { moneySchema, type Money } from "./money.js";
import { packageDimensionsSchema, type PackageDimensions } from "./package-dimensions.js";
import { weightSchema, type Weight } from "./weight.js";

export type Package = {
  dimensions: PackageDimensions;
  weight: Weight;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  insuredValue?: Money;
  isHazmat?: boolean;
  /** Canonical monetary amount (string value + ISO 4217 currency code). */
  sellerDeclaredValue?: Money;
  /** Seller-supplied unique id for this package within the shipment. */
  packageClientReferenceId: string;
  items?: ItemShipping[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const packageProperties: s.Shape<Package> = {
  dimensions: packageDimensionsSchema,
  weight: weightSchema,
  insuredValue: s.optional(s.lazy(() => moneySchema)),
  isHazmat: s.optional(s.boolean()),
  sellerDeclaredValue: s.optional(s.lazy(() => moneySchema)),
  packageClientReferenceId: s.string(),
  items: s.optional(s.array(s.lazy(() => itemShippingInternalSchema))),
};

export const packageInternalSchema: Schema<Package> = s.object<Package>(packageProperties, {
  additionalProperties: s.json(),
});

export const packageSchema: Schema<Package> = s.lazySchema(() =>
  s.object<Package>(
    {
      ...packageProperties,
      items: s.optional(s.array(s.lazy(() => itemShippingSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
