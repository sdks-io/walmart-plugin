import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WfsUnavailableQuantity = {
  /** Units held pending inventory review */
  inventoryReviewUnits?: number;
  /** Units held during fulfillment center movement */
  inventoryMovementUnits?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const wfsUnavailableQuantityProperties: s.Shape<WfsUnavailableQuantity> = {
  inventoryReviewUnits: s.optional(s.int()),
  inventoryMovementUnits: s.optional(s.int()),
};

export const wfsUnavailableQuantityInternalSchema: Schema<WfsUnavailableQuantity> =
  s.object<WfsUnavailableQuantity>(wfsUnavailableQuantityProperties, { additionalProperties: s.json() });

export const wfsUnavailableQuantitySchema: Schema<WfsUnavailableQuantity> = s.lazySchema(() =>
  s.object<WfsUnavailableQuantity>(
    {
      ...wfsUnavailableQuantityProperties,
      inventoryReviewUnits: s.optional(s.int().check(s.gte(0))),
      inventoryMovementUnits: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
