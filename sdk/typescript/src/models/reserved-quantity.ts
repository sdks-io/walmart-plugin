import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Breakdown of reserved quantities. */
export type ReservedQuantity = {
  /** Total units reserved across all reservation types. */
  totalReservedQuantity?: number | null;
  /** Units reserved for pending customer orders. Null if no breakdown data is available. */
  pendingCustomerOrderQuantity?: number | null;
  /**
   * Units reserved for pending transfers between fulfillment centers. Null if no breakdown data is
   * available.
   */
  pendingTransshipmentQuantity?: number | null;
  /**
   * Units being processed at the fulfillment center (e.g. receiving, labeling). Null if no data is
   * available.
   */
  fcProcessingQuantity?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const reservedQuantityProperties: s.Shape<ReservedQuantity> = {
  totalReservedQuantity: s.optionalNullable(s.int()),
  pendingCustomerOrderQuantity: s.optionalNullable(s.int()),
  pendingTransshipmentQuantity: s.optionalNullable(s.int()),
  fcProcessingQuantity: s.optionalNullable(s.int()),
};

export const reservedQuantityInternalSchema: Schema<ReservedQuantity> = s.object<ReservedQuantity>(
  reservedQuantityProperties,
  { additionalProperties: s.json() },
);

export const reservedQuantitySchema: Schema<ReservedQuantity> = s.lazySchema(() =>
  s.object<ReservedQuantity>(
    {
      ...reservedQuantityProperties,
      totalReservedQuantity: s.optionalNullable(s.int().check(s.gte(0))),
      pendingCustomerOrderQuantity: s.optionalNullable(s.int().check(s.gte(0))),
      pendingTransshipmentQuantity: s.optionalNullable(s.int().check(s.gte(0))),
      fcProcessingQuantity: s.optionalNullable(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
