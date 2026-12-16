import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { moneyTypeSchema, type MoneyType } from "./money-type.js";

/** Contains pricing information for bulk purchase discounts. */
export type QuantityDiscountPriceType = {
  /** Indicates the quantity at which this price becomes active. */
  quantityTier: number;
  /**
   * Indicates the type of quantity discount that applies to the price.
   *
   * @default "QUANTITY_DISCOUNT"
   */
  quantityDiscountType?: "QUANTITY_DISCOUNT";
  /** Currency type and monetary value. */
  listingPrice: MoneyType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quantityDiscountPriceTypeSchema: Schema<QuantityDiscountPriceType> =
  s.object<QuantityDiscountPriceType>(
    {
      quantityTier: s.int(),
      quantityDiscountType: s.defaulted(s.literal("QUANTITY_DISCOUNT"), "QUANTITY_DISCOUNT"),
      listingPrice: moneyTypeSchema,
    },
    { additionalProperties: s.json() },
  );
